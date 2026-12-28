import { Linkedin } from 'lucide-preact'
import {
    siDaisyui,
    siFacebook,
    siGitlab,
    siInstagram,
    siPreact,
    siTailwindcss,
    siThreads,
    siVite,
} from 'simple-icons'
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
        icon: <BrandIcon icon={siGitlab} className={iconClass} />,
        site: 'GitLab',
        name: 'Anifyuli',
        link: 'https://gitlab.com/Anifyuli',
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
    { icon: siPreact, name: 'Preact', url: 'https://preactjs.com' },
    { icon: siVite, name: 'Vite', url: 'https://vite.dev' },
    { icon: siDaisyui, name: 'daisyUI', url: 'https://daisyui.com' },
    {
        icon: siTailwindcss,
        name: 'Tailwind CSS',
        url: 'https://tailwindcss.com',
    },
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
            <footer className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-muted lg:justify-between">
                <p>&copy; {new Date().getFullYear()} Anifyuli</p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                    <span>{footer.builtWith}</span>
                    {credits.map(({ icon, name, url }) => (
                        <a
                            key={name}
                            href={url}
                            target="_blank"
                            rel="noopener"
                            className="flex items-center gap-1.5 hover:text-base-content"
                        >
                            <BrandIcon icon={icon} className="h-5 w-5" />
                            {name}
                        </a>
                    ))}
                </div>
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
