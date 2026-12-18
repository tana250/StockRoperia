import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // base relativa para que funcione al desplegar en GitHub Pages / estático.
  base: './',
})
