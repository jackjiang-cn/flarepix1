import SceneFrames from "@/components/scene-frames";
import ServiceVideoPreview from "@/components/service-video-preview";
import { gagakuCarrierCase } from "@/config/gagaku-carrier-case";

export default function GagakuCarrierDetails() {
  return (
    <>
      <section id="behind-the-scenes" className="mt-12 max-w-[60rem] scroll-mt-24 border-t border-[#1b3b2f]/15 pt-8 sm:mt-14" aria-labelledby="gagaku-approach-title">
        <h2 id="gagaku-approach-title" className="text-2xl font-semibold tracking-[-0.035em] sm:text-3xl">Behind the Scenes</h2>
        <div className="mt-6 grid gap-8 sm:gap-10">
          {Object.values(gagakuCarrierCase.scenes).map((scene) => (
            <article key={scene.id}>
              <h3 className="text-lg font-semibold">{scene.title}</h3>
              <p className="mb-4 mt-2 max-w-3xl leading-relaxed text-[var(--muted)]">{scene.description}</p>
              <SceneFrames
                scene={scene}
                onSetLabel={`Behind the Scenes · ${scene.behindTheScenes.duration}`}
                finishedLabel={`Finished Scene · ${scene.finishedScene.duration}`}
                onSetPreview={(
                  <ServiceVideoPreview
                    title={`${scene.title} behind the scenes`}
                    src={scene.behindTheScenes.src}
                    poster={scene.onSet.src}
                    lazyPoster
                    casePlayback={{ slug: gagakuCarrierCase.slug, version: `bts-${scene.id}`, placement: "case_page" }}
                  />
                )}
                finishedPreview={(
                  <ServiceVideoPreview
                    title={`${scene.title} finished scene`}
                    src={scene.finishedScene.src}
                    poster={scene.finished.src}
                    lazyPoster
                    casePlayback={{ slug: gagakuCarrierCase.slug, version: `finished-${scene.id}`, placement: "case_page" }}
                  />
                )}
              />
            </article>
          ))}
        </div>
      </section>
      <section className="mt-12 max-w-[60rem] border-t border-[#1b3b2f]/15 pt-8 sm:mt-14" aria-labelledby="gagaku-edits-title">
        <h2 id="gagaku-edits-title" className="text-2xl font-semibold tracking-[-0.035em] sm:text-3xl">Short Edits</h2>
        <div className="mt-6 grid gap-7 sm:grid-cols-2 sm:gap-5">
          {gagakuCarrierCase.shortEdits.map(({ id, title, duration, description, src, poster }) => (
            <article key={id}>
              <div className="mb-3 flex items-baseline justify-between gap-3">
                <h3 className="text-lg font-semibold">{title}</h3>
                <span className="text-sm tabular-nums text-[var(--muted)]">{duration}</span>
              </div>
              <ServiceVideoPreview
                title={title}
                src={src}
                poster={poster}
                lazyPoster
                casePlayback={{ slug: gagakuCarrierCase.slug, version: id, placement: "case_page" }}
              />
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{description}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
