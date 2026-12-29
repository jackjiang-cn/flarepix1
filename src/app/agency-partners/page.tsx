import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/header";
import Footer from "@/components/footer";
import QuoteLink from "@/components/quote-link";
import { companionRobotCase } from "@/config/companion-robot-case";
import { gagakuCarrierCase } from "@/config/gagaku-carrier-case";

const title = "White-Label Product Video Production for Agencies | FlarePix";
const description = "Plan a remote product shoot in Qingdao with FlarePix. Request filming, editing or both, with reviews and delivery routed through your agency.";

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "https://www.flarepix.com/agency-partners" },
  openGraph: {
    title, description,
    url: "https://www.flarepix.com/agency-partners",
    images: [{ url: companionRobotCase.scenes.patio.onSet.src, width: 1280, height: 720, alt: companionRobotCase.scenes.patio.onSet.alt }],
  },
};

const steps = [
  ["Send a shot list", "Use a project code if the client is confidential. Tell us which product actions matter, where the footage will run and when your team needs it."],
  ["Set the handoff", "Choose footage for your editor or finished cuts. We agree on file formats, usage, payment terms, review stages and sample handling in the proposal."],
  ["Review with your client", "Name one producer to collect feedback. We can route previews and agreed revisions through that person, then deliver the files to your team."],
] as const;

export default function AgencyPartners() {
  const { onSet, finished } = companionRobotCase.scenes.patio;
  return (
    <>
      <Header />
      <main>
        <section className="mx-auto grid max-w-7xl items-center gap-9 px-6 py-12 sm:py-16 lg:grid-cols-[0.86fr_1.14fr] lg:gap-14 lg:py-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#77542d]">For agencies &amp; production teams</p>
            <h1 className="mt-5 text-balance text-[clamp(2.5rem,4.4vw,4.25rem)] font-semibold leading-[1.03] tracking-[-0.06em]">
              White-label <span className="text-[#896333]">product shoots</span>
            </h1>
            <p className="mt-5 max-w-[41ch] text-lg leading-relaxed text-muted">
              Keep the client relationship with your agency. Our crew in Qingdao can film your shot list, edit the footage or handle both.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <QuoteLink agency placement="agency">Request an agency quote</QuoteLink>
              <Link className="inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4" href="#handoff">How it works</Link>
            </div>
          </div>
          <figure>
            <div className="relative pb-[8%]">
              <Image {...onSet} alt={onSet.alt} priority unoptimized className="w-[92%] rounded-md" />
              <Image {...finished} alt={finished.alt} unoptimized className="absolute bottom-0 right-0 w-[46%] rounded-md border-4 border-background" />
            </div>
            <figcaption className="mt-4 text-sm leading-relaxed text-muted">
              <Link href={companionRobotCase.href} className="font-semibold text-foreground underline underline-offset-4">Companion Robot Brand Film ↗</Link>
              <span className="mt-1 block">On set and in the final cut. Original production by This is it. Filming and editing by FlarePix.</span>
            </figcaption>
          </figure>
        </section>

        <section id="handoff" className="scroll-mt-16 bg-[#17382d] text-background">
          <div className="mx-auto max-w-7xl px-6 py-12 sm:py-16">
            <h2 className="text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">From your brief to your edit suite</h2>
            <ol className="mt-8 grid gap-7 md:grid-cols-3 md:gap-10">
              {steps.map(([heading, text], index) => (
                <li key={heading} className="border-t border-white/25 pt-5">
                  <h3 className="text-xl font-semibold tracking-tight"><span className="mr-3 text-sm tabular-nums text-[#dfbe83]">0{index + 1}</span>{heading}</h3>
                  <p className="mt-3 text-base leading-relaxed text-[#d5ddd5]">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl items-start gap-8 px-6 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">Start with one scene</h2>
            <p className="mt-4 max-w-[48ch] leading-relaxed text-muted">
              Need a product insert for an edit already in progress? Send a frame from the sequence, the action to match and your delivery specs. We’ll check the setup before you send a sample.
            </p>
            <Link href={gagakuCarrierCase.href + "#behind-the-scenes"} className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4">See how we filmed two GAGAKU scenes ↗</Link>
          </div>
          <div className="rounded-md border border-foreground/15 bg-[#fbfaf6] p-6 sm:p-8">
            <h2 className="text-2xl font-semibold tracking-tight">Working under NDA?</h2>
            <p className="my-4 leading-relaxed text-muted">
              Start with a non-confidential outline. Flag NDA, credit and branding requirements before sharing client materials. We only show finished work in our portfolio with the client’s written agreement.
            </p>
            <QuoteLink agency placement="agency">Discuss a client project</QuoteLink>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
