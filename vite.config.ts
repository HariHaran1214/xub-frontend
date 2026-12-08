import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
    plugins: [react()],
    server: {
        port: 5173,
        allowedHosts: ['localhost', '.trycloudflare.com'],
        proxy: {
            '/api': {
                target: process.env.VITE_API_PROXY_TARGET || 'http://localhost:8080',
                changeOrigin: true,
            },
            '/ws': {
                target: process.env.VITE_API_PROXY_TARGET || 'http://localhost:8080',
                changeOrigin: true,
                ws: true,
            }
        }
    },
    preview: {
        port: 5173,
        host: true,
        allowedHosts: ['localhost', '.trycloudflare.com'],
        proxy: {
            '/api': {
                target: process.env.VITE_API_PROXY_TARGET || 'http://localhost:8080',
                changeOrigin: true,
            },
            '/ws': {
                target: process.env.VITE_API_PROXY_TARGET || 'http://localhost:8080',
                changeOrigin: true,
                ws: true,
            }
        }
    }
})
