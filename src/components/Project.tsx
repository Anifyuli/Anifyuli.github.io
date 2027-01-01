import { projects, type ProjectInfo } from '@/projects'
import { ProjectCard } from './ui/ProjectCard'

export function Project({ group }: { group: keyof typeof projects }) {
    const items: ProjectInfo[] = projects[group]
    // Dua unggulan: masing-masing setengah lebar, sisanya bertiga di baris bawah.
    const pair = !!items[1].featured
    const beside = items.length > 4 && !pair
    // Satu unggulan mengisi dua kolom; tingginya mengikuti kartu di kolom ketiga supaya tidak ada lubang.
    const big = pair
        ? 'lg:col-span-3'
        : `sm:col-span-2 ${items.length === 4 ? 'lg:row-span-3' : 'lg:row-span-2'}`
    const columns = pair
        ? 'lg:grid-cols-6'
        : items[0].featured || beside
          ? 'lg:grid-cols-3'
          : ''
    return (
        <ul
            className={`grid gap-3 sm:grid-cols-2 sm:gap-4 lg:gap-3 ${columns}`}
        >
            {items.map((project) => (
                <li
                    key={project.name}
                    className={
                        project.featured ? big : pair ? 'lg:col-span-2' : ''
                    }
                >
                    <ProjectCard project={project} beside={beside} />
                </li>
            ))}
        </ul>
    )
}
