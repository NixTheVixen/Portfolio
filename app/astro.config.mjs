import { defineConfig } from 'astro/config'
import react from '@astrojs/react'
import tailwindcss from '@tailwindcss/vite'

// Static site (Astro SSG) deployed to GitHub Pages at nixthevixen.art.
export default defineConfig({
  site: 'https://nixthevixen.art',
  integrations: [react()],
  server: { host: true, port: 5173 },
  vite: {
    envPrefix: ['VITE_', 'PUBLIC_'],
    plugins: [tailwindcss()],
  },
})
