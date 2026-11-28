// Plain static build for GitHub Pages. The default config targets a worker host.
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: { outDir: 'dist-pages', emptyOutDir: true },
});
