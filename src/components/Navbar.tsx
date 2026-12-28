import {
    CircleUser,
    FolderCode,
    Github,
    Mail,
    NotebookPen,
    Wrench,
} from 'lucide-preact'
import { langPath, useLang, useStrings } from '@/i18n'
import { LangSwitcher } from './LangSwitcher'
import { ThemeSwitcher } from './ThemeSwitcher'

const links = [
    { key: 'about', Icon: CircleUser, ids: ['about'] },
    { key: 'skills', Icon: Wrench, ids: ['skills'] },
    {
        key: 'projects',
        Icon: FolderCode,
        ids: ['projects', 'linux', 'web', 'mobile'],
    },
    { key: 'contact', Icon: Mail, ids: ['contact'] },
] as const

export function Navbar({ active }: { active: string }) {
    const { nav } = useStrings()
    // Blog ada di repo jots, dengan awalan bahasa yang sama.
    const blog = `/jots${langPath[useLang()]}`
    return (
        <header className="flex h-16 items-center justify-between px-4 sm:px-6 short:h-12">
            <a href="#home" aria-label={`Anifyuli, ${nav.home}`}>
                <img
                    src="/svg/Anifyuli.svg"
                    alt="Anifyuli"
                    width={184}
                    height={47}
                    className="h-7 w-auto sm:h-8"
                />
            </a>
            <div className="flex items-center sm:gap-1">
                <nav className="hidden gap-1 md:flex">
                    {links.map(({ key, Icon, ids }) => {
                        const current = (ids as readonly string[]).includes(
                            active
                        )
                        return (
                            <a
                                key={key}
                                href={`#${ids[0]}`}
                                aria-current={current ? 'true' : undefined}
                                className={`btn h-10 gap-1.5 btn-ghost px-2.5 text-sm font-medium lg:gap-2 lg:px-4 ${current ? 'bg-container text-on-container' : ''}`}
                            >
                                <Icon className="hidden h-5 w-5 lg:block" />{' '}
                                {nav[key]}
                            </a>
                        )
                    })}
                    <a
                        href={blog}
                        className="btn h-10 gap-1.5 btn-ghost px-2.5 text-sm font-medium lg:gap-2 lg:px-4"
                    >
                        <NotebookPen className="hidden h-5 w-5 lg:block" /> Jots
                    </a>
                </nav>
                {/* Menu di atas tersembunyi di ponsel; blog tidak punya slide sendiri. */}
                <a
                    href={blog}
                    aria-label="Jots"
                    className="btn btn-circle h-11 w-11 btn-ghost md:hidden"
                >
                    <NotebookPen className="h-5 w-5" />
                </a>
                {/* Di ponsel, tombol GitHub sudah ada di slide pertama. */}
                <a
                    href="https://github.com/Anifyuli"
                    target="_blank"
                    rel="me noopener"
                    aria-label="GitHub"
                    className="btn hidden btn-circle h-11 w-11 btn-ghost sm:inline-flex"
                >
                    <Github className="h-5 w-5" />
                </a>
                <LangSwitcher />
                <ThemeSwitcher />
            </div>
        </header>
    )
}
