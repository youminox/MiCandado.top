"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  buildAmazonAffiliateUrl,
  detectUserAmazonRegion,
  REGION_EVENT,
  type AmazonRegion,
} from "@/lib/amazon";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

export interface ChatRecommendedProduct {
  name: string;
  badge?: string;
  spec?: string;
  asin?: string | null;
  url?: string | null;
  query_es?: string;
  query_us?: string;
  image_url?: string | null;
  price_display?: string | null;
  list_price_display?: string | null;
  savings_percentage?: number | null;
  in_stock?: boolean | null;
  is_out_of_stock?: boolean;
  live?: boolean;
  region?: "ES" | "US";
  fetched_at?: string | null;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  recommended_products?: ChatRecommendedProduct[];
}

const DEFAULT_WELCOME =
  "¡Hola! Soy el asesor técnico de MiCandado.top. Dime qué quieres proteger (vivienda, persiana, bicicleta, moto, maleta TSA o taquilla), el grosor de arco que entra y tu presupuesto, y te recomiendo modelos reales en Amazon con medidas exactas.";

const INITIAL_SUGGESTIONS = [
  "¿Qué candado anticizalla recomiendas para una persiana comercial o trastero?",
  "¿Kryptonite Evolution Series 4 o ABUS Granit XPlus 540 para bicicleta urbana?",
  "¿Qué grosor de arco sirve para taquillas de gimnasio y cuál para maletas TSA?",
];

function ChatProductCard({
  product,
  region,
  sessionId,
  visitorId,
}: {
  product: ChatRecommendedProduct;
  region: AmazonRegion;
  sessionId: string | null;
  visitorId: string;
}) {
  const [imgErr, setImgErr] = useState(false);

  const isEsLive = region === "ES" && product.live === true;
  const showPrice = Boolean(
    isEsLive && product.price_display && !product.is_out_of_stock
  );

  const href =
    region === "ES" && product.url && product.url.includes("amazon.es")
      ? product.url
      : region === "US" && product.url && product.url.includes("amazon.com")
        ? product.url
        : buildAmazonAffiliateUrl(
            {
              queryES: product.query_es || product.name,
              queryUS: product.query_us || product.query_es || product.name,
              asinES: region === "ES" && product.asin ? product.asin : undefined,
            },
            region
          );

  const handleTrackClick = () => {
    try {
      const payload = JSON.stringify({
        action: "track_click",
        session_id: sessionId,
        visitor_id: visitorId,
        category: "chat_amazon_card",
        article_slug:
          (typeof window !== "undefined" &&
            window.location.pathname.replace(/^\/+|\/+$/g, "")) ||
          "home",
        article_title: product.name,
        target_url: href,
        page_url: typeof window !== "undefined" ? window.location.href : "",
      });

      if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
        navigator.sendBeacon(
          CHAT_ENDPOINT,
          new Blob([payload], { type: "application/json" })
        );
      } else {
        fetch(CHAT_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: payload,
          keepalive: true,
        }).catch(() => {});
      }
    } catch {
      // non-blocking
    }
  };

  return (
    <div className="rounded-xl border border-[#100d0c]/14 bg-[#f8f3f0] p-2.5 shadow-sm">
      <div className="flex items-start gap-2.5">
        {isEsLive && product.image_url && !imgErr && (
          <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#100d0c]/10 bg-white p-1">
            <img
              src={product.image_url}
              alt={product.name}
              loading="lazy"
              onError={() => setImgErr(true)}
              className="max-h-full max-w-full object-contain"
            />
          </div>
        )}

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1">
            {product.badge && (
              <span className="rounded-full bg-[#c8101a]/14 px-2 py-0.5 font-mono text-[9px] font-bold uppercase text-[#c8101a]">
                {product.badge}
              </span>
            )}
            {showPrice && product.in_stock && (
              <span className="rounded-full bg-emerald-100 px-1.5 py-0.5 font-mono text-[9px] font-bold text-emerald-800">
                ✓ En stock
              </span>
            )}
            {isEsLive && product.is_out_of_stock && (
              <span className="rounded-full bg-amber-100 px-1.5 py-0.5 font-mono text-[9px] font-bold text-amber-900">
                Sin stock temporal
              </span>
            )}
          </div>

          <p className="mt-1 line-clamp-2 text-xs font-black leading-snug text-[#100d0c]">
            {product.name}
          </p>

          {product.spec && (
            <p className="mt-0.5 line-clamp-1 font-mono text-[10px] font-semibold text-[#7a4a00]">
              {product.spec}
            </p>
          )}

          {/* Strict Hybrid Mode: ONLY render EUR live price when ES & live === true & price_display */}
          {showPrice && (
            <div className="mt-1 flex flex-wrap items-baseline gap-1.5">
              <span className="font-mono text-sm font-black text-[#100d0c]">
                {product.price_display}
              </span>
              {product.list_price_display &&
                product.list_price_display !== product.price_display && (
                  <span className="font-mono text-[10px] text-[#100d0c]/45 line-through">
                    {product.list_price_display}
                  </span>
                )}
              {typeof product.savings_percentage === "number" &&
                product.savings_percentage > 0 && (
                  <span className="rounded-full bg-emerald-600 px-1.5 py-0.5 font-mono text-[9px] font-bold text-white">
                    -{product.savings_percentage}%
                  </span>
                )}
            </div>
          )}
        </div>
      </div>

      <a
        href={href}
        target="_blank"
        rel="nofollow sponsored noopener noreferrer"
        data-skip-global-track="1"
        onClick={handleTrackClick}
        className="mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#c8101a] px-3 py-1.5 text-[11px] font-black text-white transition-colors hover:bg-[#a90c15]"
      >
        <span>
          {region === "ES" ? "Ver en Amazon España" : "Ver en Amazon USA / Latam"}
        </span>
        <span aria-hidden="true">↗</span>
      </a>
    </div>
  );
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [region, setRegion] = useState<AmazonRegion>("ES");
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: DEFAULT_WELCOME },
  ]);
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState<string>("micandado-visitor");
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegion = (e: Event) => {
      const custom = e as CustomEvent<AmazonRegion>;
      if (custom.detail === "ES" || custom.detail === "US") setRegion(custom.detail);
    };
    window.addEventListener(REGION_EVENT, onRegion);

    try {
      let vid = localStorage.getItem("micandado_visitor_id");
      if (!vid) {
        vid = `mcd-${Math.random().toString(36).slice(2, 10)}`;
        localStorage.setItem("micandado_visitor_id", vid);
      }
      setVisitorId(vid);
    } catch {
      // ignore
    }

    fetch(CHAT_ENDPOINT)
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok && d?.config?.welcome_message) {
          setMessages([{ role: "assistant", content: d.config.welcome_message }]);
        }
      })
      .catch(() => {});

    const onOpenEvent = (ev: Event) => {
      const custom = ev as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom?.detail?.prompt) setInput(custom.detail.prompt);
    };
    window.addEventListener(OPEN_CHAT_EVENT, onOpenEvent);
    return () => {
      window.removeEventListener(OPEN_CHAT_EVENT, onOpenEvent);
      window.removeEventListener(REGION_EVENT, onRegion);
    };
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

    setMessages((prev) => [...prev, { role: "user", content: clean }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorId,
          session_id: sessionId,
          page_url: window.location.href,
          region,
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.ok) {
        if (data.session_id) setSessionId(data.session_id);
        const recProducts = Array.isArray(data.recommended_products)
          ? (data.recommended_products as ChatRecommendedProduct[])
          : [];
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: data.reply,
            recommended_products: recProducts,
          },
        ]);
        if (Array.isArray(data.suggested_options) && data.suggested_options.length > 0) {
          setSuggestions(data.suggested_options);
        }
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "No pude responder en este instante. Prueba de nuevo en unos segundos o usa nuestro Selector Interactivo en MiCandado.top/selector-de-candado/.",
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Error temporal de conexión. Mientras tanto, encuentra tu candado exacto por medidas y presupuesto en MiCandado.top/selector-de-candado/.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex h-14 items-center gap-2.5 rounded-full bg-[#100d0c] px-5 text-sm font-black text-[#ece0d8] shadow-2xl ring-2 ring-[#c8101a] transition-transform duration-300 hover:scale-105 hover:bg-[#c8101a] hover:text-white"
          aria-label="Abrir asesor de candados en línea"
        >
          <span className="inline-block h-2.5 w-2.5 animate-pulse rounded-full bg-[#c8101a]" />
          <span>Asesor MiCandado IA</span>
        </button>
      ) : (
        <div className="flex h-[560px] w-[min(92vw,410px)] flex-col overflow-hidden rounded-[1.75rem] border border-[#100d0c]/20 bg-[#ece0d8] shadow-2xl">
          <div className="flex items-center justify-between bg-[#100d0c] px-5 py-4 text-[#ece0d8]">
            <div>
              <p className="text-sm font-black tracking-tight text-white">
                Asesor Técnico · MiCandado.top
              </p>
              <p className="text-[11px] text-[#ece0d8]/70">
                Candados, medidas de arco, CEN/SRA ·{" "}
                {region === "ES" ? "🇪🇸 Amazon ES" : "🌎 Amazon US"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-sm font-bold text-white hover:bg-[#c8101a]"
              aria-label="Cerrar chat"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${
                  m.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-4 py-2.5 leading-relaxed whitespace-pre-wrap ${
                    m.role === "user"
                      ? "bg-[#c8101a] text-white"
                      : "border border-[#100d0c]/10 bg-white text-[#100d0c]"
                  }`}
                >
                  {m.content}
                </div>

                {m.role === "assistant" &&
                  m.recommended_products &&
                  m.recommended_products.length > 0 && (
                    <div className="mt-2 w-full max-w-[92%] space-y-2">
                      {m.recommended_products.map((prod, pIdx) => (
                        <ChatProductCard
                          key={`${prod.name}-${pIdx}`}
                          product={prod}
                          region={region}
                          sessionId={sessionId}
                          visitorId={visitorId}
                        />
                      ))}
                      {region === "ES" &&
                        m.recommended_products.some(
                          (p) => p.live && p.price_display && !p.is_out_of_stock
                        ) && (
                          <p className="px-1 text-[10px] font-semibold text-[#100d0c]/55">
                            Precios y disponibilidad en Amazon.es sujetos a cambios.
                          </p>
                        )}
                    </div>
                  )}
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl border border-[#100d0c]/10 bg-white px-4 py-2 text-xs font-bold text-[#100d0c]/60">
                  Consultando fichas técnicas y disponibilidad en Amazon...
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {suggestions.length > 0 && messages.length <= 2 && (
            <div className="flex flex-wrap gap-1.5 border-t border-[#100d0c]/10 bg-[#f6eee9] px-3 py-2">
              {suggestions.slice(0, 2).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => sendMessage(s)}
                  className="rounded-full border border-[#100d0c]/15 bg-white px-3 py-1 text-left text-[11px] font-bold text-[#100d0c] transition-colors hover:border-[#c8101a] hover:text-[#c8101a]"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[#100d0c]/12 bg-white p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Pregunta sobre candados, medidas o marcas..."
              className="flex-1 rounded-full border border-[#100d0c]/20 bg-[#f8f3f0] px-4 py-2.5 text-sm font-semibold text-[#100d0c] placeholder:text-[#100d0c]/45 focus:border-[#c8101a] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="inline-flex h-10 items-center justify-center rounded-full bg-[#c8101a] px-4 text-xs font-black text-white transition-colors hover:bg-[#a90c15] disabled:opacity-45"
            >
              Enviar
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
