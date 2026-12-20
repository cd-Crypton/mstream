import { defineConfig, loadEnv } from 'vite'
import path from "path"
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa';
import Sitemap from 'vite-plugin-sitemap'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [
      react(),
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: [
          'icons/favicon.ico',
          'icons/apple-icon-180x180.png',
          'icons/maskable-icon-512x512.png',
          'icons/maskable-icon-192x192.png',
        ],
        manifest: {
          id: '/',
          name: 'MSTREAM',
          short_name: 'MSTREAM',
          description:
            'A modern, fast, and fluid movie and TV show streaming experience.',
          start_url: '/',
          scope: '/',
          display: 'standalone',
          display_override: ['window-controls-overlay', 'standalone'],
          orientation: 'any',
          lang: 'en',
          dir: 'auto',
          theme_color: '#07070a',
          background_color: '#07070a',
          categories: ['entertainment'],
          prefer_related_applications: false,
          icons: [
            {
              src: '/logo/mstream_(512x512).png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/icons/maskable-icon-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
            {
              src: '/icons/android-icon-192x192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/icons/maskable-icon-192x192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'maskable',
            },
            {
              src: '/icons/apple-icon-180x180.png',
              sizes: '180x180',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/icons/favicon-96x96.png',
              sizes: '96x96',
              type: 'image/png',
              purpose: 'any',
            },
          ],
          screenshots: [
            {
              src: '/img/landingpage.webp',
              sizes: '1600x805',
              type: 'image/webp',
              form_factor: 'wide',
              label: 'MSTREAM Home - Desktop',
            },
            {
              src: '/img/landingpage-mobile.webp',
              sizes: '390x760',
              type: 'image/webp',
              form_factor: 'narrow',
              label: 'MSTREAM Home - Mobile',
            },
          ],
          shortcuts: [
            {
              name: 'Home',
              url: '/',
              description: 'Browse trending movies and TV shows',
              icons: [
                {
                  src: '/icons/favicon-96x96.png',
                  sizes: '96x96',
                  type: 'image/png',
                },
              ],
            },
            {
              name: 'Movies',
              url: '/movies',
              description: 'Explore movies catalog',
              icons: [
                {
                  src: '/icons/favicon-96x96.png',
                  sizes: '96x96',
                  type: 'image/png',
                },
              ],
            },
            {
              name: 'TV Shows',
              url: '/tv-shows',
              description: 'Explore TV shows catalog',
              icons: [
                {
                  src: '/icons/favicon-96x96.png',
                  sizes: '96x96',
                  type: 'image/png',
                },
              ],
            },
            {
              name: 'My Library',
              url: '/library',
              description: 'View your saved titles',
              icons: [
                {
                  src: '/icons/favicon-96x96.png',
                  sizes: '96x96',
                  type: 'image/png',
                },
              ],
            },
          ],
        },
        workbox: {
          globPatterns: [
            '**/*.{js,css,html,ico,png,jpg,jpeg,webp,svg,woff,woff2,ttf,eot,xml,txt}',
          ],
          cleanupOutdatedCaches: true,
          clientsClaim: true,
          skipWaiting: true,
          navigateFallback: '/index.html',
          navigateFallbackDenylist: [/^\/api\//, /^\/\.well-known\//],
          runtimeCaching: [
            {
              urlPattern: /^https:\/\/image\.tmdb\.org\/t\/p\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'tmdb-images',
                expiration: {
                  maxEntries: 200,
                  maxAgeSeconds: 60 * 60 * 24 * 30,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /^\/api\/.*/i,
              handler: 'NetworkFirst',
              options: {
                cacheName: 'tmdb-api',
                networkTimeoutSeconds: 4,
                expiration: {
                  maxEntries: 100,
                  maxAgeSeconds: 60 * 60 * 24,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
              handler: 'StaleWhileRevalidate',
              options: {
                cacheName: 'google-fonts-stylesheets',
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'google-fonts-webfonts',
                expiration: {
                  maxEntries: 20,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
          ],
        },
      }),
      Sitemap({ 
        hostname: 'https://mstream.site',
        dynamicRoutes: [
          '/movies?sort_by=popularity.desc&include_adult=false&include_video=false&language=en-US&page=1',
          '/tv-shows?sort_by=popularity.desc&include_adult=false&include_null_first_air_dates=false&language=en-US&page=1',
          '/popular?include_adult=false&include_video=false&language=en-US&page=1',
          '/upcoming',
          '/top-rated',
          '/watch?type=movie&id=1523145',
          '/watch?type=movie&id=1197137',
          '/watch?type=movie&id=1114967',
          '/watch?type=movie&id=1571470',
          '/watch?type=movie&id=617126'
        ],
        robots: [
          {
            userAgent: '*',
            allow: '/',
            disallow: '/api/',
            crawlDelay: 2,
          },
        ]
      }),
    ],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./"),
      },
    },
    build: {
      target: "es2022",
      outDir: "dist",
      assetsDir: "assets",
    },
    server: {
      proxy: {
        '/api': {
          target: 'https://api.themoviedb.org/3',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, ''),
          configure: (proxy, options) => {
            proxy.on('proxyReq', (proxyReq, req, res) => {
              if (env.VITE_TMDB_READ_ACCESS_TOKEN) {
                proxyReq.setHeader('Accept', 'application/json');
                proxyReq.setHeader('Authorization', `Bearer ${env.VITE_TMDB_READ_ACCESS_TOKEN}`);
              }
            });
          }
        }
      }
    }
  }
})
