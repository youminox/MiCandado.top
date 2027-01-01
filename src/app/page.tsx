import type { Metadata } from "next";
import Link from "next/link";
import {
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticlesWithImages,
  getPublishedArticleIndex,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";
import RavelPadlockScrollFilm from "@/components/home/RavelPadlockScrollFilm";
import RavelPadlockShowcaseSection from "@/components/home/RavelPadlockShowcaseSection";
import AmazonHomeShowcase from "@/components/home/AmazonHomeShowcase";
import PadlockInteractiveSelector from "@/components/PadlockInteractiveSelector";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `${SITE_DOMAIN} — Candados, Selector Interactivo y Comparativas Amazon`,
  description:
    "Plataforma en español especializada en candados y sistemas de protección para viviendas, negocios, bicicletas, motocicletas, maletas y casilleros. Selector interactivo y comparativas de Master Lock, ABUS, Yale y Kryptonite en Amazon.",
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: `${SITE_URL}/`,
    title: `${SITE_DOMAIN} — Candados y Sistemas Antirrobo: Selector y Comparativas`,
    description:
      "Encuentra el candado exacto según finalidad, diámetro de arco en mm, material y presupuesto. Guías técnicas y modelos verificados en Amazon España y USA/Latam.",
  },
};

const HOME_FAQS = [
  {
    q: "¿Cómo saber qué grosor de arco (en mm) necesito antes de comprar un candado?",
    a: "Mide el diámetro interior del ojal o eslabón donde pasará el candado: las cremalleras de maleta solo admiten 3–4 mm (cable TSA), las taquillas de gimnasio y escuelas suelen aceptar 6–7 mm, los portacandados de trastero 8–10 mm y las bicicletas o persianas comerciales exigen 11–16 mm.",
  },
  {
    q: "¿Qué diferencia hay entre acero endurecido, acero al boro y latón macizo?",
    a: "El latón macizo resiste muy bien la corrosión diaria en interiores y exteriores moderados, pero cede ante cizallas grandes. El acero endurecido y especialmente el carburo de boro (usado en Master Lock Excell y ABUS Granit) multiplican hasta un 50% la dureza al corte.",
  },
  {
    q: "¿Qué certificaciones garantizan que un candado resiste robos reales?",
    a: "En candados de vivienda y negocio busca la norma europea UNE-EN 12320 (Grados CEN 3 a 6). Para bicicletas y e-bikes prioriza Sold Secure Gold o Diamond (y modelos antiamoladora como Hiplok DX1000). Para motocicletas, la homologación francesa SRA o ART 4/5 estrellas.",
  },
  {
    q: "¿Cuándo conviene un candado homologado TSA para viajar en avión?",
    a: "Siempre que factures equipaje hacia EE. UU., Canadá o aeropuertos internacionales con controles Travel Sentry: permite que aduanas abra tu maleta con su llave maestra oficial sin cortar el candado ni destrozar las cremalleras.",
  },
];

export default function HomePage() {
  const published = getPublishedArticleIndex();
  const featuredWithPhotos = getFeaturedTransactionalArticlesWithImages(20);
  const featuredInfos = getFeaturedInformationalArticles(8);
  const publishedSlugs = published.map((a) => a.slug);

  const countByCluster = new Map<string, number>();
  for (const a of published) {
    countByCluster.set(a.cluster, (countByCluster.get(a.cluster) || 0) + 1);
  }

  const homeSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        alternateName: SITE_DOMAIN,
        inLanguage: "es",
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        founder: {
          "@type": "Person",
          name: LEGAL_OWNER.name,
          alternateName: LEGAL_OWNER.shortName,
          url: `${SITE_URL}/carlos-eden-lingan-borja/`,
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
      />

      {/* 1. Ravel-Style Pinned Scroll-Scrubbed Padlock Security Film (700svh) + Fixed Security Dial Rail */}
      <RavelPadlockScrollFilm />

      {/* 2. Ravel-Style Dual Showcase Section with Self-Drawing Crimson Steel Cable */}
      <RavelPadlockShowcaseSection />

      {/* 3. Interactive Padlock Selector */}
      <section
        id="selector"
        className="scroll-mt-24 border-t border-[#100d0c]/10 bg-[#ece0d8] py-16 sm:py-24"
      >
        <div className="wrap">
          <PadlockInteractiveSelector publishedSlugs={publishedSlugs} />
        </div>
      </section>

      {/* 3b. Live Amazon ES Showcase (Strict Hybrid Mode, 4 Flagship Models) */}
      <AmazonHomeShowcase publishedSlugs={publishedSlugs} />

      {/* 4. Featured Transactional Visual Gallery (Strictly ONLY the 20 WebP < 100 KB articles) */}
      {featuredWithPhotos.length > 0 && (
        <section
          id="analisis-visuales"
          className="scroll-mt-24 border-t border-[#100d0c]/12 bg-[#100d0c] py-20 text-[#ece0d8] sm:py-28"
        >
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-3xl space-y-3">
                <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                  Comparativas y Modelos Estrella · {featuredWithPhotos.length} Rankings con Foto Real
                </span>
                <h2 className="text-4xl font-black leading-[0.95] tracking-[-0.045em] text-white sm:text-6xl">
                  Los mejores candados analizados en Amazon.
                </h2>
                <p className="text-base leading-relaxed text-[#ece0d8]/80">
                  Selección editorial con tablas técnicas de diámetro de arco, certificaciones CEN,
                  Sold Secure y SRA, pruebas de resistencia climática y enlaces actualizados a
                  Amazon España y USA/Latinoamérica.
                </p>
              </div>
              <Link
                href="/guias/"
                className="more text-white hover:text-[#ff9da2]"
              >
                Ver todo el catálogo activo ({published.length})
              </Link>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredWithPhotos.map((item) => (
                <Link
                  key={item.slug}
                  href={`/${item.slug}/`}
                  data-reveal=""
                  className="group flex flex-col overflow-hidden rounded-[1.5rem] border border-white/12 bg-[#1a1614] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#c8101a] hover:shadow-2xl"
                >
                  <div className="aspect-[3/2] w-full overflow-hidden bg-[#26201d]">
                    <img
                      src={item.image!}
                      alt={item.imageAlt || item.title}
                      width={item.imageWidth || 840}
                      height={item.imageHeight || 560}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-[#c8101a]/25 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#ffb4b8]">
                          {item.transactionalSubtype
                            ? SUBTYPE_LABELS[item.transactionalSubtype]
                            : "Ranking"}
                        </span>
                        <span className="font-mono text-[10px] text-[#ece0d8]/55">
                          {item.readTime}
                        </span>
                      </div>
                      <h3 className="mt-3 text-lg font-black leading-snug text-white group-hover:text-[#ff9da2]">
                        {item.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#ece0d8]/72">
                        {item.metaDescription}
                      </p>
                    </div>
                    <p className="mt-4 font-mono text-xs font-bold text-[#c8101a] group-hover:text-white">
                      Ver comparativa →
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. 8 Thematic Security Silos / Categories */}
      <section className="border-t border-[#100d0c]/10 bg-[#ece0d8] py-20 sm:py-24">
        <div className="wrap">
          <div className="max-w-3xl space-y-3">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0a2a9c]">
              Arquitectura Especializada · 8 Áreas de Seguridad
            </span>
            <h2 className="text-4xl font-black leading-[0.96] tracking-[-0.045em] text-[#100d0c] sm:text-5xl">
              Explora candados por finalidad y nivel de riesgo.
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CLUSTERS.map((cluster) => (
              <Link
                key={cluster.id}
                href={`/categoria/${cluster.id}/`}
                data-reveal=""
                className="group flex flex-col justify-between rounded-[1.75rem] border border-[#100d0c]/14 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c8101a] hover:shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-2xl">{cluster.icon}</span>
                    <span className="rounded-full bg-[#f6eee9] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#100d0c]/70">
                      {countByCluster.get(cluster.id) || 0} guías
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-black leading-tight text-[#100d0c] group-hover:text-[#c8101a]">
                    {cluster.name}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#100d0c]/75">
                    {cluster.description}
                  </p>
                </div>
                <p className="mt-5 font-mono text-xs font-bold text-[#c8101a]">
                  Abrir categoría →
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Trending Informational Guides (0 Images, Crisp Typographic Retention Cards) */}
      {featuredInfos.length > 0 && (
        <section className="border-t border-[#100d0c]/10 bg-[#f6eee9] py-20 sm:py-24">
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-3xl space-y-2">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#7a4a00]">
                  Tendencias de Búsqueda · Mantenimiento y Normativas
                </span>
                <h2 className="text-3xl font-black tracking-[-0.04em] text-[#100d0c] sm:text-5xl">
                  Guías prácticas para configurar, lubricar y elegir sin errores.
                </h2>
              </div>
              <Link href="/guias/" className="more">
                Explorar todas las guías
              </Link>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {featuredInfos.map((info) => (
                <Link
                  key={info.slug}
                  href={`/${info.slug}/`}
                  data-reveal=""
                  className="group flex flex-col justify-between rounded-[1.5rem] border border-[#100d0c]/12 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#0a2a9c] hover:shadow-lg"
                >
                  <div>
                    <span className="inline-flex rounded-full bg-[#0a2a9c]/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#0a2a9c]">
                      Guía Técnica · {info.readTime}
                    </span>
                    <h3 className="mt-3 text-lg font-black leading-snug text-[#100d0c] group-hover:text-[#0a2a9c]">
                      {info.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#100d0c]/75">
                      {info.metaDescription}
                    </p>
                  </div>
                  <p className="mt-4 text-xs font-black text-[#100d0c] group-hover:text-[#0a2a9c]">
                    Leer guía completa →
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. Home Quick FAQs + E-E-A-T Trust Strip */}
      <section className="border-t border-[#100d0c]/10 bg-[#ece0d8] py-20 sm:py-24">
        <div className="wrap max-w-4xl space-y-6">
          <div className="space-y-2 text-center">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
              Respuestas Claras antes de Comprar
            </span>
            <h2 className="text-3xl font-black tracking-[-0.04em] text-[#100d0c] sm:text-5xl">
              Preguntas frecuentes sobre candados y seguridad
            </h2>
          </div>

          <div className="space-y-3">
            {HOME_FAQS.map((f) => (
              <details
                key={f.q}
                className="group rounded-2xl border border-[#100d0c]/12 bg-white p-6 open:border-[#c8101a]/50"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-black text-[#100d0c] sm:text-lg">
                  <span>{f.q}</span>
                  <span className="text-2xl text-[#c8101a] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 border-t border-[#100d0c]/10 pt-3 text-sm leading-relaxed text-[#100d0c]/82 sm:text-base">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
