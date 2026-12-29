import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/header";
import Footer from "@/components/footer";
import QuoteLink from "@/components/quote-link";
import FilmedCaseCard from "@/components/filmed-case-card";
import { companionRobotCase } from "@/config/companion-robot-case";
import GalleryLightbox from "@/components/gallery-lightbox";
import ServiceFaq from "@/components/service-faq";
import ServiceVideoPreview from "@/components/service-video-preview";
import { brandFilm02Web } from "@/config/cdn";
import { brandFilmWorkVideos } from "@/config/work-videos";
import { homepageVideos } from "@/config/homepage-videos";

const title = "Brand Film Production for Consumer Brands | FlarePix";
const description =
  "See a consumer brand film from set to final cut. Plan your product launch film, vertical edits and shoot with FlarePix, from the first brief to delivery.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://www.flarepix.com/services/brand-film" },
  openGraph: {
    title,
    description,
    url: "https://www.flarepix.com/services/brand-film",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.jpg"],
  },
};

const brandFilmFaqs = [
  {
    q: "How is a brand film different from AI video?",
    a: "Brand films use planned filming when real footage is needed. AI video can create scenes from approved product references. We recommend an approach based on the brief and the level of product accuracy required.",
  },
  {
    q: "How long does a brand film take?",
    a: "Timing depends on the concept, shoot requirements, sample arrival, and feedback. We include production and review milestones in each proposal.",
  },
  {
    q: "What formats will I receive?",
    a: "We agree on aspect ratios, resolution, file types, and any cutdowns for your intended channels before production. The final deliverables are listed in your proposal.",
  },
  {
    q: "Can we work together if my brand is outside China?",
    a: "Yes. Our team is based in Qingdao and works with clients remotely. We agree on the samples or assets needed before production.",
  },
  {
    q: "What usage rights will I receive?",
    a: "The proposal states the intended use of the final film and any separate terms for music, talent, or other licensed assets.",
  },
];

const filmUses = [
  {
    title: "Product launches",
    description: "Introduce a flagship product with one clear story for your launch page, retail presentation, or campaign.",
  },
  {
    title: "Brand campaigns",
    description: "Show how your brand fits into a routine, a setting, or a moment that matters to your audience.",
  },
  {
    title: "Commercials and cutdowns",
    description: "Plan the main film and shorter edits for your website, paid campaigns, or social channels in the same brief.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: brandFilmFaqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function BrandFilmPage() {
  return (
    <>
      <Header />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <main className="mx-auto max-w-7xl px-6 py-24">
        <Link
          href="/services#brand-film"
          className="text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
        >
          &larr; All services
        </Link>

        <section className="mt-7 grid gap-8 lg:grid-cols-[minmax(0,0.86fr)_minmax(0,1.14fr)] lg:items-center lg:gap-14" aria-labelledby="brand-film-title">
          <div>
            <h1 id="brand-film-title" className="text-[clamp(2.75rem,5vw,4.75rem)] font-semibold leading-[1.04] tracking-[-0.06em]">
              Brand Film Production
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-[var(--muted)] sm:text-lg">
              We plan and film product launches for consumer brands. Tell us where the film will run, and we’ll plan the main story and the shorter edits around the shots each channel needs.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <QuoteLink placement="service" service="film">Discuss a Brand Film</QuoteLink>
              <Link href="#brand-film-examples" className="text-sm font-semibold underline underline-offset-4 hover:text-[#896333]">
                Watch brand film examples
              </Link>
            </div>
          </div>

          <figure className="min-w-0">
            <ServiceVideoPreview {...brandFilm02Web} title="Familidoo Stroller Brand Film" />
            <figcaption className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
              <strong className="font-semibold text-[var(--foreground)]">Familidoo Stroller Brand Film</strong>
              <span className="mt-1 block">An outing with two parents shows the stroller in use as the family moves through an indoor setting.</span>
            </figcaption>
          </figure>
        </section>

        <section className="mt-16 border-y border-[#1b3b2f]/15 py-9 sm:py-12" aria-labelledby="film-uses-title">
          <h2 id="film-uses-title" className="text-2xl font-semibold tracking-[-0.035em] sm:text-3xl">Where a brand film fits</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-3 sm:gap-9">
            {filmUses.map((use) => (
              <div key={use.title}>
                <h3 className="text-lg font-semibold">{use.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-[var(--muted)]">{use.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Video showcase */}
        <section id="brand-film-examples" className="mt-16 scroll-mt-24">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="text-2xl font-semibold tracking-[-0.035em] sm:text-3xl">Brand film examples</h2>
            <Link href="/work?videotype=film#browse-video-work" className="text-sm font-semibold underline underline-offset-4 hover:text-[#896333]">
              Browse brand films in Work
            </Link>
          </div>
          <p className="mt-5 max-w-3xl leading-relaxed text-[var(--muted)]">
            In the companion robot film, the kitchen scene keeps the actor’s reaction and the robot’s display in the same frame.
            For a vertical cut, we’d check whether both still fit before wrapping the shoot. A separate close-up can preserve the exchange on a narrow screen.
          </p>
          <FilmedCaseCard
            href={companionRobotCase.href}
            title={companionRobotCase.title}
            slug={companionRobotCase.slug}
            placement="brand_film_service"
            scene={companionRobotCase.scenes.kitchen}
            className="mt-5"
          />
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--muted)]">
            The Quick N Body fitness commercial uses wide gym shots and tight equipment details to show the machine during a workout.
          </p>
          <GalleryLightbox
            items={brandFilmWorkVideos
              .filter((film) => film.src !== brandFilm02Web.src)
              .map((film) => ({
                src: film.src,
                type: "video" as const,
                title: film.title,
                poster: film.poster,
                hlsSrc: film.src === homepageVideos.quickNBody.src ? homepageVideos.quickNBody.hlsSrc : undefined,
              }))}
            columns={2}
          />
        </section>

        <section className="mt-16">
          <h2 className="text-2xl font-semibold tracking-[-0.035em] sm:text-3xl">Production scope and deliverables</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-[var(--muted)]">
            If your buyer needs to see a specific action, start with a{" "}
            <Link href="/blog/appliance-product-video-shot-list" className="font-semibold underline underline-offset-4">five-shot appliance demo</Link>.
            For a launch film, send the product link, the audience and the moment you want them to remember.
          </p>
          <div className="mt-6 grid gap-8 sm:grid-cols-2">
            <div>
              <h3 className="text-lg font-semibold">Plan the main film and shorter edits together</h3>
              <p className="mt-3 leading-relaxed text-[var(--muted)]">
                We produce live-action brand films for consumer brands and ecommerce teams from our studio in Qingdao, China. We work with clients remotely and agree on the story, the shoot plan and the finished videos before production.
              </p>
              <p className="mt-4 leading-relaxed text-[var(--muted)]">
                If a launch needs a main film, a vertical ad and a silent retail edit, tell us before filming. We can plan wide shots and close-ups around the different placements. Depending on the brief, we also plan talent, locations, graphics, sound and voice-over. Brand films start at $3,300 in US dollars. The proposal covers the agreed edits, review stages, formats and usage terms.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
                <Link href="/blog/one-product-shoot-multiple-marketing-videos" className="font-semibold underline underline-offset-4 hover:text-[#896333]">See how to plan multiple videos from one product shoot</Link>{" "}
                and{" "}
                <Link href="/pricing#filmed-production" className="font-semibold underline underline-offset-4 hover:text-[#896333]">compare the starting production budgets</Link>.
              </p>
            </div>
            <div>
              <p className="font-medium text-[var(--foreground)]">Typical project elements</p>
              <ul className="mt-4 space-y-3 text-[var(--muted)]">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-[var(--amber)]" />
                  <span><strong>Concept and script</strong> — Creative direction based on your brief</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-[var(--amber)]" />
                  <span><strong>Production plan</strong> — Products, locations, talent, and shoot requirements agreed as needed</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-[var(--amber)]" />
                  <span><strong>Editing and review</strong> — Feedback points and revision rounds defined in the proposal</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-[var(--amber)]" />
                  <span><strong>Final assets</strong> — Main film and any agreed cutdowns in the required formats</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Cross-links to related services */}
        <section className="mt-16 grid gap-4 sm:grid-cols-3" aria-label="Related production services">
          <Link
            href="/services/product-video-production"
            className="group rounded-xl border border-black/[0.08] bg-[var(--surface)] p-6 hover:border-[var(--amber)] transition-colors"
          >
            <p className="font-semibold group-hover:text-[#896333]">Product Video Production</p>
            <p className="mt-1 text-base text-[var(--muted)]">Product demonstrations and listing videos for Amazon and ecommerce.</p>
          </Link>
          <Link
            href="/services/ai-video"
            className="group rounded-xl border border-black/[0.08] bg-[var(--surface)] p-6 hover:border-[var(--amber)] transition-colors"
          >
            <p className="text-sm text-[var(--muted)]">Explore another approach</p>
            <p className="mt-1 font-semibold group-hover:text-[var(--amber)] transition-colors">
              AI Video →
            </p>
            <p className="mt-1 text-sm text-[var(--muted)]">
              AI-assisted scenes and ad variations created from approved product references.
            </p>
          </Link>
          <Link
            href="/services#product-photography"
            className="group rounded-xl border border-black/[0.08] bg-[var(--surface)] p-6 hover:border-[var(--amber)] transition-colors"
          >
            <p className="text-sm text-[var(--muted)]">Add still imagery</p>
            <p className="mt-1 font-semibold group-hover:text-[var(--amber)] transition-colors">
              Product Photography →
            </p>
            <p className="mt-1 text-sm text-[var(--muted)]">
              Studio and lifestyle photographs for ecommerce and campaigns.
            </p>
          </Link>
        </section>

        <ServiceFaq faqs={brandFilmFaqs} />

        <section className="mt-16 flex flex-wrap items-center justify-between gap-5 rounded-md bg-[#17382d] px-6 py-8 text-[#f4f2ec] sm:px-9" aria-labelledby="brand-film-contact-title">
          <div>
            <h2 id="brand-film-contact-title" className="text-2xl font-semibold">Planning a launch or campaign?</h2>
            <p className="mt-2 text-base text-[#d5ddd5]">Share the story, where the film will run, and your target launch date.</p>
          </div>
          <QuoteLink placement="service" service="film">Discuss a Brand Film</QuoteLink>
        </section>
      </main>
      <Footer />
    </>
  );
}
