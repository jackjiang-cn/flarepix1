import QuoteLink, { VideoQuoteLink } from "@/components/quote-link";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/header";
import Footer from "@/components/footer";
import PhotoGallery from "@/components/photo-gallery";
import ServiceVideoPreview from "@/components/service-video-preview";
import WorkVideoGallery from "@/components/work-video-gallery";
import WorkCaseLink from "@/components/work-case-link";
import { legacyOtherVideoCategory, photoCategories, videoProductionCategories } from "@/config/categories";
import { photoSources } from "@/config/photo-sources";
import { aiWorkVideos, workVideos, workVideosForCategory } from "@/config/work-videos";
import { cdnUrl } from "@/config/cdn";
import { homepageVideos } from "@/config/homepage-videos";
import { newPortfolioVideo } from "@/config/new-portfolio-videos";
import { featuredWorkCaseStudies, workCasePath } from "@/config/work-case-studies";

export const metadata: Metadata = {
  title: "Selected Work | FlarePix",
  description:
    "Explore FlarePix commercials, advertising creatives, product demonstrations, AI video, and product photography for consumer brands.",
  alternates: { canonical: "https://www.flarepix.com/work" },
  openGraph: {
    title: "Selected Work | FlarePix",
    description: "Commercials, advertising creatives, product demonstrations, AI video, and photography for consumer brands.",
    url: "https://www.flarepix.com/work",
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "FlarePix selected work" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Selected Work | FlarePix",
    description: "Commercials, advertising creatives, product demonstrations, AI video, and photography for consumer brands.",
    images: ["/og-image.jpg"],
  },
};

const featuredWork = [
  {
    ...homepageVideos.boardGameTable,
    type: "Product demonstration",
    service: "demo",
    description:
      "A modular board game table switches from a lit play surface to a dining table. The film shows how the storage trays and removable panels work.",
    approach:
      "Wide shots show the table in a group game. Close-ups show how players arrange the accessories, and an overhead shot reveals both uses side by side.",
    featuredCut: "1:51 · 16:9",
  },
  {
    ...newPortfolioVideo("sweekar-interactive-digital-pet"),
    type: "Product commercial",
    service: "ads",
    description:
      "Three owners get to know Sweekar, a pocket-sized digital pet that grows through everyday interactions.",
    approach:
      "On-screen day markers track the pet’s growth. Close-ups show its changing expressions and interchangeable outfits.",
    featuredCut: "2:46 · 16:9",
  },
] as const;

const laterVideoSources = new Set([
  homepageVideos.donnerDrums.src,
  homepageVideos.aiToaster.src,
]);
const otherWorkVideos = workVideos.filter(({ src }) => !laterVideoSources.has(src));
const laterWorkVideos = workVideos.filter(({ src }) => laterVideoSources.has(src));
const insertionIndex = Math.ceil(otherWorkVideos.length * 2 / 3);
const browseWorkVideos = [
  ...otherWorkVideos.slice(0, insertionIndex),
  ...laterWorkVideos,
  ...otherWorkVideos.slice(insertionIndex),
];

const photographyPreview = [
  { label: "Fashion", href: "/work?category=womens-fashion", src: "/works/photo/womens-fashion/womens-fashion_19.jpg", alt: "Fashion photography preview" },
  { label: "Accessories", href: "/work?category=accessories", src: "/works/photo/accessories/accessories_1.jpg", alt: "Accessory photography preview" },
  { label: "Products", href: "/work?category=products", src: "/works/photo/products/products_1.jpg", alt: "Product photography preview" },
  { label: "Sports", href: "/work?category=sports", src: "/works/photo/sports/sports_1.jpg", alt: "Sports photography preview" },
] as const;

const aiImages = [1, 2, 3, 4, 5, 6].map((number) => ({
  src: `/works/ai/images/ai-image-0${number}.webp`,
  alt: "AI-generated visual work",
}));

const workSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Selected Work — FlarePix",
  description: "Commercials, advertising creatives, product demonstrations, AI video, and photography by FlarePix.",
  url: "https://www.flarepix.com/work",
  mainEntity: { "@type": "Organization", name: "FlarePix", url: "https://www.flarepix.com" },
};

type WorkParams = { category?: string; videocategory?: string; aicategory?: string; videotype?: string };

export default async function WorkPage({ searchParams }: { searchParams: Promise<WorkParams> }) {
  const params = await searchParams;
  const archive = params.videocategory !== undefined
    ? "video"
    : params.category !== undefined
      ? "photo"
      : params.aicategory !== undefined
        ? "ai"
        : null;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(workSchema) }} />
      <Header />
      <main>
        <section className="mx-auto max-w-7xl px-6 pb-16 pt-20 sm:pb-20 sm:pt-28">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#896333]">FlarePix / Work</p>
          <div className="mt-6 flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="text-[clamp(3.25rem,7vw,6.5rem)] font-semibold leading-[1.02] tracking-[-0.065em]">Selected Work</h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
                Commercials, advertising creatives, product demonstrations, AI video, and photography created for consumer brands.
              </p>
            </div>
            <QuoteLink placement="work" className="inline-flex min-h-12 shrink-0 items-center justify-center self-start rounded-md bg-[var(--amber)] px-6 text-sm font-semibold text-[#142e25] transition-colors hover:bg-[#c8aa70] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--foreground)]">
              Discuss a Project <span className="ml-3" aria-hidden="true">↗</span>
            </QuoteLink>
          </div>
        </section>

        {archive ? (
          <ArchiveView archive={archive} params={params} />
        ) : (
          <>
            <section id="featured-work" className="border-t border-[#1b3b2f]/15 py-16 sm:py-20" aria-labelledby="featured-work-title">
              <div className="mx-auto max-w-7xl px-6">
                <h2 id="featured-work-title" className="text-3xl font-semibold tracking-[-0.045em] sm:text-4xl">Featured Projects</h2>
                <div className="mt-10 border-t border-[#1b3b2f]/20">
                  {featuredWork.map((project, index) => (
                    <article key={project.src} className="grid gap-7 border-b border-[#1b3b2f]/20 py-10 lg:grid-cols-2 lg:items-center lg:gap-14 lg:py-14">
                      <div className={index % 2 === 0 ? "lg:order-last" : ""}>
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#896333]">{project.type}</p>
                        <h3 className="mt-4 max-w-md text-3xl font-semibold leading-[1.12] tracking-[-0.045em] sm:text-4xl">{project.title}</h3>
                        <p className="mt-4 max-w-md text-base leading-relaxed text-[var(--muted)]">{project.description}</p>
                        <dl className="mt-6 max-w-md divide-y divide-[#1b3b2f]/15 border-t border-[#1b3b2f]/15">
                          <div className="py-4">
                            <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[#896333]">Production approach</dt>
                            <dd className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{project.approach}</dd>
                          </div>
                          <div className="pt-4">
                            <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[#896333]">Featured cut</dt>
                            <dd className="mt-2 text-sm text-[var(--foreground)]">{project.featuredCut}</dd>
                          </div>
                        </dl>
                        <QuoteLink placement="work_feature" example={project.title} service={project.service} className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#77542d] underline decoration-[#b8975c] underline-offset-4 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4">
                          Plan a similar shoot <span aria-hidden="true">↗</span>
                        </QuoteLink>
                      </div>
                      <div>
                        <ServiceVideoPreview title={project.title} src={project.src} poster={project.poster} lazyPoster />
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            <section id="video-case-studies" className="mx-auto max-w-7xl scroll-mt-24 px-6 pb-16 sm:pb-20" aria-labelledby="video-case-studies-title">
              <h2 id="video-case-studies-title" className="text-3xl font-semibold tracking-[-0.045em] sm:text-4xl">Video Case Studies</h2>
              <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {featuredWorkCaseStudies.map((project) => (
                  <article key={project.slug}>
                    <WorkCaseLink href={workCasePath(project.slug)} slug={project.slug} placement="work_case_studies" className="group block rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--foreground)]">
                      <div className="relative aspect-video overflow-hidden rounded-md bg-[#d8d6cc]">
                        <Image src={project.video.poster} alt="" fill unoptimized loading="lazy" className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.035]" />
                      </div>
                      <h3 className="mt-4 flex justify-between gap-3 text-xl font-semibold tracking-[-0.025em] group-hover:underline group-hover:underline-offset-4">
                        {project.title} <span aria-hidden="true">↗</span>
                      </h3>
                    </WorkCaseLink>
                    <p className="mt-2 max-w-lg text-sm leading-relaxed text-[var(--muted)] sm:text-base">{project.summary}</p>
                  </article>
                ))}
              </div>
            </section>

            <WorkVideoGallery key={params.videotype} videos={browseWorkVideos} initialFilter={params.videotype} />

            <section id="photography-work" className="border-t border-[#1b3b2f]/15 py-16 sm:py-20" aria-labelledby="photography-work-title">
              <div className="mx-auto max-w-7xl px-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#896333]">02 / Photography</p>
                    <h2 id="photography-work-title" className="mt-3 text-3xl font-semibold tracking-[-0.045em] sm:text-4xl">Product Photography</h2>
                    <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--muted)]">A selection of studio and lifestyle images across product categories.</p>
                  </div>
                  <Link href="/work?category=all" className="inline-flex min-h-9 items-center gap-2 self-start border-b border-[var(--foreground)] text-sm font-semibold transition-colors hover:text-[#896333] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--foreground)]">
                    View all photography <span aria-hidden="true">↗</span>
                  </Link>
                </div>
                <div className="mt-9 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
                  {photographyPreview.map((photo) => (
                    <Link key={photo.src} href={photo.href} className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--foreground)]">
                      <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-[#d8d6cc]">
                        <Image src={cdnUrl(photo.src)} alt={photo.alt} fill loading="lazy" sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.035]" />
                      </div>
                      <div className="mt-3 flex items-center justify-between gap-2 text-sm font-semibold">
                        {photo.label} <span aria-hidden="true">↗</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </section>

            <section className="border-t border-[#1b3b2f]/15 py-12 sm:py-14">
              <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#896333]">Explore by Product Category</p>
                  <h2 className="mt-2 text-xl font-semibold tracking-[-0.03em] sm:text-2xl">Looking for a specific type of product?</h2>
                </div>
                <div className="flex flex-wrap gap-5">
                  <Link href="/work?videocategory=all" className="text-sm font-semibold underline underline-offset-4 hover:text-[#896333]">Video categories ↗</Link>
                  <Link href="/work?category=all" className="text-sm font-semibold underline underline-offset-4 hover:text-[#896333]">Photography categories ↗</Link>
                </div>
              </div>
            </section>
          </>
        )}

        <section className="bg-[var(--surface)]">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-14 sm:flex-row sm:items-end sm:justify-between sm:py-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#896333]">Start a Project</p>
              <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-[-0.045em] sm:text-4xl">Have a project in mind?</h2>
              <Link href="/agency-partners" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#77542d] underline decoration-[#b8975c] underline-offset-4 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4">Explore white-label production for agencies ↗</Link>
            </div>
            <QuoteLink placement="work" className="inline-flex min-h-12 shrink-0 items-center justify-center self-start rounded-md bg-[var(--amber)] px-6 text-sm font-semibold text-[#142e25] transition-colors hover:bg-[#c8aa70] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--foreground)]">
              Discuss a Project <span className="ml-3" aria-hidden="true">↗</span>
            </QuoteLink>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

const allProductCategories = { slug: "all", label: "All" };
const videoMethods = [
  { slug: "all", label: "All methods" },
  { slug: "ai", label: "AI Video" },
];

function videoArchiveHref(category: string, aiOnly: boolean) {
  return `/work?videocategory=${category}${aiOnly ? "&videotype=ai" : ""}#category-archive`;
}

function ArchiveView({ archive, params }: { archive: "video" | "photo" | "ai"; params: WorkParams }) {
  const requestedVideoCategory = params.videocategory ?? "all";
  const legacyVideoCategory = requestedVideoCategory === legacyOtherVideoCategory;
  const videoCategory = legacyVideoCategory || videoProductionCategories.some(({ slug }) => slug === requestedVideoCategory)
    ? requestedVideoCategory
    : "all";
  const aiOnly = params.videotype === "ai";
  const photoCategory = params.category || "all";
  const aiCategory = params.aicategory || "all";
  const categoryVideos = videoCategory === "all" ? workVideos : workVideosForCategory(videoCategory);
  const visibleVideos = aiOnly ? categoryVideos.filter((video) => video.types.includes("ai")) : categoryVideos;
  const visiblePhotos = photoCategory === "all"
    ? photoCategories.flatMap((category) => (photoSources[category.slug] || []).slice(0, 4))
    : photoSources[photoCategory] || [];

  return (
    <section id="category-archive" className="scroll-mt-20 border-t border-[#1b3b2f]/15 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <Link href="/work" className="text-sm font-semibold underline underline-offset-4 hover:text-[#896333]">← Selected Work</Link>
        <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-[#896333]">Browse the Archive</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-[-0.045em] sm:text-4xl">
          {archive === "video" ? "Video by product category" : archive === "photo" ? "Photography by product category" : "AI work"}
        </h2>
        {archive === "video" && (
          <>
            <div className="mt-8 space-y-3">
              <ArchiveLinks
                label="Product category"
                active={videoCategory}
                items={[allProductCategories, ...videoProductionCategories]}
                hrefFor={(slug) => videoArchiveHref(slug, aiOnly)}
              />
              <ArchiveLinks
                label="Video production method"
                active={aiOnly ? "ai" : "all"}
                items={videoMethods}
                hrefFor={(slug) => videoArchiveHref(videoCategory, slug === "ai")}
              />
            </div>
            {legacyVideoCategory && (
              <p className="mt-4 text-sm font-semibold">Pet Products and Health &amp; Mobility</p>
            )}
            <p className="mt-4 text-sm text-[var(--muted)]" role="status">
              {visibleVideos.length} {visibleVideos.length === 1 ? "video" : "videos"}
            </p>
            {visibleVideos.length === 0 && (
              <p className="mt-3 text-sm text-[var(--muted)]">No AI videos in this category yet.</p>
            )}
            <div className="mt-5 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {visibleVideos.map((video) => (
                <div key={video.src}>
                  <ServiceVideoPreview title={video.title} src={video.src} poster={video.poster} lazyPoster />
                  <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <p className="text-sm font-semibold">{video.title}</p>
                    {video.types.includes("ai") && (
                      <span className="text-xs text-[var(--muted)]">AI Video</span>
                    )}
                  </div>
                  <VideoQuoteLink video={video} filter={aiOnly ? "ai" : "all"} />
                </div>
              ))}
            </div>
          </>
        )}
        {archive === "photo" && (
          <>
            <div className="mt-8">
              <ArchiveLinks
                label="Product category"
                active={photoCategory}
                items={[allProductCategories, ...photoCategories]}
                hrefFor={(slug) => `/work?category=${slug}`}
              />
            </div>
            <div className="mt-9"><PhotoGallery photos={visiblePhotos} /></div>
          </>
        )}
        {archive === "ai" && (
          <>
            <div className="mt-8 flex flex-wrap gap-2">
              {[
                { slug: "all", label: "All" },
                { slug: "ai-videos", label: "AI Videos" },
                { slug: "ai-images", label: "AI Images" },
              ].map((item) => (
                <Link key={item.slug} href={`/work?aicategory=${item.slug}`} className={`rounded-full border px-4 py-2 text-sm ${aiCategory === item.slug ? "border-[#17382d] bg-[#17382d] text-white" : "border-[#1b3b2f]/20"}`}>
                  {item.label}
                </Link>
              ))}
            </div>
            {(aiCategory === "all" || aiCategory === "ai-videos") && (
              <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {aiWorkVideos.map((video) => (
                  <div key={video.src}>
                    <ServiceVideoPreview title={video.title} src={video.src} poster={video.poster} lazyPoster />
                    <p className="mt-3 text-sm font-semibold">{video.title}</p>
                    <VideoQuoteLink video={video} filter="ai" />
                  </div>
                ))}
              </div>
            )}
            {(aiCategory === "all" || aiCategory === "ai-images") && (
              <div className="mt-9 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {aiImages.map((image) => (
                  <div key={image.src} className="relative aspect-[4/5] overflow-hidden rounded-md bg-[#d8d6cc]">
                    <Image src={cdnUrl(image.src)} alt={image.alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}

function ArchiveLinks({ label, active, items, hrefFor }: {
  label: string;
  active: string;
  items: { slug: string; label: string }[];
  hrefFor: (slug: string) => string;
}) {
  return (
    <nav aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <Link
          key={item.slug}
          href={hrefFor(item.slug)}
          aria-current={active === item.slug ? "page" : undefined}
          className={`rounded-full border px-4 py-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--foreground)] ${active === item.slug ? "border-[#17382d] bg-[#17382d] text-white" : "border-[#1b3b2f]/20 hover:border-[#1b3b2f]/60"}`}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
