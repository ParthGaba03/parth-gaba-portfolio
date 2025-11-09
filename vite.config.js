import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path' // <-- 1. ADD THIS LINE

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss({
      // 2. CHANGE THIS LINE to use an absolute path
      config: path.resolve(__dirname, 'tailwind.config.js'),
    }),
  ],
})