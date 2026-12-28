import { ChevronLeft, ChevronRight, Maximize, Minimize } from 'lucide-preact'
import { useEffect, useState } from 'preact/hooks'

import { useStrings } from '@/i18n'
import { isCurrent, links } from '@/links'

interface SlideNavProps {
    slides: { id: string; title: string }[]
    active: number
    onGo: (index: number) => void
}

export function SlideNav({ slides, active, onGo }: SlideNavProps) {
    const { controls, nav } = useStrings()
    const [canFullscreen, setCanFullscreen] = useState(false)
    const [fullscreen, setFullscreen] = useState(false)

    useEffect(() => {
        // iPhone tidak mendukung fullscreen untuk halaman.
        setCanFullscreen(!!document.fullscreenEnabled)
        const sync = () => setFullscreen(!!document.fullscreenElement)
        document.addEventListener('fullscreenchange', sync)
        return () => document.removeEventListener('fullscreenchange', sync)
    }, [])

    const toggleFullscreen = () =>
        document.fullscreenElement
            ? document.exitFullscreen()
            : document.documentElement.requestFullscreen()

    return (
        <nav
            aria-label={controls.slides}
            className="floating bottom-0 flex h-18 items-center justify-center gap-2 px-2 md:h-16 md:justify-between md:px-4 short:h-14"
        >
            <div className="md:w-44">
                <p
                    aria-live="polite"
                    className="sr-only text-sm tabular-nums md:not-sr-only md:inline-flex md:h-11 md:items-center md:gap-1.5 md:rounded-full md:bg-container md:px-4"
                >
                    <span className="font-medium">{slides[active].title}</span>{' '}
                    {active + 1} / {slides.length}
                </p>
            </div>

            {/* Ponsel: tab berikon. Slide proyek lainnya dijangkau dengan menggeser. */}
            <ul className="flex items-center gap-1 md:hidden lg:gap-1.5">
                {links.map(({ key, Icon, ids }) => {
                    const current = isCurrent(ids, slides[active].id)
                    return (
                        <li key={key}>
                            <a
                                href={`#${ids[0]}`}
                                aria-current={current ? 'true' : undefined}
                                className={`btn h-11 min-w-11 gap-1.5 border-0 px-3 text-sm font-medium ${current ? 'btn-primary' : ''}`}
                            >
                                <Icon className="h-5 w-5" />
                                {current ? (
                                    <span className="whitespace-nowrap tabular-nums">
                                        {slides[active].title}
                                        <span
                                            aria-hidden="true"
                                            className="ml-1.5 hidden font-normal min-[360px]:inline"
                                        >
                                            {active + 1}/{slides.length}
                                        </span>
                                    </span>
                                ) : (
                                    <span className="sr-only">{nav[key]}</span>
                                )}
                            </a>
                        </li>
                    )
                })}
            </ul>

            <div className="hidden items-center gap-1 md:flex">
                <button
                    type="button"
                    aria-label={controls.previous}
                    disabled={active === 0}
                    onClick={() => onGo(active - 1)}
                    className="btn btn-circle h-11 w-11 btn-primary btn-sm disabled:bg-container disabled:text-on-container/50"
                >
                    <ChevronLeft />
                </button>
                <ol className="flex rounded-full bg-container px-1">
                    {slides.map((s, i) => (
                        <li
                            key={s.id}
                            className={i === active ? 'w-12' : 'w-7'}
                        >
                            <a
                                href={`#${s.id}`}
                                aria-label={s.title}
                                title={s.title}
                                aria-current={i === active ? 'true' : undefined}
                                className="group grid h-11 w-full place-items-center rounded-full px-1"
                            >
                                <span
                                    className={`h-2 rounded-full transition-all duration-300 ${
                                        i === active
                                            ? 'w-8 bg-primary'
                                            : 'w-2 bg-muted group-hover:bg-primary'
                                    }`}
                                />
                            </a>
                        </li>
                    ))}
                </ol>
                <button
                    type="button"
                    aria-label={controls.next}
                    disabled={active === slides.length - 1}
                    onClick={() => onGo(active + 1)}
                    className="btn btn-circle h-11 w-11 btn-primary btn-sm disabled:bg-container disabled:text-on-container/50"
                >
                    <ChevronRight />
                </button>
            </div>

            <div className="hidden w-44 justify-end md:flex">
                {canFullscreen && (
                    <button
                        type="button"
                        aria-label={
                            fullscreen
                                ? controls.exitFullscreen
                                : controls.enterFullscreen
                        }
                        onClick={toggleFullscreen}
                        className="btn btn-circle h-11 w-11 border-0 btn-sm"
                    >
                        {fullscreen ? <Minimize /> : <Maximize />}
                    </button>
                )}
            </div>
        </nav>
    )
}
