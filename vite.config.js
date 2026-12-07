import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import contentPlugin from './scripts/content-plugin.js'
import pagesPlugin from './scripts/pages-plugin.js'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), contentPlugin(), pagesPlugin()],
})
