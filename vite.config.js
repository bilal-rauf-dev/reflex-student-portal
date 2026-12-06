import { defineConfig } from 'vite';
import { offlineShell } from './scripts/precache.mjs';

export default defineConfig({
  base: './',
  plugins: [offlineShell()],
  esbuild: { jsx: 'automatic' },
});
