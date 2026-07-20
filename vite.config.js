import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'path'
import { fileURLToPath } from 'url'

const __dirname = fileURLToPath(new URL('.', import.meta.url))

export default defineConfig({
  base: 'deeokafor.github.io/evotechpro/',
  plugins: [
    tailwindcss(),
  ],
    build: {
    rollupOptions: {
      input: {
        // Point Rollup directly to the HTML files serving as page entries
        main: resolve(__dirname, 'index.html'),
        about: resolve(__dirname, 'about/index.html'),
        services: resolve(__dirname, 'services/index.html'),
        contact: resolve(__dirname, 'contact/index.html'),
      },
    },
  },
})