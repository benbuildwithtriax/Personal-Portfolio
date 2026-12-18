import { renderOg, ogSize } from "@/lib/og";

export const alt = "Ben Okwulu, software developer: Built. Measured. Built again.";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({
    eyebrow: "Software developer · Portfolio",
    title: "Built. Measured.",
    lead: "Built",
    accent: "again.",
    footer: "AI systems · backends · web products",
  });
}
