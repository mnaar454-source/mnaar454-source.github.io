import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Relative base: works for any GitHub Pages repository name.
export default defineConfig({ base: './', plugins: [react(), tailwindcss()] })
