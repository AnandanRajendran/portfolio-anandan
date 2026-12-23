import { site } from "@/content/site";
import { shareImage, shareSize } from "@/lib/share-image";

export const alt = `TradeFlow case study by ${site.name}. Stop the consumer. Lose nothing.`;
export const size = shareSize;
export const contentType = "image/png";

export default function Image() {
  return shareImage({ line1: "Stop the consumer.", line2: "Lose nothing.", role: "TradeFlow case study" });
}
