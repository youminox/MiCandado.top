import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center py-32">
      <div className="wrap max-w-xl text-center">
        <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
          Error 404
        </span>
        <h1 className="mt-3 text-4xl font-black tracking-[-0.04em] text-[#100d0c] sm:text-6xl">
          Página no encontrada.
        </h1>
        <p className="mt-4 text-base text-[#100d0c]/75">
          El enlace que buscas no existe o ha cambiado de ubicación. Puedes volver al inicio o usar
          nuestro Selector Interactivo de Candados.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link href="/" className="btn">
            Volver a MiCandado.top
          </Link>
          <Link href="/selector-de-candado/" className="more">
            Abrir Selector
          </Link>
        </div>
      </div>
    </section>
  );
}
