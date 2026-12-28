import { projects } from '@/projects'
import { ProjectCard } from './ui/ProjectCard'

export function Project({ group }: { group: keyof typeof projects }) {
    const items = projects[group]
    return (
        <ul
            className={`grid gap-3 sm:grid-cols-2 sm:gap-4 ${items.length === 3 ? 'lg:grid-cols-3' : ''}`}
        >
            {items.map((project) => (
                <li key={project.repo}>
                    <ProjectCard project={project} />
                </li>
            ))}
        </ul>
    )
}
