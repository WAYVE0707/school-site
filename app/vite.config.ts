import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // на GitHub Pages сайт живёт в подпапке /school-site/, локально — в корне
  base: process.env.VITE_BASE ?? '/',
  plugins: [react()],
  server: {
    port: 5173,
    host: true,
    // нужно для публичного туннеля (trycloudflare) и просмотра с телефона
    allowedHosts: ['.trycloudflare.com', '.ngrok-free.app'],
  },
  preview: {
    port: 4173,
    host: true,
    allowedHosts: ['.trycloudflare.com'],
  },
})
