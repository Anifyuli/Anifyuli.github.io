import { Github, NotebookPen } from 'lucide-preact'
import { langPath, useLang, useStrings } from '@/i18n'
import { isCurrent, links } from '@/links'
import { LangSwitcher } from './LangSwitcher'
import logo from './logo.svg?raw'
import { ThemeSwitcher } from './ThemeSwitcher'

const link =
    'btn h-11 gap-1.5 border-0 px-3 text-sm font-medium lg:gap-2 lg:px-4'

export function Navbar({ active }: { active: string }) {
    const { nav } = useStrings()
    // Blog ada di repo jots, dengan awalan bahasa yang sama.
    const blog = `/jots${langPath[useLang()]}`
    return (
        <header className="floating top-0 flex h-16 items-center justify-between gap-2 px-4 short:h-14">
            <div className="flex flex-1">
                <a
                    href="#home"
                    aria-label={`Anifyuli, ${nav.home}`}
                    className="flex h-11 items-center rounded-full bg-base-100 px-4"
                >
                    {/* Inline supaya warnanya ikut tema: huruf warna teks, garis warna aksen. */}
                    <span
                        className="[&>svg]:h-6 [&>svg]:w-auto sm:[&>svg]:h-7"
                        dangerouslySetInnerHTML={{ __html: logo }}
                    />
                </a>
            </div>
            <nav className="hidden items-center gap-1 md:flex lg:gap-1.5">
                {/* Beranda sudah diwakili logo. */}
                {links.slice(1).map(({ key, Icon, ids }) => {
                    const current = isCurrent(ids, active)
                    return (
                        <a
                            key={key}
                            href={`#${ids[0]}`}
                            aria-current={current ? 'true' : undefined}
                            className={`${link} ${current ? 'btn-primary' : ''}`}
                        >
                            <Icon className="hidden h-5 w-5 lg:block" />{' '}
                            {nav[key]}
                        </a>
                    )
                })}
                <a href={blog} className={link}>
                    <NotebookPen className="hidden h-5 w-5 lg:block" /> Jots
                </a>
            </nav>
            <div className="flex flex-1 justify-end">
                <div className="flex items-center gap-1 lg:gap-1.5">
                    {/* Menu di atas tersembunyi di ponsel; blog tidak punya slide sendiri. */}
                    <a
                        href={blog}
                        aria-label="Jots"
                        className="btn btn-circle h-11 w-11 border-0 md:hidden"
                    >
                        <NotebookPen className="h-5 w-5" />
                    </a>
                    {/* Di ponsel, tombol GitHub sudah ada di slide pertama. */}
                    <a
                        href="https://github.com/Anifyuli"
                        target="_blank"
                        rel="me noopener"
                        aria-label="GitHub"
                        className="btn hidden btn-circle h-11 w-11 border-0 sm:inline-flex"
                    >
                        <Github className="h-5 w-5" />
                    </a>
                    <LangSwitcher />
                    <ThemeSwitcher />
                </div>
            </div>
        </header>
    )
}
