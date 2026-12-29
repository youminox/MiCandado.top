import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, getClusterById, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export function generateStaticParams() {
  return CLUSTERS.map((c) => ({ cluster: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string }>;
}): Promise<Metadata> {
  const { cluster } = await params;
  const meta = getClusterById(cluster);
  if (!meta) return { title: "Categoría no encontrada" };

  return {
    title: meta.name,
    description: meta.description,
    alternates: { canonical: `${SITE_URL}/categoria/${meta.id}/` },
    openGraph: {
      type: "website",
      locale: "es_ES",
      url: `${SITE_URL}/categoria/${meta.id}/`,
      title: meta.name,
      description: meta.description,
    },
  };
}

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ cluster: string }>;
  searchParams: Promise<{ pagina?: string }>;
}) {
  const { cluster } = await params;
  const sp = await searchParams;
  const meta = getClusterById(cluster);
  if (!meta) notFound();

  const articles = getPublishedArticlesByCluster(meta.id);
  const pageNum = Math.max(1, Number(sp?.pagina || 1) || 1);

  return (
    <>
      <ClusterHubView
        title={meta.name}
        badge={meta.badge}
        description={meta.seoIntro}
        articles={articles}
        currentPage={pageNum}
        basePath={`/categoria/${meta.id}`}
      />
      {meta.faqs && meta.faqs.length > 0 && (
        <section className="pb-20">
          <div className="wrap max-w-4xl space-y-4">
            <h2 className="text-2xl font-black tracking-tight text-[#100d0c] sm:text-3xl">
              Preguntas frecuentes sobre {meta.shortName.toLowerCase()}
            </h2>
            <div className="space-y-3">
              {meta.faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-2xl border border-[#100d0c]/12 bg-white p-5 open:border-[#c8101a]/45"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-black text-[#100d0c]">
                    <span>{faq.question}</span>
                    <span className="text-xl text-[#c8101a] transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 border-t border-[#100d0c]/10 pt-3 text-sm leading-relaxed text-[#100d0c]/82">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
