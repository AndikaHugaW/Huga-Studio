type HelixModule = typeof import("./HelixScene");

let loading: Promise<HelixModule> | undefined;

/**
 * Downloads the 3D scene's chunk and its screenshots, without mounting the canvas. Called on
 * real intent only (the Projects nav item, or the first scroll), so a page that is just
 * opened never requests three.js.
 */
export function prefetchHelix(): Promise<HelixModule | undefined> {
  // Reduced motion shows a plain list, no 3D
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return Promise.resolve(undefined);
  loading ??= import("./HelixScene").then((mod) => {
    mod.preloadHelixTextures();
    return mod;
  });
  return loading.catch(() => {
    loading = undefined; // offline or a stale deploy: let the next call try again
    return undefined;
  });
}
