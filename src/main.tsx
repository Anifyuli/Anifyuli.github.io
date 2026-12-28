import { hydrate, render } from 'preact'
import './index.css'
import App from './App.tsx'
import { langFromPath, langPath, langs, site, strings } from './i18n.ts'

if (typeof window !== 'undefined') {
    const root = document.getElementById('root')!
    const app = <App lang={langFromPath(location.pathname)} />
    // `vite dev` tidak melakukan prerender, jadi root-nya kosong.
    if (root.firstElementChild) hydrate(app, root)
    else render(app, root)
}

export async function prerender({ url }: { url: string }) {
    const { renderToString } = await import('preact-render-to-string')
    const lang = langFromPath(url)
    const { title, description } = strings[lang]
    const meta = (key: 'name' | 'property', name: string, content: string) => ({
        type: 'meta',
        props: { [key]: name, content },
    })
    const alternate = (hreflang: string, path: string) => ({
        type: 'link',
        props: { rel: 'alternate', hreflang, href: site + path },
    })
    return {
        html: renderToString(<App lang={lang} />),
        head: {
            lang,
            title,
            elements: new Set([
                meta('name', 'description', description),
                {
                    type: 'link',
                    props: { rel: 'canonical', href: site + langPath[lang] },
                },
                ...langs.map((l) => alternate(l, langPath[l])),
                alternate('x-default', '/'),
                meta('property', 'og:url', site + langPath[lang]),
                // Tanpa jabatan supaya tidak terpotong; deskripsinya sudah menyebutkan.
                meta('property', 'og:title', title.split(' | ')[0]),
                meta('property', 'og:description', description),
                meta(
                    'property',
                    'og:locale',
                    { en: 'en_US', id: 'id_ID', ja: 'ja_JP' }[lang]
                ),
            ]),
        },
    }
}
