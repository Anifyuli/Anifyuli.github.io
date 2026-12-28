import { siFedora } from 'simple-icons'
import { useStrings } from '@/i18n'
import { BrandIcon } from './ui/BrandIcon'

// Warna aksen Gruvbox, urutannya seperti palet terminal.
const palette = [
    '#cc241d',
    '#d65d0e',
    '#d79921',
    '#98971a',
    '#689d6a',
    '#458588',
    '#b16286',
]

export function About() {
    const { about, fetch } = useStrings()
    const info = [
        [fetch.os, 'Fedora Linux'],
        [fetch.from, fetch.place],
        [fetch.code, 'TypeScript, JavaScript, C++, C'],
        [fetch.stack, 'React, NestJS, Express, Qt'],
        [fetch.focus, fetch.focuses],
    ]

    return (
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
            <div className="max-w-[65ch] space-y-5 text-justify text-lg leading-relaxed hyphens-auto">
                {about.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                ))}
            </div>

            {/* Kartu ala fastfetch */}
            <div className="hidden rounded-box bg-base-100 p-8 md:block short:hidden">
                <div className="flex items-center gap-5">
                    <BrandIcon icon={siFedora} className="h-20 w-20" />
                    <p className="font-mono text-xl font-bold">
                        anifyuli@fedora
                    </p>
                </div>
                <dl className="mt-7 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2.5">
                    {info.map(([label, value]) => (
                        <div key={label} className="contents">
                            <dt className="text-muted">{label}</dt>
                            <dd className="font-medium">{value}</dd>
                        </div>
                    ))}
                </dl>
                <div aria-hidden="true" className="mt-7 flex gap-2">
                    {palette.map((color) => (
                        <span
                            key={color}
                            className="h-6 flex-1 rounded-full"
                            style={{ backgroundColor: color }}
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}
