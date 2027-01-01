import { Prose } from './Prose'
import { Check, Download, ExternalLink, Github, Star, X } from 'lucide-preact'
import { useRef, useState } from 'preact/hooks'
import { fill, useLang, useStrings } from '@/i18n'
import type { ProjectInfo } from '@/projects'
import { shapes } from '@/shapes'
import { techIcons, type Tech } from '@/tech'
import { BrandIcon } from './BrandIcon'

function Logo({
    logo,
    className,
}: {
    logo: ProjectInfo['logo']
    className: string
}) {
    return typeof logo === 'string' ? (
        <img
            src={logo}
            alt=""
            width={48}
            height={48}
            loading="lazy"
            className={`shrink-0 object-contain ${className}`}
        />
    ) : (
        <BrandIcon icon={logo} className={className} />
    )
}

function TechIcon({ name }: { name: Tech }) {
    const Icon = techIcons[name]
    return 'path' in Icon ? (
        <BrandIcon icon={Icon} className="h-4 w-auto max-w-7" />
    ) : (
        <Icon className="h-4 w-4" />
    )
}

/** Isi dialog ikut ter-prerender, jadi detail proyek tetap terbaca crawler. */
export function ProjectCard({
    project,
    beside,
}: {
    project: ProjectInfo
    /** Screenshot unggulan di samping teks, untuk grup yang tinggi kartunya cuma dua baris. */
    beside?: boolean
}) {
    const card = useRef<HTMLElement>(null)
    const box = useRef<HTMLDivElement>(null)
    const dialog = useRef<HTMLDialogElement>(null)
    // Ikon chip baru dirender saat dibuka supaya tidak membengkakkan HTML hasil prerender.
    const [opened, setOpened] = useState(false)
    const t = useStrings().project
    const {
        name,
        logo,
        screenshot,
        tech,
        stars,
        featured,
        repo,
        homepage,
        live,
    } = project
    const text = project.text[useLang()]

    // Container transform Material 3: kartu membesar menjadi detail, dan sebaliknya.
    const toggle = (open: boolean) => {
        if (open) setOpened(true)
        const update = () => {
            if (open) return dialog.current!.showModal()
            dialog.current!.close()
            box.current!.style.translate = ''
        }
        if (
            !document.startViewTransition ||
            matchMedia('(prefers-reduced-motion: reduce)').matches
        )
            return update()
        const [from, to] = open
            ? [card.current!, box.current!]
            : [box.current!, card.current!]
        from.style.viewTransitionName = 'project'
        document
            .startViewTransition(() => {
                from.style.viewTransitionName = ''
                to.style.viewTransitionName = 'project'
                update()
            })
            .finished.finally(() => {
                to.style.viewTransitionName = ''
            })
    }

    // Ponsel: tarik ke bawah untuk menutup, hanya saat isi dialog sedang di paling atas.
    const drag = useRef<{ x: number; y: number; at: number; dy: number }>()
    const onTouchStart = (e: TouchEvent) => {
        const [{ clientX: x, clientY: y }] = e.touches
        drag.current =
            e.touches.length === 1 &&
            box.current!.scrollTop <= 0 &&
            matchMedia('(width < 40rem)').matches
                ? { x, y, at: e.timeStamp, dy: 0 }
                : undefined
        box.current!.style.transition = ''
    }
    const onTouchMove = (e: TouchEvent) => {
        const d = drag.current
        if (!d) return
        const [{ clientX, clientY }] = e.touches
        const dy = clientY - d.y
        // Gerakan pertama ke atas atau ke samping: itu menggulir, bukan menutup.
        if (!d.dy && dy <= Math.abs(clientX - d.x)) {
            drag.current = undefined
            return
        }
        e.preventDefault()
        d.dy = Math.max(1, dy)
        box.current!.style.translate = `0 ${d.dy}px`
    }
    const onTouchEnd = (e: TouchEvent) => {
        const d = drag.current
        drag.current = undefined
        if (!d?.dy) return
        const flick = d.dy > 40 && d.dy / (e.timeStamp - d.at) > 0.5
        if (e.type === 'touchend' && (d.dy > 120 || flick)) return toggle(false)
        box.current!.style.transition = 'translate 0.2s ease-out'
        box.current!.style.translate = ''
    }

    return (
        <article
            ref={card}
            className={`relative flex h-full flex-col rounded-3xl bg-base-100 p-5 transition-colors hover:bg-container lg:p-4 ${featured && beside ? 'lg:flex-row lg:gap-5' : ''}`}
        >
            {featured && screenshot && (
                <div
                    className={`relative mb-5 aspect-2/1 grow overflow-hidden rounded-xl lg:aspect-auto ${beside ? 'lg:mb-0 lg:w-3/5 lg:grow-0' : 'lg:mb-4 lg:min-h-[clamp(6rem,100dvh-39rem,18rem)]'}`}
                >
                    <img
                        {...screenshot}
                        alt=""
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover object-left-top"
                    />
                </div>
            )}
            <div
                className={`flex flex-col ${featured ? '' : 'grow'} ${beside ? 'lg:flex-1 lg:justify-end' : ''}`}
            >
                <div className="flex items-center gap-4">
                    <Logo logo={logo} className="h-12 w-12 lg:h-10 lg:w-10" />
                    <h3
                        className={`leading-snug font-semibold ${featured ? 'text-2xl' : 'text-lg'}`}
                    >
                        {name}
                    </h3>
                </div>
                <p className="mt-3 mb-4 text-muted lg:mb-2">
                    <Prose>{text.short}</Prose>
                </p>
                {/* after:inset-0 membuat seluruh kartu bisa diklik */}
                <button
                    type="button"
                    aria-label={fill(t.detailsOf, name)}
                    onClick={() => toggle(true)}
                    className="mt-auto cursor-pointer self-start rounded-full font-medium underline underline-offset-4 after:absolute after:inset-0 after:rounded-3xl"
                >
                    {t.details}
                </button>
            </div>

            <dialog
                ref={dialog}
                aria-label={name}
                className="modal modal-bottom transition-none sm:modal-middle"
                onCancel={(e) => {
                    e.preventDefault()
                    toggle(false)
                }}
                onClick={(e) => {
                    if (e.target === dialog.current) toggle(false)
                }}
            >
                {/* dvh, bukan vh bawaan daisyUI: di ponsel vh ikut menghitung area di balik bilah alamat. */}
                <div
                    ref={box}
                    onTouchStart={onTouchStart}
                    onTouchMove={onTouchMove}
                    onTouchEnd={onTouchEnd}
                    onTouchCancel={onTouchEnd}
                    className="modal-box max-h-[calc(100dvh-4rem)] max-w-5xl p-0 transition-none lg:w-11/12"
                >
                    <button
                        type="button"
                        aria-label={t.close}
                        onClick={() => toggle(false)}
                        className="btn sticky top-3 z-10 mt-3 mr-3 -mb-14 ml-auto flex btn-circle h-11 w-11 border-0 bg-container text-on-container shadow-md"
                    >
                        <X />
                    </button>
                    <div className="relative grid lg:grid-cols-[1.15fr_1fr]">
                        {/* Penanda bahwa lembarannya bisa ditarik. */}
                        <span className="absolute top-2 left-1/2 h-1 w-9 -translate-x-1/2 rounded-full bg-outline sm:hidden" />
                        <div className="grid place-items-center overflow-hidden bg-base-300 p-5 sm:p-8">
                            {screenshot ? (
                                <img
                                    {...screenshot}
                                    alt={fill(t.screenshot, name)}
                                    loading="lazy"
                                    className="h-auto w-full rounded-xl shadow-lg"
                                />
                            ) : (
                                <div className="relative grid h-40 w-40 place-items-center text-on-container lg:h-64 lg:w-64">
                                    <svg
                                        viewBox="-1 -1 2 2"
                                        aria-hidden="true"
                                        className="absolute inset-0 fill-container"
                                    >
                                        <path d={shapes.cookie} />
                                    </svg>
                                    <Logo
                                        logo={logo}
                                        className="relative h-20 w-20 lg:h-32 lg:w-32"
                                    />
                                </div>
                            )}
                        </div>
                        <div className="flex flex-col p-6 sm:p-8">
                            <div className="flex items-center gap-4 lg:pr-12">
                                <Logo logo={logo} className="h-12 w-12" />
                                <p className="text-2xl leading-tight font-bold">
                                    {name}
                                </p>
                            </div>
                            <p className="mt-5 leading-relaxed">
                                <Prose>{text.description}</Prose>
                            </p>
                            <ul className="mt-5 space-y-2.5">
                                {text.features.map((feature) => (
                                    <li key={feature} className="flex gap-3">
                                        <Check className="mt-0.5 h-5 w-5 text-muted" />
                                        <span>
                                            <Prose>{feature}</Prose>
                                        </span>
                                    </li>
                                ))}
                            </ul>
                            <ul
                                aria-label={t.tech}
                                className="mt-6 flex flex-wrap gap-2"
                            >
                                {tech.map((name) => (
                                    <li
                                        key={name}
                                        className="flex items-center gap-2 rounded-lg bg-container px-3 py-1.5 text-sm font-medium text-on-container"
                                    >
                                        {opened && <TechIcon name={name} />}
                                        {name}
                                    </li>
                                ))}
                            </ul>
                            <div className="mt-7 flex flex-wrap items-center gap-3 empty:hidden">
                                {repo && (
                                    <a
                                        href={repo}
                                        target="_blank"
                                        rel="noopener"
                                        className="btn px-5 btn-primary"
                                    >
                                        <Github className="h-5 w-5" />{' '}
                                        {t.viewOnGithub}
                                    </a>
                                )}
                                {live && (
                                    <a
                                        href={live}
                                        target="_blank"
                                        rel="noopener"
                                        className={`btn px-5 ${repo ? 'btn-outline' : 'btn-primary'}`}
                                    >
                                        <ExternalLink className="h-5 w-5" />{' '}
                                        {t.visit}
                                    </a>
                                )}
                                {homepage && (
                                    <a
                                        href={homepage}
                                        target="_blank"
                                        rel="noopener"
                                        className="btn btn-outline px-5"
                                    >
                                        <Download className="h-5 w-5" />{' '}
                                        {t.download}
                                    </a>
                                )}
                            </div>
                            {!!stars && (
                                <p className="mt-4 flex items-center gap-2 text-sm text-muted">
                                    <Star className="h-4 w-4" />{' '}
                                    {fill(t.stars, stars)}
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </dialog>
        </article>
    )
}
