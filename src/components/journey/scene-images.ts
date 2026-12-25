/**
 * Artwork used by each scene (editorial illustrations in /public/images/journey).
 * To use a real photograph instead, drop the file in /public/images and change `src`.
 * `alt` is a key of `dict.journey.alt`.
 */
export const SCENE_IMAGES = {
  heritage: { src: "/images/journey/heritage.webp", alt: "heritage", position: "50% 50%" },
  harvest: { src: "/images/journey/harvest.webp", alt: "harvest", position: "50% 40%" },
  quality: { src: "/images/journey/quality.webp", alt: "quality", position: "50% 60%" },
  table: { src: "/images/journey/table.webp", alt: "table", position: "50% 60%" },
} as const;

export type ImageSceneId = keyof typeof SCENE_IMAGES;
