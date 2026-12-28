import { useStrings } from '@/i18n'

export function About() {
    return (
        <div className="max-w-[65ch] space-y-5 text-lg leading-relaxed lg:text-xl lg:leading-relaxed">
            {useStrings().about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
            ))}
        </div>
    )
}
