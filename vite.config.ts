import { defineConfig } from 'vite'
import preact from '@preact/preset-vite'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
    base: '/',
    plugins: [
        tailwindcss(),
        preact({
            prerender: {
                enabled: true,
                renderTarget: '#root',
                additionalPrerenderRoutes: ['/id/', '/ja/'],
            },
        }),
    ],
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src'),
            react: 'preact/compat',
            'react-dom': 'preact/compat',
            'react/jsx-runtime': 'preact/jsx-runtime',
        },
    },
})
