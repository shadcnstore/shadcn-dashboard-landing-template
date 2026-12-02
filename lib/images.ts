/**
 * The pictures Chronicle shows: screenshots, journal covers, the auth art,
 * the paid-template previews and the sample people's portraits. They load
 * from the ShadcnStore CDN (assets.shadcnstore.com), never from public/.
 * Addresses come from lib/images.generated.ts, which scripts/build-images.mjs
 * writes from the asset manifest. To use your own pictures, see "Images" in
 * the README.
 */

import { GENERATED_IMAGES, GENERATED_PORTRAITS } from "./images.generated"

/** One picture: its URL per format and width in pixels. */
export interface CdnImage {
  webp: Record<number, string>
  avif?: Record<number, string>
}

export type ImageName = keyof typeof GENERATED_IMAGES

/**
 * Every picture by name. To use your own, override an entry here, e.g.
 * `"auth/panel": { webp: { 1200: "/brand/sign-in.webp" } }` for a file in public/.
 */
export const IMAGES: Record<ImageName, CdnImage> = {
  ...GENERATED_IMAGES,
}
export const PORTRAITS: Record<number, CdnImage> = GENERATED_PORTRAITS

/** The widths a picture comes in, smallest first. */
export function widthsOf(image: CdnImage): number[] {
  return Object.keys(image.webp)
    .map(Number)
    .sort((a, b) => a - b)
}

/** The largest WebP file: the `src` fallback. */
export function largestSrc(image: CdnImage): string {
  const widths = widthsOf(image)
  return image.webp[widths[widths.length - 1]]
}

/** The WebP width at or above `width`, else the largest: for one-file `<img>`s. */
export function srcAtLeast(image: CdnImage, width: number): string {
  const fit = widthsOf(image).find((candidate) => candidate >= width)
  return fit ? image.webp[fit] : largestSrc(image)
}

/** A `srcSet` of every WebP width. */
export function srcSetOf(image: CdnImage): string {
  return widthsOf(image)
    .map((width) => `${image.webp[width]} ${width}w`)
    .join(", ")
}
