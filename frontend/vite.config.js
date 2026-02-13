import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src'),
        },
    },
    optimizeDeps: {
        include: ['@monaco-editor/react'],
    },
    build: {
        outDir: '../freeminddev/public/frontend/dist',
        emptyOutDir: true,
    },
    base: '/assets/freeminddev/frontend/dist/',
})
