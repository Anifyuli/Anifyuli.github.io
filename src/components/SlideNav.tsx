import { ChevronLeft, ChevronRight, Maximize, Minimize } from 'lucide-preact'
import { useEffect, useState } from 'preact/hooks'

import { useStrings } from '@/i18n'

interface SlideNavProps {
    slides: { id: string; title: string }[]
    active: number
    onGo: (index: number) => void
}

export function SlideNav({ slides, active, onGo }: SlideNavProps) {
    const { controls } = useStrings()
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
            className="flex h-16 items-center justify-between gap-2 px-3 sm:px-6 short:h-12"
        >
            <p
                aria-live="polite"
                className="w-16 shrink-0 text-sm text-muted tabular-nums sm:w-36"
            >
                <span className="block font-medium text-base-content sm:inline">
                    {slides[active].title}
                </span>{' '}
                {active + 1} / {slides.length}
            </p>

            <div className="flex min-w-0 flex-1 items-center justify-center gap-1">
                <button
                    type="button"
                    aria-label={controls.previous}
                    disabled={active === 0}
                    onClick={() => onGo(active - 1)}
                    className="btn btn-circle h-11 w-11 btn-ghost btn-sm disabled:bg-transparent"
                >
                    <ChevronLeft />
                </button>
                <ol className="flex min-w-0">
                    {slides.map((s, i) => (
                        <li
                            key={s.id}
                            className={
                                i === active
                                    ? 'w-7 shrink-0 sm:w-12'
                                    : 'w-7 min-w-0'
                            }
                        >
                            <a
                                href={`#${s.id}`}
                                aria-label={s.title}
                                title={s.title}
                                aria-current={i === active ? 'true' : undefined}
                                className="group grid h-11 w-full min-w-0 place-items-center rounded-full px-1"
                            >
                                <span
                                    className={`h-2 rounded-full transition-all duration-300 ${
                                        i === active
                                            ? 'w-5 bg-primary sm:w-8'
                                            : 'w-2 bg-outline group-hover:bg-primary'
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
                    className="btn btn-circle h-11 w-11 btn-primary btn-sm disabled:bg-transparent"
                >
                    <ChevronRight />
                </button>
            </div>

            <div className="hidden w-36 justify-end sm:flex">
                {canFullscreen && (
                    <button
                        type="button"
                        aria-label={
                            fullscreen
                                ? controls.exitFullscreen
                                : controls.enterFullscreen
                        }
                        onClick={toggleFullscreen}
                        className="btn btn-circle h-11 w-11 btn-ghost btn-sm"
                    >
                        {fullscreen ? <Minimize /> : <Maximize />}
                    </button>
                )}
            </div>
        </nav>
    )
}
