import { Prose } from './ui/Prose'
import {
    siDocker,
    siK3s,
    siPodman,
    siC,
    siCplusplus,
    siDaisyui,
    siExpo,
    siExpress,
    siFedora,
    siGo,
    siJavascript,
    siLinux,
    siNestjs,
    siQt,
    siReact,
    siTailwindcss,
    siTypescript,
    siVite,
} from 'simple-icons'
import { useStrings } from '@/i18n'
import { BrandIcon } from './ui/BrandIcon'

// Logo asli Podman terlalu tipis di ukuran kecil; ini bagian-bagiannya yang diisi penuh.
const podman = {
    ...siPodman,
    path: 'M17.2 0.275L6.75.308a.259.259 0 0 0-.203.098L.056 8.602a.259.259 0 0 0-.05.219l2.356 10.194a.26.26 0 0 0 .14.174l9.43 4.511a.258.258 0 0 0 .224-.002l9.401-4.566a.259.259 0 0 0 .141-.175L23.993 8.75a.258.258 0 0 0-.051-.22L17.403.374A.259.259 0 0 0 17.2.275zM11.46 2.857c-.933 0-1.84.1-2.426.332h-.002c-1.554.569-2.725 2.105-3.074 3.952v.004c-.309 1.463-.392 2.703-.556 3.824-.07.481-.159.94-.283 1.387-.628.497-1.079 1.263-1.244 2.138v.004c-.116.547-.181 1.04-.237 1.5h-.644v.518h8.891c-.061.464-.122.996-.181 1.42H7.596v.517h7.939c-.242-.078-.486-.218-.756-.502h-.697l-.85.488-.232-.396.162-.092h-1.069c.113-.776.17-1.601.373-2.564v-.004c.22-1.164.96-2.112 1.895-2.453l.004-.002h.002c.318-.127.928-.205 1.543-.205.613 0 1.244.075 1.622.207.935.341 1.676 1.29 1.895 2.453v.004c.204.963.26 1.788.373 2.564h-.742l.162.092-.233.396-.85-.488h-.75c-.219.25-.474.412-.747.502h4.392v-.518h-.842c-.103-.743-.181-1.67-.382-2.623v-.002a4.14 4.14 0 0 0-.264-.863h1.863v-.517h-2.13a3.488 3.488 0 0 0-.8-.906h1.8v-.518H17.95a8.862 8.862 0 0 1-.193-.775h1.484v-.518h-1.576c-.013-.081-.027-.161-.039-.244-.164-1.12-.246-2.36-.555-3.824v-.004c-.348-1.848-1.52-3.383-3.075-3.952l-.002-.002h-.002c-.65-.227-1.596-.33-2.531-.33zM8.53 6.708c-.642 0-1.164.538-1.164 1.19 0 .65.522 1.187 1.164 1.187.643 0 1.164-.536 1.164-1.188 0-.651-.521-1.19-1.164-1.19zM14.803 6.708c-.643 0-1.162.538-1.162 1.19 0 .65.52 1.187 1.162 1.187.643 0 1.164-.536 1.164-1.188 0-.651-.521-1.19-1.164-1.19zM11.723 7.811c1.012 0 1.819.775 1.819 1.723 0 .947-.807 1.722-1.819 1.722s-1.82-.775-1.82-1.722c0-.948.808-1.723 1.82-1.723z',
}

const groups = [
    {
        key: 'languages',
        items: [
            { icon: siJavascript, name: 'JavaScript' },
            { icon: siTypescript, name: 'TypeScript' },
            { icon: siCplusplus, name: 'C++' },
            { icon: siC, name: 'C' },
            { icon: siGo, name: 'Go' },
        ],
    },
    {
        key: 'frameworks',
        items: [
            { icon: siReact, name: 'React' },
            { icon: siReact, name: 'React Native' },
            { icon: siExpo, name: 'Expo' },
            { icon: siNestjs, name: 'NestJS' },
            { icon: siExpress, name: 'Express' },
            { icon: siQt, name: 'Qt' },
            { icon: siTailwindcss, name: 'Tailwind CSS' },
            { icon: siDaisyui, name: 'daisyUI' },
            { icon: siVite, name: 'Vite' },
        ],
    },
    {
        key: 'systems',
        items: [
            { icon: siLinux, name: 'Linux' },
            { icon: siFedora, name: 'Fedora' },
            { icon: siDocker, name: 'Docker' },
            { icon: podman, name: 'Podman' },
            { icon: siK3s, name: 'K3s' },
        ],
    },
] as const

export function Skill() {
    const { skills } = useStrings()
    return (
        <div className="space-y-5">
            {groups.map(({ key, items }) => (
                <div key={key}>
                    <h3 className="mb-3 text-lg font-medium text-muted">
                        <Prose>{skills[key]}</Prose>
                    </h3>
                    <ul className="flex flex-wrap gap-2 sm:gap-3">
                        {items.map(({ icon, name }) => (
                            <li
                                key={name}
                                className="flex items-center gap-3 rounded-2xl bg-container px-4 py-3 font-medium text-on-container"
                            >
                                <BrandIcon
                                    icon={icon}
                                    className="h-6 w-6 sm:h-7 sm:w-7"
                                />
                                {name}
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    )
}
