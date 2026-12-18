import { ogImage, ogSize } from "@/lib/og";
import { site } from "@/lib/site";

export const size = ogSize;
export const contentType = "image/png";
export const alt = site.tagline;

export default function Image() {
  return ogImage({ title: "Compare cheap flights, hotels & car hire", subtitle: "One search. Every airline. No booking fees." });
}
