import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  base: '/',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        en: resolve(__dirname, 'en/index.html'),
        impressumHtml: resolve(__dirname, 'recht/impressum.html'),
        datenschutzHtml: resolve(__dirname, 'recht/datenschutz.html'),
        datenschutzDir: resolve(__dirname, 'recht/datenschutz/index.html'),
        impressumDir: resolve(__dirname, 'impressum/index.html'),
      },
    },
  },
});
