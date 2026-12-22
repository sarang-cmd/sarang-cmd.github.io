import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'

// Hosted at the root by default. Set SITE_BASE=/profile/ for the preview build.
const base = process.env.SITE_BASE || '/'
// Vercel sets VERCEL in every Vercel build. GitHub Pages and local builds do not.
const isVercelBuild = Boolean(process.env.VERCEL || process.env.VERCEL_ENV)

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
  define: {
    __VERCEL_BUILD__: JSON.stringify(isVercelBuild),
  },
  resolve: { alias: { '@': path.resolve(__dirname, '.') } },
  server: { host: '0.0.0.0', allowedHosts: true, watch: { ignored: ['**/.cache/**', '**/.npm/**', '**/uploads/**'] } },
})
