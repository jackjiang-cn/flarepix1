import Image from "next/image";
import Link from "next/link";
import CtaButton from "@/components/cta-button";
import ServiceVideoPreview from "@/components/service-video-preview";
import { companionRobotCase } from "@/config/companion-robot-case";

const { scenes, finishedFilm, behindTheScenes, title, summary } = companionRobotCase;

function SceneFrames({ scene, eager = false }: {
  scene: (typeof scenes)[keyof typeof scenes];
  eager?: boolean;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
      {[
        { ...scene.onSet, label: "On set" },
        { ...scene.finished, label: "Finished frame" },
      ].map(({ src, alt, width, height, label }) => (
        <figure key={src} className="overflow-hidden rounded-md bg-black/15">
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            unoptimized
            loading={eager ? "eager" : "lazy"}
            className="block h-auto w-full"
          />
          <figcaption className="border-t border-current/15 px-4 py-3 text-sm font-medium">{label}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export default function CompanionRobotCase() {
  return (
    <main>
      <section className="bg-[#142d24] text-[#f4f2ec]" aria-labelledby="case-title">
        <div className="mx-auto max-w-7xl px-5 pb-10 pt-8 sm:px-6 sm:pb-14 sm:pt-10">
          <Link href="/work#video-case-studies" className="inline-flex min-h-10 items-center text-sm text-[#d5ddd6] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4">
            <span className="mr-2" aria-hidden="true">←</span> All work
          </Link>
          <div className="mb-7 mt-6 grid gap-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end lg:gap-8">
            <div>
              <p className="text-sm font-medium text-[#d9b87c]">{title}</p>
              <h1 id="case-title" className="mt-2 text-[clamp(2.45rem,6.3vw,5.5rem)] font-semibold leading-[1.01] tracking-[-0.065em]">
                From Set to Screen
              </h1>
            </div>
            <div className="max-w-lg">
              <p className="text-base leading-relaxed text-[#d5ddd6]">{summary}</p>
              <nav className="mt-2 flex flex-wrap gap-x-5" aria-label="Project videos">
                <a href="#behind-the-scenes" className="inline-flex min-h-11 items-center text-sm font-semibold text-[#e6c58b] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4">Behind the Scenes</a>
                <a href="#finished-film" className="inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4">Finished Film</a>
              </nav>
            </div>
          </div>
          <SceneFrames scene={scenes.kitchen} eager />
          <div className="mt-5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <h2 className="font-semibold">{scenes.kitchen.title}</h2>
            <p className="max-w-3xl leading-relaxed text-[#d5ddd6]">{scenes.kitchen.description}</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-6 sm:py-16" aria-labelledby="patio-title">
        <div className="mb-5 flex flex-wrap items-baseline gap-x-6 gap-y-2">
          <h2 id="patio-title" className="text-2xl font-semibold tracking-[-0.035em] sm:text-3xl">{scenes.patio.title}</h2>
          <p className="max-w-3xl leading-relaxed text-[var(--muted)]">{scenes.patio.description}</p>
        </div>
        <SceneFrames scene={scenes.patio} />
      </section>

      <section className="border-y border-[var(--foreground)]/15 bg-[var(--surface)]" aria-labelledby="project-videos-title">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-6 sm:py-16">
          <h2 id="project-videos-title" className="text-3xl font-semibold tracking-[-0.045em] sm:text-4xl">Watch the project</h2>
          <div className="mt-6 grid gap-8 md:grid-cols-2 md:gap-5">
            {[
              { ...behindTheScenes, id: "behind-the-scenes", title: "Behind the Scenes", duration: "1:23" },
              { ...finishedFilm, id: "finished-film", title: "Finished Film", duration: "2:50" },
            ].map(({ id, title, duration, src, poster }) => (
              <article key={id} id={id} className="scroll-mt-24" aria-labelledby={`${id}-title`}>
                <div className="mb-3 flex items-baseline justify-between gap-3">
                  <h3 id={`${id}-title`} className="text-xl font-semibold tracking-[-0.025em]">{title}</h3>
                  <span className="text-sm tabular-nums text-[var(--muted)]">{duration}</span>
                </div>
                <ServiceVideoPreview title={title} src={src} poster={poster} lazyPoster />
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-5 py-10 sm:px-6 sm:py-12">
        <p className="text-sm leading-relaxed text-[var(--muted)]">
          Filming and editing by FlarePix. Original production credited to This is it.
        </p>
        <CtaButton href="/contact" className="min-h-11 focus-visible:outline-2 focus-visible:outline-offset-4">Discuss a Brand Film</CtaButton>
      </div>
    </main>
  );
}
