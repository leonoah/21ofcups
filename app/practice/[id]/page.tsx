import { notFound } from "next/navigation";
import { Player } from "@/components/Player";
import { PRACTICES } from "@/lib/content";

type Props = { params: Promise<{ id: string }> };
export const generateStaticParams = () => PRACTICES.map(({ id }) => ({ id }));
export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  return { title: PRACTICES.find((p) => p.id === id)?.title };
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  const practice = PRACTICES.find((p) => p.id === id);
  if (!practice) notFound();
  return <Player practice={practice} />;
}
