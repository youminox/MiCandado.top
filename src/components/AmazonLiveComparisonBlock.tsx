"use client";

import { useEffect, useMemo, useState } from "react";
import AmazonButton from "@/components/AmazonButton";
import AmazonProductCard from "@/components/AmazonProductCard";
import {
  detectUserAmazonRegion,
  REGION_EVENT,
  type AmazonRegion,
} from "@/lib/amazon";
import {
  fetchAmazonAlternatives,
  fetchAmazonCreatorsBundle,
  fetchAmazonVariations,
  formatAmazonFetchedAt,
  type AmazonLiveItem,
  type AmazonLiveVariation,
} from "@/lib/amazon-creators-client";
import type { ArticleProduct } from "@/lib/types";

interface AmazonLiveComparisonBlockProps {
  products: ArticleProduct[];
}

export default function AmazonLiveComparisonBlock({
  products,
}: AmazonLiveComparisonBlockProps) {
  const [region, setRegion] = useState<AmazonRegion>("ES");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [liveByProductIdx, setLiveByProductIdx] = useState<
    Record<number, AmazonLiveItem | null>
  >({});
  const [alternativesByIdx, setAlternativesByIdx] = useState<
    Record<number, AmazonLiveItem[]>
  >({});
  const [variationsByAsin, setVariationsByAsin] = useState<
    Record<string, AmazonLiveVariation[]>
  >({});

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegion = (e: Event) => {
      const custom = e as CustomEvent<AmazonRegion>;
      if (custom.detail === "ES" || custom.detail === "US") setRegion(custom.detail);
    };
    window.addEventListener(REGION_EVENT, onRegion);
    return () => window.removeEventListener(REGION_EVENT, onRegion);
  }, []);

  const querySignature = useMemo(
    () => products.map((p) => `${p.asinES || ""}|${p.queryES || ""}`).join(";;"),
    [products]
  );

  useEffect(() => {
    if (region !== "ES" || products.length === 0) return;

    let cancelled = false;

    async function loadLiveEsData() {
      const asins = products
        .map((p) => p.asinES?.trim().toUpperCase())
        .filter((a): a is string => Boolean(a));
      const searchQueries = products
        .filter((p) => !p.asinES && p.queryES)
        .map((p) => p.queryES.trim());

      const primaryAsin = asins[0];

      const bundle = await fetchAmazonCreatorsBundle({
        asins,
        searchQueries,
        variationAsin: primaryAsin,
      });

      if (cancelled || !bundle.live) return;

      const resolvedItems: Record<number, AmazonLiveItem | null> = {};
      const resolvedAlts: Record<number, AmazonLiveItem[]> = {};
      const resolvedVars: Record<string, AmazonLiveVariation[]> = {};

      if (primaryAsin && bundle.variations.length > 1) {
        resolvedVars[primaryAsin] = bundle.variations;
      }

      const extraVariationAsins: string[] = [];
      const oosFallbackTasks: Promise<void>[] = [];

      products.forEach((prod, idx) => {
        const asinKey = prod.asinES?.trim().toUpperCase();
        let matched: AmazonLiveItem | null = null;
        let searchCandidates: AmazonLiveItem[] = [];

        if (asinKey && bundle.items[asinKey]) {
          matched = bundle.items[asinKey];
        } else if (prod.queryES && bundle.searches[prod.queryES.trim()]?.length) {
          searchCandidates = bundle.searches[prod.queryES.trim()];
          matched =
            searchCandidates.find((c) => c.in_stock && !c.is_out_of_stock) ||
            searchCandidates[0] ||
            null;
        }

        resolvedItems[idx] = matched;

        if (matched?.is_out_of_stock) {
          const fromSearch = searchCandidates.filter(
            (c) => c.in_stock && !c.is_out_of_stock && c.asin !== matched?.asin
          );
          if (fromSearch.length > 0) {
            resolvedAlts[idx] = fromSearch;
          } else if (prod.queryES) {
            oosFallbackTasks.push(
              fetchAmazonAlternatives(prod.queryES, matched.asin).then((alts) => {
                if (alts.length > 0) resolvedAlts[idx] = alts;
              })
            );
          }
        }

        if (matched?.asin && !resolvedVars[matched.asin] && extraVariationAsins.length < 2) {
          extraVariationAsins.push(matched.asin);
        }
      });

      if (oosFallbackTasks.length > 0) {
        await Promise.all(oosFallbackTasks);
      }

      if (extraVariationAsins.length > 0) {
        await Promise.all(
          extraVariationAsins.map(async (asin) => {
            const vRes = await fetchAmazonVariations(asin);
            if (vRes.variations.length > 1) {
              resolvedVars[asin] = vRes.variations;
            }
          })
        );
      }

      if (!cancelled) {
        setLiveByProductIdx(resolvedItems);
        setAlternativesByIdx(resolvedAlts);
        setVariationsByAsin(resolvedVars);
      }
    }

    loadLiveEsData();
    return () => {
      cancelled = true;
    };
  }, [region, querySignature, products]);

  const latestFetchedAt = useMemo(() => {
    if (region !== "ES") return null;
    for (const item of Object.values(liveByProductIdx)) {
      if (item?.price_display && !item.is_out_of_stock && item.fetched_at) {
        return formatAmazonFetchedAt(item.fetched_at);
      }
    }
    return null;
  }, [region, liveByProductIdx]);

  if (!products || products.length === 0) return null;

  return (
    <div className="space-y-5">
      {/* Header Controls: View Toggle (Tarjetas / Tabla Comparativa) + Region indicator */}
      {products.length >= 2 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#100d0c]/12 bg-[#f6eee9] px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#100d0c]/70">
              Vista:
            </span>
            <div className="inline-flex rounded-full border border-[#100d0c]/15 bg-white p-0.5 text-xs font-bold">
              <button
                type="button"
                onClick={() => setViewMode("cards")}
                className={`rounded-full px-3.5 py-1.5 transition-colors ${
                  viewMode === "cards"
                    ? "bg-[#100d0c] text-white"
                    : "text-[#100d0c]/75 hover:text-[#100d0c]"
                }`}
              >
                Tarjetas
              </button>
              <button
                type="button"
                onClick={() => setViewMode("table")}
                className={`rounded-full px-3.5 py-1.5 transition-colors ${
                  viewMode === "table"
                    ? "bg-[#100d0c] text-white"
                    : "text-[#100d0c]/75 hover:text-[#100d0c]"
                }`}
              >
                Tabla Comparativa
              </button>
            </div>
          </div>

          <span className="font-mono text-[11px] font-bold text-[#100d0c]/65">
            {region === "ES" ? "🇪🇸 Amazon España (EUR)" : "🌎 Amazon USA / Latam (USD)"}
          </span>
        </div>
      )}

      {/* Cards Mode */}
      {viewMode === "cards" ? (
        <div className="space-y-6">
          {products.map((prod, idx) => {
            const liveItem = region === "ES" ? liveByProductIdx[idx] || null : null;
            const alts = region === "ES" ? alternativesByIdx[idx] || [] : [];
            const vars =
              region === "ES" && liveItem?.asin ? variationsByAsin[liveItem.asin] || [] : [];

            return (
              <AmazonProductCard
                key={`${prod.name}-${idx}`}
                product={prod}
                index={idx}
                region={region}
                liveItem={liveItem}
                alternatives={alts}
                variations={vars}
              />
            );
          })}
        </div>
      ) : (
        /* Comparison Table Mode (Strict Hybrid Mode — zero hardcoded prices!) */
        <div className="space-y-3">
          <div className="overflow-x-auto rounded-[1.5rem] border border-[#100d0c]/14 bg-white shadow-sm">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead className="bg-[#100d0c] text-[#ece0d8]">
                <tr>
                  <th className="px-4 py-3.5 font-mono text-xs uppercase">Modelo</th>
                  <th className="px-4 py-3.5 font-mono text-xs uppercase">Ideal para</th>
                  <th className="px-4 py-3.5 font-mono text-xs uppercase">Especificaciones</th>
                  <th className="px-4 py-3.5 font-mono text-xs uppercase">
                    {region === "ES" ? "Disponibilidad Amazon.es" : "Amazon USA / Latam"}
                  </th>
                  <th className="px-4 py-3.5 font-mono text-xs uppercase">Oferta</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#100d0c]/10">
                {products.map((prod, idx) => {
                  const liveItem = region === "ES" ? liveByProductIdx[idx] || null : null;
                  const imgUrl =
                    region === "ES"
                      ? liveItem?.image_medium_url || liveItem?.image_large_url || null
                      : null;
                  const showLivePrice = Boolean(
                    region === "ES" && liveItem?.price_display && !liveItem.is_out_of_stock
                  );

                  return (
                    <tr
                      key={`${prod.name}-${idx}`}
                      className="transition-colors hover:bg-[#f6eee9]/65"
                    >
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          {imgUrl && (
                            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#100d0c]/10 bg-white p-1.5">
                              <img
                                src={imgUrl}
                                alt={prod.name}
                                loading="lazy"
                                className="max-h-full max-w-full object-contain"
                              />
                            </div>
                          )}
                          <div>
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#100d0c] px-1.5 font-mono text-[10px] font-bold text-[#ece0d8]">
                                #{idx + 1}
                              </span>
                              {prod.badge && (
                                <span className="rounded-full bg-[#c8101a]/12 px-2 py-0.5 font-mono text-[10px] font-bold text-[#c8101a]">
                                  {prod.badge}
                                </span>
                              )}
                            </div>
                            <p className="mt-1 font-black text-[#100d0c]">{prod.name}</p>
                          </div>
                        </div>
                      </td>

                      <td className="px-4 py-4 text-xs font-semibold text-[#7a4a00]">
                        {prod.bestFor}
                      </td>

                      <td className="px-4 py-4">
                        <div className="flex flex-wrap gap-1">
                          {(prod.keySpecs || []).slice(0, 3).map((spec) => (
                            <span
                              key={spec}
                              className="rounded-lg bg-[#f6eee9] px-2 py-0.5 font-mono text-[11px] font-bold text-[#100d0c]"
                            >
                              {spec}
                            </span>
                          ))}
                        </div>
                      </td>

                      <td className="px-4 py-4">
                        {showLivePrice && liveItem ? (
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-baseline gap-1.5">
                              <span className="font-mono text-base font-black text-[#100d0c]">
                                {liveItem.price_display}
                              </span>
                              {liveItem.list_price_display &&
                                liveItem.list_price_display !== liveItem.price_display && (
                                  <span className="font-mono text-xs text-[#100d0c]/45 line-through">
                                    {liveItem.list_price_display}
                                  </span>
                                )}
                              {typeof liveItem.savings_percentage === "number" &&
                                liveItem.savings_percentage > 0 && (
                                  <span className="rounded-full bg-emerald-600 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                                    -{liveItem.savings_percentage}%
                                  </span>
                                )}
                            </div>
                            {liveItem.in_stock && (
                              <span className="inline-block rounded-full bg-emerald-100 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-800">
                                ✓ En stock
                              </span>
                            )}
                          </div>
                        ) : region === "ES" && liveItem?.is_out_of_stock ? (
                          <span className="inline-block rounded-full bg-amber-100 px-2.5 py-1 font-mono text-[11px] font-bold text-amber-900">
                            Temporalmente sin stock
                          </span>
                        ) : (
                          <span className="text-xs font-semibold text-[#100d0c]/60">
                            Ver disponibilidad actual
                          </span>
                        )}
                      </td>

                      <td className="px-4 py-4">
                        <AmazonButton
                          queryES={prod.queryES}
                          queryUS={prod.queryUS}
                          asinES={liveItem?.asin || prod.asinES}
                          asinUS={prod.asinUS}
                          hrefOverride={liveItem?.detail_page_url}
                          regionOverride={region}
                          compact
                          label="Ver oferta"
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {latestFetchedAt && (
            <p className="text-right text-[11px] font-semibold text-[#100d0c]/60">
              Precios y disponibilidad de Amazon.es actualizados a fecha de {latestFetchedAt}{" "}
              (sujeto a cambios).
            </p>
          )}
        </div>
      )}
    </div>
  );
}
