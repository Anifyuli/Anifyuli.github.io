import { langPath, langs, site, strings, type Lang } from './i18n'
import { projects, type ProjectInfo } from './projects'

const person = { '@id': `${site}/#person` }
const website = { '@id': `${site}/#website` }

const project = (p: ProjectInfo, lang: Lang) => ({
    '@type': p.repo ? 'SoftwareSourceCode' : 'CreativeWork',
    '@id': `${site}/#project-${p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
    name: p.name,
    headline: p.text[lang].short,
    description: p.text[lang].description,
    inLanguage: lang,
    keywords: p.tech,
    creator: person,
    ...(p.repo && { codeRepository: p.repo }),
    ...((p.live ?? p.repo) && { url: p.live ?? p.repo }),
    ...(p.screenshot && { image: site + p.screenshot.src }),
})

/** Data terstruktur schema.org untuk mesin pencari, isinya mengikuti bahasa halaman. */
export function schema(lang: Lang) {
    const { title, description } = strings[lang]
    const url = site + langPath[lang]
    const works = Object.values(projects)
        .flat()
        .map((p) => project(p, lang))
    const graph = [
        {
            '@type': 'WebSite',
            ...website,
            url: `${site}/`,
            name: 'Anifyuli',
            inLanguage: langs,
            publisher: person,
        },
        {
            '@type': 'ProfilePage',
            '@id': `${url}#page`,
            url,
            name: title,
            description,
            inLanguage: lang,
            isPartOf: website,
            mainEntity: person,
            mentions: works.map((w) => ({ '@id': w['@id'] })),
        },
        {
            '@type': 'Person',
            ...person,
            name: 'Moh. Anif Yuliansyah',
            alternateName: 'Anifyuli',
            description: strings[lang].tagline,
            url: `${site}/`,
            image: `${site}/img/ava.webp`,
            jobTitle: 'Full-Stack Developer',
            address: {
                '@type': 'PostalAddress',
                addressLocality: 'Pati',
                addressRegion: 'Central Java',
                addressCountry: 'ID',
            },
            alumniOf: {
                '@type': 'CollegeOrUniversity',
                name: 'Sekolah Tinggi Teknik Pati',
            },
            knowsAbout: [
                'React',
                'React Native',
                'NestJS',
                'Express',
                'TypeScript',
                'Go',
                'C++',
                'Qt',
                'Docker',
                'Podman',
                'Linux system administration',
            ],
            sameAs: [
                'https://github.com/Anifyuli',
                'https://gitlab.com/Anifyuli',
                'https://www.linkedin.com/in/moh-anif-yuliansyah-84555a21a',
                'https://www.instagram.com/anifyuliansyah/',
                'https://www.threads.net/@anifyuliansyah',
                'https://www.facebook.com/anif.yuliansyah.007/',
            ],
        },
        {
            '@type': 'Blog',
            '@id': `${site}/jots/#blog`,
            name: 'Jots',
            url: `${site}/jots/`,
            author: person,
        },
        ...works,
    ]
    // "<" di-escape supaya teks tidak pernah bisa menutup tag script.
    return JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': graph,
    }).replace(/</g, '\\u003c')
}
