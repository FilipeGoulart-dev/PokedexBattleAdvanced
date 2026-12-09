import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
// Base do build: '/PokedexBattleAdvanced/' em produção (padrão) e
// '/PokedexBattleAdvanced/preview/pr-<N>/' nos previews de PR, via VITE_BASE_PATH.
// GitHub Pages serves the project from /PokedexBattleAdvanced/; development stays at "/".
const base = process.env.VITE_BASE_PATH || '/PokedexBattleAdvanced/';
// Build de preview: qualquer base diferente da de produção.
const isPreviewBuild = base !== '/PokedexBattleAdvanced/';

export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? base : '/',
  plugins: [
    react(),
    // PWA: instalável e funciona offline depois da primeira visita.
    // Desativado nos builds de preview: o service worker registrado no
    // escopo de produção poderia servir o preview com cache velho e
    // atrapalhar o teste da PR (opção `disable` do vite-plugin-pwa).
    VitePWA({
      disable: isPreviewBuild,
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
        maximumFileSizeToCacheInBytes: 8 * 1024 * 1024,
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
