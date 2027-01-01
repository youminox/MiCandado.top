"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import AmazonButton from "@/components/AmazonButton";
import {
  detectUserAmazonRegion,
  REGION_EVENT,
  type AmazonRegion,
} from "@/lib/amazon";
import {
  fetchAmazonAlternatives,
  fetchAmazonCreatorsBundle,
  formatAmazonFetchedAt,
  type AmazonLiveItem,
} from "@/lib/amazon-creators-client";

interface FlagshipPadlock {
  id: string;
  name: string;
  brand: string;
  badge: string;
  bestFor: string;
  shackleSpec: string;
  certification: string;
  summary: string;
  queryES: string;
  queryUS: string;
  articleSlug: string;
}

const FLAGSHIP_PADLOCKS: FlagshipPadlock[] = [
  {
    id: "master-lock-m1eurdlf",
    name: "Master Lock Excell M1EURDLF",
    brand: "Master Lock",
    badge: "Superventas Exterior",
    bestFor: "Trasteros, verjas y puertas de jardín",
    shackleSpec: "Arco 8 mm · Carburo de boro",
    certification: "Nivel 8 · Doble bloqueo de bolas",
    summary:
      "Cuerpo de acero laminado con arco octogonal un 50% más duro frente al corte que el acero templado convencional.",
    queryES: "Master Lock Excell M1EURDLF candado",
    queryUS: "Master Lock Magnum M1XDLF padlock",
    articleSlug: "master-lock-excell-m1eurdlf-analisis",
  },
  {
    id: "abus-granit-37-55",
    name: "ABUS Granit 37/55",
    brand: "ABUS",
    badge: "Máxima Seguridad CEN 4",
    bestFor: "Persianas comerciales, naves y portones",
    shackleSpec: "Arco 11 mm · Acero cementado",
    certification: "UNE-EN 12320 CEN 4 · ABUS-Plus",
    summary:
      "Referencia alemana anticizalla con cilindro de discos antibumping, revestimiento Black Granit y tracción superior a 6 toneladas.",
    queryES: "ABUS Granit 37/55 candado alta seguridad",
    queryUS: "ABUS Granit 37/55 high security padlock",
    articleSlug: "abus-granit-37-55",
  },
  {
    id: "kryptonite-evolution-4",
    name: "Kryptonite Evolution Series 4",
    brand: "Kryptonite",
    badge: "Bicicleta y E-Bike Urbana",
    bestFor: "Bicicletas urbanas y zonas de riesgo medio-alto",
    shackleSpec: "Acero manganeso 10–14 mm",
    certification: "Sold Secure Gold · Doble cerrojo",
    summary:
      "Construcción endurecida frente a palancas y cizallas manuales con cilindro de disco de alta seguridad y llave LED.",
    queryES: "Kryptonite Evolution Series 4",
    queryUS: "Kryptonite Evolution Series 4 bike lock",
    articleSlug: "kryptonite-evolution-series-4",
  },
  {
    id: "master-lock-4688eurd",
    name: "Master Lock 4688EURD TSA",
    brand: "Master Lock",
    badge: "Viaje y Maletas TSA",
    bestFor: "Equipaje facturado, mochilas y cremalleras",
    shackleSpec: "Cable acero flexible 3 mm",
    certification: "Homologación Travel Sentry TSA",
    summary:
      "Combinación reiniciable de 3 dígitos con cable trenzado adaptable a cremalleras estrechas sin riesgo de rotura en aduanas.",
    queryES: "Master Lock 4688EURD candado TSA",
    queryUS: "Master Lock 4688D TSA luggage lock",
    articleSlug: "master-lock-4688eurd-tsa-analisis",
  },
];

function PadlockEmblem({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-1.5 text-[#100d0c]/35">
      <svg
        viewBox="0 0 64 64"
        width="48"
        height="48"
        fill="none"
        aria-hidden="true"
        className="text-[#100d0c]/40"
      >
        <path
          d="M20 28V20a12 12 0 1 1 24 0v8"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <rect
          x="13"
          y="28"
          width="38"
          height="28"
          rx="8"
          fill="#100d0c"
          fillOpacity="0.08"
          stroke="currentColor"
          strokeWidth="4"
        />
        <circle cx="32" cy="40" r="4" fill="#c8101a" />
        <path d="M32 44v6" stroke="#c8101a" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#100d0c]/45">
        {label}
      </span>
    </div>
  );
}

export default function AmazonHomeShowcase({
  publishedSlugs = [],
}: {
  publishedSlugs?: string[];
}) {
  const [region, setRegion] = useState<AmazonRegion>("ES");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [liveMap, setLiveMap] = useState<Record<string, AmazonLiveItem | null>>({});
  const [altMap, setAltMap] = useState<Record<string, AmazonLiveItem[]>>({});
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const publishedSet = useMemo(() => new Set(publishedSlugs), [publishedSlugs]);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegion = (e: Event) => {
      const custom = e as CustomEvent<AmazonRegion>;
      if (custom.detail === "ES" || custom.detail === "US") setRegion(custom.detail);
    };
    window.addEventListener(REGION_EVENT, onRegion);
    return () => window.removeEventListener(REGION_EVENT, onRegion);
  }, []);

  useEffect(() => {
    if (region !== "ES") return;
    let cancelled = false;

    async function loadFlagships() {
      const bundle = await fetchAmazonCreatorsBundle({
        searchQueries: FLAGSHIP_PADLOCKS.map((p) => p.queryES),
      });
      if (cancelled || !bundle.live) return;

      const nextLive: Record<string, AmazonLiveItem | null> = {};
      const nextAlts: Record<string, AmazonLiveItem[]> = {};
      const oosTasks: Promise<void>[] = [];

      for (const item of FLAGSHIP_PADLOCKS) {
        const candidates = bundle.searches[item.queryES] || [];
        const matched =
          candidates.find((c) => c.in_stock && !c.is_out_of_stock) ||
          candidates[0] ||
          null;
        nextLive[item.id] = matched;

        if (matched?.is_out_of_stock) {
          const fromCandidates = candidates.filter(
            (c) => c.in_stock && !c.is_out_of_stock && c.asin !== matched.asin
          );
          if (fromCandidates.length > 0) {
            nextAlts[item.id] = fromCandidates.slice(0, 2);
          } else {
            oosTasks.push(
              fetchAmazonAlternatives(item.queryES, matched.asin).then((alts) => {
                if (alts.length > 0) nextAlts[item.id] = alts.slice(0, 2);
              })
            );
          }
        }
      }

      if (oosTasks.length > 0) await Promise.all(oosTasks);

      if (!cancelled) {
        setLiveMap(nextLive);
        setAltMap(nextAlts);
      }
    }

    loadFlagships();
    return () => {
      cancelled = true;
    };
  }, [region]);

  const latestFetchedAt = useMemo(() => {
    if (region !== "ES") return null;
    for (const item of Object.values(liveMap)) {
      if (item?.price_display && !item.is_out_of_stock && item.fetched_at) {
        return formatAmazonFetchedAt(item.fetched_at);
      }
    }
    return null;
  }, [region, liveMap]);

  return (
    <section
      id="vitrina-amazon"
      className="scroll-mt-24 border-t border-[#100d0c]/10 bg-[#f6eee9] py-16 sm:py-24"
    >
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <span className="inline-flex rounded-full bg-[#c8101a]/12 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#c8101a]">
              Vitrina Amazon en Vivo · 4 Candados Estrella
            </span>
            <h2 className="text-3xl font-black leading-[0.98] tracking-[-0.04em] text-[#100d0c] sm:text-5xl">
              Referencias reales recomendadas por categoría.
            </h2>
            <p className="text-sm leading-relaxed text-[#100d0c]/75 sm:text-base">
              Modelos verificados por diámetro de arco, certificación y disponibilidad en{" "}
              {region === "ES" ? "Amazon España (EUR)" : "Amazon USA y Latinoamérica (USD)"}.
            </p>
          </div>

          <div className="inline-flex rounded-full border border-[#100d0c]/15 bg-white p-1 text-xs font-bold shadow-sm">
            <button
              type="button"
              onClick={() => setViewMode("cards")}
              className={`rounded-full px-4 py-1.5 transition-colors ${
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
              className={`rounded-full px-4 py-1.5 transition-colors ${
                viewMode === "table"
                  ? "bg-[#100d0c] text-white"
                  : "text-[#100d0c]/75 hover:text-[#100d0c]"
              }`}
            >
              Tabla Comparativa
            </button>
          </div>
        </div>

        {viewMode === "cards" ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FLAGSHIP_PADLOCKS.map((lock) => {
              const live = region === "ES" ? liveMap[lock.id] || null : null;
              const imgUrl =
                region === "ES" && !failedImages[lock.id]
                  ? live?.image_large_url || live?.image_medium_url || null
                  : null;
              const showLivePrice = Boolean(
                region === "ES" && live?.price_display && !live.is_out_of_stock
              );
              const alts = region === "ES" ? altMap[lock.id] || [] : [];

              return (
                <article
                  key={lock.id}
                  data-reveal=""
                  className="flex flex-col justify-between rounded-[1.75rem] border border-[#100d0c]/14 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c8101a] hover:shadow-xl"
                >
                  <div>
                    {/* White-framed HD Product Photo or Crisp Technical Padlock Fallback */}
                    <div className="flex h-40 w-full items-center justify-center overflow-hidden rounded-2xl border border-[#100d0c]/10 bg-white p-4">
                      {imgUrl ? (
                        <img
                          src={imgUrl}
                          alt={live?.title || lock.name}
                          loading="lazy"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [lock.id]: true }))
                          }
                          className="max-h-full max-w-full object-contain"
                        />
                      ) : (
                        <PadlockEmblem label={lock.brand} />
                      )}
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-1.5">
                      <span className="rounded-full bg-[#c8101a]/12 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#c8101a]">
                        {lock.badge}
                      </span>
                      {showLivePrice && live?.in_stock && (
                        <span className="rounded-full bg-emerald-100 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-800">
                          ✓ En stock
                        </span>
                      )}
                      {region === "ES" && live?.is_out_of_stock && (
                        <span className="rounded-full bg-amber-100 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-900">
                          Sin stock temporal
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2.5 text-lg font-black leading-snug text-[#100d0c]">
                      {lock.name}
                    </h3>
                    <p className="mt-1 text-xs font-bold text-[#7a4a00]">{lock.bestFor}</p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      <span className="rounded-lg bg-[#f6eee9] px-2 py-1 font-mono text-[10px] font-bold text-[#100d0c]">
                        {lock.shackleSpec}
                      </span>
                      <span className="rounded-lg bg-[#0a2a9c]/8 px-2 py-1 font-mono text-[10px] font-bold text-[#0a2a9c]">
                        {lock.certification}
                      </span>
                    </div>

                    <p className="mt-3 text-xs leading-relaxed text-[#100d0c]/78">
                      {lock.summary}
                    </p>

                    {/* Strict Hybrid Mode: EUR live price ONLY when region === ES & live price_display */}
                    {showLivePrice && live && (
                      <div className="mt-4 flex flex-wrap items-baseline gap-2">
                        <span className="font-mono text-xl font-black text-[#100d0c]">
                          {live.price_display}
                        </span>
                        {live.list_price_display &&
                          live.list_price_display !== live.price_display && (
                            <span className="font-mono text-xs text-[#100d0c]/45 line-through">
                              {live.list_price_display}
                            </span>
                          )}
                        {typeof live.savings_percentage === "number" &&
                          live.savings_percentage > 0 && (
                            <span className="rounded-full bg-emerald-600 px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                              -{live.savings_percentage}%
                            </span>
                          )}
                      </div>
                    )}

                    {/* Amber out-of-stock alternatives */}
                    {region === "ES" && live?.is_out_of_stock && alts.length > 0 && (
                      <div className="mt-3 rounded-xl border border-amber-400/50 bg-amber-50 p-2.5 text-[11px]">
                        <p className="font-bold text-amber-950">Alternativa en stock:</p>
                        <a
                          href={
                            alts[0].detail_page_url ||
                            `https://www.amazon.es/dp/${alts[0].asin}?tag=charlielingan-21`
                          }
                          target="_blank"
                          rel="nofollow sponsored noopener noreferrer"
                          className="mt-1 block font-bold text-[#c8101a] underline"
                        >
                          {alts[0].title || alts[0].asin}{" "}
                          {alts[0].price_display ? `(${alts[0].price_display})` : ""} ↗
                        </a>
                      </div>
                    )}
                  </div>

                  <div className="mt-5 space-y-2.5 border-t border-[#100d0c]/10 pt-4">
                    <AmazonButton
                      queryES={lock.queryES}
                      queryUS={lock.queryUS}
                      asinES={live?.asin}
                      hrefOverride={live?.detail_page_url}
                      regionOverride={region}
                      compact
                      className="w-full"
                      label={
                        region === "ES"
                          ? showLivePrice
                            ? "Ver en Amazon.es"
                            : "Ver precio en Amazon España"
                          : "Ver en Amazon USA / Latam"
                      }
                    />
                    {publishedSet.has(lock.articleSlug) && (
                      <Link
                        href={`/${lock.articleSlug}/`}
                        className="block text-center text-xs font-black text-[#100d0c]/75 underline decoration-[#c8101a] underline-offset-4 hover:text-[#c8101a]"
                      >
                        Leer ficha técnica completa →
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-8 overflow-x-auto rounded-[1.5rem] border border-[#100d0c]/14 bg-white shadow-sm">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead className="bg-[#100d0c] text-[#ece0d8]">
                <tr>
                  <th className="px-4 py-3.5 font-mono text-xs uppercase">Candado</th>
                  <th className="px-4 py-3.5 font-mono text-xs uppercase">Uso Ideal</th>
                  <th className="px-4 py-3.5 font-mono text-xs uppercase">Arco / Norma</th>
                  <th className="px-4 py-3.5 font-mono text-xs uppercase">
                    {region === "ES" ? "Estado Amazon.es" : "Amazon USA / Latam"}
                  </th>
                  <th className="px-4 py-3.5 font-mono text-xs uppercase">Enlace</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#100d0c]/10">
                {FLAGSHIP_PADLOCKS.map((lock) => {
                  const live = region === "ES" ? liveMap[lock.id] || null : null;
                  const imgUrl =
                    region === "ES" && !failedImages[lock.id]
                      ? live?.image_medium_url || live?.image_large_url || null
                      : null;
                  const showLivePrice = Boolean(
                    region === "ES" && live?.price_display && !live.is_out_of_stock
                  );
                  return (
                    <tr key={lock.id} className="hover:bg-[#f6eee9]/65">
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          {imgUrl && (
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#100d0c]/10 bg-white p-1">
                              <img
                                src={imgUrl}
                                alt={lock.name}
                                loading="lazy"
                                className="max-h-full max-w-full object-contain"
                              />
                            </div>
                          )}
                          <div>
                            <span className="rounded-full bg-[#c8101a]/12 px-2 py-0.5 font-mono text-[10px] font-bold text-[#c8101a]">
                              {lock.badge}
                            </span>
                            <p className="mt-1 font-black text-[#100d0c]">{lock.name}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-xs font-semibold text-[#7a4a00]">
                        {lock.bestFor}
                      </td>
                      <td className="px-4 py-4 font-mono text-xs text-[#100d0c]/80">
                        <div>{lock.shackleSpec}</div>
                        <div className="text-[11px] font-bold text-[#0a2a9c]">
                          {lock.certification}
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        {showLivePrice && live ? (
                          <div className="space-y-1">
                            <div className="flex items-baseline gap-1.5">
                              <span className="font-mono text-base font-black text-[#100d0c]">
                                {live.price_display}
                              </span>
                              {live.list_price_display &&
                                live.list_price_display !== live.price_display && (
                                  <span className="font-mono text-xs text-[#100d0c]/45 line-through">
                                    {live.list_price_display}
                                  </span>
                                )}
                              {typeof live.savings_percentage === "number" &&
                                live.savings_percentage > 0 && (
                                  <span className="rounded-full bg-emerald-600 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                                    -{live.savings_percentage}%
                                  </span>
                                )}
                            </div>
                            {live.in_stock && (
                              <span className="inline-block rounded-full bg-emerald-100 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-800">
                                ✓ En stock
                              </span>
                            )}
                          </div>
                        ) : region === "ES" && live?.is_out_of_stock ? (
                          <span className="rounded-full bg-amber-100 px-2.5 py-1 font-mono text-[11px] font-bold text-amber-900">
                            Temporalmente sin stock
                          </span>
                        ) : (
                          <span className="text-xs font-semibold text-[#100d0c]/60">
                            Consultar precio actual
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-4">
                        <AmazonButton
                          queryES={lock.queryES}
                          queryUS={lock.queryUS}
                          asinES={live?.asin}
                          hrefOverride={live?.detail_page_url}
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
        )}

        {latestFetchedAt && (
          <p className="mt-4 text-right text-[11px] font-semibold text-[#100d0c]/60">
            Precios y disponibilidad de Amazon.es actualizados a fecha de {latestFetchedAt} (sujeto
            a cambios).
          </p>
        )}
      </div>
    </section>
  );
}
