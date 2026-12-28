import { Prose } from './ui/Prose'
import {
    BookOpen,
    Download,
    Github,
    Handshake,
    WandSparkles,
} from 'lucide-preact'
import { siFedora, siOpensourceinitiative, siQt } from 'simple-icons'
import { useStrings } from '@/i18n'
import { shapes } from '@/shapes'
import { BrandIcon } from './ui/BrandIcon'

// Logo aslinya cuma garis tepi tipis; subpath pertama saja membuatnya terisi penuh.
const openSource = {
    ...siOpensourceinitiative,
    path: siOpensourceinitiative.path.split('z')[0] + 'z',
}

export function Hero() {
    const t = useStrings()
    const icon = 'h-5 w-5'
    const traitIcon = 'h-4 w-4 sm:h-5 sm:w-5'
    const traits = [
        {
            icon: <BookOpen className={traitIcon} />,
            shape: shapes.clover,
            color: '#fe8019',
            text: t.traits.selfTaught,
        },
        {
            icon: <WandSparkles className={traitIcon} />,
            shape: shapes.sunny,
            color: '#d3869b',
            text: t.traits.linux,
        },
        {
            icon: <BrandIcon icon={openSource} className={traitIcon} />,
            shape: shapes.flower,
            color: '#fabd2f',
            text: t.traits.floss,
        },
        {
            icon: <BrandIcon icon={siFedora} className={traitIcon} />,
            shape: shapes.pebble,
            color: '#83a598',
            text: t.traits.fedora,
        },
        {
            icon: <BrandIcon icon={siQt} className={traitIcon} />,
            shape: shapes.cookie,
            color: '#b8bb26',
            text: t.traits.qt,
        },
    ]

    return (
        <div className="grid items-center gap-9 wide:grid-cols-[1fr_auto] wide:gap-14">
            <div className="relative w-52 justify-self-center lg:w-96 short:w-40 wide:order-last">
                <div className="pebble pebble-back absolute -inset-[5%] bg-accent" />
                <img
                    src="/img/ava.webp"
                    srcSet="/img/ava-384.webp 384w, /img/ava.webp 640w"
                    sizes="(min-width: 1024px) 384px, 208px"
                    alt={t.portrait}
                    width={640}
                    height={640}
                    fetchpriority="high"
                    draggable={false}
                    className="pebble relative h-auto w-full select-none"
                />
                <a
                    href="#contact"
                    className="hire absolute -right-1 bottom-0 flex h-14 items-center rounded-full bg-primary p-1.5 font-semibold text-primary-content shadow-md lg:right-3 lg:bottom-3"
                >
                    <span className="relative grid h-11 w-11 shrink-0 place-items-center text-accent-content">
                        <svg
                            viewBox="-1 -1 2 2"
                            aria-hidden="true"
                            className="hire-shape absolute inset-0 fill-accent"
                        >
                            <path d={shapes.sunny} />
                        </svg>
                        <Handshake className="relative h-6 w-6" />
                    </span>
                    <span className="hire-label">
                        <span className="overflow-hidden whitespace-nowrap">
                            <span className="pr-4 pl-2.5">{t.hire}</span>
                        </span>
                    </span>
                </a>
            </div>

            <div className="text-center wide:text-left">
                <h1 className="text-4xl sm:text-5xl xl:text-6xl">
                    Moh. Anif Yuliansyah
                </h1>
                <p className="mx-auto mt-4 max-w-xl text-lg text-muted lg:text-xl wide:mx-0">
                    <Prose>{t.tagline}</Prose>
                </p>
                <div className="mt-7 flex flex-wrap justify-center gap-3 wide:justify-start">
                    <a
                        className="btn px-6 btn-primary"
                        href="/docs/my-cv.pdf"
                        download="Anifyuli CV.pdf"
                    >
                        <Download className={icon} /> {t.downloadCv}
                    </a>
                    {/* Dari layar sm ke atas, GitHub sudah ada di navbar. */}
                    <a
                        className="btn btn-outline px-6 sm:hidden"
                        href="https://github.com/Anifyuli"
                        target="_blank"
                        rel="me noopener"
                    >
                        <Github className={icon} /> GitHub
                    </a>
                </div>
                <ul className="mt-8 flex flex-wrap justify-center gap-x-4 gap-y-2 sm:gap-x-6 sm:gap-y-3 wide:justify-start">
                    {traits.map(({ icon, shape, color, text }) => (
                        <li
                            key={text}
                            className="flex items-center gap-2 text-sm sm:gap-2.5 sm:text-base"
                        >
                            <span className="relative grid h-8 w-8 shrink-0 place-items-center text-[#282828] sm:h-10 sm:w-10">
                                <svg
                                    viewBox="-1 -1 2 2"
                                    aria-hidden="true"
                                    fill={color}
                                    className="absolute inset-0"
                                >
                                    <path d={shape} />
                                </svg>
                                <span className="relative">{icon}</span>
                            </span>
                            <span>
                                <Prose>{text}</Prose>
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}
