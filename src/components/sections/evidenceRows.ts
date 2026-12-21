import { projects } from "@/content/projects";
import type { EvidenceId } from "@/content/expertise";

/** The projects side of the evidence map, shared by its wide and phone forms. */
export const evidenceRows: {
  id: EvidenceId;
  index: string;
  title: string;
  short: string;
  href: string;
  note: string;
}[] = [
  ...projects.map((p) => ({
    id: p.id,
    index: p.index,
    title: p.title,
    short: p.shortTitle,
    href: `/work/${p.slug}`,
    note: p.status,
  })),
  {
    id: "mykaab-app",
    index: "··",
    title: "MyKaab rider and driver apps",
    short: "MyKaab apps",
    href: "/#journey",
    note: "UI redesign · in the journey",
  },
];
