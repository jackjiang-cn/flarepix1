import { cdnUrl } from "./cdn";

const slug = "gagaku-baby-carrier";
const frameRoot = `/media/cases/${slug}`;
const videoRoot = "/works/video/case-studies";
const frameDimensions = { width: 1280, height: 720 };

export const gagakuCarrierCase = {
  slug,
  href: `/work/${slug}`,
  title: "GAGAKU Baby Carrier Commercial",
  summary: "A live-action baby carrier commercial filmed with a mother and baby model, with two short edits from the same shoot.",
  video: {
    src: cdnUrl(`${videoRoot}/gagaku-baby-carrier-film-v1.mp4`),
    poster: `${frameRoot}/gagaku-baby-carrier-film-v1.webp`,
    width: 1600,
    height: 900,
    durationSeconds: 42,
    publishedAt: "2026-12-10T07:10:54Z",
  },
  scenes: {
    livingRoom: {
      id: "living-room",
      title: "Living room",
      behindTheScenes: {
        src: cdnUrl(`${videoRoot}/gagaku-baby-carrier-living-room-bts-v1.mp4`),
        duration: "0:24",
      },
      finishedScene: {
        src: cdnUrl(`${videoRoot}/gagaku-baby-carrier-living-room-finished-v1.mp4`),
        duration: "0:11",
      },
      description: "We started wide to show the mother moving through the room with the carrier. On the sofa, a closer angle keeps the baby’s reaction and the front of the carrier in view.",
      onSet: {
        src: `${frameRoot}/gagaku-baby-carrier-living-room-on-set-v1.webp`,
        alt: "A camera operator films the mother and baby on the living-room sofa.",
        ...frameDimensions,
      },
      finished: {
        src: `${frameRoot}/gagaku-baby-carrier-living-room-finished-v1.webp`,
        alt: "The seated mother holds up a toy as the baby rests in the carrier.",
        ...frameDimensions,
      },
    },
    kitchen: {
      id: "kitchen",
      title: "Kitchen",
      behindTheScenes: {
        src: cdnUrl(`${videoRoot}/gagaku-baby-carrier-kitchen-bts-v1.mp4`),
        duration: "0:24",
      },
      finishedScene: {
        src: cdnUrl(`${videoRoot}/gagaku-baby-carrier-kitchen-finished-v1.mp4`),
        duration: "0:07",
      },
      description: "A wide shot establishes the kitchen. The edit cuts closer during food prep so the mother’s hands and the carrier can be seen together.",
      onSet: {
        src: `${frameRoot}/gagaku-baby-carrier-kitchen-on-set-v1.webp`,
        alt: "A camera operator frames the mother and baby as they approach the kitchen island.",
        ...frameDimensions,
      },
      finished: {
        src: `${frameRoot}/gagaku-baby-carrier-kitchen-finished-v1.webp`,
        alt: "A close-up shows the mother stirring food in a glass bowl with the carrier in view.",
        ...frameDimensions,
      },
    },
  },
  shortEdits: [
    {
      id: "everyday-use",
      title: "Everyday Use",
      duration: "0:17",
      description: "Moving through the house, preparing food, and sitting down together.",
      src: cdnUrl(`${videoRoot}/gagaku-baby-carrier-everyday-v1.mp4`),
      poster: `${frameRoot}/gagaku-baby-carrier-everyday-v1.webp`,
    },
    {
      id: "mesh-and-fit",
      title: "Mesh & Fit",
      duration: "0:17",
      description: "A front view of the carrier as worn, with close-ups of the mesh.",
      src: cdnUrl(`${videoRoot}/gagaku-baby-carrier-mesh-fit-v1.mp4`),
      poster: `${frameRoot}/gagaku-baby-carrier-mesh-fit-v1.webp`,
    },
  ],
} as const;
