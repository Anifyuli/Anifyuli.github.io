import { Github, Linkedin } from 'lucide-preact'
import { siFacebook, siInstagram, siThreads } from 'simple-icons'
import { useStrings } from '@/i18n'
import { BrandIcon } from './ui/BrandIcon'

const iconClass = 'h-7 w-7'
const contacts = [
    {
        icon: <Linkedin className={iconClass} />,
        site: 'LinkedIn',
        name: 'Moh. Anif Yuliansyah',
        link: 'https://www.linkedin.com/in/moh-anif-yuliansyah-84555a21a',
    },
    {
        icon: <Github className={iconClass} />,
        site: 'GitHub',
        name: 'Anifyuli',
        link: 'https://github.com/Anifyuli',
    },
    {
        icon: <BrandIcon icon={siInstagram} className={iconClass} />,
        site: 'Instagram',
        name: 'anifyuliansyah',
        link: 'https://www.instagram.com/anifyuliansyah/',
    },
    {
        icon: <BrandIcon icon={siThreads} className={iconClass} />,
        site: 'Threads',
        name: 'anifyuliansyah',
        link: 'https://www.threads.net/@anifyuliansyah',
    },
    {
        icon: <BrandIcon icon={siFacebook} className={iconClass} />,
        site: 'Facebook',
        name: 'Anif Yuliansyah',
        link: 'https://www.facebook.com/anif.yuliansyah.007/',
    },
]

const credits = [
    ['Preact', 'https://preactjs.com'],
    ['Vite', 'https://vite.dev'],
    ['daisyUI', 'https://daisyui.com'],
    ['Tailwind CSS', 'https://tailwindcss.com'],
]

export function Contact() {
    const { footer } = useStrings()
    return (
        <>
            <ul className="grid gap-2 sm:grid-cols-2 sm:gap-3 lg:grid-cols-3">
                {contacts.map(({ icon, site, name, link }) => (
                    <li key={site}>
                        <a
                            href={link}
                            target="_blank"
                            rel="me noopener"
                            className="flex items-center gap-4 rounded-2xl bg-base-100 px-5 py-4 transition-colors hover:bg-container"
                        >
                            {icon}
                            <span>
                                <span className="block font-medium">
                                    {site}
                                </span>
                                <span className="block text-sm text-muted">
                                    {name}
                                </span>
                            </span>
                        </a>
                    </li>
                ))}
            </ul>
            <footer className="mt-10 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
                <p>&copy; {new Date().getFullYear()} Anifyuli</p>
                <p>
                    {footer.builtWith}{' '}
                    {credits.map(([name, url], i) => (
                        <span key={name}>
                            {i > 0 && ', '}
                            <a className="link" href={url}>
                                {name}
                            </a>
                        </span>
                    ))}
                </p>
                <a
                    className="link"
                    href="https://github.com/Anifyuli/Anifyuli.github.io/"
                >
                    {footer.source}
                </a>
            </footer>
        </>
    )
}
