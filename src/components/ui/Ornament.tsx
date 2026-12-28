import { shapes, type ShapeName } from '@/shapes'

export function Ornament({
    shape,
    className,
}: {
    shape: ShapeName
    className: string
}) {
    return (
        <svg
            viewBox="-1 -1 2 2"
            aria-hidden="true"
            className={`ornament pointer-events-none absolute fill-base-300 ${className}`}
        >
            <path d={shapes[shape]} />
        </svg>
    )
}
