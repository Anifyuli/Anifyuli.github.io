import { defineConfig, type Plugin } from 'vite'
import preact from '@preact/preset-vite'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'
import { langFromPath } from './src/i18n'
import { schema } from './src/schema'

// Lewat plugin karena prerender meng-escape tanda kutip, sehingga JSON-nya rusak.
const jsonLd: Plugin = {
    name: 'json-ld',
    enforce: 'post',
    generateBundle: {
        order: 'post',
        handler(_, bundle) {
            for (const file of Object.values(bundle))
                if (file.type === 'asset' && file.fileName.endsWith('.html'))
                    file.source = String(file.source).replace(
                        /(<script type="application\/ld\+json"[^>]*>)\{\}/,
                        (_, tag) => tag + schema(langFromPath(`/${file.fileName}`))
                    )
        },
    },
}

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
        jsonLd,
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
