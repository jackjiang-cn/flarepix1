import Image from "next/image";
import type { ReactNode } from "react";

type SceneFrame = { src: string; alt: string; width: number; height: number };

export default function SceneFrames({
  scene,
  eager = false,
  onSetLabel = "On set",
  onSetPreview,
  finishedLabel = "Finished frame",
  finishedPreview,
}: {
  scene: { onSet: SceneFrame; finished: SceneFrame };
  eager?: boolean;
  onSetLabel?: string;
  onSetPreview?: ReactNode;
  finishedLabel?: string;
  finishedPreview?: ReactNode;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
      {[
        { ...scene.onSet, label: onSetLabel, preview: onSetPreview },
        { ...scene.finished, label: finishedLabel, preview: finishedPreview },
      ].map(({ src, alt, width, height, label, preview }) => (
        <figure key={src} className="overflow-hidden rounded-md bg-black/15">
          {preview ?? (
            <Image
              src={src}
              alt={alt}
              width={width}
              height={height}
              unoptimized
              loading={eager ? "eager" : "lazy"}
              className="block h-auto w-full"
            />
          )}
          <figcaption className="border-t border-current/15 px-4 py-3 text-sm font-medium">{label}</figcaption>
        </figure>
      ))}
    </div>
  );
}
