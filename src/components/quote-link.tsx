"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { exampleId, type ServiceId } from "@/config/brief-options";
import { trackEvent } from "@/lib/analytics";
import type { WorkVideo, WorkVideoType } from "@/config/work-videos";

type Props = {
  placement: "hero" | "home_video" | "work_feature" | "work_gallery" | "case" | "pricing" | "agency" | "agency_pilot" | "service" | "work";
  service?: ServiceId;
  example?: string;
  caseStudy?: string;
  agency?: boolean;
  className?: string;
  children: ReactNode;
};

const videoServices: Record<WorkVideoType, ServiceId> = {
  film: "film", advertising: "ads", demonstration: "demo", ai: "ai",
};

export function VideoQuoteLink({ video, filter }: {
  video: Pick<WorkVideo, "title" | "types">;
  filter?: WorkVideoType | "all";
}) {
  // A dual-purpose example needs the visitor's chosen filter to imply a service.
  const type = filter && filter !== "all" ? filter : video.types.length === 1 ? video.types[0] : undefined;
  return (
    <QuoteLink example={video.title} service={type && videoServices[type]} placement="work_gallery" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#77542d] underline decoration-[#b8975c] underline-offset-4 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4">
      Use as a reference <span aria-hidden="true">↗</span>
    </QuoteLink>
  );
}

export default function QuoteLink({ placement, service, example, caseStudy, agency, className, children }: Props) {
  const params = new URLSearchParams();
  if (caseStudy) params.set("case_study", caseStudy);
  if (example) params.set("example", exampleId(example));
  if (service) params.set("service", service);
  if (agency) params.set("agency", "1");

  return (
    <Link
      href={params.size ? "/contact?" + params.toString() : "/contact"}
      prefetch={false}
      className={className ?? "inline-flex min-h-12 items-center justify-center rounded-lg bg-amber px-6 py-3 text-sm font-semibold text-[#142e25] transition-colors hover:bg-[#c8aa70] focus-visible:outline-2 focus-visible:outline-offset-4"}
      aria-label={example ? "Request a quote for a video like " + example : undefined}
      onClick={() => trackEvent("quote_click", {
        placement,
        ...(caseStudy && { case_study: caseStudy }),
        ...(example && { video_example: exampleId(example) }),
        ...(service && { service }),
        ...(agency && { project_type: "agency" }),
      })}
    >
      {children}
    </Link>
  );
}
