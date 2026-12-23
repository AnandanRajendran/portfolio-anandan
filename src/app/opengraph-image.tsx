import { site } from "@/content/site";
import { shareImage, shareSize } from "@/lib/share-image";

export const alt = `${site.name}, ${site.role}. Messy data in, clean answers out.`;
export const size = shareSize;
export const contentType = "image/png";

export default function Image() {
  return shareImage({ line1: "Messy data in,", line2: "clean answers out.", role: site.role });
}
