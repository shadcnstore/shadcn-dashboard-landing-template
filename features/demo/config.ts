import { IMAGES, srcAtLeast } from "@/lib/images"

/**
 * Where the public demo points people. The demo build (DEMO_BUILD=1) and
 * `pnpm dev` show it; a production build (`pnpm build`) never renders these
 * links, so nothing here reaches the people who use your app.
 */
export const isDemo = process.env.NEXT_PUBLIC_DEMO === "1"

/** The "Go further" page and its sidebar link: the public demo, and your own `pnpm dev`. */
export const showGoFurther = isDemo || process.env.NODE_ENV === "development"

export const STORE = "https://shadcnstore.com"
export const REPO = "https://github.com/shadcnstore/shadcn-dashboard-landing-template"

/**
 * A link to ShadcnStore from inside the app. The public demo runs our analytics
 * and records each click as an event, so its links stay clean. Anywhere else
 * (`pnpm dev`) there are no analytics, so the link carries UTM tags instead.
 */
export function outHref(href: string, placement: string): string {
  if (isDemo || !/^https:\/\/([a-z-]+\.)?shadcnstore\.com\//.test(href)) {
    return href
  }
  const url = new URL(href)
  url.search = new URLSearchParams({ utm_source: "chronicle", utm_medium: "app", utm_campaign: "go-further", utm_content: placement }).toString()
  return url.toString()
}

export type TemplateStatus = "live" | "soon"

export interface PaidTemplate {
  slug: string
  name: string
  /** What kind of product it is, in two or three words. */
  kind: string
  /** What it is for, in one sentence. */
  pitch: string
  /** What you get that Chronicle does not have. */
  adds: string[]
  /** The template's page on shadcnstore.com; unlaunched ones without a page point at the catalogue. */
  href: string
  /** "live" shows the price and the live demo; "soon" shows "Coming soon, included in Pro". */
  status: TemplateStatus
  /** One-time price in US dollars, live templates only. */
  price?: number
  demo?: string
  /** A real screenshot of the template, from the CDN (products/* in lib/images.ts). */
  image: string
}

/** A 16:10 product screenshot at least as wide as the 1200px it is drawn at. */
const shot = (slug: "emporium" | "rapport" | "awning" | "runwell" | "momentum") => srcAtLeast(IMAGES[`products/${slug}`], 1200)

/**
 * Every paid template the demo shows, in one place. Launch day is one edit:
 * set `status: "live"`, the `price`, the `demo` and the `href` (LAUNCH.md).
 */
export const PAID_TEMPLATES: PaidTemplate[] = [
  {
    slug: "emporium",
    name: "Emporium",
    kind: "E-commerce admin",
    pitch: "The admin for an online store, working end to end on a year of one store's data.",
    adds: ["Orders, returns and fulfilment", "Products, inventory and collections", "A store assistant that drafts changes for your approval", "Team, billing and API-key settings"],
    href: `${STORE}/templates/dashboards/emporium`,
    status: "live",
    price: 79,
    demo: "https://demo.shadcnstore.com/emporium/",
    image: shot("emporium"),
  },
  {
    slug: "rapport",
    name: "Rapport",
    kind: "AI-native CRM",
    pitch: "A sales CRM where the pipeline reconciles with the forecast and an agent proposes the updates.",
    adds: ["Pipeline board and forecast", "A deal agent that proposes changes as approval cards", "Companies, people and deal records", "Team, quotas, billing and API keys"],
    href: `${STORE}/templates/dashboards/rapport`,
    status: "soon",
    image: shot("rapport"),
  },
  {
    slug: "awning",
    name: "Awning",
    kind: "E-commerce storefront",
    pitch: "The shop your customers see, made as the storefront that pairs with Emporium.",
    adds: ["Editorial home, collections and product pages", "Bag, checkout and account", "Shoppable look-to-cart scenes", "The same catalogue as Emporium"],
    href: `${STORE}/templates`,
    status: "soon",
    image: shot("awning"),
  },
  {
    slug: "runwell",
    name: "Runwell",
    kind: "AI product site",
    pitch: "A multi-page marketing site for an AI agent product, with the product working in the hero.",
    adds: ["A scripted agent demo in the hero", "Product, customers, pricing and security pages", "Changelog and contact", "A dark, characterful theme"],
    href: `${STORE}/templates/landing-pages/runwell`,
    status: "soon",
    image: shot("runwell"),
  },
  {
    slug: "momentum",
    name: "Momentum",
    kind: "Mobile app landing",
    pitch: "A landing page that shows a mobile app on screen and sends people to the stores.",
    adds: ["Phone mock with real app screens", "Features, how it works and pricing", "App Store and Google Play calls to action", "A soft, tactile theme"],
    href: `${STORE}/templates/landing-pages/momentum`,
    status: "soon",
    image: shot("momentum"),
  },
]

/** Pro: every template and block on shadcnstore.com, one payment. */
export const PRO = {
  href: `${STORE}/pricing`,
  price: "$149",
  /** From the Pro plan on shadcnstore.com/pricing. Keep in step with it. */
  includes: [
    "Every paid template's code and design, including the ones above as they launch",
    "Every premium block, and the Figma UI kit",
    "Lifetime access and lifetime updates",
    "Unlimited projects, one developer and one designer licence",
  ],
}

const SCREENS = "https://assets.shadcnstore.com/shadcnstore.com/templates/emporium/screens"

/** Screens that exist in the paid templates and not in Chronicle. Shown as previews in the demo's settings. */
export const PAID_SCREENS = {
  team: {
    title: "Team and roles",
    body: "Invite teammates, set roles with a permission matrix, and see who has access. Emporium and Rapport ship it, wired to their own data.",
    image: `${SCREENS}/team.1280w.3e3b13.webp`,
    alt: "The Team settings screen in Emporium: members, roles and a permission matrix",
  },
  billing: {
    title: "Billing and plans",
    body: "Plan cards, usage meters, the payment method, invoices and a change-plan flow with a proration summary.",
    image: `${SCREENS}/plans.1280w.e99699.webp`,
    alt: "The Plans screen in Emporium: current plan, usage and plan comparison",
  },
  "api-keys": {
    title: "API keys",
    body: "Create keys with scopes, show the secret once, revoke, and watch each key's last use. Part of the paid templates' organisation settings.",
    image: null,
    alt: "",
  },
} as const

export type PaidScreen = keyof typeof PAID_SCREENS
