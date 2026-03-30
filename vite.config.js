import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import { visualizer } from 'rollup-plugin-visualizer'

/** Netlify setzt URL / DEPLOY_PRIME_URL beim Build; lokal optional VITE_SITE_URL. */
function ogImageInjectPlugin() {
  return {
    name: 'og-image-inject',
    transformIndexHtml(html) {
      const raw = (process.env.URL || process.env.DEPLOY_PRIME_URL || process.env.VITE_SITE_URL || '').trim()
      if (!raw) return html
      const base = raw.replace(/\/$/, '')
      const imageUrl = `${base}/codesnap/codesnap-logo.png`
      const block = `    <meta property="og:image" content="${imageUrl}" />\n    <meta name="twitter:image" content="${imageUrl}" />\n`
      return html.replace(
        /<meta name="twitter:card" content="summary" \/>/,
        `${block}    <meta name="twitter:card" content="summary_large_image" />`
      )
    },
  }
}

export default defineConfig(({ mode }) => ({
  build: {
    target: 'es2022',
    reportCompressedSize: false,
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react-dom')) return 'vendor-react-dom'
          if (id.includes('node_modules/react-router')) return 'vendor-router'
          if (id.includes('node_modules/react/')) return 'vendor-react'
          if (id.includes('node_modules/idb')) return 'vendor-idb'
        },
      },
    },
  },
  plugins: [
    ogImageInjectPlugin(),
    react(),
    mode === 'analyze' &&
      visualizer({
        filename: 'tools/bundle-stats.html',
        gzipSize: true,
        open: false,
        template: 'treemap',
      }),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'CodeSnap',
        short_name: 'CodeSnap',
        description: 'IHK lernen mit Fokus – Karteikarten, Prüfung, Statistik (PWA).',
        theme_color: '#0c0e12',
        background_color: '#061018',
        display: 'standalone',
        scope: '/',
        start_url: '/',
        icons: [
          { src: '/codesnap/codesnap-logo.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: '/pwa-192.svg', sizes: '192x192', type: 'image/svg+xml' },
          { src: '/pwa-512.svg', sizes: '512x512', type: 'image/svg+xml', purpose: 'maskable' },
        ],
      },
      workbox: {
        navigateFallback: '/index.html',
        navigateFallbackDenylist: [/^\/assets\/game\/aufgaben\//i],
        // png drin: startscreen-bg + icons – aber NICHT den riesigen Starter-Pack precachen
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff,woff2}'],
        globIgnores: ['**/node_modules/**', '**/Starterd Pack*/**'],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts-cache',
              expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 365 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
          {
            urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'gstatic-fonts-cache',
              expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 365 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
    }),
  ].filter(Boolean),
  /** Root-Hosting (Netlify o.ä.): Deep-Links wie /battle/arena müssen /assets/… laden, nicht ./assets unter /battle/. */
  base: '/',
}))
