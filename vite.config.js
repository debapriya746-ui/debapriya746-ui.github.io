import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// NOTE: if this repo is deployed as a GitHub *project* page
// (https://username.github.io/repo-name/), set base to '/repo-name/'.
// If it's deployed as a *user/org* page (https://username.github.io/), leave base as '/'.
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    outDir: 'out',
  },
})
