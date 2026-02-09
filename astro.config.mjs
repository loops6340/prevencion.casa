// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import AstroPWA from '@vite-pwa/astro'
// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [
      tailwindcss(),
      

    ]
  },
  integrations: [
    AstroPWA({
      mode: 'development',
      base: '/',
      scope: '/',
      includeAssets: ['favicon.svg'],
      registerType: 'autoUpdate',
      manifest: {
        name: 'Prevención',
        short_name: 'Prevención',
        theme_color: '#ffffff',
        icons: [
          {
            src: 'prev-192x192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: 'prev-512x512.png',
            sizes: '512x512',
            type: 'image/png',
          },
          {
            src: 'prev-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable',
          },
        ],
      },
      workbox: {
        navigateFallback: '/',
        globPatterns: ['**/*.{css,js,html,svg,png,ico,txt}'],
      },
      devOptions: {
        enabled: true,
        navigateFallbackAllowlist: [/^\/$/],
      },
      experimental: {
        directoryAndTrailingSlashHandler: true,
      },
    }),
  ],
});