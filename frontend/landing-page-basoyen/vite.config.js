// vite.config.js

import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [react()],
    server: {
      port: 5173,
      strictPort: true,
      host: true,
      allowedHosts: [
        'hemispheric-uncinate-mignon.ngrok-free.dev' // Ganti dengan URL ngrok ANDA
      ],
      proxy: {
        // Proxy untuk API
        '/api': {
          target: 'http://localhost:5000',
          changeOrigin: true,
          secure: false,
        },
        // --- TAMBAHKAN PROXY INI UNTUK GAMBAR ---
        '/uploads': {
          target: 'http://localhost:5000',
          changeOrigin: true,
          secure: false,
        }
      }
    },
    preview: {
      port: 5173,
      host: true,
    },
  }
});