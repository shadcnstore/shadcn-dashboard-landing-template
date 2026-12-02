import { describe, expect, it } from "vitest"

import { TEAM } from "@/data/names"
import { PAID_TEMPLATES } from "@/features/demo/config"

import { avatarFor } from "./avatars"
import { IMAGES, PORTRAITS, srcAtLeast, srcSetOf, widthsOf } from "./images"

const CDN = /^https:\/\/assets\.shadcnstore\.com\/shadcnstore\.com\/[a-z0-9/-]+\.\d+w\.[0-9a-f]{6}\.(webp|avif)$/

describe("images", () => {
  it("serves every picture from the CDN, with hashed file names", () => {
    for (const image of [...Object.values(IMAGES), ...Object.values(PORTRAITS)]) {
      expect(widthsOf(image).length).toBeGreaterThan(0)
      for (const url of [...Object.values(image.webp), ...Object.values(image.avif ?? {})]) {
        expect(url).toMatch(CDN)
      }
    }
  })

  it("has a portrait for every number the avatar pools use", () => {
    for (let number = 1; number <= 32; number++) {
      expect(PORTRAITS[number]).toBeDefined()
    }
    for (const member of TEAM) {
      expect(avatarFor(member.name)).toMatch(CDN)
    }
  })

  it("keeps the landing screenshots responsive and the product shots sharp at their drawn width", () => {
    expect(srcSetOf(IMAGES["landing/users-light"]).split(", ").length).toBeGreaterThan(1)
    expect(srcAtLeast(IMAGES["landing/users-light"], 700)).toContain(".720w.")
    for (const template of PAID_TEMPLATES) {
      expect(template.image).toMatch(CDN)
      expect(Number(template.image.match(/\.(\d+)w\./)?.[1])).toBeGreaterThanOrEqual(1200)
    }
  })
})
