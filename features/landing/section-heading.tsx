import { IMAGES, largestSrc, srcSetOf } from "@/lib/images"
import { cn } from "@/lib/utils"

/** The Chronicle screens the landing page shows, each in light and dark. */
export type LandingScreen = "overview" | "analytics" | "users" | "tasks"

/** The small pill, heading and lede every landing section opens with (v2's rhythm). */
export function SectionHeading({
  eyebrow,
  title,
  lede,
  align = "center",
  id,
  className,
}: {
  eyebrow: string
  title: string
  lede?: string
  align?: "center" | "start"
  id?: string
  className?: string
}) {
  return (
    <div className={cn("flex max-w-3xl flex-col gap-5", align === "center" && "mx-auto items-center text-center", className)}>
      <p className="w-fit rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary">{eyebrow}</p>
      <h2 id={id} className="text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {lede && <p className="text-lg text-pretty text-muted-foreground">{lede}</p>}
    </div>
  )
}

/** Shared section frame: width, gutters, and room under the sticky header for anchor jumps. */
export function Section({ id, className, children, labelledBy }: { id?: string; className?: string; children: React.ReactNode; labelledBy?: string }) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("scroll-mt-16 py-20 sm:py-28 lg:py-32", className)}>
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  )
}

/** v2's dot grid, faded at the edges. Tokens only, no image. */
export function DotGrid({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 [background-image:radial-gradient(color-mix(in_oklch,var(--primary)_30%,transparent)_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_30%,black,transparent)]",
        className
      )}
    />
  )
}

/** A real Chronicle screen in light and dark. Only the one for the current theme shows (a display: none image is not read out), and the hidden one is lazy, so it is not fetched. */
export function Screenshot({
  name,
  alt,
  sizes,
  width,
  height,
  priority = false,
  className,
}: {
  /** The screen in lib/images.ts, e.g. "users" for landing/users-light and landing/users-dark. */
  name: LandingScreen
  alt: string
  sizes: string
  width: number
  height: number
  priority?: boolean
  className?: string
}) {
  const light = IMAGES[`landing/${name}-light`]
  const dark = IMAGES[`landing/${name}-dark`]
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={largestSrc(light)}
        srcSet={srcSetOf(light)}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
        className={cn("block h-auto w-full dark:hidden", className)}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={largestSrc(dark)}
        srcSet={srcSetOf(dark)}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className={cn("hidden h-auto w-full dark:block", className)}
      />
    </>
  )
}
