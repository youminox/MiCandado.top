import type { Metadata } from "next";
import Link from "next/link";
import PadlockInteractiveSelector from "@/components/PadlockInteractiveSelector";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Selector Interactivo de Candados por Uso, Medidas y Presupuesto`,
  description:
    "Encuentra en 20 segundos el candado exacto para vivienda, persiana comercial, bicicleta, motocicleta, maleta TSA o taquilla según diámetro de arco en mm, clima y presupuesto.",
  alternates: { canonical: `${SITE_URL}/selector-de-candado/` },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: `${SITE_URL}/selector-de-candado/`,
    title: `Selector Interactivo de Candados | ${SITE_DOMAIN}`,
    description:
      "Filtra por uso real, diámetro de arco en mm, exposición climática y presupuesto para evitar errores de compra en Amazon.",
  },
};

export default function SelectorDeCandadoPage() {
  const publishedSlugs = getPublishedArticleIndex().map((a) => a.slug);

  return (
    <section className="pb-24 pt-28 sm:pt-32">
      <div className="wrap space-y-10">
        <nav
          aria-label="Migas de pan"
          className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#100d0c]/65"
        >
          <Link href="/" className="hover:text-[#c8101a]">
            Inicio
          </Link>
          <span>/</span>
          <span className="text-[#100d0c]">Selector Interactivo de Candados</span>
        </nav>

        <header className="rounded-[2.25rem] border border-[#100d0c]/12 bg-[#100d0c] p-7 text-[#ece0d8] sm:p-11">
          <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
            Herramienta Técnica Gratuita
          </span>
          <h1 className="mt-4 text-3xl font-black tracking-[-0.045em] text-white sm:text-5xl">
            Selector Interactivo de Candados
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#ece0d8]/82">
            Evita comprar un candado cuyo arco no entra en tu taquilla o que cede ante una cizalla
            de mano. Selecciona tu caso de uso, diámetro máximo en milímetros, entorno climático y
            presupuesto para obtener un diagnóstico instantáneo con modelos reales de Amazon.
          </p>
        </header>

        <PadlockInteractiveSelector publishedSlugs={publishedSlugs} />
      </div>
    </section>
  );
}
