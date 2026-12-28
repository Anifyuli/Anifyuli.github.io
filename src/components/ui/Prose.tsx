import { useLang } from '@/i18n'

// Istilah asing yang belum diserap, dicetak miring di teks Indonesia.
// Peka huruf besar supaya nama seperti "Scratch 3 Desktop" tidak ikut miring.
const foreign =
    /(?<![\w-])(Free\/Libre and Open Source Software|open source|[Ff]ull-stack developer|sysadmin|[Pp]rogrammer|[Ff]ramework|[Ss]mart contract|[Bb]ackend|[Mm]onorepo|[Ee]qualizer|[Pp]reset|[Ss]hift|desktop|mobile|online|offline|noise gate|de-esser|limiter|gain|headphone|speaker|workspace|wallpaper|skin|wizard|tray|daemon|flakes|unstable|boot|shell|checkout|e-commerce|submission|microservices|landing page)(?![\w-])/

export function Prose({ children }: { children: string }) {
    if (useLang() !== 'id') return <>{children}</>
    return (
        <>
            {children.split(foreign).map((part, i) =>
                i % 2 ? (
                    <i key={i} lang="en">
                        {part}
                    </i>
                ) : (
                    part
                )
            )}
        </>
    )
}
