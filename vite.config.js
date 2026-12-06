import { defineConfig } from 'vite';
import { offlineShell } from './scripts/precache.mjs';

export default defineConfig(({ command, isPreview }) => ({
  base: command === 'serve' && !isPreview ? '/' : '/reflex-student-portal/',
  plugins: [offlineShell()],
  esbuild: { jsx: 'automatic' },
}));
