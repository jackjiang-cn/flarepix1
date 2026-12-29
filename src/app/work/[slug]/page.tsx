import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CompanionRobotCase from "@/components/companion-robot-case";
import QuoteLink from "@/components/quote-link";
import Footer from "@/components/footer";
import GagakuCarrierDetails from "@/components/gagaku-carrier-details";
import ServiceVideoPreview from "@/components/service-video-preview";
import Header from "@/components/header";
import { companionRobotCase } from "@/config/companion-robot-case";
import { gagakuCarrierCase } from "@/config/gagaku-carrier-case";
import { workCasePath, workCaseStudies, workSiteUrl } from "@/config/work-case-studies";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return workCaseStudies.map(({ slug }) => ({ slug }));
}

async function getCaseStudy(params: Props["params"]) {
  const { slug } = await params;
  const project = workCaseStudies.find((candidate) => candidate.slug === slug);
  if (!project) notFound();

  return project;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await getCaseStudy(params);
  const url = `${workSiteUrl}${workCasePath(project.slug)}`;
  const isCommercial = project.slug === companionRobotCase.slug || project.slug === gagakuCarrierCase.slug;
  const title = `${project.title}${isCommercial ? "" : " Video"} | FlarePix`;
  const poster = new URL(project.video.poster, workSiteUrl).href;

  return {
    title,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: project.summary,
      url,
      type: "website",
      images: [{ url: poster, alt: project.title }],
      videos: [{ url: new URL(project.video.src, workSiteUrl).href, width: project.video.width, height: project.video.height, type: "video/mp4" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.summary,
      images: [poster],
    },
  };
}

export default async function WorkCaseStudyPage({ params }: Props) {
  const project = await getCaseStudy(params);
  const { video } = project;
  const isGagakuCarrier = project.slug === gagakuCarrierCase.slug;
  const url = `${workSiteUrl}${workCasePath(project.slug)}`;
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "VideoObject",
      name: project.title,
      description: project.summary,
      thumbnailUrl: [new URL(video.poster, workSiteUrl).href],
      uploadDate: video.publishedAt,
      duration: `PT${video.durationSeconds}S`,
      contentUrl: video.src,
      url,
      creator: { "@type": "Organization", name: "FlarePix", url: workSiteUrl },
      mainEntityOfPage: url,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${workSiteUrl}/` },
        { "@type": "ListItem", position: 2, name: "Work", item: `${workSiteUrl}/work` },
        { "@type": "ListItem", position: 3, name: project.title, item: url },
      ],
    },
  ];
  const schemaMarkup = <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />;

  if (project.slug === companionRobotCase.slug) {
    return (
      <>
        <Header />
        {schemaMarkup}
        <CompanionRobotCase />
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="mx-auto max-w-7xl px-6 pb-20 pt-10 sm:pb-24 sm:pt-14">
        {schemaMarkup}
        <Link href="/work#video-case-studies" className="text-sm text-[var(--muted)] underline-offset-4 hover:underline">
          <span aria-hidden="true">← </span>All work
        </Link>
        <h1 className="mb-5 mt-4 max-w-4xl text-[clamp(2.1rem,5vw,4rem)] font-semibold leading-[1.06] tracking-[-0.055em] sm:mb-7">
          {project.title}
        </h1>
        {isGagakuCarrier ? (
          <div className="max-w-[60rem]">
            <ServiceVideoPreview
              title={project.title}
              src={video.src}
              poster={video.poster}
              casePlayback={{ slug: project.slug, version: "main", placement: "case_page" }}
            />
          </div>
        ) : (
          <video
            controls
            playsInline
            preload="none"
            poster={video.poster}
            width={video.width}
            height={video.height}
            aria-label={project.title}
            style={{ aspectRatio: `${video.width} / ${video.height}` }}
            className="block h-auto w-full max-w-[60rem] rounded-md bg-[#142e25] object-contain focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            <source src={video.src} type="video/mp4" />
            Your browser does not support video playback.
          </video>
        )}
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">{project.summary}</p>

        {isGagakuCarrier ? <GagakuCarrierDetails /> : (
          <section className="mt-12 max-w-[60rem] border-t border-[#1b3b2f]/15 pt-8 sm:mt-14" aria-labelledby="production-approach">
            <h2 id="production-approach" className="text-2xl font-semibold tracking-[-0.035em] sm:text-3xl">Production approach</h2>
            <div className="mt-5 grid gap-6 sm:grid-cols-2 sm:gap-10">
              {project.approach.map((step) => (
                <div key={step.title}>
                  <h3 className="text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-[var(--muted)]">{step.description}</p>
                </div>
              ))}
            </div>
            {project.article && (
              <Link href={project.article.href} className="mt-6 inline-flex min-h-10 items-center text-sm font-semibold underline underline-offset-4 hover:text-[#896333]">
                {project.article.label}
              </Link>
            )}
          </section>
        )}

        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
          <QuoteLink placement="case" caseStudy={project.slug} service={isGagakuCarrier ? "film" : "demo"}>Get a quote for a similar shoot</QuoteLink>
          <Link href="/services/product-video-production" className="inline-flex min-h-10 items-center text-sm font-semibold underline underline-offset-4 hover:text-[#896333]">
            Explore product video production
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
