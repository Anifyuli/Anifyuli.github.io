import { Monitor, Moon, Sun } from 'lucide-preact'
import { useLayoutEffect, useState } from 'preact/hooks'
import { useStrings } from '@/i18n'

const icons = { auto: Monitor, light: Sun, dark: Moon }
type Theme = keyof typeof icons
const next: Record<Theme, Theme> = {
    auto: 'light',
    light: 'dark',
    dark: 'auto',
}

export function ThemeSwitcher() {
    // 'auto' (ikut sistem) dulu agar sama dengan HTML hasil prerender.
    const [theme, setTheme] = useState<Theme>('auto')
    const { controls } = useStrings()
    const Icon = icons[theme]

    useLayoutEffect(() => {
        const stored = localStorage.getItem('theme')
        if (stored === 'light' || stored === 'dark') setTheme(stored)
    }, [])

    const cycle = () => {
        localStorage.setItem('theme', next[theme])
        window.applyTheme()
        setTheme(next[theme])
    }

    return (
        <button
            type="button"
            className="btn h-11 min-w-11 gap-2 border-0 px-3 text-sm font-medium"
            onClick={cycle}
            aria-label={`${controls.theme}: ${controls[theme]}`}
        >
            <Icon className="h-5 w-5" />
            {/* Menu desktop butuh ruang di md; labelnya kembali di lg. */}
            <span className="hidden lg:inline">{controls[theme]}</span>
        </button>
    )
}
