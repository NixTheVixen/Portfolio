import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Serve assets from the custom domain root in both development and production.
export default defineConfig({
  plugins: [react()],
  base: '/',
})
