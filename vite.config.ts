import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// base: './' keeps every asset path relative, so the build works on any host
// (Vercel, Netlify, GitHub Pages sub-folders, or opened straight from disk).
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
