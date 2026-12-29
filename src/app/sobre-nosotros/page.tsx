import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Sobre Nosotros y Metodología Editorial`,
  description: `Conoce el equipo editorial de ${SITE_DOMAIN} y cómo investigamos, medimos y comparamos candados de alta seguridad, bicicletas, motos, viajes TSA y biométricos en Amazon.`,
  alternates: { canonical: `${SITE_URL}/sobre-nosotros/` },
};

export default function SobreNosotrosPage() {
  return (
    <section className="pb-24 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl space-y-8">
        <header className="rounded-[2.25rem] border border-[#100d0c]/12 bg-[#100d0c] p-8 text-[#ece0d8] sm:p-11">
          <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
            Metodología Editorial E-E-A-T
          </span>
          <h1 className="mt-4 text-3xl font-black tracking-[-0.045em] text-white sm:text-5xl">
            Cómo Investigamos y Evaluamos los Candados en {SITE_DOMAIN}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#ece0d8]/82">
            Publicación digital independiente propiedad de{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-bold text-white underline">
              {LEGAL_OWNER.name}
            </Link>{" "}
            ({LEGAL_OWNER.address}), dedicada exclusivamente a analizar sistemas de cierre físico y
            antirrobo disponibles en Amazon España y Amazon USA/Latinoamérica.
          </p>
        </header>

        <article className="space-y-6 rounded-[2rem] border border-[#100d0c]/12 bg-white p-7 shadow-sm sm:p-10">
          <h2 className="text-2xl font-black text-[#100d0c]">1. Verificación real de especificaciones mecánicas</h2>
          <p className="text-[16px] leading-relaxed text-[#100d0c]/85">
            No copiamos descripciones genéricas de tienda. En cada ficha comprobamos el diámetro real
            del arco en milímetros, el material exacto del grillete (acero endurecido, carburo de
            boro, acero inoxidable AISI 316 o compuesto antiamoladora), el tipo de cierre (doble bola
            de acero frente a lengüeta simple) y el cilindro interno (pines estándar frente a discos
            rotatorios tipo XPlus o ABUS-Plus).
          </p>

          <h2 className="text-2xl font-black text-[#100d0c]">2. Contraste con certificaciones oficiales independientes</h2>
          <p className="text-[16px] leading-relaxed text-[#100d0c]/85">
            Contrastamos los niveles propios de cada fabricante (Master Lock 1–10, ABUS 1–15/18,
            Kryptonite 1–10) frente a normas auditadas por laboratorios independientes: la norma
            europea <strong>UNE-EN 12320 (Grados CEN 1 a 6)</strong>, <strong>Sold Secure</strong>{" "}
            (Bronze, Silver, Gold y Diamond), homologación francesa <strong>SRA</strong>,{" "}
            <strong>ART</strong>, estanqueidad <strong>IP65/IP66/IP67</strong>, protocolo industrial{" "}
            <strong>OSHA LOTO</strong> y homologación aduanera <strong>Travel Sentry TSA</strong>.
          </p>

          <h2 className="text-2xl font-black text-[#100d0c]">3. Independencia comercial y transparencia</h2>
          <p className="text-[16px] leading-relaxed text-[#100d0c]/85">
            {SITE_DOMAIN} se financia mediante enlaces de afiliación en Amazon España y Amazon USA y
            publicidad de Google AdSense. Ningún fabricante paga por figurar en un ranking ni por
            modificar un punto débil señalado en nuestras reseñas. Para consultas editoriales puedes
            escribir a{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#c8101a] underline">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>
        </article>
      </div>
    </section>
  );
}
