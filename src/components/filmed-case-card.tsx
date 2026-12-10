import Image from "next/image";
import WorkCaseLink from "./work-case-link";

type Frame = { src: string; alt: string; width: number; height: number };

type Props = {
  href: string;
  title: string;
  slug: string;
  placement: string;
  scene: { onSet: Frame; finished: Frame };
  layout?: "inline" | "stacked";
  onSetLabel?: string;
  className?: string;
};

export default function FilmedCaseCard({ href, title, slug, placement, scene, layout = "inline", onSetLabel = "On set", className = "" }: Props) {
  const isStacked = layout === "stacked";
  const layoutClass = isStacked
    ? "flex flex-col"
    : "block sm:grid sm:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] sm:items-center";
  const imageSizes = isStacked
    ? "(min-width: 1280px) 303px, (min-width: 640px) 25vw, 48vw"
    : "(min-width: 1280px) 380px, (min-width: 640px) 30vw, 48vw";

  return (
    <WorkCaseLink
      href={href}
      slug={slug}
      placement={placement}
      className={`group overflow-hidden rounded-md border border-[var(--foreground)]/15 bg-[var(--surface)] focus-visible:outline-2 focus-visible:outline-offset-4 ${layoutClass} ${className}`}
    >
      <div className="grid grid-cols-2 gap-px bg-[#142d24] text-[#f4f2ec]">
        {[
          { ...scene.onSet, label: onSetLabel },
          { ...scene.finished, label: "Finished frame" },
        ].map(({ src, alt, width, height, label }) => (
          <figure key={src} className="min-w-0">
            <Image src={src} alt={alt} width={width} height={height} sizes={imageSizes} className="block aspect-video w-full object-cover" />
            <figcaption className="px-3 py-2 text-xs font-medium sm:text-sm">{label}</figcaption>
          </figure>
        ))}
      </div>
      <div className={isStacked ? "flex flex-1 flex-col items-start gap-2 p-4 sm:p-5" : "p-4 sm:p-5 lg:p-7"}>
        <p className="text-lg font-semibold leading-tight tracking-[-0.025em] sm:text-xl">{title}</p>
        <span className={`inline-flex min-h-8 items-center text-sm font-semibold underline-offset-4 group-hover:underline ${isStacked ? "mt-auto" : "mt-2"}`}>
          See How We Filmed It
        </span>
      </div>
    </WorkCaseLink>
  );
}
