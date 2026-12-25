/**
 * Camera maths for the scroll "fly-through". Pure functions, no DOM.
 *
 * Scroll progress (0..1) is mapped to a scene coordinate `s`. For scene `i`, `u = s - i`:
 *   u in [-0.3, 0]  the scene grows in from a distance (small → full size, fading in on top of the previous one)
 *   u in [0, 1]     the camera dives toward the scene's focus point
 *   u > 1           the scene is covered by the next one and hidden
 * The outgoing scene stays fully opaque until the incoming one has finished fading in, so the
 * stage background never shows through (no dark flash between scenes).
 */
export interface SceneFrame {
  scale: number;
  opacity: number;
  textOpacity: number;
  textY: number;
}

/** Scroll distance of one scene, in viewport heights. */
export const SCENE_SCROLL_VH = 1.5;

const clamp = (x: number, min = 0, max = 1) => Math.min(max, Math.max(min, x));
const smooth = (edge0: number, edge1: number, x: number) => {
  const t = clamp((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
};

/** Maps scroll progress (0..1) to the scene coordinate; the last scene stops while still on screen. */
export function sceneCoordinate(progress: number, count: number): number {
  return clamp(progress) * (count - 0.15);
}

export function activeScene(s: number, count: number): number {
  return Math.min(count - 1, Math.max(0, Math.floor(s + 0.15)));
}

export function sceneFrame(
  s: number,
  index: number,
  count: number,
): SceneFrame {
  const u = s - index;
  const first = index === 0;
  const last = index === count - 1;

  const enter = first ? 1 : smooth(-0.3, 0, u);
  const opacity = u > 1 && !last ? 0 : enter;
  const scale = u < 0 ? (first ? 1 : 0.62 + 0.38 * enter) : 1 + 0.9 * u;

  const textIn = first ? 1 : smooth(0, 0.14, u);
  const textOut = last ? 0 : smooth(0.6, 0.78, u);
  return {
    scale,
    opacity,
    textOpacity: textIn * (1 - textOut),
    textY: (1 - textIn) * 28 - textOut * 18,
  };
}
