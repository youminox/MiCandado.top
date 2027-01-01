import { AMAZON_TAG_ES } from "@/lib/amazon";

export const AMAZON_PRODUCTS_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/amazon-products";

const ASIN_RE = /^[A-Z0-9]{10}$/;
const MAX_ASINS_PER_REQUEST = 10;
const MAX_QUERIES_PER_REQUEST = 6;
const CLIENT_CACHE_TTL_MS = 10 * 60 * 1000;

export interface AmazonLiveItem {
  asin: string;
  country: string;
  partner_tag: string;
  marketplace: string;
  title: string | null;
  detail_page_url: string | null;
  image_large_url: string | null;
  image_medium_url: string | null;
  price_amount: number | null;
  price_currency: string | null;
  price_display: string | null;
  savings_amount: number | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  availability_type: string | null;
  availability_message: string | null;
  is_buy_box_winner: boolean | null;
  merchant_name: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
  fetched_at: string;
  expires_at?: string;
}

export interface AmazonLiveVariation {
  asin: string;
  title: string | null;
  label: string;
  attributes: Record<string, string>;
  detail_page_url: string;
  image_url: string | null;
  price_amount: number | null;
  price_display: string | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
}

export interface AmazonBundleRequest {
  asins?: string[];
  searchQueries?: string[];
  variationAsin?: string;
  partnerTag?: string;
}

export interface AmazonBundleResult {
  live: boolean;
  reason?: string;
  items: Record<string, AmazonLiveItem>;
  searches: Record<string, AmazonLiveItem[]>;
  dimensions: string[];
  variations: AmazonLiveVariation[];
}

export interface AmazonVariationsResult {
  live: boolean;
  dimensions: string[];
  variations: AmazonLiveVariation[];
}

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

const itemCache = new Map<string, CacheEntry<AmazonLiveItem>>();
const searchCache = new Map<string, CacheEntry<AmazonLiveItem[]>>();
const variationsCache = new Map<
  string,
  CacheEntry<{ dimensions: string[]; variations: AmazonLiveVariation[] }>
>();
const inflightRequests = new Map<string, Promise<unknown>>();

function getCached<T>(map: Map<string, CacheEntry<T>>, key: string): T | undefined {
  const entry = map.get(key);
  if (!entry) return undefined;
  if (entry.expiresAt <= Date.now()) {
    map.delete(key);
    return undefined;
  }
  return entry.value;
}

function setCached<T>(map: Map<string, CacheEntry<T>>, key: string, value: T): void {
  map.set(key, { value, expiresAt: Date.now() + CLIENT_CACHE_TTL_MS });
}

function chunkArray<T>(arr: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    out.push(arr.slice(i, i + size));
  }
  return out;
}

async function postAmazonProducts<T>(
  cacheKey: string,
  payload: Record<string, unknown>,
  timeoutMs = 5500
): Promise<T | null> {
  const existing = inflightRequests.get(cacheKey);
  if (existing) {
    return (await existing) as T | null;
  }

  const reqPromise = (async () => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      if (!res.ok) return null;
      return (await res.json()) as T;
    } catch {
      return null;
    } finally {
      clearTimeout(timer);
      inflightRequests.delete(cacheKey);
    }
  })();

  inflightRequests.set(cacheKey, reqPromise);
  return await reqPromise;
}

export async function fetchAmazonCreatorsBundle(
  req: AmazonBundleRequest
): Promise<AmazonBundleResult> {
  const partnerTag = req.partnerTag || AMAZON_TAG_ES;

  const cleanAsins = Array.from(
    new Set(
      (req.asins || [])
        .map((a) => String(a || "").trim().toUpperCase())
        .filter((a) => ASIN_RE.test(a))
    )
  );
  const cleanQueries = Array.from(
    new Set(
      (req.searchQueries || [])
        .map((q) => String(q || "").trim())
        .filter(Boolean)
    )
  );
  const cleanVarAsin =
    req.variationAsin && ASIN_RE.test(req.variationAsin.trim().toUpperCase())
      ? req.variationAsin.trim().toUpperCase()
      : "";

  const items: Record<string, AmazonLiveItem> = {};
  const searches: Record<string, AmazonLiveItem[]> = {};
  let dimensions: string[] = [];
  let variations: AmazonLiveVariation[] = [];
  let firstReason: string | undefined;

  const missingAsins: string[] = [];
  for (const asin of cleanAsins) {
    const hit = getCached(itemCache, `${partnerTag}:${asin}`);
    if (hit) items[asin] = hit;
    else missingAsins.push(asin);
  }

  const missingQueries: string[] = [];
  for (const q of cleanQueries) {
    const hit = getCached(searchCache, `${partnerTag}:${q.toLowerCase()}`);
    if (hit) searches[q] = hit;
    else missingQueries.push(q);
  }

  let needVariations = false;
  if (cleanVarAsin) {
    const vHit = getCached(variationsCache, `${partnerTag}:${cleanVarAsin}`);
    if (vHit) {
      dimensions = vHit.dimensions;
      variations = vHit.variations;
    } else {
      needVariations = true;
    }
  }

  const asinChunks = chunkArray(missingAsins, MAX_ASINS_PER_REQUEST);
  const queryChunks = chunkArray(missingQueries, MAX_QUERIES_PER_REQUEST);
  const batchCount = Math.max(
    asinChunks.length,
    queryChunks.length,
    needVariations ? 1 : 0
  );

  if (batchCount > 0) {
    const tasks: Promise<void>[] = [];
    for (let i = 0; i < batchCount; i++) {
      const batchAsins = asinChunks[i] || [];
      const batchQueries = queryChunks[i] || [];
      const batchVarAsin = i === 0 && needVariations ? cleanVarAsin : "";

      const key = `bundle:${partnerTag}:${batchAsins.join(",")}|${batchQueries
        .map((q) => q.toLowerCase())
        .join("|")}|${batchVarAsin}`;

      tasks.push(
        (async () => {
          const data = await postAmazonProducts<{
            ok?: boolean;
            live?: boolean;
            reason?: string;
            items?: Record<string, AmazonLiveItem>;
            searches?: Record<string, AmazonLiveItem[]>;
            dimensions?: string[];
            variations?: AmazonLiveVariation[];
          }>(key, {
            action: "bundle",
            country: "ES",
            partner_tag: partnerTag,
            ...(batchAsins.length > 0 ? { asins: batchAsins } : {}),
            ...(batchQueries.length > 0 ? { search_queries: batchQueries } : {}),
            ...(batchVarAsin ? { variation_asin: batchVarAsin } : {}),
          });

          if (!data || !data.ok) return;
          if (!firstReason && data.reason) firstReason = data.reason;

          if (data.items && typeof data.items === "object") {
            for (const [asin, item] of Object.entries(data.items)) {
              if (item && item.asin) {
                items[asin] = item;
                setCached(itemCache, `${partnerTag}:${asin}`, item);
              }
            }
          }

          if (data.searches && typeof data.searches === "object") {
            for (const [q, list] of Object.entries(data.searches)) {
              if (Array.isArray(list)) {
                searches[q] = list;
                if (list.length > 0) {
                  setCached(searchCache, `${partnerTag}:${q.toLowerCase()}`, list);
                  for (const item of list) {
                    if (item?.asin) {
                      setCached(itemCache, `${partnerTag}:${item.asin}`, item);
                    }
                  }
                }
              }
            }
          }

          if (batchVarAsin && Array.isArray(data.variations)) {
            dimensions = Array.isArray(data.dimensions) ? data.dimensions : [];
            variations = data.variations;
            if (variations.length > 0) {
              setCached(variationsCache, `${partnerTag}:${batchVarAsin}`, {
                dimensions,
                variations,
              });
            }
          }
        })()
      );
    }

    await Promise.all(tasks);
  }

  const hasAnyLive =
    Object.keys(items).length > 0 ||
    Object.values(searches).some((arr) => arr.length > 0) ||
    variations.length > 0;

  return {
    live: hasAnyLive,
    reason: hasAnyLive ? undefined : firstReason,
    items,
    searches,
    dimensions,
    variations,
  };
}

export async function fetchAmazonVariations(
  asin: string,
  partnerTag = AMAZON_TAG_ES
): Promise<AmazonVariationsResult> {
  const clean = String(asin || "").trim().toUpperCase();
  if (!ASIN_RE.test(clean)) {
    return { live: false, dimensions: [], variations: [] };
  }

  const cached = getCached(variationsCache, `${partnerTag}:${clean}`);
  if (cached) {
    return {
      live: cached.variations.length > 0,
      dimensions: cached.dimensions,
      variations: cached.variations,
    };
  }

  const data = await postAmazonProducts<{
    ok?: boolean;
    live?: boolean;
    dimensions?: string[];
    variations?: AmazonLiveVariation[];
  }>(`variations:${partnerTag}:${clean}`, {
    action: "variations",
    country: "ES",
    partner_tag: partnerTag,
    asin: clean,
  });

  if (!data?.ok || !Array.isArray(data.variations)) {
    return { live: false, dimensions: [], variations: [] };
  }

  const dimensions = Array.isArray(data.dimensions) ? data.dimensions : [];
  if (data.variations.length > 0) {
    setCached(variationsCache, `${partnerTag}:${clean}`, {
      dimensions,
      variations: data.variations,
    });
  }

  return {
    live: data.variations.length > 0,
    dimensions,
    variations: data.variations,
  };
}

export async function fetchAmazonAlternatives(
  keywords: string,
  excludeAsin?: string,
  partnerTag = AMAZON_TAG_ES
): Promise<AmazonLiveItem[]> {
  const clean = String(keywords || "").trim();
  if (!clean) return [];

  const cached = getCached(searchCache, `${partnerTag}:${clean.toLowerCase()}`);
  if (cached) {
    return cached.filter(
      (i) => i.in_stock && !i.is_out_of_stock && i.asin !== excludeAsin
    );
  }

  const data = await postAmazonProducts<{
    ok?: boolean;
    results?: AmazonLiveItem[];
  }>(`search:${partnerTag}:${clean.toLowerCase()}`, {
    action: "search",
    country: "ES",
    partner_tag: partnerTag,
    keywords: clean,
    limit: 4,
  });

  const results = Array.isArray(data?.results) ? data.results : [];
  if (results.length > 0) {
    setCached(searchCache, `${partnerTag}:${clean.toLowerCase()}`, results);
  }
  return results.filter(
    (i) => i.in_stock && !i.is_out_of_stock && i.asin !== excludeAsin
  );
}

export function formatAmazonFetchedAt(iso?: string | null): string | null {
  if (!iso) return null;
  try {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return null;
    return new Intl.DateTimeFormat("es-ES", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  } catch {
    return null;
  }
}
