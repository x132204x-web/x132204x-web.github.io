import { notFound, permanentRedirect } from "next/navigation";
import { getUpdate, updateEntries } from "../../update-data";

export function generateStaticParams() {
  return updateEntries.map(entry => ({ slug: entry.slug }));
}

export default async function UpdateDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!getUpdate(slug)) notFound();
  permanentRedirect("/zh/full/");
}
