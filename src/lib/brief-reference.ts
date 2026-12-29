import { exampleId, type ProjectReference } from "@/config/brief-options";
import { workCaseStudies } from "@/config/work-case-studies";
import { workVideos } from "@/config/work-videos";
import { newPortfolioVideos } from "@/config/new-portfolio-videos";

// Resolve both incoming URLs and submitted references against our published catalog.
// Never display a visitor-supplied title or trust a submitted reference URL.
const references = new Map<string, ProjectReference>();
for (const { slug, title } of workCaseStudies) {
  references.set("case:" + slug, { kind: "case", id: slug, title });
}
for (const { title } of [...workVideos, ...newPortfolioVideos]) {
  const id = exampleId(title);
  if (id) references.set("video:" + id, { kind: "video", id, title });
}

export function resolveReference(kind: "case" | "video", id: unknown) {
  if (typeof id !== "string" || !id) return undefined;
  return references.get(kind + ":" + id);
}
