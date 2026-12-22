import type { Page } from "@playwright/test"

import { FIXTURE_ROOM_APP_DOCUMENT } from "./fixture-room-app-document"
import {
  FIXTURE_ROOM_APP_ORIGIN,
  FIXTURE_ROOM_APP_PATHS,
  fixtureRoomAppCatalogJson,
} from "./room-app-fixture"

/**
 * Shared browser-side seams for the local Room E2E suites (#275, #398).
 *
 * External runtime resources used by the production document. Fulfilling them
 * locally keeps a gate hermetic (no Google Fonts, no analytics) and keeps CI
 * traffic out of the production analytics property. Content types must match
 * what the document requested: WebKit refuses a stylesheet served as script.
 */
const EXTERNAL_RUNTIME_RESOURCES: Array<{
  pattern: string
  contentType: string
}> = [
  { pattern: "https://fonts.googleapis.com/**", contentType: "text/css" },
  { pattern: "https://fonts.gstatic.com/**", contentType: "font/woff2" },
  { pattern: "https://umami.bmpi.dev/**", contentType: "text/javascript" },
  {
    pattern: "https://www.googletagmanager.com/**",
    contentType: "text/javascript",
  },
  {
    pattern: "https://www.google-analytics.com/**",
    contentType: "text/javascript",
  },
]

export function installExternalRuntimeStubs(page: Page) {
  return Promise.all(
    EXTERNAL_RUNTIME_RESOURCES.map(({ pattern, contentType }) =>
      page.route(pattern, (route) =>
        route.fulfill({ status: 200, contentType, body: "" })
      )
    )
  )
}

/** Serves the fixture catalog and the fixture App at the trusted App origin. */
export async function installFixtureRoomApp(page: Page) {
  await page.route(`${FIXTURE_ROOM_APP_ORIGIN}/**`, async (route) => {
    const { pathname } = new URL(route.request().url())
    if (pathname === "/_catalog.json") {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        headers: { "access-control-allow-origin": "*" },
        body: fixtureRoomAppCatalogJson(),
      })
      return
    }
    if (FIXTURE_ROOM_APP_PATHS.includes(pathname)) {
      await route.fulfill({
        status: 200,
        contentType: "text/html; charset=utf-8",
        body: FIXTURE_ROOM_APP_DOCUMENT,
      })
      return
    }
    await route.fulfill({
      status: 404,
      contentType: "text/plain",
      body: "fixture: no such resource",
    })
  })
}
