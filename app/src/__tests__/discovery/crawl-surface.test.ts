import { existsSync, readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"

import { describe, expect, it } from "vitest"

import {
  docsPathFromSlug,
  flattenDocsPages,
  type DocsNavigation,
} from "../../common/docsNav"

const ROOT = process.cwd()

const docsNav = JSON.parse(
  readFileSync(join(ROOT, "../docs/en/navigation.json"), "utf-8")
) as DocsNavigation
const docsUrls = flattenDocsPages(docsNav).map(
  (page) => `https://chat.bf1.bbroot.com${docsPathFromSlug(page.slug)}`
)

describe("robots.txt", () => {
  const robots = readFileSync(join(ROOT, "public/robots.txt"), "utf-8")

  it("allows crawling by default", () => {
    expect(robots).toMatch(/User-agent:\s*\*/)
    expect(robots).toMatch(/Allow:\s*\//)
  })

  it("disallows the API and the Agent MCP endpoint", () => {
    expect(robots).toMatch(/Disallow:\s*\/mcp/)
    expect(robots).toMatch(/Disallow:\s*\/api\//)
  })

  it("does NOT disallow /room — it relies on a page-level noindex meta tag, which crawlers can only read if they're allowed to fetch the page", () => {
    expect(robots).not.toMatch(/Disallow:\s*\/room\b/)
  })

  it("points to the sitemap", () => {
    expect(robots).toMatch(
      /Sitemap:\s*https:\/\/chat.bf1.bbroot.com\/sitemap\.xml/
    )
    expect(robots).toMatch(
      /Sitemap:\s*https:\/\/chat.bf1.bbroot.com\/apps-sitemap\.xml/
    )
  })
})

describe("sitemap.xml", () => {
  const sitemap = readFileSync(join(ROOT, "public/sitemap.xml"), "utf-8")
  const locs = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1])

  it("is well-formed XML with at least one URL", () => {
    expect(sitemap).toMatch(/^<\?xml/)
    expect(sitemap).toContain("<urlset")
    expect(locs.length).toBeGreaterThan(0)
  })

  it("lists exactly the shipped public/discovery pages plus every docs route", () => {
    expect(new Set(locs)).toEqual(
      new Set([
        "https://chat.bf1.bbroot.com/",
        "https://chat.bf1.bbroot.com/use-cases",
        "https://chat.bf1.bbroot.com/remote-agent",
        "https://chat.bf1.bbroot.com/temporary-chat-room",
        "https://chat.bf1.bbroot.com/agent-tasks",
        "https://chat.bf1.bbroot.com/ai-agent-room",
        "https://chat.bf1.bbroot.com/multi-agent-collaboration",
        "https://chat.bf1.bbroot.com/privacy",
        ...docsUrls,
      ])
    )
  })

  it("leaves App discovery and its sitemap to the Lab control plane", () => {
    expect(existsSync(join(ROOT, "src/pages/apps/index.tsx"))).toBe(false)
    expect(existsSync(join(ROOT, "src/pages/apps/whiteboard.tsx"))).toBe(false)
    expect(locs).not.toContain("https://chat.bf1.bbroot.com/apps")
    expect(locs).not.toContain("https://chat.bf1.bbroot.com/apps/whiteboard")
  })

  it("treats /docs/reference/mcp as the canonical MCP URL, never the legacy /developers/mcp", () => {
    expect(locs).not.toContain("https://chat.bf1.bbroot.com/developers/mcp")
    expect(locs).toContain("https://chat.bf1.bbroot.com/docs/reference/mcp")
  })

  it("covers every docs navigation entry, so a new docs page without a sitemap entry fails here", () => {
    expect(docsUrls.length).toBeGreaterThan(1)
    for (const url of docsUrls) {
      expect(locs).toContain(url)
    }
  })

  it("never includes ephemeral room URLs, query strings, or the raw MCP API endpoint", () => {
    for (const loc of locs) {
      // Anchored to the site-root /room page: /docs/concepts/room is a
      // legitimate static docs route, ephemeral room URLs are not.
      expect(loc).not.toMatch(/^https:\/\/chat.bf1.bbroot.com\/room\b/)
      expect(loc).not.toContain("?")
      expect(loc).not.toBe("https://chat.bf1.bbroot.com/mcp")
    }
  })

  it("never includes unshipped future-feature pages", () => {
    const unshipped = [
      "voice-agent",
      "meeting-notes",
      "agent-games",
      "live-translation",
    ]
    for (const loc of locs) {
      for (const slug of unshipped) {
        expect(loc).not.toContain(slug)
      }
    }
  })
})

describe("_document.tsx", () => {
  const source = readFileSync(join(ROOT, "src/pages/_document.tsx"), "utf-8")

  it("does not set a description meta tag (next/document renders unconditionally on every page and next/head does not dedupe plain <meta> tags, so a fallback here would duplicate each page's own description)", () => {
    expect(source).not.toMatch(/name="description"/)
  })

  it("advertises the site-wide llms.txt through the standard describedby link relation", () => {
    expect(source).toContain('rel="describedby"')
    expect(source).toContain('href="https://chat.bf1.bbroot.com/llms.txt"')
  })
})

describe("Future/unshipped discovery pages are not present", () => {
  const unshippedRoutes = [
    "voice-agent.tsx",
    "meeting-notes.tsx",
    "agent-games.tsx",
    "live-translation.tsx",
    "private-voice-chat.tsx",
  ]

  it.each(unshippedRoutes)("src/pages/%s does not exist yet", (file) => {
    expect(existsSync(join(ROOT, "src/pages", file))).toBe(false)
  })
})

describe("Legacy /developers/mcp migration", () => {
  it("the old TSX page is gone, not kept alive behind the redirect", () => {
    expect(existsSync(join(ROOT, "src/pages/developers/mcp.tsx"))).toBe(false)
  })

  it("next.config permanently redirects /developers/mcp to the canonical docs URL", () => {
    const config = readFileSync(join(ROOT, "../app/next.config.js"), "utf-8")
    expect(config).toContain('source: "/developers/mcp"')
    expect(config).toContain('destination: "/docs/reference/mcp"')
    expect(config).toContain("permanent: true")
  })
})

describe("No stale immediate-expiry copy in public surfaces", () => {
  const publicSources = [
    ...readdirSync(join(ROOT, "src/pages"), { recursive: true })
      .filter((f) => String(f).endsWith(".tsx"))
      .map((f) => join(ROOT, "src/pages", String(f))),
    ...readdirSync(join(ROOT, "../docs/en"), {
      recursive: true,
    })
      .filter((f) => String(f).endsWith(".md"))
      .map((f) => join(ROOT, "../docs/en", String(f))),
  ]

  it("rooms are never described as closing immediately once everyone has left", () => {
    for (const file of publicSources) {
      const source = readFileSync(file, "utf-8")
      expect(
        source,
        `${file} contains stale immediate-expiry wording`
      ).not.toMatch(/closes?\s+(?:automatically\s+)?once everyone has left/i)
    }
  })
})
