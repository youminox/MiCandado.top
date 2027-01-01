import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Política de Privacidad`,
  description: `Política de privacidad, cookies, Google AdSense, Amazon Afiliados y chat en línea de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/politica-de-privacidad/` },
};

export default function PoliticaPrivacidadPage() {
  return (
    <section className="pb-24 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl">
        <div className="space-y-6 rounded-[2rem] border border-[#100d0c]/12 bg-white p-5 shadow-sm sm:p-10 break-words">
        <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0a2a9c]">
          Protección de Datos y Cookies
        </span>
        <h1 className="text-3xl font-black tracking-[-0.04em] text-[#100d0c] sm:text-5xl">
          Política de Privacidad de {SITE_DOMAIN}
        </h1>
        <p className="text-[16px] leading-relaxed text-[#100d0c]/85">
          El titular y responsable del tratamiento de los datos recogidos a través de{" "}
          <strong>{SITE_DOMAIN}</strong> es{" "}
          <Link href="/carlos-eden-lingan-borja/" className="font-bold text-[#c8101a] underline">
            {LEGAL_OWNER.name}
          </Link>
          , domiciliado en <strong>{LEGAL_OWNER.address}</strong>, con correo electrónico de
          contacto{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>

        <h2 className="text-xl font-black text-[#100d0c]">1. Datos recogidos y finalidad</h2>
        <p className="text-[15px] leading-relaxed text-[#100d0c]/85">
          La navegación por {SITE_DOMAIN} no requiere registro previo. Únicamente almacenamos: (a)
          la preferencia local de tienda Amazon (España o USA/Latam) en el almacenamiento local del
          navegador, (b) las consultas voluntarias que envíes mediante el chat técnico en línea con
          el fin de responder tus dudas sobre candados, y (c) métricas anónimas agregadas de clics
          salientes para medir qué guías resultan más útiles.
        </p>

        <h2 className="text-xl font-black text-[#100d0c]">2. Google AdSense y enlaces de Amazon</h2>
        <p className="text-[15px] leading-relaxed text-[#100d0c]/85">
          Este sitio utiliza Google AdSense para mostrar anuncios y participa en el Programa de
          Afiliados de Amazon. Google y sus socios pueden usar cookies para mostrar anuncios basados
          en visitas anteriores a este u otros sitios web. Puedes gestionar tus preferencias de
          publicidad personalizada desde la configuración de anuncios de Google.
        </p>

        <h2 className="text-xl font-black text-[#100d0c]">3. Derechos del usuario</h2>
        <p className="text-[15px] leading-relaxed text-[#100d0c]/85">
          Puedes solicitar en cualquier momento acceso, rectificación o eliminación de cualquier
          consulta enviada escribiendo directamente a{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#c8101a] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
      </div>
      </div>
    </section>
  );
}
