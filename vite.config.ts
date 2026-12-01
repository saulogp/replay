import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Caminhos relativos: o mesmo build funciona no GitHub Pages (saulogp.github.io/replay/)
  // e no APK do Android (Capacitor serve a partir da raiz).
  base: './',
  plugins: [react()],
})
