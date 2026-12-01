import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/header";
import Footer from "@/components/footer";
import CtaButton from "@/components/cta-button";
import ServiceFaq from "@/components/service-faq";
import ServiceVideoPreview from "@/components/service-video-preview";
import { homepageVideos } from "@/config/homepage-videos";
import { arboleafCaseStudy, momcozyCaseStudy, workCasePath } from "@/config/work-case-studies";

const url = "https://www.flarepix.com/services/product-video-production";
const title = "Product Video Production for Amazon & Ecommerce | FlarePix";
const description =
  "Product video production in Qingdao for Amazon listings and ecommerce. We film real samples, show products in use, and edit for the channels in your brief.";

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
    description: "Show the item, what comes with it, and the steps a shopper needs to see before buying. We agree on the listing placement and delivery format in the brief.",
  },
  {
    title: "Product demonstrations",
    description: "Make setup, controls, fit, and features easy to follow with close-ups and footage of the product in use.",
  },
  {
    title: "Ecommerce and social edits",
    description: "Plan a main edit for your product page and agree on shorter cuts or alternate aspect ratios for the other places it will run.",
  },
];

const productionSteps = [
  {
    title: "Set the brief and shot list",
    description: "Share the SKU, what a shopper should learn, the target launch date, and the channels you need. We agree on what to film and what to deliver.",
  },
  {
    title: "Send the sample to Qingdao",
    description: "If your supplier is in China, they can ship an approved sample directly to our studio. We confirm which product version, packaging, and accessories we need before the shoot.",
  },
  {
    title: "Review the edit and receive your files",
    description: "Review the cut for product accuracy and pacing. We deliver the agreed master and channel versions after approval.",
  },
];

const faqs = [
  {
    q: "Can my supplier send the sample directly to you?",
    a: "Yes. If the sample is in China, your supplier can send it to our Qingdao studio. We confirm the model, color, accessories, packaging, and shipping details with you first.",
  },
  {
    q: "Can you produce video and product photography from the same sample?",
    a: "Yes. Tell us which photos and videos you need when you share the brief. We can plan product angles, props, and styling across both deliverables.",
  },
  {
    q: "What affects the quote and production schedule?",
    a: "We scope the shoot around the product, sample arrival, set or talent needs, review rounds, and the number of edits. Your proposal sets out what is included and when you can review it.",
  },
];

export default function ProductVideoProductionPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-7xl px-6 pb-20 pt-16 sm:pb-24 sm:pt-24">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        <Link href="/services" className="text-sm text-[var(--muted)] underline-offset-4 hover:underline">
          All services
        </Link>

        <section className="mt-7 grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-14" aria-labelledby="product-video-title">
          <div>
            <h1 id="product-video-title" className="max-w-2xl text-[clamp(2.65rem,5vw,4.5rem)] font-semibold leading-[1.04] tracking-[-0.06em]">
              Product Video Production for Amazon &amp; Ecommerce
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-[var(--muted)] sm:text-lg">
              Show shoppers what your product does and how it fits into their day. Our Qingdao studio films real samples for Amazon listings, ecommerce product pages, and social edits.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <CtaButton href="/contact">Discuss a Product Video</CtaButton>
              <Link href="#product-video-examples" className="text-sm font-semibold underline underline-offset-4 hover:text-[#896333]">
                Watch more examples
              </Link>
            </div>
          </div>
          <figure className="min-w-0">
            <ServiceVideoPreview {...homepageVideos.momcozyD8} />
            <figcaption className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
              <strong className="font-semibold text-[var(--foreground)]">Momcozy D8 Baby Bottle Washer</strong>
              <span className="mt-1 block">Loading close-ups and graphics show how the washer fits into a kitchen routine and what happens during the wash cycle.</span>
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

        <section className="mt-16 border-t border-[#1b3b2f]/15 pt-10 sm:pt-12" aria-labelledby="production-process-title">
          <h2 id="production-process-title" className="text-2xl font-semibold tracking-[-0.035em] sm:text-3xl">From sample to final edit</h2>
          <ol className="mt-6 grid gap-6 sm:grid-cols-3 sm:gap-9">
            {productionSteps.map((step) => (
              <li key={step.title}>
                <h3 className="text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-[var(--muted)]">{step.description}</p>
              </li>
            ))}
          </ol>
        </section>

        <ServiceFaq faqs={faqs} />

        <section className="mt-16 flex flex-wrap items-center justify-between gap-5 rounded-md bg-[#17382d] px-6 py-8 text-[#f4f2ec] sm:px-9" aria-labelledby="product-video-contact-title">
          <div>
            <h2 id="product-video-contact-title" className="text-2xl font-semibold">Have a product ready to film?</h2>
            <p className="mt-2 text-base text-[#d5ddd5]">Tell us where the sample is, what the video needs to show, and when you plan to launch.</p>
          </div>
          <CtaButton href="/contact">Discuss a Product Video</CtaButton>
        </section>
      </main>
      <Footer />
    </>
  );
}
