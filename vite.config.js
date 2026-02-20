import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
// base: '/FUN-COLLAGE/' sets the public base path for GitHub Pages deployment.
// Change this to match your GitHub repo name.
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  base: '/FUN-COLLAGE/',
})
