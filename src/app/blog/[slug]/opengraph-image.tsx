import { ogImage, ogSize } from "@/lib/og";
import { postBySlug, posts } from "@/data/posts";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Travel guide";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const p = postBySlug.get((await params).slug);
  return ogImage({ eyebrow: p?.category, title: p?.title ?? "Travel guide" });
}
