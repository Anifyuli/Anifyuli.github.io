import { readFileSync, writeFileSync, rmSync, readdirSync } from 'node:fs'

const pages = {
    en: 'dist/index.html',
    id: 'dist/id/index.html',
    ja: 'dist/ja/index.html',
}
const cssFile = readdirSync('dist/assets').find((f) => f.endsWith('.css'))
const style = readFileSync(`dist/assets/${cssFile}`, 'utf8')

for (const [lang, path] of Object.entries(pages)) {
    const html = readFileSync(path, 'utf8').replace(
        /<link[^>]+rel="stylesheet"[^>]*>/,
        () => `<style>${style}</style>`
    )
    // Gagalkan build kalau prerender kosong: tanpa ini crawler cuma melihat <div id="root">.
    for (const needed of [
        `lang="${lang}"`,
        '<h1',
        'id="contact"',
        '<style>',
        'rel="canonical"',
        'hreflang="ja"',
    ])
        if (!html.includes(needed))
            throw new Error(`${path}: ${needed} missing`)
    writeFileSync(path, html)
}
rmSync(`dist/assets/${cssFile}`)
console.log(`inlined ${cssFile} into ${Object.keys(pages).length} pages`)
