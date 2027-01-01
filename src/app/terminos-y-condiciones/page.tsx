import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Términos y Condiciones de Uso`,
  description: `Condiciones de uso, propiedad intelectual y limitación de responsabilidad de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/terminos-y-condiciones/` },
};

export default function TerminosPage() {
  return (
    <section className="pb-24 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl">
        <div className="space-y-6 rounded-[2rem] border border-[#100d0c]/12 bg-white p-5 shadow-sm sm:p-10 break-words">
        <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#7a4a00]">
          Condiciones de Uso
        </span>
        <h1 className="text-3xl font-black tracking-[-0.04em] text-[#100d0c] sm:text-5xl">
          Términos y Condiciones de {SITE_DOMAIN}
        </h1>
        <p className="text-[16px] leading-relaxed text-[#100d0c]/85">
          El acceso y uso de <strong>{SITE_DOMAIN}</strong>, propiedad de{" "}
          <Link href="/carlos-eden-lingan-borja/" className="font-bold text-[#c8101a] underline">
            {LEGAL_OWNER.name}
          </Link>{" "}
          ({LEGAL_OWNER.address} ·{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="underline">
            {LEGAL_OWNER.email}
          </a>
          ), implica la aceptación de los presentes términos.
        </p>

        <h2 className="text-xl font-black text-[#100d0c]">1. Carácter informativo del contenido</h2>
        <p className="text-[15px] leading-relaxed text-[#100d0c]/85">
          Las guías técnicas, recomendaciones del Selector Interactivo de Candados y comparativas de
          {SITE_DOMAIN} tienen finalidad estrictamente informativa. Ningún sistema de cierre físico
          garantiza invulnerabilidad absoluta frente a robos; verifica siempre las dimensiones reales
          de tu cerradura, persiana, disco de freno o taquilla y las exigencias específicas de tu
          compañía aseguradora antes de comprar.
        </p>

        <h2 className="text-xl font-black text-[#100d0c]">2. Compras en plataformas de terceros</h2>
        <p className="text-[15px] leading-relaxed text-[#100d0c]/85">
          {SITE_DOMAIN} no vende productos directamente ni gestiona cobros, envíos o devoluciones.
          Toda transacción se realiza directamente en Amazon (amazon.es / amazon.com) bajo sus
          condiciones de venta, garantías y políticas de devolución.
        </p>

        <h2 className="text-xl font-black text-[#100d0c]">3. Propiedad intelectual</h2>
        <p className="text-[15px] leading-relaxed text-[#100d0c]/85">
          Todos los textos, herramientas interactivas, tablas editoriales y diseños originales de{" "}
          {SITE_DOMAIN} pertenecen a {LEGAL_OWNER.name}. Las marcas mencionadas (Master Lock, ABUS,
          Yale, Kryptonite, IFAM, Lince, Urban Security, Artago, OnGuard, Hiplok, Forge, etc.)
          pertenecen a sus respectivos titulares y se citan únicamente con fines descriptivos y
          comparativos.
        </p>
      </div>
      </div>
    </section>
  );
}
