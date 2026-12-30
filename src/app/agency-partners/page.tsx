import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/header";
import Footer from "@/components/footer";
import QuoteLink from "@/components/quote-link";
import { companionRobotCase } from "@/config/companion-robot-case";
import { gagakuCarrierCase } from "@/config/gagaku-carrier-case";

const title = "White-Label Product Video Production in China for Agencies | FlarePix";
const description = "Send a shot list to our Qingdao crew. Get footage for your editor or a finished product video, with review and delivery through your agency.";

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
  ["Set the contact rules", "Name one producer for approvals. Tell us who may contact the brand, whose name goes on previews and whether you need an NDA before sharing files."],
  ["Approve the shoot", "Send the model, sample location, brand guidelines and a reference frame. We’ll agree on the shot list, budget, review rounds, delivery date and sample return before filming."],
  ["Review and deliver", "Send one set of notes from your team and client. We’ll deliver the agreed files to your producer. If the scope changes, we’ll quote the extra work for approval first."],
] as const;

const questions = [
  ["Can we keep the brand confidential?", "Yes. Use a project code and share only a non-confidential outline at first. We can discuss your NDA and review process before receiving client materials. We only show completed work in our portfolio with the client’s written agreement."],
  ["Can our editor finish the cut?", "Yes. Send a reference frame and the resolution, frame rate and file format your editor needs. Specify whether you want selected takes, all camera originals or project files so we can list the agreed handoff in writing."],
  ["Can our supplier ship directly to the studio?", "Yes. Tell us where the sample is and which accessories the shot requires. Wait for our receiving instructions before shipping. We’ll confirm timing, shipping costs and what happens to the sample after filming."],
  ["Which usage rights are included?", "Tell us the channels, territories and usage period your client needs. The proposal sets out usage rights and any separate talent, music or third-party licenses. Rights take effect on full payment unless the proposal says otherwise."],
] as const;

export default function AgencyPartners() {
  const { onSet, finished } = companionRobotCase.scenes.patio;
  const kitchen = gagakuCarrierCase.scenes.kitchen;
  return (
    <>
      <Header />
      <main>
        <section className="mx-auto grid max-w-7xl items-center gap-9 px-6 py-12 sm:py-16 lg:grid-cols-[0.86fr_1.14fr] lg:gap-14 lg:py-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#77542d]">For agencies &amp; production teams</p>
            <h1 className="mt-5 text-balance text-[clamp(2.4rem,4.4vw,4.25rem)] font-semibold leading-[1.03] tracking-[-0.06em]">
              White-label product filming <span className="text-[#896333]">in China</span>
            </h1>
            <p className="mt-5 max-w-[41ch] text-lg leading-relaxed text-muted">
              Your producer manages the client. Our crew in Qingdao films your shot list and delivers selected takes for your editor or a finished cut for review.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
              <QuoteLink agency placement="agency">Request an agency quote</QuoteLink>
              <Link className="inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4" href="#test-shoot">See a paid test brief</Link>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted">You can use a project code and leave out the brand name.</p>
          </div>
          <figure>
            <div className="relative pb-[8%]">
              <Image {...onSet} alt={onSet.alt} loading="eager" unoptimized className="w-[92%] rounded-md" />
              <Image {...finished} alt={finished.alt} unoptimized className="absolute bottom-0 right-0 w-[46%] rounded-md border-4 border-background" />
            </div>
            <figcaption className="mt-4 text-sm leading-relaxed text-muted">
              <Link href={companionRobotCase.href} className="font-semibold text-foreground underline underline-offset-4">Companion Robot Brand Film ↗</Link>
              <span className="mt-1 block">On set and in the final cut. Original production by This is it. Filming and editing by FlarePix.</span>
            </figcaption>
          </figure>
        </section>

        <section id="test-shoot" className="scroll-mt-20 bg-[#17382d] text-background" aria-labelledby="pilot-title">
          <div className="mx-auto grid max-w-7xl items-start gap-9 px-6 py-12 sm:py-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#dfbe83]">Paid test shoot</p>
              <h2 id="pilot-title" className="mt-4 max-w-[18ch] text-balance text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-4xl">One product, one action, one edited clip</h2>
              <p className="mt-5 max-w-[45ch] leading-relaxed text-[#d5ddd5]">Start with the shot your editor needs most. We’ll quote it separately so your team can check the framing, product accuracy and review process before deciding on a larger shoot.</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
                <QuoteLink agency placement="agency_pilot" service="demo">Request a test shoot quote</QuoteLink>
                <a className="inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4" href="/FlarePix-Agency-Brief.txt" download>Brief template (.txt) ↓</a>
              </div>
            </div>
            <div className="border-y border-white/25 py-6">
              <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-[#dfbe83]">Example brief / Coffee maker</h3>
              <blockquote className="my-5 text-xl leading-relaxed tracking-[-0.02em] sm:text-2xl">
                “Show the drip tray sliding out in one continuous close-up. Keep the latch visible and hold the empty slot for two seconds. We need one 10-second vertical clip for a product page.”
              </blockquote>
              <p className="text-sm leading-relaxed text-[#d5ddd5]">For this example, the quote would cover one studio setup and one 9:16 edit. We’d price talent, voice-over, subtitles, extra formats and rush delivery separately if requested.</p>
            </div>
          </div>
        </section>

        <section id="handoff" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-12 sm:py-16">
          <h2 className="text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">From your brief to your edit suite</h2>
          <ol className="mt-8 grid gap-7 md:grid-cols-3 md:gap-10">
            {steps.map(([heading, text], index) => (
              <li key={heading} className="border-t border-foreground/20 pt-5">
                <h3 className="text-xl font-semibold tracking-tight"><span className="mr-3 text-sm tabular-nums text-[#77542d]">0{index + 1}</span>{heading}</h3>
                <p className="mt-3 leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 grid items-center gap-6 md:grid-cols-[1fr_1fr_1.1fr]">
            {[kitchen.onSet, kitchen.finished].map((frame, index) => (
              <figure key={frame.src}>
                <Image {...frame} alt={frame.alt} unoptimized className="w-full rounded-md" />
                <figcaption className="mt-2 text-sm text-muted">{index === 0 ? "On set" : "Final frame"} / GAGAKU</figcaption>
              </figure>
            ))}
            <div>
              <h3 className="text-xl font-semibold tracking-tight">Keeping the carrier in the frame</h3>
              <p className="mt-3 leading-relaxed text-muted">For the GAGAKU commercial, we moved from a wide kitchen shot to a close-up that kept both the mother’s hands and the carrier visible as she stirred.</p>
              <Link href={gagakuCarrierCase.href + "#behind-the-scenes"} className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4">Compare the setup and the edit ↗</Link>
            </div>
          </div>
        </section>

        <section className="border-t border-foreground/15 bg-[#fbfaf6]" aria-labelledby="agency-faq">
          <div className="mx-auto grid max-w-7xl items-start gap-7 px-6 py-12 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <h2 id="agency-faq" className="text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">Before you send a sample</h2>
              <p className="mt-4 max-w-[40ch] leading-relaxed text-muted">Send a product description, the action to film and your target date. We’ll confirm scope and payment terms in a written proposal.</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
                <QuoteLink agency placement="agency">Discuss a client project</QuoteLink>
                <Link href="/terms" className="inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4">Terms of service</Link>
              </div>
            </div>
            <div>
              {questions.map(([question, answer]) => (
                <details key={question} className="group border-b border-foreground/20 first:border-t">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-base font-semibold [&::-webkit-details-marker]:hidden">
                    {question}<span aria-hidden="true" className="text-2xl font-normal group-open:rotate-45">+</span>
                  </summary>
                  <p className="max-w-[62ch] pb-5 leading-relaxed text-muted">{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
