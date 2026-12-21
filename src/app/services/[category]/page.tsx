import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Header from "@/components/header";
import Footer from "@/components/footer";
import CtaButton from "@/components/cta-button";
import GalleryLightbox from "@/components/gallery-lightbox";
import { photoCategories, videoProductionCategories } from "@/config/categories";
import { photoSources } from "@/config/photo-sources";
import { gagakuCarrierCase } from "@/config/gagaku-carrier-case";
import { workVideosForCategory } from "@/config/work-videos";

export function generateStaticParams() {
  const allSlugs = [
    ...photoCategories.map((c) => c.slug),
    ...videoProductionCategories.map((c) => c.slug),
  ];
  return allSlugs.map((category) => ({ category }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;

  // Check photo categories first
  const photoCat = photoCategories.find((c) => c.slug === category);
  if (photoCat) {
    return {
      title: `${photoCat.label} Photography — FlarePix`,
      description: photoCat.description,
      alternates: {
        canonical: `https://www.flarepix.com/services/${category}`,
      },
      openGraph: {
        title: `${photoCat.label} Photography — FlarePix`,
        description: photoCat.description,
        url: `https://www.flarepix.com/services/${category}`,
        type: "website",
        images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: `${photoCat.label} Photography` }],
      },
      twitter: {
        card: "summary_large_image",
        title: `${photoCat.label} Photography — FlarePix`,
        description: photoCat.description,
        images: ["/og-image.jpg"],
      },
    };
  }

  // Check video production categories
  const videoCat = videoProductionCategories.find((c) => c.slug === category);
  if (videoCat) {
    return {
      title: `${videoCat.label} Video Production — FlarePix`,
      description: videoCat.description,
      alternates: {
        canonical: `https://www.flarepix.com/services/${category}`,
      },
      openGraph: {
        title: `${videoCat.label} Video Production — FlarePix`,
        description: videoCat.description,
        url: `https://www.flarepix.com/services/${category}`,
        type: "website",
        images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: `${videoCat.label} Video Production` }],
      },
      twitter: {
        card: "summary_large_image",
        title: `${videoCat.label} Video Production — FlarePix`,
        description: videoCat.description,
        images: ["/og-image.jpg"],
      },
    };
  }

  return {};
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;

  // Check photo categories first
  const photoCat = photoCategories.find((c) => c.slug === category);
  const videoCat = videoProductionCategories.find((c) => c.slug === category);

  if (!photoCat && !videoCat) notFound();

  const isPhotoCategory = !!photoCat;
  const cat = photoCat ?? videoCat!;
  const photos = photoSources[category] || [];
  const displayPhotos = photos.slice(0, 12);
  const displayVideos = workVideosForCategory(category);

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.flarepix.com" },
      { "@type": "ListItem", position: 2, name: "Services", item: "https://www.flarepix.com/services" },
      { "@type": "ListItem", position: 3, name: cat.label, item: `https://www.flarepix.com/services/${category}` },
    ],
  };

  return (
    <>
      <Header />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <main className="mx-auto max-w-7xl px-6 py-24">
        <Link
          href={`/services#${isPhotoCategory ? "product-photography" : "video-production"}`}
          className="text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
        >
          &larr; All services
        </Link>

        <h1 className="mt-4 text-3xl font-semibold tracking-tight">
          {cat.label}
        </h1>
        <p className="mt-4 max-w-2xl text-[var(--muted)]">{cat.description}</p>

        {category === "home-kitchen" && (
          <section className="mt-10 max-w-3xl" aria-labelledby="appliance-examples">
            <h2 id="appliance-examples" className="text-xl font-semibold">Kitchen and cleaning appliance demos</h2>
            <p className="mt-3 leading-relaxed text-[var(--muted)]">
              Which step does a shopper need to see? For a food dehydrator, that might be how the trays load.
              For a cordless vacuum, it might be how the head moves under furniture.
              Choose one action to show in your main edit and tell us where the video will run.
            </p>
            <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold underline-offset-4">
              <Link className="inline-flex min-h-11 items-center underline" href="/work#fendia-food-dehydrator">Fendia Food Dehydrator</Link>
              <Link className="inline-flex min-h-11 items-center underline" href="/work#dreame-r20-tanglex-cordless-vacuum">Dreame R20 Cordless Vacuum</Link>
            </div>
            <h3 className="mt-5 text-lg font-semibold">How can a US appliance brand film a demo with a sample from China?</h3>
            <p className="mt-3 leading-relaxed text-[var(--muted)]">
              If your supplier is in China, they can send an approved sample to our Qingdao studio once we confirm the receiving details. If the sample is coming from overseas, agree on the shipping arrangements with us first. Send the product link, the exact US retail model, its plug and accessories, and the feature you want shoppers to understand. Let us know where the finished video will appear and any product claims your team has approved.
            </p>
            <p className="mt-3 leading-relaxed text-[var(--muted)]">
              A single-product demo with a simple studio setup starts at $720 in US dollars. We agree on the shoot, finished edits and schedule in your proposal.{" "}
              <Link href="/pricing#filmed-production" className="font-semibold underline underline-offset-4">See what changes the quote</Link>{" "}
              or check our <Link href="/services/product-video-production#sample-shipping" className="font-semibold underline underline-offset-4">sample shipping process</Link>.
            </p>
            <p className="mt-3">
              <Link href="/blog/appliance-product-video-shot-list" className="font-semibold underline underline-offset-4">
                Watch both demos with timecodes and copy the five-shot brief
              </Link>
            </p>
            <p className="mt-3 leading-relaxed text-[var(--muted)]">
              Need a listing demo and shorter ads from the same shoot?{" "}
              <Link href="/blog/one-product-shoot-multiple-marketing-videos" className="font-semibold underline underline-offset-4">Plan the different edits before we film.</Link>
            </p>
          </section>
        )}

        {/* Gallery */}
        <section className="mt-12">
          <h2 className="text-xl font-semibold">
            {isPhotoCategory ? "Example photos" : "Example videos"}
          </h2>

          {isPhotoCategory ? (
            <GalleryLightbox
              items={displayPhotos.map((photo, index) => ({
                ...photo,
                type: "image" as const,
                alt: photo.alt || `${cat.label} photo ${index + 1}`,
              }))}
              masonry={true}
            />
          ) : (
            <>
              <GalleryLightbox
                items={displayVideos.slice(0, 6).map(({ src, title, poster }) => ({
                  src,
                  type: "video" as const,
                  title,
                  poster,
                  ...(src === gagakuCarrierCase.video.src && {
                    caseStudy: { slug: gagakuCarrierCase.slug, href: gagakuCarrierCase.href, placement: "baby_and_kids" },
                  }),
                }))}
              />
              {displayVideos.length > 6 && (
                <Link href={`/work?videocategory=${category}`} className="mt-5 inline-flex text-sm font-semibold underline underline-offset-4 hover:text-[#896333]">
                  View all {displayVideos.length} videos
                </Link>
              )}
            </>
          )}
        </section>

        {/* Use cases */}
        <section className="mt-16">
          <h2 className="text-xl font-semibold">What this is used for</h2>
          <p className="mt-2 max-w-2xl text-[var(--muted)]">
            {cat.label} {isPhotoCategory ? "photography" : "video content"} serves
            multiple purposes across your ecommerce and marketing channels.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {isPhotoCategory ? (
              <>
                <div className="rounded-xl border border-black/[0.08] bg-[var(--surface)] p-6">
                  <p className="font-medium">Amazon listing images</p>
                  <p className="mt-1 text-sm text-[var(--muted)]">
                    Main gallery and A+ content images prepared around your product and the intended listing format.
                  </p>
                </div>
                <div className="rounded-xl border border-black/[0.08] bg-[var(--surface)] p-6">
                  <p className="font-medium">Ecommerce storefronts</p>
                  <p className="mt-1 text-sm text-[var(--muted)]">
                    Shopify, WooCommerce, and other platform imagery with consistent styling that fits your brand identity.
                  </p>
                </div>
                <div className="rounded-xl border border-black/[0.08] bg-[var(--surface)] p-6">
                  <p className="font-medium">Social media content</p>
                  <p className="mt-1 text-sm text-[var(--muted)]">
                    Visuals prepared for the formats used across your social channels.
                  </p>
                </div>
                <div className="rounded-xl border border-black/[0.08] bg-[var(--surface)] p-6">
                  <p className="font-medium">Paid advertising</p>
                  <p className="mt-1 text-sm text-[var(--muted)]">
                    Photography and visual assets prepared for paid campaign placements agreed in the brief.
                  </p>
                </div>
              </>
            ) : (
              <>
                <div className="rounded-xl border border-black/[0.08] bg-[var(--surface)] p-6">
                  <p className="font-medium">Amazon listing video</p>
                  <p className="mt-1 text-sm text-[var(--muted)]">
                    A product video for your Amazon listing that shows the item in use and explains key features.
                  </p>
                </div>
                <div className="rounded-xl border border-black/[0.08] bg-[var(--surface)] p-6">
                  <p className="font-medium">Social media advertising</p>
                  <p className="mt-1 text-sm text-[var(--muted)]">
                    Short-form content for TikTok, Instagram Reels, and Facebook feed — optimised for each platform&apos;s format.
                  </p>
                </div>
                <div className="rounded-xl border border-black/[0.08] bg-[var(--surface)] p-6">
                  <p className="font-medium">Brand film &amp; launch video</p>
                  <p className="mt-1 text-sm text-[var(--muted)]">
                    Cinematic brand storytelling for product launches, trade shows, and investor presentations.
                  </p>
                </div>
                <div className="rounded-xl border border-black/[0.08] bg-[var(--surface)] p-6">
                  <p className="font-medium">Retail &amp; wholesale pitch</p>
                  <p className="mt-1 text-sm text-[var(--muted)]">
                    Professional visual assets for retailer submissions and B2B sales conversations.
                  </p>
                </div>
              </>
            )}
          </div>
        </section>

        <p className="mt-16 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
          Timeline, deliverables, and revision rounds are confirmed in your project proposal.
        </p>

        <div className="mt-12 flex gap-4">
          <CtaButton href="/contact">Discuss a Project</CtaButton>
          <Link
            href={`/services#${isPhotoCategory ? "product-photography" : "video-production"}`}
            className="inline-flex items-center justify-center rounded-lg border border-[var(--amber)] px-7 py-3 text-sm font-medium text-[var(--amber)] transition-colors hover:bg-[var(--amber)] hover:text-black"
          >
            All services
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
