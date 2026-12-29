import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/header";
import Footer from "@/components/footer";
import QuoteLink from "@/components/quote-link";
import ServiceFaq from "@/components/service-faq";
import ServiceVideoPreview from "@/components/service-video-preview";
import { homepageVideos } from "@/config/homepage-videos";
import { productDemoPricing } from "@/config/product-demo-pricing";
import { arboleafCaseStudy, momcozyCaseStudy, workCasePath } from "@/config/work-case-studies";

const url = "https://www.flarepix.com/services/product-video-production";
const title = "Product Video Production for Amazon & Ecommerce | FlarePix";
const description =
  "Product video production for Amazon and ecommerce. See how to send a sample to our Qingdao studio, what files we deliver, and what affects your quote.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", images: ["/og-image.jpg"] },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.jpg"] },
};

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Product Video Production",
    serviceType: "Amazon listing and ecommerce product video production",
    url,
    description,
    provider: { "@type": "Organization", name: "FlarePix", url: "https://www.flarepix.com" },
    areaServed: "Worldwide",
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.flarepix.com/" },
      { "@type": "ListItem", position: 2, name: "Services", item: "https://www.flarepix.com/services" },
      { "@type": "ListItem", position: 3, name: "Product Video Production", item: url },
    ],
  },
];

const videoTypes = [
  {
    title: "Amazon listing videos",
    description: "Show what comes in the box and how to use it. We plan the shoot around the questions shoppers are likely to have on your listing.",
  },
  {
    title: "Product demonstrations",
    description: "Make setup, controls, fit, and features easy to follow with close-ups and footage of the product in use.",
  },
  {
    title: "Ecommerce and social edits",
    description: "Give your Shopify or other product page a clear demo. A shorter cut for ads or social can focus on a single feature.",
  },
];

const shippingSteps = [
  {
    title: "Confirm what to send",
    description: "We agree on the model, color, quantity, packaging, and any accessories needed on camera. We send the Qingdao receiving details before dispatch.",
  },
  {
    title: "Ship and share the tracking number",
    description: "Your supplier can ship an approved sample directly from China. If it is shipping from overseas, confirm the shipping and receiving arrangements with us first.",
  },
  {
    title: "Check the sample before filming",
    description: "On arrival, we check the sample and accessories against the brief. Tell us before shipping if the sample needs to be returned, so we can agree on the arrangements.",
  },
];

const briefItems = [
  "Send the listing link, ASIN, or product sheet and tell us exactly which SKU, color, and accessories to show.",
  "Tell us what shoppers need to see. A setup step, a moving part, or an app screen can help us plan the shot list.",
  "Share the brand assets and any approved on-screen wording or product claims. Flag anything that has to read clearly on camera.",
  "Tell us where each version will run, your launch date, and who will approve the edit.",
];

const deliverables = [
  {
    title: "Main product edit",
    description: "After you approve the cut, we deliver the finished file for your Amazon listing or ecommerce product page. For a horizontal placement, we can plan a 16:9 MP4 and confirm the specs with you.",
  },
  {
    title: "Separate cuts for other placements",
    description: "Ask for a shorter ad edit, a 9:16 version for Reels or TikTok, or another ratio for your storefront. We agree on the length and format of each file before filming.",
  },
  {
    title: "Captions and other extras",
    description: "If you need a thumbnail, captions, voice-over, or a version in another language, tell us where it will run so we can include it in the quote.",
  },
];

const quoteFactors = [
  {
    title: "Products and demonstrations",
    description: "A single SKU on a tabletop takes a different setup from several variants, an assembly sequence, or an appliance that needs to run on camera.",
  },
  {
    title: "Shoot setup",
    description: "The quote accounts for the number of setups or shoot days, plus any talent, location, set, or props the shots need.",
  },
  {
    title: "Edits, reviews, and timing",
    description: "The number of cuts, formats, languages, and review rounds affects editing time. We also check when the sample will arrive and whether the launch date calls for a tighter schedule.",
  },
];

const faqs = [
  {
    q: "Can we start before my Amazon listing is live?",
    a: "Yes. Send the product sheet, photos, or a draft listing so we can plan the shots. For filming, we need an approved sample of the version customers will receive.",
  },
  {
    q: "Can you produce video and product photography from the same sample?",
    a: "Yes. Tell us which photos and videos you need when you share the brief. We can plan product angles, props, and styling across both deliverables.",
  },
];

export default function ProductVideoProductionPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-7xl px-6 pb-20 pt-7 sm:pb-24 sm:pt-12">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        <Link href="/services" className="text-sm text-[var(--muted)] underline-offset-4 hover:underline">
          All services
        </Link>

        <section className="mt-7 grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-14" aria-labelledby="product-video-title">
          <div>
            <h1 id="product-video-title" className="max-w-2xl text-balance text-[clamp(2.15rem,4.3vw,4rem)] font-semibold leading-[1.04] tracking-[-0.06em]">
              Product Video Production for Amazon &amp; Ecommerce
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-[var(--muted)] sm:text-lg">
              Your supplier can send an approved sample directly to our Qingdao studio. Tell us what shoppers need to see, and we’ll plan the shots with you.
            </p>
            <div className="mt-6 max-w-lg border-l-2 border-amber pl-4">
              <p className="text-lg font-semibold tracking-tight">Studio demos from {productDemoPricing.price} USD</p>
              <p className="mt-1 text-sm leading-relaxed">{productDemoPricing.scope.join(" · ")}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{productDemoPricing.note}</p>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
              <QuoteLink placement="service" service="demo">Get a quote for my product</QuoteLink>
              <Link href="#sample-shipping" className="inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4 hover:text-[#896333]">
                How to send a sample
              </Link>
            </div>
            <div className="mt-1 flex flex-wrap gap-x-5 text-sm font-medium">
              <Link href="#product-video-examples" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-[#896333]">Watch examples</Link>
              <Link href="/blog/appliance-video-production-cost" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-[#896333]">Compare three budgets</Link>
            </div>
          </div>
          <figure className="min-w-0">
            <ServiceVideoPreview {...homepageVideos.momcozyD8} />
            <figcaption className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
              <strong className="font-semibold text-[var(--foreground)]">Momcozy D8 Baby Bottle Washer</strong>
              <span className="mt-1 block">Close-ups show how to load the washer. A cutaway animation shows the water flow inside. We quote the kitchen setup and animation separately from a basic studio demo.</span>
              <Link href={workCasePath(momcozyCaseStudy.slug)} className="mt-2 inline-flex min-h-9 items-center font-semibold text-[var(--foreground)] underline underline-offset-4 hover:text-[#896333]">
                View the Momcozy D8 case study
              </Link>
            </figcaption>
          </figure>
        </section>

        <section className="mt-16 border-y border-[#1b3b2f]/15 py-9 sm:py-12" aria-labelledby="video-types-title">
          <h2 id="video-types-title" className="text-2xl font-semibold tracking-[-0.035em] sm:text-3xl">What we make</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-3 sm:gap-9">
            {videoTypes.map((type) => (
              <div key={type.title}>
                <h3 className="text-lg font-semibold">{type.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-[var(--muted)]">{type.description}</p>
              </div>
            ))}
          </div>
          <Link href="/blog/amazon-product-video-requirements-guide" className="mt-6 inline-flex min-h-9 items-center text-sm font-semibold underline underline-offset-4 hover:text-[#896333]">
            Read the Amazon product video guide
          </Link>
        </section>

        <section id="product-video-examples" className="mt-16 scroll-mt-24" aria-labelledby="product-video-examples-title">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 id="product-video-examples-title" className="text-2xl font-semibold tracking-[-0.035em] sm:text-3xl">Product video examples</h2>
            <Link href="/work?videotype=demonstration#browse-video-work" className="text-sm font-semibold underline underline-offset-4 hover:text-[#896333]">
              Browse product demonstrations
            </Link>
          </div>
          <p className="mt-4 max-w-2xl leading-relaxed text-[var(--muted)]">
            Filming an appliance? Explore our{" "}
            <Link className="font-semibold underline underline-offset-4" href="/services/home-kitchen">kitchen and cleaning appliance demos</Link>{" "}
              or use the{" "}
              <Link className="font-semibold underline underline-offset-4" href="/blog/appliance-product-video-shot-list">five-shot planning guide</Link>.
          </p>
          <div className="mt-6 grid gap-8 sm:grid-cols-2">
            <article className="min-w-0">
              <ServiceVideoPreview title={arboleafCaseStudy.title} src={arboleafCaseStudy.video.src} poster={arboleafCaseStudy.video.poster} lazyPoster />
              <h3 className="mt-4 text-lg font-semibold">{arboleafCaseStudy.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-[var(--muted)]">
                Floor-level shots show the electrodes, display, and handle on a living-room set.
              </p>
              <Link href={workCasePath(arboleafCaseStudy.slug)} className="mt-3 inline-flex min-h-9 items-center text-sm font-semibold underline underline-offset-4 hover:text-[#896333]">
                View the Arboleaf case study
              </Link>
            </article>
            <article className="min-w-0">
              <ServiceVideoPreview {...homepageVideos.boardGameTable} lazyPoster />
              <h3 className="mt-4 text-lg font-semibold">{homepageVideos.boardGameTable.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-[var(--muted)]">
                A tabletop demonstration shows how the modular pieces work together during a game.
              </p>
            </article>
          </div>
        </section>

        <div className="mt-16 grid gap-10 border-t border-[#1b3b2f]/15 pt-10 md:grid-cols-2 md:gap-12 lg:gap-16">
          <section id="sample-shipping" className="scroll-mt-24" aria-labelledby="sample-shipping-title">
            <h2 id="sample-shipping-title" className="text-2xl font-semibold tracking-[-0.035em] sm:text-3xl">Send your sample to Qingdao</h2>
            <ol className="mt-5 list-decimal space-y-4 pl-5 marker:font-semibold marker:text-[#896333]">
              {shippingSteps.map((step) => (
                <li key={step.title} className="pl-1">
                  <h3 className="font-semibold">{step.title}</h3>
                  <p className="mt-1 text-base leading-relaxed text-[var(--muted)]">{step.description}</p>
                </li>
              ))}
            </ol>
          </section>
          <section id="project-brief" className="scroll-mt-24" aria-labelledby="project-brief-title">
            <h2 id="project-brief-title" className="text-2xl font-semibold tracking-[-0.035em] sm:text-3xl">What to send with your brief</h2>
            <ul className="mt-5 list-disc space-y-4 pl-5 text-base leading-relaxed text-[var(--muted)] marker:text-[#896333]">
              {briefItems.map((item) => <li key={item} className="pl-1">{item}</li>)}
            </ul>
          </section>
        </div>

        <section id="deliverables" className="mt-14 scroll-mt-24 border-t border-[#1b3b2f]/15 pt-10 sm:mt-16" aria-labelledby="deliverables-title">
          <h2 id="deliverables-title" className="text-2xl font-semibold tracking-[-0.035em] sm:text-3xl">Video files you receive</h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--muted)]">
            A listing demo might need a wide view of the product in use, while a vertical ad needs the controls close to the center of the frame. If you also need a silent retail edit, let us know before filming so we can plan shots that make sense without sound. Tell us each placement and its specifications. We’ll agree on the finished versions and the review stages in the proposal.
          </p>
          <div className="mt-6 grid gap-6 md:grid-cols-3 md:gap-9">
            {deliverables.map((item) => (
              <div key={item.title}>
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-[var(--muted)]">{item.description}</p>
              </div>
            ))}
          </div>
          <Link href="/blog/one-product-shoot-multiple-marketing-videos" className="mt-5 inline-flex min-h-9 items-center text-sm font-semibold underline underline-offset-4 hover:text-[#896333]">
            See how we plan multiple video edits from one shoot
          </Link>
        </section>

        <section id="quote" className="mt-14 scroll-mt-24 border-t border-[#1b3b2f]/15 pt-10 sm:mt-16" aria-labelledby="quote-title">
          <h2 id="quote-title" className="text-2xl font-semibold tracking-[-0.035em] sm:text-3xl">What affects the quote</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3 md:gap-9">
            {quoteFactors.map((factor) => (
              <div key={factor.title}>
                <h3 className="text-lg font-semibold">{factor.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-[var(--muted)]">{factor.description}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-[var(--muted)]">
            Your proposal sets out the shoot scope, files, review rounds, and schedule before we start.
          </p>
          <Link href="/pricing#filmed-production" className="mt-2 inline-flex min-h-9 items-center text-sm font-semibold underline underline-offset-4 hover:text-[#896333]">
            See product video starting prices
          </Link>
        </section>

        <ServiceFaq faqs={faqs} />

        <section className="mt-16 flex flex-wrap items-center justify-between gap-5 rounded-md bg-[#17382d] px-6 py-8 text-[#f4f2ec] sm:px-9" aria-labelledby="product-video-contact-title">
          <div>
            <h2 id="product-video-contact-title" className="text-2xl font-semibold">Have a product ready to film?</h2>
            <p className="mt-2 text-base text-[#d5ddd5]">Tell us where the sample is, what the video needs to show, and when you plan to launch.</p>
          </div>
          <QuoteLink placement="service" service="demo">Discuss a Product Video</QuoteLink>
        </section>
      </main>
      <Footer />
    </>
  );
}
