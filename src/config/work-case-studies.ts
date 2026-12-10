import { cdnUrl } from "./cdn";
import { companionRobotCase } from "./companion-robot-case";
import { gagakuCarrierCase } from "./gagaku-carrier-case";
import { homepageVideos } from "./homepage-videos";

export const workSiteUrl = "https://www.flarepix.com";

type WorkCaseStudy = {
  slug: string;
  title: string;
  summary: string;
  approach: { title: string; description: string }[];
  video: {
    src: string;
    poster: string;
    width: number;
    height: number;
    durationSeconds: number;
    publishedAt: string;
  };
  article?: { href: string; label: string };
};

// Dates refer to the public R2 releases of the films. Arboleaf uses a
// browser-compatible encode of the same film.
export const momcozyCaseStudy: WorkCaseStudy = {
  slug: "momcozy-d8-baby-bottle-washer",
  title: homepageVideos.momcozyD8.title,
  summary: "A product demonstration that follows the Momcozy D8 from loading bottles and accessories to showing how water moves inside the washer.",
  approach: [
    {
      title: "Show the routine in a real setting",
      description: "A nighttime kitchen scene gives the demonstration a familiar starting point. The camera follows the caregivers from the countertop to the open washer so viewers can see where the bottles and smaller parts go.",
    },
    {
      title: "Show what happens inside",
      description: "Close-ups show the rack and front display. The film then switches to cutaway graphics to show how water moves through the washer during the cycle.",
    },
  ],
  video: {
    src: cdnUrl(homepageVideos.momcozyD8.src.split("/").map(encodeURIComponent).join("/")),
    poster: `${workSiteUrl}${homepageVideos.momcozyD8.poster}`,
    width: 1080,
    height: 608,
    durationSeconds: 106,
    publishedAt: "2026-06-02T05:49:12Z",
  },
  article: {
    href: "/blog/amazon-product-video-requirements-guide",
    label: "Plan an Amazon listing video",
  },
};

export const arboleafCaseStudy: WorkCaseStudy = {
  slug: "arboleaf-body-composition-scale",
  title: "Arboleaf Body Composition Scale",
  summary: "An Amazon listing video that shows how to stand on the Arboleaf scale, use the handheld electrodes, and read the results in the companion app.",
  approach: [
    {
      title: "Film from the floor up",
      description: "The living-room set puts the scale in a familiar setting. Floor-level shots show where to place each foot, and closer shots show how to lift and hold the handle.",
    },
    {
      title: "Follow the reading into the app",
      description: "The edit moves from the display on the scale to the app screen. Fitness scenes put those readings in the context of an everyday exercise routine.",
    },
  ],
  video: {
    src: cdnUrl("/works/video/case-studies/arboleaf-body-composition-scale-v1.mp4?v=1d95c3ca"),
    poster: cdnUrl("/works/Case%20screenshots/Arboleaf-Smart-Scale-compressed.jpg"),
    width: 1280,
    height: 720,
    durationSeconds: 40,
    publishedAt: "2026-06-05T08:27:42Z",
  },
  article: {
    href: "/blog/arboleaf-product-video-case-study",
    label: "Read the Arboleaf production notes",
  },
};

const companionRobotCaseStudy: WorkCaseStudy = {
  slug: companionRobotCase.slug,
  title: companionRobotCase.title,
  summary: companionRobotCase.summary,
  video: companionRobotCase.finishedFilm,
  approach: Object.values(companionRobotCase.scenes).map(({ title, description }) => ({ title, description })),
};

const gagakuCarrierCaseStudy: WorkCaseStudy = {
  slug: gagakuCarrierCase.slug,
  title: gagakuCarrierCase.title,
  summary: gagakuCarrierCase.summary,
  video: gagakuCarrierCase.video,
  approach: Object.values(gagakuCarrierCase.scenes),
};

export const featuredWorkCaseStudies = [gagakuCarrierCaseStudy, companionRobotCaseStudy, arboleafCaseStudy];
export const workCaseStudies = [...featuredWorkCaseStudies, momcozyCaseStudy];

export function workCasePath(slug: string) {
  return `/work/${slug}`;
}
