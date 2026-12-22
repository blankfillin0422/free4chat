import React, { useEffect } from "react"

import { AppProps } from "next/app"
import { useRouter } from "next/router"
import Script from "next/script"

import "../styles/tailwind.css"
// Initialize the page lifecycle observer before the dynamically loaded Room
// consumer can run; the initial pageshow event is delivered only once.
import "../common/roomLifecycleDiagnostics"

function MyApp({ Component, pageProps }: AppProps): React.JSX.Element {
  const router = useRouter()
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .getRegistrations()
        .then((regs) => regs.forEach((r) => r.unregister()))
    }
  }, [])

  // The Room is a working media surface: never draw the CRT scanline and
  // vignette overlays over video, screen share, or image previews.
  const isRoomSurface = router.pathname.startsWith("/room")

  return (
    <>
      {/*
        WebRTC adapter shim, vendored as public/webrtc-adapter.js
        (webrtc-adapter 8.1.2, previously loaded from cdnjs). Self-hosted so
        a Room never depends on the CDN: when it is unreachable the browser
        logs a failed request on every page load, and nothing in the app
        needs the CDN copy — the file is identical, served same-origin.
      */}
      <Script src="/webrtc-adapter.js" />
      <div
        className={isRoomSurface ? "min-h-screen" : "retro-scope min-h-screen"}
      >
        <Component {...pageProps} />
      </div>
    </>
  )
}

export default MyApp
