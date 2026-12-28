import { projects, type ProjectInfo } from '@/projects'
import { ProjectCard } from './ui/ProjectCard'

export function Project({ group }: { group: keyof typeof projects }) {
    const items: ProjectInfo[] = projects[group]
    // Unggulan mengisi dua kolom; tingginya mengikuti kartu di kolom ketiga supaya tidak ada lubang.
    const big = `sm:col-span-2 ${items.length === 4 ? 'lg:row-span-3' : 'lg:row-span-2'}`
    return (
        <ul
            className={`grid gap-3 sm:grid-cols-2 sm:gap-4 lg:gap-3 ${items[0].featured || items.length > 4 ? 'lg:grid-cols-3' : ''}`}
        >
            {items.map((project) => (
                <li key={project.name} className={project.featured ? big : ''}>
                    <ProjectCard project={project} beside={items.length > 4} />
                </li>
            ))}
        </ul>
    )
}
