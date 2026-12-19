# Packaging MSTREAM with PWABuilder & Android TWA

MSTREAM is configured as a single-manifest Progressive Web App (PWA) ready for [PWABuilder](https://www.pwabuilder.com/) packaging on **Android (TWA)** and **Windows (MSIX)**.

Because TWA and PWABuilder wrap your live Cloudflare Pages deployment (`https://mstream.site`), every push to `main` automatically updates the web app, API proxy (`/api/*`), and installed apps without republishing binaries for normal UI updates.

---

## 1. Deploy to Cloudflare Pages First

Push your changes to `main` so Cloudflare Pages serves the updated:
- `/manifest.webmanifest` (with `maskable` icons, `webp` screenshots, `id`, `scope`, and shortcuts)
- `/sw.js` (with Workbox runtime caching for TMDB images, `/api/*`, and Google Fonts)
- `_headers` (with `no-store` cache rules for `/sw.js` and `/manifest.webmanifest`)

---

## 2. Package with PWABuilder

1. Open [https://www.pwabuilder.com/](https://www.pwabuilder.com/) and enter `https://mstream.site`.
2. Verify all Manifest and Service Worker checks pass.
3. Click **Package for Stores**:
   - **Android (TWA):** Choose **Android** → generate an `.apk` (for direct sideloading / GitHub Releases) or `.aab`.
   - **Windows:** Choose **Windows** → generate an `.msix` / sideloadable package.

---

## 3. Hide the Browser URL Bar on Android (Digital Asset Links)

For an Android TWA to open completely fullscreen (without the Chrome address bar at the top), Android verifies domain ownership via `https://mstream.site/.well-known/assetlinks.json`.

1. Download the `assetlinks.json` file included in your PWABuilder Android zip (or copy the `sha256_cert_fingerprints` from the signing key you used).
2. Save it to:
   ```text
   public/.well-known/assetlinks.json
   ```
   Example format:
   ```json
   [
     {
       "relation": ["delegate_permission/common.handle_all_urls"],
       "target": {
         "namespace": "android_app",
         "package_name": "site.mstream.twa",
         "sha256_cert_fingerprints": ["AA:BB:CC:..."]
       }
     }
   ]
   ```
3. Commit and deploy to Cloudflare Pages. `public/_headers` already serves `/.well-known/assetlinks.json` with `Content-Type: application/json; charset=utf-8`, and the Workbox service worker excludes `/.well-known/` from SPA `navigateFallback`.
4. Verify `https://mstream.site/.well-known/assetlinks.json` returns valid JSON before installing the APK.
