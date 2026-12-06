import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
// GitHub Pages serves the project from /PokedexBattleAdvanced/; development stays at "/".
export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? '/PokedexBattleAdvanced/' : '/',
  plugins: [
    react(),
    // PWA: instalável e funciona offline depois da primeira visita.
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: false,
      includeAssets: ['favicon.svg', 'icons/apple-touch-icon.png'],
      manifest: {
        name: 'PokéAtlas · Battle Advanced',
        short_name: 'PokéAtlas',
        description:
          'Pokédex de Kanto, mapa, guia, montador de equipe e ferramentas de batalha para Pokémon Battle Advanced.',
        lang: 'pt-BR',
        theme_color: '#f8f9f6',
        background_color: '#f8f9f6',
        display: 'standalone',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          {
            src: 'icons/maskable-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        // App, sprites, ícones de itens, fontes e mapa ficam disponíveis offline.
        globPatterns: [
          '**/*.{js,css,html,svg,woff2,ttf}',
          'sprites/*.png',
          'items/*.png',
          'trainers/*.png',
          'icons/*.png',
          'art/kanto-map.webp',
        ],
        maximumFileSizeToCacheInBytes: 3 * 1024 * 1024,
        navigateFallback: 'index.html',
        runtimeCaching: [
          {
            // GIFs animados e artes grandes: cache sob demanda.
            urlPattern: ({ url }) => /\/(pokemon|art)\//.test(url.pathname),
            handler: 'CacheFirst',
            options: {
              cacheName: 'pokeatlas-artwork',
              expiration: { maxEntries: 220 },
            },
          },
        ],
      },
    }),
  ],
  server: { host: '0.0.0.0', allowedHosts: ['.e2b.app'] },
  preview: { host: '0.0.0.0', allowedHosts: ['.e2b.app'] },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('/node_modules/')) return 'vendor';
          if (/\/src\/data\/(pokemon\.json|guide\.js|kanto-map\.js)$/.test(id))
            return 'pokedex-data';
        },
      },
    },
  },
}));
