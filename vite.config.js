import { copyFileSync } from 'node:fs'
import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Vercel serves dist/404.html, with a 404 status, for any address not listed in
// vercel.json. It is a copy of the app, so visitors still see the site's own 404 page.
const notFoundPage = {
  name: 'not-found-page',
  apply: 'build',
  closeBundle() {
    copyFileSync(resolve('dist/index.html'), resolve('dist/404.html'))
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), notFoundPage],
})
