"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { trackLead } from "@/lib/analytics";
import { getLeadAttribution } from "@/lib/lead-attribution";
import { contact } from "@/config/contact";
import { projectTypes, type ProjectReference, type ServiceId } from "@/config/brief-options";

const inputClass =
  "mt-2 block min-h-12 w-full rounded-md border border-[#1b3b2f]/20 bg-white px-4 py-3 text-base sm:text-sm text-[var(--foreground)] placeholder:text-[#66736b] focus:border-[#896333] focus:outline-2 focus:outline-offset-1 focus:outline-[#896333] disabled:opacity-50";
const labelClass = "block text-sm font-semibold text-[var(--foreground)]";

type Props = {
  reference?: ProjectReference;
  initialService?: ServiceId;
  initialAgency: boolean;
};

export default function ContactForm({ reference, initialService, initialAgency }: Props) {
  const [selected, setSelected] = useState(reference);
  const [agency, setAgency] = useState(initialAgency);
  const [services, setServices] = useState<ServiceId[]>(initialService ? [initialService] : []);
  const selectedServices = projectTypes.filter(({ id }) => services.includes(id));
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const submitting = useRef(false);
  const confirmation = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "sent") confirmation.current?.focus();
  }, [status]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;

    submitting.current = true;
    setStatus("sending");
    setErrorMsg("");

    const form = new FormData(event.currentTarget);
    const data = {
      name: form.get("name")?.toString() ?? "",
      email: form.get("email")?.toString() ?? "",
      brand: form.get("brand")?.toString() ?? "",
      services: selectedServices.map(({ label }) => label),
      caseStudy: selected?.kind === "case" ? selected.id : undefined,
      example: selected?.kind === "video" ? selected.id : undefined,
      agency,
      message: form.get("message")?.toString() ?? "",
      targetDate: form.get("targetDate")?.toString() ?? "",
      referenceLink: form.get("referenceLink")?.toString() ?? "",
      attribution: getLeadAttribution(),
    };

    let accepted = false;
    let submissionId: string | undefined;
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = await response.json().catch(() => null);
      if (!response.ok || body?.success !== true) {
        if (response.status === 400 && typeof body?.error === "string") {
          setErrorMsg(body.error);
        }
        setStatus("error");
        return;
      }
      submissionId = typeof body.submissionId === "string" ? body.submissionId : undefined;
      accepted = true;
    } catch {
      setStatus("error");
      return;
    } finally {
      if (!accepted) submitting.current = false;
    }

    setStatus("sent");

    try {
      trackLead({ submissionId, caseStudy: data.caseStudy, example: data.example, agency });
    } catch {
      console.warn("Could not record the contact conversion.");
    }
  }

  if (status === "sent") {
    return (
      <div ref={confirmation} tabIndex={-1} role="status" className="scroll-mt-24 rounded-md border-l-2 border-[var(--amber)] bg-[var(--surface)] px-6 py-10 sm:px-9">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#896333]">Brief Received</p>
        <h3 className="mt-3 text-2xl font-semibold tracking-[-0.035em]">Thanks, we received your request.</h3>
        <p className="mt-3 max-w-md text-base leading-relaxed text-[var(--muted)]">We’ll review your project and reply by email. Please wait for shipping instructions before sending any samples.</p>
      </div>
    );
  }

  const sending = status === "sending";

  return (
    <form method="post" className="space-y-5" onSubmit={handleSubmit}>
      {selected && (
        <div className="flex items-center justify-between gap-3 rounded-md border-l-4 border-amber bg-[#f3ead9] px-4 py-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#77542d]">Video reference</p>
            <p className="mt-1 font-semibold">{selected.title}</p>
          </div>
          <button type="button" disabled={sending} className="min-h-11 shrink-0 text-sm font-medium underline underline-offset-4" onClick={() => setSelected(undefined)}>Remove</button>
        </div>
      )}
      <div className="grid gap-6 sm:grid-cols-2">
        <label className={labelClass}>
          Name *
          <input className={inputClass} type="text" name="name" autoComplete="name" maxLength={120} required disabled={sending} placeholder="Your name" />
        </label>
        <label className={labelClass}>
          Email *
          <input className={inputClass} type="email" name="email" autoComplete="email" maxLength={254} required disabled={sending} placeholder="you@company.com" />
        </label>
      </div>

      <label className={labelClass}>
        What would you like us to make? *
        <span className="mt-1 block text-sm font-normal leading-relaxed text-[var(--muted)]">
          {agency
            ? "Share the product category, the shots or edits you need and the deadline. You can leave out the client’s name."
            : "Share a product link, model or short description and one thing you want viewers to see."}
        </span>
        <textarea className={`${inputClass} min-h-28 resize-y`} name="message" rows={4} maxLength={5000} required disabled={sending}
          placeholder={agency ? "We need five close-ups of a coffee maker for a client’s launch. Our team will edit." : "We’d like a 30-second Amazon video showing how to empty our vacuum with one hand."} />
      </label>
      <details className="group border-y border-foreground/15">
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 py-3 text-sm font-semibold [&::-webkit-details-marker]:hidden">
          <span>
            {selectedServices.length ? selectedServices.map(({ label }) => label).join(" · ") : "Add project details (optional)"}
            <span className="mt-1 block font-normal text-muted">{selectedServices.length ? "Change services or add a link and timing" : "Services, company, reference link and timing"}</span>
          </span>
          <span aria-hidden="true" className="text-2xl font-normal group-open:rotate-45">+</span>
        </summary>
        <div className="space-y-5 pb-6 pt-2">
          <fieldset disabled={sending}>
            <legend className={labelClass}>Services <span className="font-normal text-muted">(select any)</span></legend>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {projectTypes.map(({ id, label }) => (
                <label key={id} className="flex min-h-12 cursor-pointer items-center gap-3 rounded-md border border-foreground/20 bg-white px-3 py-2 text-sm leading-snug hover:border-[#896333] has-[:checked]:border-[#896333] has-[:checked]:bg-[#f3ead9]">
                  <input type="checkbox" name="services" value={label} checked={services.includes(id)}
                    onChange={(event) => setServices(event.target.checked
                      ? id === "unsure" ? [id] : [...services.filter(item => item !== "unsure"), id]
                      : services.filter(item => item !== id))}
                    className="h-4 w-4 shrink-0 accent-[#896333]" />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className={labelClass}>
              Brand or company
              <input className={inputClass} type="text" name="brand" autoComplete="organization" maxLength={160} disabled={sending} placeholder="Your company" />
            </label>
            <label className={labelClass}>
              Target date
              <input className={inputClass} type="text" name="targetDate" maxLength={120} disabled={sending} placeholder="Launch date or flexible" />
            </label>
          </div>
          <label className={labelClass}>
            Product or reference link
            <input className={inputClass} type="text" name="referenceLink" inputMode="url" maxLength={1000} disabled={sending} placeholder="Product page, brief or visual examples" />
          </label>
        </div>
      </details>
      <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm font-medium">
        <input type="checkbox" name="agency" checked={agency} disabled={sending} onChange={(event) => setAgency(event.target.checked)} className="h-4 w-4 accent-[#896333]" />
        I’m requesting white-label production for an agency.
      </label>

      {status === "error" && (
        <div role="alert" className="rounded-md border border-red-600/30 bg-red-50 px-4 py-3 text-sm leading-relaxed text-red-800">
          {errorMsg ? `${errorMsg} You can also email us at` : "We couldn’t send your brief. Please try again or email us at"}{" "}
          <a href={`mailto:${contact.email}`} className="font-semibold underline">{contact.email}</a>.
        </div>
      )}

      <div className="space-y-3">
        <button type="submit" disabled={sending} className="inline-flex min-h-12 w-full items-center justify-center sm:w-auto rounded-md bg-[var(--amber)] px-7 text-sm font-semibold text-[#142e25] transition-colors hover:bg-[#c8aa70] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--foreground)] disabled:cursor-not-allowed disabled:opacity-60">
          {sending ? "Sending…" : "Request a Quote"}
          {!sending && <span className="ml-3" aria-hidden="true">↗</span>}
        </button>
        <p className="text-sm leading-relaxed text-[var(--muted)]">
          Read our{" "}
          <Link href="/privacy-policy" target="_blank" rel="noopener" className="font-medium text-[var(--foreground)] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--foreground)]">
            Privacy Policy<span className="sr-only"> (opens in a new tab)</span>
          </Link>{" "}
          to learn how we handle your inquiry.
        </p>
      </div>
    </form>
  );
}
