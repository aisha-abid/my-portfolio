import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(),
    tailwindcss(),
  ],
  // The server bundle is only used by scripts/prerender.mjs
  build: { copyPublicDir: !isSsrBuild },
}))
