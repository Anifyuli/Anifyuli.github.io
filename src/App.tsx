import { Prose } from '@/components/ui/Prose'
import {
    useCallback,
    useEffect,
    useLayoutEffect,
    useRef,
    useState,
} from 'preact/hooks'
import { About } from '@/components/About'
import { Contact } from '@/components/Contact'
import { Hero } from '@/components/Hero'
import { Particles } from '@/components/Particles'
import { Ornament } from '@/components/ui/Ornament'
import { LangContext, strings, type Lang } from '@/i18n'
import { Navbar } from '@/components/Navbar'
import { Project } from '@/components/Project'
import { Skill } from '@/components/Skill'
import { SlideNav } from '@/components/SlideNav'

// Ornamen: sepasang bentuk M3 per slide, posisinya selalu di tepi agar tidak mengganggu teks.
const slides = [
    { id: 'home', nav: 'home', Body: Hero, shapes: ['flower', 'pill'] },
    { id: 'about', nav: 'about', Body: About, shapes: ['cookie', 'pebble'] },
    { id: 'skills', nav: 'skills', Body: Skill, shapes: ['clover', 'sunny'] },
    {
        id: 'projects',
        nav: 'desktop',
        Body: () => <Project group="desktop" />,
        shapes: ['sunny', 'softTriangle'],
    },
    {
        id: 'linux',
        nav: 'linux',
        Body: () => <Project group="linux" />,
        shapes: ['cookie', 'pill'],
    },
    {
        id: 'web',
        nav: 'web',
        Body: () => <Project group="web" />,
        shapes: ['pebble', 'flower'],
    },
    {
        id: 'mobile',
        nav: 'mobile',
        Body: () => <Project group="mobile" />,
        shapes: ['softTriangle', 'clover'],
    },
    {
        id: 'contact',
        nav: 'contact',
        Body: Contact,
        shapes: ['flower', 'cookie'],
    },
] as const

const canScroll = (el: Element, dir: number) =>
    dir > 0
        ? el.scrollTop + el.clientHeight < el.scrollHeight - 2
        : el.scrollTop > 2

function App({ lang }: { lang: Lang }) {
    const t = strings[lang]
    const [active, setActive] = useState(0)
    const activeRef = useRef(0)
    const deckRef = useRef<HTMLElement>(null)
    const target = useRef({ index: 0, at: -Infinity })

    // Firefox menarik slide balik ke titik snap asal kalau layout berubah di tengah animasi,
    // jadi snap dilepas selama berpindah. Timer berjaga kalau scrollend tidak pernah datang.
    const snapTimer = useRef(0)
    const releaseSnap = useCallback(() => {
        const { style } = deckRef.current!
        style.scrollSnapType = 'none'
        clearTimeout(snapTimer.current)
        snapTimer.current = window.setTimeout(
            () => (style.scrollSnapType = ''),
            1500
        )
    }, [])

    const go = useCallback(
        (index: number) => {
            const deck = deckRef.current!
            releaseSnap()
            const i = Math.max(0, Math.min(slides.length - 1, index))
            target.current = { index: i, at: performance.now() }
            deck.scrollTo({ left: i * deck.clientWidth })
        },
        [releaseSnap]
    )

    // Selama animasi masih jalan, hitung dari slide tujuan, bukan yang sedang ditinggalkan.
    const here = () =>
        performance.now() - target.current.at < 700
            ? target.current.index
            : activeRef.current

    // Sebelum frame pertama: langsung ke slide di URL supaya reload tidak berkedip.
    useLayoutEffect(() => {
        const deck = deckRef.current!
        const initial = slides.findIndex((s) => `#${s.id}` === location.hash)
        if (initial > 0) {
            activeRef.current = initial
            setActive(initial)
            deck.scrollTo({
                left: initial * deck.clientWidth,
                behavior: 'instant',
            })
        }
        requestAnimationFrame(() =>
            document.documentElement.removeAttribute('data-booting')
        )
    }, [])

    useEffect(() => {
        const deck = deckRef.current!
        const observer = new IntersectionObserver(
            (entries) => {
                const hit = entries.find((e) => e.isIntersecting)
                if (!hit) return
                const i = slides.findIndex((s) => s.id === hit.target.id)
                if (i !== activeRef.current)
                    history.replaceState(
                        null,
                        '',
                        i ? `#${slides[i].id}` : location.pathname
                    )
                activeRef.current = i
                setActive(i)
            },
            { root: deck, threshold: 0.6 }
        )
        for (const el of deck.children) observer.observe(el)

        const panel = () => deck.children[here()].querySelector('.slide-panel')!

        // Gulir isi slide dulu; pindah slide hanya kalau sudah mentok.
        const advance = (dir: number) => {
            const el = panel()
            if (canScroll(el, dir))
                el.scrollBy({ top: dir * el.clientHeight * 0.8 })
            else go(here() + dir)
        }

        const onKey = (e: KeyboardEvent) => {
            if (e.ctrlKey || e.altKey || e.metaKey) return
            if (document.querySelector('dialog[open]')) return
            const onControl = (e.target as Element).closest('a, button')
            const current = here()
            const actions: Record<string, () => void> = {
                ArrowRight: () => go(current + 1),
                PageDown: () => go(current + 1),
                ArrowLeft: () => go(current - 1),
                PageUp: () => go(current - 1),
                ArrowDown: () => advance(1),
                ArrowUp: () => advance(-1),
                Home: () => go(0),
                End: () => go(slides.length - 1),
            }
            if (!onControl) actions[' '] = () => advance(e.shiftKey ? -1 : 1)
            const action = actions[e.key]
            if (!action) return
            e.preventDefault()
            action()
        }

        // Satu gestur roda = satu slide, termasuk ekor momentum trackpad.
        // Geseran mendatar ikut ditangani: kalau dibiarkan ke browser, snap menariknya balik.
        // Getaran jari di trackpad cuma beberapa piksel, jadi tunggu sampai geserannya cukup jauh.
        let lastWheel = 0
        let travel = 0
        let done = false
        const onWheel = (e: WheelEvent) => {
            if (e.ctrlKey) return
            if (document.querySelector('dialog[open]')) return
            const idle = e.timeStamp - lastWheel
            lastWheel = e.timeStamp
            const sideways = Math.abs(e.deltaX) > Math.abs(e.deltaY)
            const delta = sideways ? e.deltaX : e.deltaY
            const dir = Math.sign(delta)
            if (!sideways && canScroll(panel(), dir)) return
            e.preventDefault()
            if (idle > 150) done = false
            if (idle > 400 || travel * dir < 0) travel = 0
            if (done) return
            travel += delta
            if (Math.abs(travel) < 30) return
            travel = 0
            done = true
            go(here() + dir)
        }

        // Lebar berubah (rotasi/resize): tetap di slide yang sama.
        const resize = new ResizeObserver(() =>
            deck.scrollTo({
                left: activeRef.current * deck.clientWidth,
                behavior: 'instant',
            })
        )
        resize.observe(deck)

        const onClick = (e: MouseEvent) => {
            if ((e.target as Element).closest('a[href^="#"]')) releaseSnap()
        }
        const onScrollEnd = () => {
            const at = deck.scrollLeft / deck.clientWidth
            if (Math.abs(at - Math.round(at)) < 0.01)
                deck.style.scrollSnapType = ''
        }

        window.addEventListener('click', onClick)
        deck.addEventListener('scrollend', onScrollEnd)
        window.addEventListener('keydown', onKey)
        deck.addEventListener('wheel', onWheel, { passive: false })
        return () => {
            observer.disconnect()
            resize.disconnect()
            clearTimeout(snapTimer.current)
            window.removeEventListener('click', onClick)
            deck.removeEventListener('scrollend', onScrollEnd)
            window.removeEventListener('keydown', onKey)
            deck.removeEventListener('wheel', onWheel)
        }
    }, [go, releaseSnap])

    return (
        <LangContext.Provider value={lang}>
            <div className="grid h-dvh grid-cols-[minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)_auto] overflow-hidden bg-base-100 text-base-content">
                <Navbar active={slides[active].id} />
                <div className="relative mx-2 overflow-hidden rounded-box bg-base-200 sm:mx-4">
                    <Particles />
                    <main ref={deckRef} className="deck relative">
                        {slides.map(({ id, nav, Body, shapes }, i) => (
                            <section
                                key={id}
                                id={id}
                                aria-label={t.nav[nav]}
                                data-active={i === active ? '' : undefined}
                                className="slide"
                            >
                                <Ornament
                                    shape={shapes[0]}
                                    className="-top-24 -right-24 w-64 lg:-top-40 lg:-right-32 lg:w-[30rem]"
                                />
                                <Ornament
                                    shape={shapes[1]}
                                    className="-bottom-20 -left-20 w-48 lg:-bottom-32 lg:-left-28 lg:w-80"
                                />
                                <div className="slide-panel">
                                    <div className="slide-body">
                                        {id !== 'home' && (
                                            <h2 className="mb-7 text-4xl lg:text-5xl">
                                                <Prose>{t.headings[id]}</Prose>
                                            </h2>
                                        )}
                                        <div className="my-auto">
                                            <Body />
                                        </div>
                                    </div>
                                </div>
                            </section>
                        ))}
                    </main>
                </div>
                <SlideNav
                    slides={slides.map((s) => ({
                        id: s.id,
                        title: t.nav[s.nav],
                    }))}
                    active={active}
                    onGo={go}
                />
            </div>
        </LangContext.Provider>
    )
}

export default App
