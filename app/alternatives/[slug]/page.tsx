import { notFound } from "next/navigation";
import { Article } from "@/components/article";
import { doc, docs, related } from "@/lib/content";
import { meta } from "@/lib/seo";
type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => docs("alternatives").map((d) => ({ slug: d.file }));
export async function generateMetadata({ params }: P) {
  const d = doc("alternatives", (await params).slug);
  return d ? meta({ title: d.title, description: d.description, path: d.slug, noTitleSuffix: true, keywords: [d.keyword, ...d.keywords].filter(Boolean), article: { published: d.date, modified: d.updated, section: d.category } }) : {};
}
export default async function Page({ params }: P) {
  const d = doc("alternatives", (await params).slug);
  if (!d) notFound();
  const more = related(d, 3);
  return <Article d={d} more={more} />;
}
