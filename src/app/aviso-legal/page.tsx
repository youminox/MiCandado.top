import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Aviso Legal y Contacto`,
  description: `Datos legales del titular, domicilio y contacto directo de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/aviso-legal/` },
};

export default function AvisoLegalPage() {
  return (
    <section className="pb-24 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl">
        <div className="space-y-6 rounded-[2rem] border border-[#100d0c]/12 bg-white p-5 shadow-sm sm:p-10 break-words">
        <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
          Identificación del Titular
        </span>
        <h1 className="text-3xl font-black tracking-[-0.04em] text-[#100d0c] sm:text-5xl">
          Aviso Legal y Contacto
        </h1>
        <ul className="space-y-2 rounded-2xl bg-[#f6eee9] p-6 text-sm text-[#100d0c]">
          <li>
            <strong>Dominio web:</strong> {SITE_DOMAIN} ({SITE_URL})
          </li>
          <li>
            <strong>Propietario legal:</strong>{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-black text-[#c8101a] underline">
              {LEGAL_OWNER.name}
            </Link>
          </li>
          <li>
            <strong>Domicilio:</strong> {LEGAL_OWNER.address}
          </li>
          <li>
            <strong>Correo electrónico de contacto:</strong>{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#c8101a] underline">
              {LEGAL_OWNER.email}
            </a>
          </li>
        </ul>
        <p className="text-[15px] leading-relaxed text-[#100d0c]/85">
          Para cualquier consulta legal, corrección técnica, solicitud de privacidad o comunicación
          editorial relacionada con {SITE_DOMAIN}, puedes escribir directamente a{" "}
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
