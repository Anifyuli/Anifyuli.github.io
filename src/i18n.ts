import { createContext } from 'preact'
import { useContext } from 'preact/hooks'

export const langs = ['en', 'id', 'ja'] as const
export type Lang = (typeof langs)[number]
export type Localized<T> = Record<Lang, T>

export const site = 'https://anifyuli.github.io'
export const langPath: Localized<string> = { en: '/', id: '/id/', ja: '/ja/' }
export const langName: Localized<string> = {
    en: 'English',
    id: 'Bahasa Indonesia',
    ja: '日本語',
}

export const langFromPath = (path: string): Lang =>
    langs.find((l) => l !== 'en' && path.split('/')[1] === l) ?? 'en'

const en = {
    title: 'Moh. Anif Yuliansyah (Anifyuli) | Full-Stack Developer & Linux SysAdmin',
    description:
        'Portfolio of Moh. Anif Yuliansyah (Anifyuli), a full-stack developer and Linux sysadmin from Pati, Indonesia. React, NestJS, Qt and open source projects.',
    tagline: 'Full-stack developer and Linux sysadmin from Pati, Indonesia.',
    portrait: 'Anime-style portrait of Moh. Anif Yuliansyah',
    hire: 'Available for hire',
    downloadCv: 'Download CV',
    traits: {
        selfTaught: 'Self-taught programmer',
        linux: 'Linux wizard',
        floss: 'FLOSS enthusiast',
        fedora: 'Fedora, my beloved distro',
        qt: 'Qt app developer',
    },
    nav: {
        home: 'Home',
        about: 'About',
        skills: 'Skills',
        projects: 'Projects',
        desktop: 'Desktop',
        linux: 'Linux',
        web: 'Web',
        mobile: 'Mobile',
        contact: 'Contact',
    },
    headings: {
        about: 'About me',
        skills: 'Skills',
        projects: 'Linux desktop apps',
        linux: 'Linux themes and packages',
        web: 'Web apps and APIs',
        mobile: 'Mobile apps',
        contact: 'Contact me',
    },
    about: [
        "Hi! I'm a self-taught programmer with a strong passion for programming, Linux system administration, and DevOps. I believe in the transformative power of technology and strive to contribute meaningfully to the world of open source through FLOSS (Free/Libre and Open Source Software) projects.",
        "Through this website, I'm excited to showcase some of my best projects that reflect my skills and interests. Feel free to reach out to me via the contact information provided if you'd like to discuss, collaborate, or share ideas!",
    ],
    fetch: {
        os: 'OS',
        from: 'From',
        code: 'Code',
        stack: 'Stack',
        focus: 'Focus',
        place: 'Pati, Central Java',
        focuses: 'Web, Linux desktop, DevOps',
    },
    skills: {
        languages: 'Languages',
        frameworks: 'Frameworks and tools',
        systems: 'Systems',
    },
    project: {
        details: 'Details',
        detailsOf: 'Details about {}',
        close: 'Close',
        tech: 'Tech stack',
        viewOnGithub: 'View on GitHub',
        download: 'Download',
        visit: 'Visit site',
        stars: '{} stars on GitHub',
        screenshot: 'Screenshot of {}',
    },
    footer: { builtWith: 'Built with', source: 'Source code' },
    controls: {
        slides: 'Slides',
        previous: 'Previous slide',
        next: 'Next slide',
        enterFullscreen: 'Enter fullscreen',
        exitFullscreen: 'Exit fullscreen',
        language: 'Language',
        theme: 'Theme',
        auto: 'System',
        light: 'Light',
        dark: 'Dark',
    },
}

const id: typeof en = {
    title: 'Moh. Anif Yuliansyah (Anifyuli) | Full-Stack Developer & Linux SysAdmin',
    description:
        'Portofolio Moh. Anif Yuliansyah (Anifyuli), full-stack developer dan sysadmin Linux dari Pati, Jawa Tengah. Proyek React, NestJS, Qt, dan open source.',
    tagline: 'Full-stack developer dan sysadmin Linux dari Pati, Jawa Tengah.',
    portrait: 'Potret Moh. Anif Yuliansyah bergaya anime',
    hire: 'Terbuka untuk kerja',
    downloadCv: 'Unduh CV',
    traits: {
        selfTaught: 'Programmer autodidak',
        linux: 'Jago Linux',
        floss: 'Pencinta FLOSS',
        fedora: 'Fedora, distro tercinta',
        qt: 'Pengembang aplikasi Qt',
    },
    nav: {
        home: 'Beranda',
        about: 'Tentang',
        skills: 'Keahlian',
        projects: 'Proyek',
        desktop: 'Desktop',
        linux: 'Linux',
        web: 'Web',
        mobile: 'Mobile',
        contact: 'Kontak',
    },
    headings: {
        about: 'Tentang saya',
        skills: 'Keahlian',
        projects: 'Aplikasi desktop Linux',
        linux: 'Tema dan paket Linux',
        web: 'Aplikasi web dan API',
        mobile: 'Aplikasi mobile',
        contact: 'Hubungi saya',
    },
    about: [
        'Hai! Saya programmer autodidak yang sangat menyukai pemrograman, administrasi sistem Linux, dan DevOps. Saya percaya teknologi mampu membawa perubahan, dan saya berusaha memberi kontribusi yang berarti bagi dunia open source lewat proyek-proyek FLOSS (Free/Libre and Open Source Software).',
        'Lewat situs ini, saya ingin menunjukkan beberapa proyek terbaik yang mencerminkan keahlian dan minat saya. Silakan hubungi saya lewat kontak yang tersedia kalau ingin berdiskusi, berkolaborasi, atau bertukar ide!',
    ],
    fetch: {
        os: 'OS',
        from: 'Asal',
        code: 'Bahasa',
        stack: 'Stack',
        focus: 'Fokus',
        place: 'Pati, Jawa Tengah',
        focuses: 'Web, desktop Linux, DevOps',
    },
    skills: {
        languages: 'Bahasa pemrograman',
        frameworks: 'Framework dan alat',
        systems: 'Sistem',
    },
    project: {
        details: 'Detail',
        detailsOf: 'Detail {}',
        close: 'Tutup',
        tech: 'Teknologi',
        viewOnGithub: 'Lihat di GitHub',
        download: 'Unduh',
        visit: 'Buka situs',
        stars: '{} bintang di GitHub',
        screenshot: 'Tangkapan layar {}',
    },
    footer: { builtWith: 'Dibuat dengan', source: 'Kode sumber' },
    controls: {
        slides: 'Slide',
        previous: 'Slide sebelumnya',
        next: 'Slide berikutnya',
        enterFullscreen: 'Layar penuh',
        exitFullscreen: 'Keluar dari layar penuh',
        language: 'Bahasa',
        theme: 'Tema',
        auto: 'Sistem',
        light: 'Terang',
        dark: 'Gelap',
    },
}

const ja: typeof en = {
    title: 'Moh. Anif Yuliansyah (Anifyuli) | フルスタック開発者・Linux管理者',
    description:
        'インドネシア・パティ出身のフルスタック開発者兼Linuxシステム管理者、Moh. Anif Yuliansyah(Anifyuli)のポートフォリオ。React、NestJS、Qt、オープンソースのプロジェクトを紹介しています。',
    tagline:
        'インドネシア・パティ出身のフルスタック開発者、Linuxシステム管理者です。',
    portrait: 'アニメ風に描かれたMoh. Anif Yuliansyahの肖像',
    hire: 'お仕事募集中',
    downloadCv: '履歴書をダウンロード',
    traits: {
        selfTaught: '独学プログラマー',
        linux: 'Linuxの達人',
        floss: 'FLOSS愛好家',
        fedora: '愛用ディストロはFedora',
        qt: 'Qtアプリ開発者',
    },
    nav: {
        home: 'ホーム',
        about: '自己紹介',
        skills: 'スキル',
        projects: '制作物',
        desktop: 'PCアプリ',
        linux: 'Linux',
        web: 'ウェブ',
        mobile: 'モバイル',
        contact: '連絡先',
    },
    headings: {
        about: '自己紹介',
        skills: 'スキル',
        projects: 'Linuxデスクトップアプリ',
        linux: 'Linuxのテーマとパッケージ',
        web: 'ウェブアプリとAPI',
        mobile: 'モバイルアプリ',
        contact: 'お問い合わせ',
    },
    about: [
        'こんにちは!プログラミング、Linuxのシステム管理、DevOpsに情熱を注いでいる独学のプログラマーです。テクノロジーには世の中を変える力があると信じ、FLOSS(自由でオープンソースのソフトウェア)のプロジェクトを通じて、オープンソースの世界に貢献できるよう努めています。',
        'このサイトでは、私のスキルや関心が表れているプロジェクトを紹介しています。相談や共同開発、アイデアの共有など、お気軽にご連絡ください!',
    ],
    fetch: {
        os: 'OS',
        from: '出身',
        code: '言語',
        stack: '技術',
        focus: '分野',
        place: '中部ジャワ州パティ',
        focuses: 'ウェブ、Linuxデスクトップ、DevOps',
    },
    skills: {
        languages: 'プログラミング言語',
        frameworks: 'フレームワークとツール',
        systems: 'システム',
    },
    project: {
        details: '詳細',
        detailsOf: '{}の詳細',
        close: '閉じる',
        tech: '使用技術',
        viewOnGithub: 'GitHubで見る',
        download: 'ダウンロード',
        visit: 'サイトを見る',
        stars: 'GitHubスター {}',
        screenshot: '{}のスクリーンショット',
    },
    footer: { builtWith: '使用技術:', source: 'ソースコード' },
    controls: {
        slides: 'スライド',
        previous: '前のスライド',
        next: '次のスライド',
        enterFullscreen: '全画面表示',
        exitFullscreen: '全画面表示を終了',
        language: '言語',
        theme: 'テーマ',
        auto: '自動',
        light: 'ライト',
        dark: 'ダーク',
    },
}

export const strings: Localized<typeof en> = { en, id, ja }

export const LangContext = createContext<Lang>('en')
export const useLang = () => useContext(LangContext)
export const useStrings = () => strings[useLang()]
export const fill = (template: string, value: string | number) =>
    template.replace('{}', String(value))
