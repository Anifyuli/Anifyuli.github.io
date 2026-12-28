import type { SimpleIcon } from 'simple-icons'

interface BrandIconProps {
    icon: SimpleIcon
    className?: string
}

/** Dekoratif: nama brand selalu tertulis sebagai teks di sebelahnya. */
export function BrandIcon({ icon, className = '' }: BrandIconProps) {
    return (
        <svg
            viewBox="0 0 24 24"
            className={`fill-current ${className}`}
            aria-hidden="true"
        >
            <path fill-rule="evenodd" d={icon.path} />
        </svg>
    )
}
