import Image from "next/image";
import Link from "next/link";
import { companionRobotCase } from "@/config/companion-robot-case";

export default function CompanionCaseCard({ className = "" }: { className?: string }) {
  const { href, title, scenes: { kitchen } } = companionRobotCase;

  return (
    <Link href={href} className={`group block overflow-hidden rounded-md border border-[var(--foreground)]/15 bg-[var(--surface)] focus-visible:outline-2 focus-visible:outline-offset-4 sm:grid sm:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] sm:items-center ${className}`}>
      <div className="grid grid-cols-2 gap-px bg-[#142d24] text-[#f4f2ec]">
        {[
          { ...kitchen.onSet, label: "On set" },
          { ...kitchen.finished, label: "Finished frame" },
        ].map(({ src, alt, width, height, label }) => (
          <figure key={src} className="min-w-0">
            <Image src={src} alt={alt} width={width} height={height} sizes="(min-width: 1280px) 380px, (min-width: 640px) 30vw, 48vw" className="block aspect-video w-full object-cover" />
            <figcaption className="px-3 py-2 text-xs font-medium sm:text-sm">{label}</figcaption>
          </figure>
        ))}
      </div>
      <div className="p-4 sm:p-5 lg:p-7">
        <p className="text-lg font-semibold leading-tight tracking-[-0.025em] sm:text-xl">{title}</p>
        <span className="mt-2 inline-flex min-h-8 items-center text-sm font-semibold underline-offset-4 group-hover:underline">
          See How We Filmed It
        </span>
      </div>
    </Link>
  );
}
