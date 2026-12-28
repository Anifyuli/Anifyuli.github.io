import { useEffect, useRef } from 'preact/hooks'
import { shapes } from '@/shapes'

const COLORS = ['--container', '--container', '--outline', '--color-accent']
const PULL = 7 // tarikan pulang ke tempat asal
const DRAG = 3.2 // redaman, supaya berhenti tanpa memantul terus
const REACH = 420 // px dari titik klik
const KICK = 620 // px/detik tepat di titik klik

/** Bentuk M3 yang diam di tepi layar, berpencar dari titik klik, lalu kembali ke tempatnya. */
export function Particles() {
    const ref = useRef<HTMLCanvasElement>(null)

    useEffect(() => {
        const canvas = ref.current!
        const ctx = canvas.getContext('2d')
        if (!ctx) return
        const still = matchMedia('(prefers-reduced-motion: reduce)')
        const paths = Object.values(shapes).map((d) => new Path2D(d))
        const rand = (a: number, b: number) => a + Math.random() * (b - a)

        let width = 0
        let height = 0
        let palette: string[] = []
        let frame = 0
        let last = 0

        const particles = Array.from(
            { length: innerWidth < 640 ? 10 : 24 },
            (_, i) => {
                return {
                    path: paths[i % paths.length],
                    color: i % COLORS.length,
                    // Pecahan dari lebar tepi dan tinggi layar.
                    homeX: rand(0, 1),
                    homeY: rand(0, 1),
                    x: 0,
                    y: 0,
                    vx: 0,
                    vy: 0,
                    size: rand(6, 17),
                    angle: rand(0, 2 * Math.PI),
                }
            }
        )

        const readPalette = () => {
            const css = getComputedStyle(document.documentElement)
            palette = COLORS.map((name) => css.getPropertyValue(name))
        }

        const draw = () => {
            const dpr = Math.min(devicePixelRatio, 2)
            ctx.setTransform(1, 0, 0, 1, 0, 0)
            ctx.clearRect(0, 0, canvas.width, canvas.height)
            for (const p of particles) {
                const s = p.size * dpr
                const cos = Math.cos(p.angle) * s
                const sin = Math.sin(p.angle) * s
                ctx.setTransform(cos, sin, -sin, cos, p.x * dpr, p.y * dpr)
                ctx.globalAlpha = p.color < 2 ? 0.55 : 0.28
                ctx.fillStyle = palette[p.color]
                ctx.fill(p.path)
            }
        }

        /** Tepi di luar kolom isi (max-w-6xl plus padding-nya), supaya tidak menimpa teks. */
        const home = (p: (typeof particles)[number], i: number) => {
            const edge =
                width < 640
                    ? 20
                    : width < 1024
                      ? 40
                      : Math.max(56, (width - 1152) / 2 + 56)
            const room = Math.max(0, edge - 2 * p.size)
            const x = Math.min(p.size, edge - p.size) + p.homeX * room
            return [i % 2 ? width - x : x, p.homeY * height]
        }

        const tick = (now: number) => {
            const dt = Math.min((now - last) / 1000, 0.05)
            last = now
            let moving = false
            for (const [i, p] of particles.entries()) {
                const [x, y] = home(p, i)
                p.vx += ((x - p.x) * PULL - p.vx * DRAG) * dt
                p.vy += ((y - p.y) * PULL - p.vy * DRAG) * dt
                p.x += p.vx * dt
                p.y += p.vy * dt
                p.angle += (p.vx / 80) * dt
                if (
                    Math.hypot(p.vx, p.vy) > 2 ||
                    Math.hypot(x - p.x, y - p.y) > 1
                )
                    moving = true
            }
            draw()
            frame = moving ? requestAnimationFrame(tick) : 0
        }

        const sync = () => {
            readPalette()
            draw()
        }

        const scatter = (e: PointerEvent) => {
            if (still.matches) return
            const box = canvas.getBoundingClientRect()
            for (const p of particles) {
                const dx = p.x - (e.clientX - box.left)
                const dy = p.y - (e.clientY - box.top)
                const distance = Math.hypot(dx, dy) || 1
                const force = KICK * Math.max(0, 1 - distance / REACH)
                p.vx += (dx / distance) * force
                p.vy += (dy / distance) * force
            }
            if (frame) return
            last = performance.now()
            frame = requestAnimationFrame(tick)
        }

        const resize = new ResizeObserver(() => {
            width = canvas.clientWidth
            height = canvas.clientHeight
            for (const [i, p] of particles.entries()) {
                const [x, y] = home(p, i)
                Object.assign(p, { x, y, vx: 0, vy: 0 })
            }
            const dpr = Math.min(devicePixelRatio, 2)
            canvas.width = width * dpr
            canvas.height = height * dpr
            draw()
        })
        const theme = new MutationObserver(sync)

        sync()
        resize.observe(canvas)
        theme.observe(document.documentElement, {
            attributeFilter: ['data-theme'],
        })
        window.addEventListener('pointerdown', scatter)
        return () => {
            cancelAnimationFrame(frame)
            resize.disconnect()
            theme.disconnect()
            window.removeEventListener('pointerdown', scatter)
        }
    }, [])

    return (
        <canvas
            ref={ref}
            aria-hidden="true"
            className="absolute inset-0 h-full w-full"
        />
    )
}
