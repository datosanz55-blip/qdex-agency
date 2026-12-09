import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  root: fileURLToPath(new URL('./pool', import.meta.url)),
  base: '/pool/',
  publicDir: false,
  plugins: [tailwindcss()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('.', import.meta.url)) },
  },
  build: {
    outDir: fileURLToPath(new URL('./public/pool', import.meta.url)),
    emptyOutDir: true,
  },
})
