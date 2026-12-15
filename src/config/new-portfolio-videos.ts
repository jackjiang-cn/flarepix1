const newVideos = {
  "ai-lets-make-baby-muslin-blanket": ["AI Baby Muslin Blanket – Let’s Make", "video-kids", ["ai"]],
  "ai-baby-sensory-cloth-book": ["AI Baby Sensory Cloth Book", "video-kids", ["ai"]],
  "ai-baby-rocker": ["AI Baby Rocker", "video-kids", ["ai"]],
  "ai-long-slot-touchscreen-toaster": ["AI Long-Slot Touchscreen Toaster", "home-kitchen", ["ai"]],
  "ai-food-warming-mat": ["AI Food Warming Mat", "home-kitchen", ["ai"]],
  "ai-tennis-apparel": ["AI Tennis Apparel Campaign", "fashion", ["ai"]],
  "windproof-down-jacket": ["Windproof Down Jacket", "fashion", ["advertising"]],
  "menswear-country-estate": ["Country Estate Menswear Film", "fashion", ["film"]],
  "degaia-menswear": ["DEGAIA Menswear Film", "fashion", ["film"]],
  "dreame-r20-tanglex-cordless-vacuum": ["Dreame R20 TangleX Cordless Vacuum", "home-kitchen", ["advertising","demonstration"]],
  "xqiao-treadmill": ["XQIAO Treadmill Film", "video-sports", ["film"], 2],
  "renogy-phoenix-500-power-station": ["Renogy Phoenix 500 Portable Power Station", "electronics", ["demonstration"]],
  "andaseat-gaming-chair-black-friday": ["AndaSeat Gaming Chair – Black Friday", "home-kitchen", ["advertising"]],
  "modular-board-game-table": ["Modular Board Game Table", "home-kitchen", ["demonstration"]],
  "donner-electronic-drum-kit": ["Donner Electronic Drum Kit", "electronics", ["advertising"]],
  "yohood-backyard-trampoline": ["Yohood Backyard Trampoline", "video-kids", ["advertising"]],
  "therun-incline-treadmill": ["THERUN Incline Treadmill", "video-sports", ["demonstration"]],
  "bean-bag-lounge-chair": ["Bean Bag Lounge Chair", "home-kitchen", ["advertising"]],
  "cordless-pet-water-fountain": ["Cordless Pet Water Fountain", "pet-products", ["demonstration"]],
  "companion-robot-dog": ["Companion Robot Dog", "electronics", ["advertising","demonstration"]],
  "lankeleisi-electric-bike": ["LANKELEISI Electric Bike", "video-sports", ["advertising","demonstration"]],
  "goveelife-ice-maker-black-friday": ["GoveeLife Ice Maker – Black Friday", "home-kitchen", ["advertising"]],
  "smart-thermostat": ["Smart Thermostat Commercial", "electronics", ["advertising","demonstration"]],
  "fendia-food-dehydrator": ["Fendia Food Dehydrator", "home-kitchen", ["demonstration"]],
  "elemuse-dorm-mattress-topper": ["Elemuse Dorm Mattress Topper", "home-kitchen", ["advertising"]],
  "aemio-massage-gun": ["Aemio Percussion Massage Gun", "video-sports", ["advertising","demonstration"]],
  "sweekar-interactive-digital-pet": ["Sweekar Interactive Digital Pet", "electronics", ["advertising","demonstration"]],
  "cozeware-freshflow-air-purifier": ["Cozeware FreshFlow Air Purifier", "home-kitchen", ["advertising","demonstration"]],
  "xt-ehy-interactive-display": ["XT-EHY 4K Interactive Display", "electronics", ["demonstration"]],
  "furbhome-smart-litter-box": ["FurbHome Smart Litter Box Cabinet", "pet-products", ["demonstration"]],
  "roborock-f25-pro-turbo-combo": ["Roborock F25 Pro Turbo Combo", "home-kitchen", ["advertising","demonstration"]],
  "aigowl-t1-ed-binoculars": ["AIGOWL T1 ED Binoculars", "video-sports", ["advertising","demonstration"]],
  "evoto-wedding-video-editing": ["Evoto Wedding Video Editing", "electronics", ["demonstration"]],
  "colorsun-x13-dtf-printer": ["ColorSun X13 DTF Printer", "electronics", ["demonstration"]],
  "lyra-2500-pro-balcony-solar-storage": ["Lyra 2500 Pro Balcony Solar Storage", "electronics", ["advertising","demonstration"]],
  "voxmeta-automotive-3d-scanner": ["VoxMeta Automotive 3D Scanner Case Study", "electronics", ["demonstration"]],
  "aeslit-modular-light-board": ["AESLIT Modular Light Board – Holiday", "electronics", ["advertising"]],
  "twelvetooo-hw10-outdoor-projector-light": ["Twelvetooo HW10 Outdoor Projector Light", "electronics", ["advertising","demonstration"]],
  "portable-fingertip-pulse-oximeter": ["Portable Fingertip Pulse Oximeter", "health-mobility", ["demonstration"]],
  "ryvfit-smart-cycling-helmet": ["RYVFit Smart Cycling Helmet", "video-sports", ["advertising","demonstration"]],
  "luwu-dynamics-wheel-legged-robot": ["Luwu Dynamics Wheel-Legged Robot", "electronics", ["demonstration"]],
} as const;

export function newPortfolioVideo(slug: keyof typeof newVideos) {
  const [title, category, types, videoVersion = 1] = newVideos[slug];
  const file = `/works/video/portfolio-2026-11-28/${slug}`;
  const anchorId = slug === "dreame-r20-tanglex-cordless-vacuum" || slug === "fendia-food-dehydrator"
    ? slug
    : undefined;
  return { title, category, types, anchorId, src: `${file}-v${videoVersion}.mp4`, poster: `${file}-v1.webp` };
}

export const newPortfolioVideos = (Object.keys(newVideos) as Array<keyof typeof newVideos>).map(newPortfolioVideo);
