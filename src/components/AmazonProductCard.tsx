"use client";

import { useEffect, useState } from "react";
import AmazonButton from "@/components/AmazonButton";
import {
  detectUserAmazonRegion,
  REGION_EVENT,
  type AmazonRegion,
} from "@/lib/amazon";
import {
  formatAmazonFetchedAt,
  type AmazonLiveItem,
  type AmazonLiveVariation,
} from "@/lib/amazon-creators-client";
import type { ArticleProduct } from "@/lib/types";

interface AmazonProductCardProps {
  product: ArticleProduct;
  index: number;
  region?: AmazonRegion;
  liveItem?: AmazonLiveItem | null;
  alternatives?: AmazonLiveItem[];
  variations?: AmazonLiveVariation[];
}

export default function AmazonProductCard({
  product,
  index,
  region: regionProp,
  liveItem,
  alternatives = [],
  variations = [],
}: AmazonProductCardProps) {
  const [detectedRegion, setDetectedRegion] = useState<AmazonRegion>("ES");
  const [selectedVarAsin, setSelectedVarAsin] = useState<string | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setDetectedRegion(detectUserAmazonRegion());
    const onRegion = (e: Event) => {
      const custom = e as CustomEvent<AmazonRegion>;
      if (custom.detail === "ES" || custom.detail === "US") setDetectedRegion(custom.detail);
    };
    window.addEventListener(REGION_EVENT, onRegion);
    return () => window.removeEventListener(REGION_EVENT, onRegion);
  }, []);

  const region = regionProp ?? detectedRegion;
  const isEsLive = region === "ES" && Boolean(liveItem);

  const selectedVariation =
    isEsLive && selectedVarAsin && variations.length > 1
      ? variations.find((v) => v.asin === selectedVarAsin) || null
      : null;

  const activeImageUrl = isEsLive
    ? selectedVariation?.image_url ||
      liveItem?.image_large_url ||
      liveItem?.image_medium_url ||
      null
    : null;

  useEffect(() => {
    setImgFailed(false);
  }, [activeImageUrl]);

  const activePriceDisplay = isEsLive
    ? selectedVariation?.price_display ?? liveItem?.price_display ?? null
    : null;
  const activeListPriceDisplay = isEsLive
    ? selectedVariation?.list_price_display ?? liveItem?.list_price_display ?? null
    : null;
  const activeSavingsPct = isEsLive
    ? selectedVariation?.savings_percentage ?? liveItem?.savings_percentage ?? null
    : null;
  const activeInStock = isEsLive
    ? selectedVariation
      ? selectedVariation.in_stock
      : Boolean(liveItem?.in_stock)
    : false;
  const activeOutOfStock = isEsLive
    ? selectedVariation
      ? selectedVariation.is_out_of_stock
      : Boolean(liveItem?.is_out_of_stock)
    : false;
  const activeDetailUrl = isEsLive
    ? selectedVariation?.detail_page_url || liveItem?.detail_page_url || null
    : null;

  const showLivePrice = Boolean(isEsLive && activePriceDisplay && !activeOutOfStock);
  const formattedFetchedAt = showLivePrice
    ? formatAmazonFetchedAt(liveItem?.fetched_at)
    : null;

  const inStockAlternatives = isEsLive
    ? alternatives
        .filter((a) => a.in_stock && !a.is_out_of_stock && a.asin !== liveItem?.asin)
        .slice(0, 3)
    : [];

  return (
    <div
      data-reveal=""
      className="rounded-[1.75rem] border border-[#100d0c]/14 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-xl sm:p-8"
    >
      <div className="flex flex-col gap-5 border-b border-[#100d0c]/10 pb-5 sm:flex-row sm:items-start sm:justify-between">
        {/* Optional Live HD Amazon Photo in crisp white frame */}
        {activeImageUrl && !imgFailed && (
          <div className="flex h-32 w-full shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#100d0c]/10 bg-white p-3 shadow-inner sm:h-36 sm:w-36">
            <img
              src={activeImageUrl}
              alt={liveItem?.title || product.name}
              loading="lazy"
              onError={() => setImgFailed(true)}
              className="max-h-full max-w-full object-contain"
            />
          </div>
        )}

        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-[#100d0c] px-2.5 font-mono text-xs font-bold text-[#ece0d8]">
              #{index + 1}
            </span>
            {product.badge && (
              <span className="rounded-full bg-[#c8101a]/12 px-3 py-0.5 font-mono text-[11px] font-bold uppercase text-[#c8101a]">
                {product.badge}
              </span>
            )}
            {showLivePrice && activeInStock && (
              <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-800">
                ✓ En stock
              </span>
            )}
            {isEsLive && activeOutOfStock && (
              <span className="rounded-full bg-amber-100 px-2.5 py-0.5 font-mono text-[11px] font-bold text-amber-900">
                Temporalmente sin stock
              </span>
            )}
          </div>

          <h3 className="text-2xl font-black tracking-tight text-[#100d0c] sm:text-3xl">
            {product.name}
          </h3>
          <p className="text-sm font-bold text-[#7a4a00]">Ideal para: {product.bestFor}</p>

          {/* Strict Hybrid Mode: ONLY render EUR live price when region === ES and live price_display is present */}
          {showLivePrice && (
            <div className="flex flex-wrap items-baseline gap-2.5 pt-1">
              <span className="text-2xl font-black tracking-tight text-[#100d0c]">
                {activePriceDisplay}
              </span>
              {activeListPriceDisplay && activeListPriceDisplay !== activePriceDisplay && (
                <span className="text-sm font-semibold text-[#100d0c]/45 line-through">
                  {activeListPriceDisplay}
                </span>
              )}
              {typeof activeSavingsPct === "number" && activeSavingsPct > 0 && (
                <span className="rounded-full bg-emerald-600 px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                  -{activeSavingsPct}%
                </span>
              )}
            </div>
          )}
        </div>

        <div className="shrink-0">
          <AmazonButton
            queryES={product.queryES}
            queryUS={product.queryUS}
            asinES={selectedVariation?.asin || liveItem?.asin || product.asinES}
            asinUS={product.asinUS}
            hrefOverride={activeDetailUrl}
            regionOverride={region}
            label={
              region === "ES"
                ? activeOutOfStock
                  ? "Ver disponibilidad en Amazon"
                  : showLivePrice
                    ? "Comprar en Amazon.es"
                    : "Ver precio en Amazon España"
                : "Ver precio en Amazon USA / Latam"
            }
          />
        </div>
      </div>

      {/* Interactive GetVariations Selector (ES Live when variations.length > 1) */}
      {isEsLive && variations.length > 1 && (
        <div className="mt-4 rounded-2xl border border-[#100d0c]/10 bg-[#f8f3f0] p-4">
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#100d0c]/70">
            Opciones y tamaños disponibles en Amazon España:
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {variations.map((v) => {
              const isSelected = (selectedVariation?.asin || liveItem?.asin) === v.asin;
              return (
                <button
                  key={v.asin}
                  type="button"
                  onClick={() => setSelectedVarAsin(v.asin)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition-all ${
                    isSelected
                      ? "border-[#c8101a] bg-[#100d0c] text-white shadow-sm"
                      : "border-[#100d0c]/15 bg-white text-[#100d0c] hover:border-[#c8101a]"
                  }`}
                >
                  <span>{v.label}</span>
                  {v.price_display && !v.is_out_of_stock && (
                    <span
                      className={`font-mono text-[11px] ${
                        isSelected ? "text-[#ffb4b8]" : "text-[#0a2a9c]"
                      }`}
                    >
                      {v.price_display}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Out of stock Amber Alert + Automatic In-Stock Alternatives via SearchItems */}
      {isEsLive && activeOutOfStock && (
        <div className="mt-4 rounded-2xl border border-amber-400/50 bg-amber-50 p-4">
          <p className="text-sm font-black text-amber-950">
            ⚠️ Temporalmente sin stock en Amazon España
          </p>
          <p className="mt-1 text-xs text-amber-900/85">
            Este modelo concreto figura sin disponibilidad inmediata ahora mismo.
            {inStockAlternatives.length > 0
              ? " Aquí tienes alternativas verificadas en stock en Amazon.es:"
              : " Puedes revisar vendedores alternativos o variantes en Amazon.es."}
          </p>

          {inStockAlternatives.length > 0 && (
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {inStockAlternatives.map((alt) => (
                <a
                  key={alt.asin}
                  href={alt.detail_page_url || `https://www.amazon.es/dp/${alt.asin}?tag=charlielingan-21`}
                  target="_blank"
                  rel="nofollow sponsored noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-amber-900/15 bg-white p-2.5 transition-colors hover:border-[#c8101a]"
                >
                  {(alt.image_medium_url || alt.image_large_url) && (
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white p-1">
                      <img
                        src={alt.image_medium_url || alt.image_large_url || ""}
                        alt={alt.title || "Alternativa en stock"}
                        loading="lazy"
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 text-xs font-bold text-[#100d0c]">
                      {alt.title || `Alternativa ${alt.asin}`}
                    </p>
                    <div className="mt-1 flex items-center gap-1.5">
                      {alt.price_display && (
                        <span className="font-mono text-xs font-black text-[#100d0c]">
                          {alt.price_display}
                        </span>
                      )}
                      <span className="rounded bg-emerald-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-800">
                        ✓ En stock
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      )}

      {product.keySpecs && product.keySpecs.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-2">
          {product.keySpecs.map((spec) => (
            <span
              key={spec}
              className="rounded-xl border border-[#100d0c]/12 bg-[#f6eee9] px-3 py-1.5 font-mono text-xs font-bold text-[#100d0c]"
            >
              {spec}
            </span>
          ))}
        </div>
      )}

      <p className="mt-5 text-[16px] leading-relaxed text-[#100d0c]/85">{product.analysis}</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-emerald-900/15 bg-emerald-50/70 p-4">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-900">
            Puntos fuertes
          </p>
          <ul className="mt-2.5 space-y-1.5 text-sm text-[#100d0c]/85">
            {(product.pros || []).map((pro) => (
              <li key={pro} className="flex items-start gap-2">
                <span className="font-black text-emerald-700">+</span>
                <span>{pro}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-rose-900/15 bg-rose-50/60 p-4">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-rose-900">
            Aspectos a mejorar
          </p>
          <ul className="mt-2.5 space-y-1.5 text-sm text-[#100d0c]/85">
            {(product.cons || []).map((con) => (
              <li key={con} className="flex items-start gap-2">
                <span className="font-black text-[#c8101a]">−</span>
                <span>{con}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#100d0c]/10 pt-4">
        <span className="text-xs font-semibold text-[#100d0c]/60">
          {formattedFetchedAt
            ? `Precio y disponibilidad a fecha de ${formattedFetchedAt} en Amazon.es (sujeto a cambios).`
            : region === "ES"
              ? "Consulta el precio y stock actualizado directamente en Amazon España."
              : "Consulta el precio y disponibilidad actual en Amazon USA / Latinoamérica."}
        </span>
        <AmazonButton
          queryES={product.queryES}
          queryUS={product.queryUS}
          asinES={selectedVariation?.asin || liveItem?.asin || product.asinES}
          asinUS={product.asinUS}
          hrefOverride={activeDetailUrl}
          regionOverride={region}
          compact
          label="Consultar oferta actual"
        />
      </div>
    </div>
  );
}
