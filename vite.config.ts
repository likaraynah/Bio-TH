import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig(({ mode }) => ({
  // Production assets must live under the GitHub Pages project path.
  // Keep `/` in development so `npm run dev` stays at http://127.0.0.1:5173/.
  base: mode === 'production' ? '/Bio-TH/' : '/',
  plugins: [react()],
  server: {
    host: '127.0.0.1',
    port: 5173,
  },
  preview: {
    host: '127.0.0.1',
    port: 4173,
  },
}))
