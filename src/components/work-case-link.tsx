"use client";

import type { ComponentProps } from "react";
import Link from "next/link";
import { trackEvent } from "@/lib/analytics";

type Props = Omit<ComponentProps<typeof Link>, "onClick"> & { slug: string; placement: string };

export default function WorkCaseLink({ slug, placement, ...link }: Props) {
  return (
    <Link
      {...link}
      onClick={() => trackEvent("work_case_click", { case_study: slug, placement })}
    />
  );
}
