import { CircleUser, FolderCode, House, Mail, Wrench } from 'lucide-preact'

/** Tujuan utama: dipakai navbar (desktop) dan bottom bar (ponsel). */
export const links = [
    { key: 'home', Icon: House, ids: ['home'] },
    { key: 'about', Icon: CircleUser, ids: ['about'] },
    { key: 'skills', Icon: Wrench, ids: ['skills'] },
    {
        key: 'projects',
        Icon: FolderCode,
        ids: ['projects', 'linux', 'web', 'mobile'],
    },
    { key: 'contact', Icon: Mail, ids: ['contact'] },
] as const

export const isCurrent = (ids: readonly string[], active: string) =>
    ids.includes(active)
