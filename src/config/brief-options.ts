// Labels are also used by the contact email and existing integrations.
export const projectTypes = [
  { id: "film", label: "Commercials & Brand Films" },
  { id: "ads", label: "Advertising Creatives" },
  { id: "demo", label: "Product Videos & Demos" },
  { id: "ai", label: "AI Video" },
  { id: "photo", label: "Photography" },
  { id: "unsure", label: "Not sure yet" },
] as const;

export type ServiceId = (typeof projectTypes)[number]["id"];
export type ProjectReference = { kind: "case" | "video"; id: string; title: string };

export function exampleId(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
