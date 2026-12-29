import type { Metadata } from "next";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Todas las Guías y Comparativas de Candados`,
  description: `Explora todas las comparativas de modelos en Amazon, análisis individuales y guías técnicas de mantenimiento y seguridad publicadas en ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/guias/` },
};

export default async function GuiasPage({
  searchParams,
}: {
  searchParams: Promise<{ pagina?: string }>;
}) {
  const sp = await searchParams;
  const pageNum = Math.max(1, Number(sp?.pagina || 1) || 1);
  const published = getPublishedArticleIndex().sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    if (a.type !== b.type) return a.type === "transactional" ? -1 : 1;
    return b.releaseAt.localeCompare(a.releaseAt);
  });

  return (
    <ClusterHubView
      title="Todas las Guías y Comparativas de Candados"
      badge="Archivo Editorial Activo"
      description="Directorio completo de análisis de modelos reales en Amazon, comparativas cara a cara y guías prácticas de configuración, normativa y mantenimiento publicadas en MiCandado.top."
      articles={published}
      currentPage={pageNum}
      basePath="/guias"
    />
  );
}
