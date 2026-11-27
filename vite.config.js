import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  devtools: {
    apply: 'serve',
  },
  plugins: [react()],
  base: '/week-six-langages/',
  server: {
    port: 3000,
    open: true,
  }
})
