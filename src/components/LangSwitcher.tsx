import { Languages } from 'lucide-preact'
import { langName, langPath, langs, useLang, useStrings } from '@/i18n'

export function LangSwitcher() {
    const current = useLang()
    const { controls } = useStrings()
    return (
        <>
            <button
                type="button"
                popovertarget="languages"
                aria-label={`${controls.language}: ${langName[current]}`}
                className="btn btn-circle h-11 w-11 btn-ghost"
            >
                <Languages className="h-5 w-5" />
            </button>
            <ul
                id="languages"
                popover="auto"
                className="fixed inset-auto top-16 right-4 m-0 w-52 space-y-1 rounded-2xl bg-container p-2 text-on-container shadow-lg short:top-12"
            >
                {langs.map((lang) => (
                    <li key={lang}>
                        <a
                            href={langPath[lang]}
                            hreflang={lang}
                            lang={lang}
                            aria-current={lang === current ? 'true' : undefined}
                            // Tetap di slide yang sama setelah ganti bahasa.
                            onClick={(e) => {
                                e.currentTarget.hash = location.hash
                            }}
                            className={`block rounded-xl px-4 py-3 font-medium hover:bg-base-300 hover:text-base-content ${lang === current ? 'bg-primary text-primary-content' : ''}`}
                        >
                            {langName[lang]}
                        </a>
                    </li>
                ))}
            </ul>
        </>
    )
}
