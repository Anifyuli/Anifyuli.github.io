import { useEffect, useRef } from 'preact/hooks'
import { shapes } from '@/shapes'

const COLORS = ['--container', '--container', '--outline', '--color-accent']
const CRUISE = 14 // px/detik
const REACH = 420 // px dari titik klik
const KICK = 620 // px/detik tepat di titik klik

/** Bentuk M3 yang melayang bebas dan berpencar dari titik klik. */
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
            { length: innerWidth < 640 ? 14 : 28 },
            (_, i) => {
                const heading = rand(0, 2 * Math.PI)
                return {
                    path: paths[i % paths.length],
                    color: i % COLORS.length,
                    x: rand(0, 1),
                    y: rand(0, 1),
                    vx: Math.cos(heading) * CRUISE,
                    vy: Math.sin(heading) * CRUISE,
                    size: rand(6, 17),
                    angle: heading,
                    spin: rand(-0.4, 0.4),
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

        const tick = (now: number) => {
            const dt = Math.min((now - last) / 1000, 0.05)
            last = now
            for (const p of particles) {
                const speed = Math.hypot(p.vx, p.vy) || 1
                // Lemparan mereda sampai kembali ke kecepatan melayang.
                const target = CRUISE + (speed - CRUISE) * Math.exp(-1.8 * dt)
                p.vx *= target / speed
                p.vy *= target / speed
                p.x += p.vx * dt
                p.y += p.vy * dt
                p.angle += p.spin * (1 + speed / 80) * dt
                const m = p.size
                if (p.x < -m) p.x = width + m
                else if (p.x > width + m) p.x = -m
                if (p.y < -m) p.y = height + m
                else if (p.y > height + m) p.y = -m
            }
            draw()
            frame = requestAnimationFrame(tick)
        }

        const sync = () => {
            cancelAnimationFrame(frame)
            readPalette()
            if (still.matches || document.hidden) return draw()
            last = performance.now()
            frame = requestAnimationFrame(tick)
        }

        const scatter = (e: PointerEvent) => {
            const box = canvas.getBoundingClientRect()
            for (const p of particles) {
                const dx = p.x - (e.clientX - box.left)
                const dy = p.y - (e.clientY - box.top)
                const distance = Math.hypot(dx, dy) || 1
                const force = KICK * Math.max(0, 1 - distance / REACH)
                p.vx += (dx / distance) * force
                p.vy += (dy / distance) * force
            }
        }

        const resize = new ResizeObserver(() => {
            const scaleX = canvas.clientWidth / (width || 1)
            const scaleY = canvas.clientHeight / (height || 1)
            width = canvas.clientWidth
            height = canvas.clientHeight
            for (const p of particles) {
                p.x *= scaleX
                p.y *= scaleY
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
        still.addEventListener('change', sync)
        document.addEventListener('visibilitychange', sync)
        window.addEventListener('pointerdown', scatter)
        return () => {
            cancelAnimationFrame(frame)
            resize.disconnect()
            theme.disconnect()
            still.removeEventListener('change', sync)
            document.removeEventListener('visibilitychange', sync)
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
