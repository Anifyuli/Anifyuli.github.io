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

const groups = [
    {
        key: 'languages',
        items: [
            { icon: siJavascript, name: 'JavaScript' },
            { icon: siTypescript, name: 'TypeScript' },
            { icon: siCplusplus, name: 'C++' },
            { icon: siC, name: 'C' },
        ],
    },
    {
        key: 'frameworks',
        items: [
            { icon: siReact, name: 'React' },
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
            { icon: siPodman, name: 'Podman' },
            { icon: siK3s, name: 'K3s' },
        ],
    },
] as const

export function Skill() {
    const { skills } = useStrings()
    return (
        <div className="space-y-7">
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
