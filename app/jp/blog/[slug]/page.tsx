import { notFound } from "next/navigation";
import { Article } from "@/components/article";
import { doc, docs, related } from "@/lib/content";
import { meta } from "@/lib/seo";

type P = { params: Promise<{ slug: string }> };
const KIND = "jp/blog";
export const dynamicParams = false;
export const generateStaticParams = () => docs(KIND).map((d) => ({ slug: d.file }));

export async function generateMetadata({ params }: P) {
  const d = doc(KIND, (await params).slug);
  return d ? meta({ title: d.title, description: d.description, path: d.slug, noTitleSuffix: true, keywords: [d.keyword, ...d.keywords].filter(Boolean), article: { published: d.date, modified: d.updated, section: d.category } }) : {};
}

export default async function Page({ params }: P) {
  const d = doc(KIND, (await params).slug);
  if (!d) notFound();
  return <Article d={d} more={related(d, 3)} />;
}
