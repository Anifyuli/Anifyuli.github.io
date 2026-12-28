import { Prose } from './ui/Prose'
import {
    ChevronDown,
    ChevronUp,
    Columns2,
    Copy,
    ClipboardPaste,
    Menu,
    Pin,
    Search,
    SquarePlus,
    SquareTerminal,
    X,
} from 'lucide-preact'
import { useEffect, useState } from 'preact/hooks'
import { useLang, useStrings, type Lang } from '@/i18n'
import logo from './fedora.txt?raw'

// Warna terminal Gruvbox, urutannya seperti blok warna fastfetch.
const palette = [
    '#3c3836',
    '#ea6962',
    '#a9b665',
    '#d8a657',
    '#7daea3',
    '#d3869b',
    '#89b482',
    '#d4be98',
]

const green = 'text-[light-dark(#79740e,#a9b665)]'
const blue = 'text-[light-dark(#076678,#7daea3)]'

const Prompt = () => (
    <>
        <span className={green}>anifyuli</span>@fedora{' '}
        <span className={green}>~</span>&gt;{' '}
    </>
)

/** Padanan fish_greeting: jam 5 pagi, 12 siang, selain itu malam. */
function greet(now: Date, lang: Lang) {
    const part = (options: Intl.DateTimeFormatOptions) =>
        now.toLocaleDateString(lang, options)
    const two = (n: number) => String(n).padStart(2, '0')
    const hour = now.getHours()
    return {
        greeting:
            hour >= 5 && hour < 12
                ? 'Good morning'
                : hour >= 12 && hour < 18
                  ? 'Good afternoon'
                  : 'Good evening',
        date: `${part({ weekday: 'long' })}, ${part({ month: 'long' })} ${two(now.getDate())} ${two(hour)}:${two(now.getMinutes())}`,
    }
}

function Greeting() {
    const lang = useLang()
    // Kosong saat prerender supaya waktu build tidak ikut tersimpan di HTML.
    const [now, setNow] = useState<Date>()
    useEffect(() => {
        setNow(new Date())
        const timer = setInterval(() => setNow(new Date()), 1000)
        return () => clearInterval(timer)
    }, [])
    if (!now) return <p aria-hidden="true">&nbsp;</p>
    const { greeting, date } = greet(now, lang)
    return (
        <p aria-hidden="true">
            <span className="text-[light-dark(#b57614,#d8a657)]">
                {greeting},
            </span>{' '}
            <span className="text-[light-dark(#427b58,#89b482)]">anifyuli</span>
            ! Today is <span className={green}>{date}</span>{' '}
            <span className={blue}>&lt;&gt;&lt;</span>
        </p>
    )
}

export function About() {
    const { about, fetch } = useStrings()
    const info = [
        [fetch.os, 'Fedora Linux'],
        ['Host', 'ThinkPad'],
        ['DE', 'KDE Plasma, Niri'],
        ['Shell', 'fish'],
        [fetch.from, fetch.place],
        [fetch.code, 'TypeScript, JavaScript, C++, C'],
        [fetch.stack, 'React, NestJS, Express, Qt'],
        [fetch.focus, fetch.focuses],
    ]

    return (
        // Di desktop grid ikut memakai ruang judul (4.6rem) supaya jendela tepat di tengah panel.
        <div className="grid items-center gap-10 lg:-mt-[4.6rem] lg:grid-cols-[1fr_1.3fr]">
            <div className="max-w-[65ch] space-y-5 text-justify text-lg leading-relaxed hyphens-none *:break-normal! lg:pt-[4.6rem]">
                {about.map((paragraph) => (
                    <p key={paragraph}>
                        <Prose>{paragraph}</Prose>
                    </p>
                ))}
            </div>

            {/* Jendela Konsole dengan dekorasi Breeze; tombolnya hanya hiasan. */}
            <div className="hidden overflow-hidden rounded-lg border border-container bg-base-100 shadow-xl md:block short:hidden">
                <div
                    aria-hidden="true"
                    className="grid h-9 grid-cols-[1fr_auto_1fr] items-center bg-base-300 px-2.5 text-sm font-medium"
                >
                    <span className="flex items-center gap-2.5">
                        <SquareTerminal className="h-4 w-4" />
                        <Pin className="h-3.5 w-3.5 rotate-45" />
                    </span>
                    ~ : fish@fedora — Konsole
                    <span className="flex items-center justify-end gap-3">
                        <ChevronDown className="h-4 w-4" />
                        <ChevronUp className="h-4 w-4" />
                        <X className="h-4 w-4" />
                    </span>
                </div>
                <div
                    aria-hidden="true"
                    className="flex h-10 items-center gap-4 border-b border-base-300 px-3 text-sm"
                >
                    <span className="flex items-center gap-1.5">
                        <SquarePlus className="h-4 w-4" /> New Tab
                    </span>
                    <span className="flex items-center gap-1.5">
                        <Columns2 className="h-4 w-4" /> Split View
                    </span>
                    <span className="ml-auto flex items-center gap-1.5 opacity-50">
                        <Copy className="h-4 w-4" /> Copy
                    </span>
                    <span className="flex items-center gap-1.5">
                        <ClipboardPaste className="h-4 w-4" /> Paste
                    </span>
                    <span className="flex items-center gap-1.5 lg:max-xl:hidden">
                        <Search className="h-4 w-4" /> Find
                    </span>
                    <Menu className="h-4 w-4" />
                </div>
                <div className="bg-[light-dark(#fbf1c7,#1d2021)] px-3 py-2 font-mono text-[0.8rem] leading-relaxed font-semibold text-[light-dark(#3c3836,#d4be98)]">
                    <Greeting />
                    <p aria-hidden="true">
                        <Prompt />
                        fastfetch
                    </p>
                    <div className="my-2 flex items-start gap-5">
                        <pre
                            aria-hidden="true"
                            className={`shrink-0 text-[0.55rem] leading-[1.25] font-bold ${blue}`}
                        >
                            {/* Huruf "f" di tengah logo berwarna teks, sisanya biru. */}
                            {logo.split(/([A-Zdlxok0]+)/).map((part, i) =>
                                i % 2 ? (
                                    <span
                                        key={i}
                                        className="text-[light-dark(#3c3836,#d4be98)]"
                                    >
                                        {part}
                                    </span>
                                ) : (
                                    part
                                )
                            )}
                        </pre>
                        <div className="min-w-0">
                            <p className="font-bold">
                                <span className={blue}>anifyuli</span>@
                                <span className={blue}>fedora</span>
                            </p>
                            <p aria-hidden="true">---------------</p>
                            <dl>
                                {info.map(([label, value]) => (
                                    <div key={label}>
                                        <dt
                                            className={`inline font-bold ${blue}`}
                                        >
                                            {label}
                                        </dt>
                                        : <dd className="inline">{value}</dd>
                                    </div>
                                ))}
                            </dl>
                            <div aria-hidden="true" className="mt-3 flex">
                                {palette.map((color) => (
                                    <span
                                        key={color}
                                        className="h-6 w-6"
                                        style={{ backgroundColor: color }}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                    <p aria-hidden="true">
                        <Prompt />
                        <span className="inline-block h-[1.2em] w-[0.6em] border border-current align-text-bottom motion-safe:animate-[blink_1.1s_steps(1)_infinite]" />
                    </p>
                </div>
            </div>
        </div>
    )
}
