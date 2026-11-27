import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' => fonctionne sur GitHub Pages (username.github.io/repo/) comme sur un domaine perso.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 1400,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three')) return 'three'
          if (id.includes('@react-three')) return 'r3f'
          if (id.includes('gsap') || id.includes('framer-motion') || id.includes('lenis')) return 'motion'
        },
      },
    },
  },
})
