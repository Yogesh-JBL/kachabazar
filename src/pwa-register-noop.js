/**
 * No-op for PWA registration when building without vite-plugin-pwa
 * (avoids Rollup/terser hook race with workbox during build).
 * Use npm run build for a working build; use VITE_BUILD_PWA=1 npm run build to include service worker.
 */
export function registerSW() {
  return () => {};
}
