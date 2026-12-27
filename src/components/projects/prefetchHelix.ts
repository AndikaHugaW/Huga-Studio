let started = false;

/**
 * Downloads the 3D scene's chunk and its screenshots, without mounting the canvas. Called on
 * real intent only (the Projects nav item, or the first scroll), so a page that is just
 * opened never requests three.js.
 */
export function prefetchHelix() {
  if (started || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; // reduced motion has no 3D
  started = true;
  import("./HelixScene")
    .then((mod) => mod.preloadHelixTextures())
    .catch(() => {
      started = false;
    });
}
