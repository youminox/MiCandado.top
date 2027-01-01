import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Aviso de Afiliados de Amazon`,
  description: `Divulgación transparente del Programa de Afiliados de Amazon en ${SITE_DOMAIN}, propiedad de ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/aviso-afiliados-amazon/` },
};

export default function AvisoAfiliadosPage() {
  return (
    <section className="pb-24 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl">
        <div className="space-y-6 rounded-[2rem] border border-[#100d0c]/12 bg-white p-5 shadow-sm sm:p-10 break-words">
        <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
          Cumplimiento Amazon Associates
        </span>
        <h1 className="text-3xl font-black tracking-[-0.04em] text-[#100d0c] sm:text-5xl">
          Aviso de Afiliados de Amazon
        </h1>
        <p className="text-[16px] leading-relaxed text-[#100d0c]/85">
          <strong>En calidad de Afiliado de Amazon, {SITE_DOMAIN} obtiene ingresos por las compras adscritas que cumplen los requisitos aplicables.</strong>
        </p>
        <p className="text-[16px] leading-relaxed text-[#100d0c]/85">
          Este sitio web, propiedad de{" "}
          <Link href="/carlos-eden-lingan-borja/" className="font-bold text-[#c8101a] underline">
            {LEGAL_OWNER.name}
          </Link>{" "}
          (domiciliado en {LEGAL_OWNER.address}, correo{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="underline">
            {LEGAL_OWNER.email}
          </a>
          ), participa en el Programa de Afiliados de Amazon EU (España) y Amazon Services LLC
          (Estados Unidos y Latinoamérica), programas de publicidad para afiliados diseñados para
          ofrecer a sitios web un modo de obtener comisiones por publicidad al enlazar hacia{" "}
          <code>amazon.es</code> y <code>amazon.com</code>.
        </p>
        <p className="text-[16px] leading-relaxed text-[#100d0c]/85">
          Hacer clic en nuestros enlaces hacia Amazon y realizar una compra <strong>no supone ningún coste adicional</strong>{" "}
          para ti: el precio es exactamente el mismo que si accedieras directamente a Amazon. Los
          precios y la disponibilidad mostrados en nuestras comparativas son orientativos y pueden
          cambiar en cualquier momento; el precio vigente y definitivo será siempre el indicado en
          la página oficial de Amazon en el momento de la compra.
        </p>
      </div>
      </div>
    </section>
  );
}
