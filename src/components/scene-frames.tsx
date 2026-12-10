import Image from "next/image";

type SceneFrame = { src: string; alt: string; width: number; height: number };

export default function SceneFrames({ scene, eager = false }: {
  scene: { onSet: SceneFrame; finished: SceneFrame };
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
