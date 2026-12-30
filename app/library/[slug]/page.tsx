import { ArticleView } from "@/components/ArticleView";
import { ARTICLES } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };
// Articles added in the studio live in the browser, so unknown slugs are resolved on the client.
export const generateStaticParams = () => ARTICLES.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return { title: ARTICLES.find((a) => a.slug === slug)?.title ?? "ספריית הידע" };
}

export default async function Page({ params }: Props) {
  return <ArticleView slug={(await params).slug} />;
}
