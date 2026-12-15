import { cdnUrl } from "./cdn";

const media = "/media/cases/companion-robot";
const slug = "companion-robot-brand-film";
const onSetDimensions = { width: 1280, height: 720 };
const filmDimensions = { width: 1920, height: 1080 };

export const companionRobotCase = {
  slug,
  href: `/work/${slug}`,
  title: "Companion Robot Brand Film",
  summary: "See how FlarePix filmed and edited a companion robot brand film, from the kitchen setup to the finished night scenes.",
  scenes: {
    kitchen: {
      title: "Kitchen scene",
      onSet: {
        src: `${media}/kitchen-on-set.webp`,
        alt: "A camera rig and light beside the kitchen island as the actor rehearses the scene.",
        ...onSetDimensions,
      },
      finished: {
        src: `${media}/kitchen-sandwich-finished.webp`,
        alt: "The actor holds a sandwich above a plate at the kitchen island, with the companion robot to his right.",
        ...filmDimensions,
      },
      description: "We framed the actor and the robot together across the kitchen island so the sandwich, the actor’s reaction, and the robot’s display read in one shot.",
    },
    patio: {
      title: "Patio scene",
      onSet: {
        src: `${media}/patio-table-on-set.webp`,
        alt: "A camera rig and boom microphone above two seated actors and the companion robot at the patio table.",
        ...onSetDimensions,
      },
      finished: {
        src: `${media}/patio-table-finished.webp`,
        alt: "The two seated actors and companion robot at the same table, with warm string lights behind them.",
        ...filmDimensions,
      },
      description: "We kept the two seated actors and the robot in one frame, using the warm string lights and patterned shadows to give the patio scene depth.",
    },
  },
  finishedFilm: {
    src: cdnUrl("/works/video/case-studies/companion-robot-finished-film-v1.mp4"),
    poster: `${media}/desk-finished-film-poster.webp`,
    ...filmDimensions,
    durationSeconds: 170,
    publishedAt: "2026-12-01T06:18:43Z",
  },
  behindTheScenes: {
    src: cdnUrl("/works/video/case-studies/companion-robot-behind-the-scenes-v1.mp4"),
    poster: `${media}/desk-on-set-poster.webp`,
  },
} as const;
