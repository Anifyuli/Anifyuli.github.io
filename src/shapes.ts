/** Bentuk Material 3 Expressive sebagai path satuan (pusat 0,0; radius maks 1). */
export function petalPath(petals: number, depth: number) {
    const steps = petals * 16
    const points = Array.from({ length: steps }, (_, i) => {
        const a = (i / steps) * 2 * Math.PI
        const r = 1 - depth + depth * Math.cos(petals * a)
        return `${(r * Math.cos(a)).toFixed(3)} ${(r * Math.sin(a)).toFixed(3)}`
    })
    return `M${points.join('L')}Z`
}

export const shapes = {
    pebble: petalPath(2, 0.12),
    softTriangle: petalPath(3, 0.1),
    clover: petalPath(4, 0.16),
    flower: petalPath(6, 0.12),
    cookie: petalPath(9, 0.06),
    sunny: petalPath(12, 0.08),
    pill: 'M-.55-.45H.55A.45.45 0 0 1 .55.45H-.55A.45.45 0 0 1-.55-.45Z',
}
export type ShapeName = keyof typeof shapes
