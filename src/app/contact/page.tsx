import type { Metadata } from "next";
import Header from "@/components/header";
import Footer from "@/components/footer";
import Link from "next/link";
import { resolveReference } from "@/lib/brief-reference";
import { projectTypes } from "@/config/brief-options";
import ContactForm from "@/components/contact-form";
import { contact } from "@/config/contact";

const description =
  "Tell FlarePix about your project. Share the content you need, where it will be used, and your target date to start a conversation about video and visual production.";

export const metadata: Metadata = {
  title: "Start a Project | Contact FlarePix",
  description,
  alternates: { canonical: "https://www.flarepix.com/contact" },
  openGraph: {
    title: "Start a Project | Contact FlarePix",
    description,
    url: "https://www.flarepix.com/contact",
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Contact FlarePix" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Start a Project | Contact FlarePix",
    description,
    images: ["/og-image.jpg"],
  },
};

const contactSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Start a Project with FlarePix",
  description,
  url: "https://www.flarepix.com/contact",
  mainEntity: {
    "@type": "Organization",
    name: "FlarePix",
    url: "https://www.flarepix.com",
    email: contact.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Qingdao",
      addressRegion: "Shandong",
      addressCountry: "CN",
    },
  },
};

const pointers = [
  { number: "01", title: "Do I need to ship a sample now?", text: "A product link or a short description is enough for a first conversation. We agree on samples, delivery details and returns before you ship." },
  { number: "02", title: "What will the quote cover?", text: "We outline the shots, edits, formats and costs in a written proposal. Ask us to include your payment requirements before you commit." },
  { number: "03", title: "How will I review the work?", text: "We agree on review stages, who signs off and which revisions are included. Extra work needs your approval first." },
] as const;

type ContactParams = Record<string, string | string[] | undefined>;

export default async function ContactPage({ searchParams }: { searchParams: Promise<ContactParams> }) {
  const params = await searchParams;
  const reference = resolveReference("case", params.case_study) ?? resolveReference("video", params.example);
  const service = projectTypes.find(({ id }) => id === params.service);
  const agency = params.agency === "1";
  return (
    <>
      <Header />
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }} />

        <section className="mx-auto max-w-7xl px-6 pb-7 pt-9 sm:pb-10 sm:pt-14" aria-labelledby="contact-title">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#896333]">FlarePix / Project inquiry</p>
          <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:items-end lg:gap-20">
            <h1 id="contact-title" className="max-w-3xl text-[clamp(2.4rem,4.8vw,4.6rem)] font-semibold leading-[1.03] tracking-[-0.065em]">
              Get a project quote<span className="text-[#b8975c]">.</span>
            </h1>
            <p className="max-w-lg text-base leading-relaxed text-[var(--muted)] sm:text-lg lg:pb-2">
              {agency
                ? "Tell us which shots or edits your team needs. You can use a project code and keep the client’s name private."
                : "Tell us about your product and what viewers should see. We’ll reply by email with the next steps for a quote."}
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 pb-20 sm:pb-28" aria-label="Project enquiry">
          <div className="grid gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(19rem,0.65fr)] lg:items-start lg:gap-7">
            <div className="rounded-md border border-[#1b3b2f]/15 bg-[#fbfaf6] p-5 sm:p-8">
              <ContactForm
                key={JSON.stringify([reference?.kind, reference?.id, service?.id, agency])}
                reference={reference}
                initialService={service?.id}
                initialAgency={agency}
              />
            </div>

            <aside className="rounded-md bg-[#17382d] p-7 text-[#f4f2ec] sm:p-9" aria-labelledby="brief-help-title">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#cfb077]">Remote production</p>
              <h2 id="brief-help-title" className="mt-3 text-2xl font-semibold tracking-[-0.035em]">Before you book</h2>
              <ol className="mt-7 border-t border-white/20">
                {pointers.map((item) => (
                  <li key={item.number} className="grid grid-cols-[2rem_1fr] gap-3 border-b border-white/20 py-5">
                    <span className="pt-1 text-xs font-semibold tracking-[0.14em] text-[#cfb077]">{item.number}</span>
                    <div>
                      <h3 className="text-sm font-semibold">{item.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#d5ddd5]">{item.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium underline underline-offset-4">
                <Link href="/pricing">Starting prices</Link>
                <Link href="/how-we-work">How we work</Link>
                <Link href="/terms">Terms</Link>
              </div>
              <div className="mt-6 border-t border-white/20 pt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#cfb077]">Prefer Email?</p>
                <a href={`mailto:${contact.email}`} className="mt-3 inline-block break-all text-lg font-semibold underline decoration-[#cfb077] underline-offset-4 hover:text-[#cfb077] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                  {contact.email}
                </a>
                <p className="mt-7 text-sm text-[#d5ddd5]">Based in Qingdao, China</p>
              </div>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
