import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedArticleIndex } from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Mapa del Sitio`,
  description: `Índice HTML completo de páginas principales, categorías de seguridad y artículos activos publicados en ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/mapa-del-sitio/` },
};

export default function MapaDelSitioPage() {
  const published = getPublishedArticleIndex();
  const byCluster = new Map<string, typeof published>();
  for (const c of CLUSTERS) byCluster.set(c.id, []);
  for (const a of published) {
    const arr = byCluster.get(a.cluster) || [];
    arr.push(a);
    byCluster.set(a.cluster, arr);
  }

  return (
    <section className="pb-24 pt-28 sm:pt-32">
      <div className="wrap max-w-5xl space-y-10">
        <header className="rounded-[2.25rem] border border-[#100d0c]/12 bg-[#100d0c] p-8 text-[#ece0d8] sm:p-11">
          <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
            Índice HTML Rastreable · {published.length} Artículos Activos
          </span>
          <h1 className="mt-4 text-3xl font-black tracking-[-0.045em] text-white sm:text-5xl">
            Mapa del Sitio de {SITE_DOMAIN}
          </h1>
          <p className="mt-3 max-w-3xl text-base text-[#ece0d8]/80">
            Acceso directo a todas las herramientas, páginas de transparencia editorial, categorías
            temáticas y guías activas de {SITE_DOMAIN}.
          </p>
        </header>

        <div className="rounded-[2rem] border border-[#100d0c]/12 bg-white p-7 shadow-sm">
          <h2 className="text-2xl font-black text-[#100d0c]">Páginas Principales y Legales</h2>
          <ul className="mt-4 grid gap-2.5 text-sm font-bold sm:grid-cols-2 lg:grid-cols-3">
            {[
              { href: "/", label: "Inicio — MiCandado.top" },
              { href: "/selector-de-candado/", label: "Selector Interactivo de Candados" },
              { href: "/guias/", label: "Archivo General de Guías" },
              { href: "/carlos-eden-lingan-borja/", label: "Propietario: CARLOS EDEN LINGAN BORJA" },
              { href: "/sobre-nosotros/", label: "Sobre Nosotros y Metodología" },
              { href: "/aviso-afiliados-amazon/", label: "Aviso de Afiliados de Amazon" },
              { href: "/politica-de-privacidad/", label: "Política de Privacidad" },
              { href: "/terminos-y-condiciones/", label: "Términos y Condiciones" },
              { href: "/aviso-legal/", label: "Aviso Legal y Contacto" },
            ].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-[#100d0c] underline decoration-[#c8101a]/40 underline-offset-4 hover:text-[#c8101a]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-6">
          {CLUSTERS.map((cluster) => {
            const list = byCluster.get(cluster.id) || [];
            return (
              <section
                key={cluster.id}
                className="rounded-[2rem] border border-[#100d0c]/12 bg-white p-7 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#100d0c]/10 pb-3">
                  <h2 className="text-xl font-black text-[#100d0c] sm:text-2xl">
                    <Link href={`/categoria/${cluster.id}/`} className="hover:text-[#c8101a]">
                      {cluster.icon} {cluster.name}
                    </Link>
                  </h2>
                  <span className="rounded-full bg-[#f6eee9] px-3 py-1 font-mono text-xs font-bold text-[#100d0c]/70">
                    {list.length} activas
                  </span>
                </div>
                <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                  {list.map((art) => (
                    <li key={art.slug}>
                      <Link
                        href={`/${art.slug}/`}
                        className="text-[#100d0c]/85 hover:text-[#c8101a] hover:underline"
                      >
                        {art.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </div>
    </section>
  );
}
