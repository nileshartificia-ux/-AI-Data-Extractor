import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react()],

    base: '/', // ⚠️ very important for Cloudflare Pages

    build: {
      outDir: 'dist',   // Cloudflare Pages serves THIS
      emptyOutDir: true
    },

    define: {
      'process.env': env
    },

    resolve: {
      alias: {
        '@': path.resolve(__dirname, 'src')
      }
    }
  }
})
