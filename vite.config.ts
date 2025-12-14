import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/chipify/projects/d56da741-dbb1-4010-8c44-d51331ceff61/preview',
  plugins: [react()],
  css: {
    // Ensure CSS is processed and injected correctly
    devSourcemap: true,
  },
  server: {
    port: 5387,
    host: true,
    strictPort: true,
    hmr: {
      // HMR will be proxied through our backend
      port: 5387,
    },
  },
})
