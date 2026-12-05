import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// GitHub Pages serves the project from /PokedexBattleAdvanced/; development stays at "/".
export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? '/PokedexBattleAdvanced/' : '/',
  plugins: [react()],
  server: { host: '0.0.0.0', allowedHosts: ['.e2b.app'] },
  preview: { host: '0.0.0.0', allowedHosts: ['.e2b.app'] },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('/node_modules/')) return 'vendor';
          if (id.includes('/src/data/')) return 'pokedex-data';
        },
      },
    },
  },
}));
