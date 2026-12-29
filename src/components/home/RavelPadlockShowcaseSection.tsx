"use client";

import { useEffect, useRef } from "react";
import { scrollToSelector } from "@/lib/chat-constants";

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

export default function RavelPadlockShowcaseSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const visual1Ref = useRef<HTMLDivElement | null>(null);
  const visual2Ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const path = pathRef.current;
    const svg = svgRef.current;
    if (!section || !path || !svg) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let totalLen = 0;
    let secTop = 0;
    let secHeight = 1;
    let rafId = 0;

    function buildThread() {
      if (!section || !path || !svg || !visual1Ref.current || !visual2Ref.current) return;
      const rect = section.getBoundingClientRect();
      const W = rect.width;
      const H = rect.height;
      secTop = rect.top + window.scrollY;
      secHeight = Math.max(1, H);

      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      const strokeW = Math.max(5, W * 0.0065);
      path.setAttribute("stroke-width", strokeW.toFixed(2));

      const isMobile = W <= 760;
      const startX = isMobile ? W - 9 : W - 26;

      const r1 = visual1Ref.current.getBoundingClientRect();
      const r2 = visual2Ref.current.getBoundingClientRect();
      const p1 = { x: r1.left - rect.left + r1.width / 2, y: r1.top - rect.top + r1.height / 2 };
      const p2 = { x: r2.left - rect.left + r2.width / 2, y: r2.top - rect.top + r2.height / 2 };

      const pts: { x: number; y: number }[] = isMobile
        ? [
            { x: startX, y: 0 },
            p1,
            { x: startX, y: p1.y + (p2.y - p1.y) * 0.45 },
            p2,
            { x: startX, y: H },
          ]
        : [
            { x: startX, y: 0 },
            p1,
            p2,
            { x: W * 0.5, y: H },
          ];

      let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1];
        const b = pts[i];
        const m = (b.y - a.y) * 0.55;
        d += ` C ${a.x.toFixed(1)} ${(a.y + m).toFixed(1)}, ${b.x.toFixed(1)} ${(b.y - m).toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
      }

      path.setAttribute("d", d);
      totalLen = path.getTotalLength();
      path.style.strokeDasharray = `${totalLen}`;
      if (reducedMotion) {
        path.style.strokeDashoffset = "0";
      } else {
        updateDash();
      }
    }

    function updateDash() {
      if (!path || totalLen <= 0) return;
      if (reducedMotion) {
        path.style.strokeDashoffset = "0";
        return;
      }
      const prog = clamp((window.scrollY + window.innerHeight * 0.72 - secTop) / secHeight, 0, 1);
      path.style.strokeDashoffset = `${(totalLen * (1 - prog)).toFixed(1)}`;
    }

    function onScroll() {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateDash);
    }

    buildThread();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", buildThread, { passive: true });
    window.addEventListener("load", buildThread, { passive: true });
    document.fonts?.ready.then(buildThread).catch(() => {});

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", buildThread);
      window.removeEventListener("load", buildThread);
    };
  }, []);

  return (
    <section id="sistemas" ref={sectionRef}>
      {/* Self-drawing Continuous Crimson Steel Cable Thread */}
      <svg id="yarn" ref={svgRef} aria-hidden="true">
        <path
          ref={pathRef}
          fill="none"
          stroke="#c8101a"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="sistemas-inner">
        <h2 className="ravel-h" style={{ fontSize: "clamp(46px, 8.6vw, 160px)" }}>
          Dos blindajes.
          <br />
          Un mismo rigor.
        </h2>

        {/* Row 1: Acero al Boro y Dos Ruedas */}
        <article id="acorazados" className="row">
          <div ref={visual1Ref} className="row-visual">
            <svg
              viewBox="0 0 600 600"
              width="1000"
              height="1000"
              className="h-auto w-full max-w-[520px] drop-shadow-[0_24px_38px_rgba(16,13,12,0.18)]"
              role="img"
              aria-label="Ilustración técnica de candado acorazado de acero al boro con doble cierre de bolas y cilindro de discos antibumping"
            >
              <rect
                x="44"
                y="64"
                width="512"
                height="472"
                rx="36"
                fill="#f7efe8"
                stroke="#100d0c"
                strokeWidth="5"
              />
              {/* Technical blueprint grid */}
              <line x1="90" y1="470" x2="510" y2="470" stroke="#100d0c" strokeWidth="2.5" strokeDasharray="10 10" strokeOpacity="0.22" />
              <circle cx="300" cy="310" r="188" fill="none" stroke="#0a2a9c" strokeWidth="2" strokeDasharray="8 12" strokeOpacity="0.25" />

              {/* Heavy Armored Padlock */}
              <g transform="translate(300 315)">
                {/* Boron-Carbide Octagonal Shackle */}
                <path
                  d="M-74 -48 V-126 A74 74 0 0 1 74 -126 V-48"
                  fill="none"
                  stroke="#0a2a9c"
                  strokeWidth="30"
                  strokeLinecap="round"
                />
                <path
                  d="M-74 -48 V-126 A74 74 0 0 1 74 -126 V-48"
                  fill="none"
                  stroke="#ece0d8"
                  strokeWidth="5"
                  strokeOpacity="0.45"
                  strokeLinecap="round"
                />
                {/* Armored Shroud Shoulders */}
                <path
                  d="M-112 -58 L-86 -94 H-54 V-48 H54 V-94 H86 L112 -58 Z"
                  fill="#100d0c"
                />
                {/* Main Hardened Steel Body */}
                <rect x="-112" y="-58" width="224" height="176" rx="26" fill="#100d0c" />
                <rect x="-94" y="-38" width="188" height="136" rx="18" fill="#1d1816" stroke="#ece0d8" strokeWidth="2" strokeOpacity="0.16" />
                {/* Crimson Steel Band */}
                <rect x="-112" y="18" width="224" height="24" fill="#c8101a" />
                {/* Double Ball Bearing Indicators */}
                <circle cx="-74" cy="-24" r="10" fill="#ece0d8" />
                <circle cx="74" cy="-24" r="10" fill="#ece0d8" />
                {/* Disc-Detainer Keyway */}
                <circle cx="0" cy="68" r="28" fill="#ece0d8" />
                <circle cx="0" cy="68" r="18" fill="#100d0c" />
                <rect x="-4.5" y="54" width="9" height="28" rx="3" fill="#c8101a" />
              </g>
            </svg>
          </div>

          <div className="row-copy">
            <h3>Acero al Boro y Dos Ruedas.</h3>
            <p>
              Arcos octogonales de carburo de boro, cuerpos monoblock anticizalla, discos
              inoxidables y U-Locks con certificación Sold Secure Gold/Diamond y SRA para trasteros,
              persianas comerciales, bicicletas y motocicletas: ABUS Granit, Kryptonite New York,
              Master Lock Excell e IFAM.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => scrollToSelector({ purpose: "bicicleta" })}
                className="btn"
              >
                Configurar blindaje
              </button>
              <a href="/categoria/candados-alta-seguridad-exteriores/" className="more">
                Ver alta seguridad
              </a>
            </div>
          </div>
        </article>

        {/* Row 2: Biometría, Combinación y Viaje TSA */}
        <article id="inteligentes" className="row">
          <div className="row-alt-visual row-visual md:order-2" ref={visual2Ref}>
            <svg
              viewBox="0 0 600 600"
              width="1000"
              height="1000"
              className="h-auto w-full max-w-[520px] drop-shadow-[0_24px_38px_rgba(16,13,12,0.18)]"
              role="img"
              aria-label="Ilustración técnica de candado inteligente biométrico con lector de huella capacitivo 360 grados y dial TSA de combinación"
            >
              <rect
                x="44"
                y="64"
                width="512"
                height="472"
                rx="36"
                fill="#100d0c"
                stroke="#100d0c"
                strokeWidth="5"
              />
              {/* Precision Biometric Signal Rings */}
              <circle cx="300" cy="340" r="182" fill="none" stroke="#7a4a00" strokeWidth="2.5" strokeDasharray="8 10" strokeOpacity="0.55" />

              {/* Biometric + Combination Precision Padlock */}
              <g transform="translate(300 315)">
                {/* Stainless Steel Shackle */}
                <path
                  d="M-66 -46 V-128 A66 66 0 0 1 66 -128 V-46"
                  fill="none"
                  stroke="#ece0d8"
                  strokeWidth="24"
                  strokeLinecap="round"
                />
                {/* Anodized Body */}
                <rect x="-102" y="-50" width="204" height="174" rx="34" fill="#ece0d8" />
                <rect x="-86" y="-34" width="172" height="142" rx="24" fill="#1d1816" />

                {/* Capacitive Fingerprint Sensor */}
                <circle cx="0" cy="24" r="46" fill="#100d0c" stroke="#c8101a" strokeWidth="5" />
                <path d="M-22 34 A24 24 0 1 1 22 34" fill="none" stroke="#ece0d8" strokeWidth="3.5" strokeLinecap="round" />
                <path d="M-14 34 A15 15 0 1 1 14 34" fill="none" stroke="#c8101a" strokeWidth="3.5" strokeLinecap="round" />
                <path d="M-6 34 A7 7 0 1 1 6 34" fill="none" stroke="#ece0d8" strokeWidth="3.5" strokeLinecap="round" />

                {/* Brass/Ochre 4-Digit Status Strip */}
                <rect x="-62" y="80" width="124" height="18" rx="9" fill="#7a4a00" />
                <circle cx="-36" cy="89" r="3.5" fill="#ece0d8" />
                <circle cx="-12" cy="89" r="3.5" fill="#ece0d8" />
                <circle cx="12" cy="89" r="3.5" fill="#ece0d8" />
                <circle cx="36" cy="89" r="3.5" fill="#c8101a" />
              </g>
            </svg>
          </div>

          <div
            className="row-alt-copy row-copy md:order-1"
            style={{ paddingLeft: "clamp(0px, 5vw, 90px)" }}
          >
            <h3>Biometría, Taquilla y Viaje TSA.</h3>
            <p>
              Sensores de huella IP66 que abren en 0,5 segundos, candados Bluetooth para compartir
              acceso sin copias físicas, combinaciones de 4 dígitos para casilleros de gimnasio y
              cables homologados TSA para volar sin cremalleras rotas: ABUS Touch, Master Lock,
              eLinkSmart, Igloohome y Forge.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => scrollToSelector({ purpose: "maleta" })}
                className="btn"
              >
                Elegir sin llaves
              </button>
              <a href="/categoria/candados-inteligentes-biometricos/" className="more">
                Explorar inteligentes
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
