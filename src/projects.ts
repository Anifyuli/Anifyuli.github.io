import {
    siExpo,
    siFedora,
    siGnubash,
    siKdeplasma,
    siKotlin,
    siNestjs,
    siNixos,
    siScratch,
    siSolidity,
    siSupabase,
    type SimpleIcon,
} from 'simple-icons'
import type { Localized } from './i18n'
import type { Tech } from './tech'

interface ProjectText {
    short: string
    description: string
    features: string[]
}

export interface ProjectInfo {
    name: string
    /** Logo asli dari repo proyek, atau ikon teknologi kalau belum punya logo. */
    logo: string | SimpleIcon
    screenshot?: { src: string; width: number; height: number }
    tech: Tech[]
    /** Tampil besar dengan screenshot; satu di urutan pertama, atau dua pertama kalau grupnya berisi lima. */
    featured?: boolean
    stars?: number
    /** Kosong kalau kode aslinya tidak ada di akun GitHub ini. */
    repo?: string
    /** Halaman unduhan. */
    homepage?: string
    /** Situs yang sudah online. */
    live?: string
    text: Localized<ProjectText>
}

const repo = (name: string) => `https://github.com/Anifyuli/${name}`
const shot = (name: string, height: number) => ({
    src: `/projects/${name}.webp`,
    width: 1200,
    height,
})

export const projects = {
    desktop: [
        {
            name: 'Kryu',
            featured: true,
            logo: '/projects/kryu-icon.webp',
            screenshot: shot('kryu', 750),
            tech: ['C++', 'Qt 6', 'QML', 'Android SDK'],
            stars: 11,
            repo: repo('kryu-android-sdk-manager'),
            homepage: repo('kryu-android-sdk-manager/releases'),
            text: {
                en: {
                    short: 'Manage the Android SDK, emulators and devices without Android Studio',
                    description:
                        'A desktop app for people who write Android apps in Kotlin, Flutter or React Native and want the SDK without the full IDE. It works next to Android Studio and never changes its settings.',
                    features: [
                        'Install, update and remove SDK packages, with licenses handled for you',
                        'Create virtual devices with a wizard like the one in Android Studio',
                        'Mirror a phone screen inside a device frame',
                        'Runs on Linux, Windows and macOS',
                    ],
                },
                id: {
                    short: 'Kelola Android SDK, emulator, dan perangkat tanpa Android Studio',
                    description:
                        'Aplikasi desktop untuk pengembang Android dengan Kotlin, Flutter, atau React Native yang butuh SDK tanpa harus memasang IDE lengkap. Bisa dipakai berdampingan dengan Android Studio tanpa mengubah pengaturannya.',
                    features: [
                        'Pasang, perbarui, dan hapus paket SDK, lisensinya diurus otomatis',
                        'Buat perangkat virtual lewat wizard seperti di Android Studio',
                        'Tampilkan layar ponsel di dalam bingkai perangkat',
                        'Berjalan di Linux, Windows, dan macOS',
                    ],
                },
                ja: {
                    short: 'Android StudioなしでSDK、エミュレーター、端末を管理',
                    description:
                        'Kotlin、Flutter、React NativeでAndroidアプリを開発していて、IDE全体ではなくSDKだけを使いたい人のためのデスクトップアプリです。Android Studioと併用でき、その設定を変更することはありません。',
                    features: [
                        'SDKパッケージの導入・更新・削除(ライセンスの同意も自動)',
                        'Android Studioのようなウィザードで仮想デバイスを作成',
                        'スマートフォンの画面を端末フレーム内にミラーリング',
                        'Linux、Windows、macOSに対応',
                    ],
                },
            },
        },
        {
            name: 'Qroku Calmnote',
            featured: true,
            logo: '/projects/qroku-icon.svg',
            screenshot: shot('qroku', 750),
            tech: ['C++', 'Qt 6', 'QML'],
            repo: repo('qroku'),
            homepage: repo('qroku/releases'),
            text: {
                en: {
                    short: 'Markdown notes, to-dos and whiteboards that sync with Joplin',
                    description:
                        'A native notes app for desktop and Android, inspired by Joplin and written from scratch. Notes stay on your device, no account needed. It is still young, so keep a backup before you sync.',
                    features: [
                        'Write in Markdown, in rich text, or with both side by side',
                        'Draw on whiteboards inside a note, and give each note its own colors and icon',
                        'Sync through OneDrive, Nextcloud, S3, Joplin Server or a folder, with end-to-end encryption',
                        'Import from Joplin, Evernote and Obsidian',
                    ],
                },
                id: {
                    short: 'Catatan Markdown, daftar tugas, dan papan tulis yang sinkron dengan Joplin',
                    description:
                        'Aplikasi catatan untuk desktop dan Android, terinspirasi dari Joplin dan ditulis dari nol. Catatan tersimpan di perangkatmu tanpa perlu akun. Aplikasinya masih muda, jadi simpan cadangan sebelum menyinkronkan.',
                    features: [
                        'Tulis dengan Markdown, teks kaya, atau keduanya berdampingan',
                        'Gambar di papan tulis dalam catatan, dan beri tiap catatan warna serta ikon sendiri',
                        'Sinkron lewat OneDrive, Nextcloud, S3, Joplin Server, atau folder, dengan enkripsi ujung ke ujung',
                        'Impor dari Joplin, Evernote, dan Obsidian',
                    ],
                },
                ja: {
                    short: 'Joplinと同期できるMarkdownノート、ToDo、ホワイトボード',
                    description:
                        'Joplinに着想を得て、ゼロから書いたデスクトップとAndroid向けのネイティブなノートアプリです。ノートは端末に保存され、アカウントは不要です。まだ新しいアプリなので、同期の前にバックアップを取ってください。',
                    features: [
                        'Markdown、リッチテキスト、または両方を並べて編集',
                        'ノート内のホワイトボードに描画でき、ノートごとに色とアイコンを設定',
                        'OneDrive、Nextcloud、S3、Joplin Server、フォルダーで同期(エンドツーエンド暗号化対応)',
                        'Joplin、Evernote、Obsidianから取り込み',
                    ],
                },
            },
        },
        {
            name: 'Suzune Simpletune',
            logo: '/projects/suzune-icon.svg',
            screenshot: shot('suzune', 750),
            tech: ['C++', 'Qt 6', 'PipeWire', 'PulseAudio'],
            stars: 6,
            repo: repo('suzune'),
            homepage: repo('suzune/releases'),
            text: {
                en: {
                    short: 'A simple equalizer for your audio output on Linux',
                    description:
                        'AutoEQ presets, a graphic EQ and tone controls, remembered for every output device. PipeWire comes first, with a PulseAudio fallback.',
                    features: [
                        'Search AutoEQ in the app and import a headphone preset in one click',
                        '28 built-in presets for laptop speakers, movies, gaming and more',
                        'Fair A/B: compare the original and your EQ at the same loudness',
                        'Volume, mute and EQ bypass for every playing app',
                    ],
                },
                id: {
                    short: 'Equalizer sederhana untuk keluaran audio di Linux',
                    description:
                        'Preset AutoEQ, equalizer grafis, dan pengatur nada yang diingat untuk tiap perangkat keluaran. Mengutamakan PipeWire, dengan PulseAudio sebagai cadangan.',
                    features: [
                        'Cari AutoEQ di aplikasi dan impor preset headphone dengan sekali klik',
                        '28 preset bawaan untuk speaker laptop, film, gim, dan lainnya',
                        'A/B yang adil: bandingkan suara asli dan hasil EQ pada kenyaringan yang sama',
                        'Atur volume, bisukan, atau lewati EQ untuk tiap aplikasi',
                    ],
                },
                ja: {
                    short: 'Linuxの音声出力のためのシンプルなイコライザー',
                    description:
                        'AutoEQプリセット、グラフィックEQ、トーンコントロールを出力デバイスごとに記憶します。PipeWireを優先し、PulseAudioにも対応しています。',
                    features: [
                        'アプリ内でAutoEQを検索し、ワンクリックでヘッドホン用プリセットを取り込み',
                        'ノートPCのスピーカー、映画、ゲームなど28種類の内蔵プリセット',
                        '同じ音量で原音とEQ後の音を公平に比較できるA/B機能',
                        '再生中のアプリごとに音量、ミュート、EQの除外を設定',
                    ],
                },
            },
        },
        {
            name: 'Koemori Purevoice',
            logo: '/projects/koemori-icon.webp',
            screenshot: shot('koemori', 852),
            tech: ['C', 'C++', 'Qt 6', 'PipeWire', 'PulseAudio'],
            repo: repo('koemori'),
            homepage: repo('koemori/releases'),
            text: {
                en: {
                    short: 'Voice effects for your microphone on Linux',
                    description:
                        'Pure voice cleanup for calls, streams and recordings. Koemori creates a virtual microphone that your apps use instead of the real input.',
                    features: [
                        'Noise reduction, noise gate and de-esser',
                        'Compressor, limiter and automatic gain control',
                        'Presets such as Podcast, Gaming and Quiet Room, saved per source',
                        'Works from the window, the tray or the command line',
                    ],
                },
                id: {
                    short: 'Efek suara untuk mikrofon di Linux',
                    description:
                        'Pembersih suara untuk panggilan, siaran langsung, dan rekaman. Koemori membuat mikrofon virtual yang dipakai aplikasimu sebagai pengganti masukan asli.',
                    features: [
                        'Peredam derau, noise gate, dan de-esser',
                        'Kompresor, limiter, dan pengatur gain otomatis',
                        'Preset seperti Podcast, Gaming, dan Quiet Room, tersimpan per sumber',
                        'Bisa dipakai lewat jendela, tray, atau baris perintah',
                    ],
                },
                ja: {
                    short: 'Linuxのマイク用ボイスエフェクト',
                    description:
                        '通話、配信、録音の声をクリアに整えます。仮想マイクを作成し、アプリは実際の入力の代わりにそれを使用します。',
                    features: [
                        'ノイズ除去、ノイズゲート、ディエッサー',
                        'コンプレッサー、リミッター、自動ゲイン調整',
                        'Podcast、Gaming、Quiet Roomなどのプリセットを入力ごとに保存',
                        'ウィンドウ、トレイ、コマンドラインから操作可能',
                    ],
                },
            },
        },
        {
            name: 'DMS Companion',
            logo: '/projects/dms-icon.svg',
            screenshot: shot('dms', 675),
            tech: ['C', 'Qt 6', 'QML', 'systemd', 'Niri'],
            stars: 3,
            repo: repo('dms-companion'),
            homepage:
                'https://software.opensuse.org//download.html?project=home%3Ashukaku&package=dms-companion',
            text: {
                en: {
                    short: 'Fills the gaps around a Niri and DMS desktop',
                    description:
                        'A small C program with systemd daemons and an optional Qt/QML interface. It handles the desktop behaviour that DMS leaves out, and the command line stays free of Qt.',
                    features: [
                        'Workspace cycling that wraps around',
                        'Theme sync for Flatpak, Papirus, LibreOffice, Kitty and Kvantum',
                        'Remembers whether Bluetooth was on or off',
                        'Panel autohide and shortcut settings',
                    ],
                },
                id: {
                    short: 'Pelengkap untuk desktop Niri dan DMS',
                    description:
                        'Program C kecil dengan daemon systemd dan antarmuka Qt/QML opsional. Menangani perilaku desktop yang belum disediakan DMS, dan versi baris perintahnya tidak membutuhkan Qt.',
                    features: [
                        'Perpindahan workspace yang berputar kembali ke awal',
                        'Sinkronisasi tema Flatpak, Papirus, LibreOffice, Kitty, dan Kvantum',
                        'Mengingat status Bluetooth, menyala atau mati',
                        'Pengaturan sembunyi otomatis panel dan pintasan',
                    ],
                },
                ja: {
                    short: 'NiriとDMSのデスクトップを補うツール',
                    description:
                        'systemdデーモンと任意のQt/QML画面を備えた、C言語の小さなプログラムです。DMSにない動作を補い、コマンドライン版はQtに依存しません。',
                    features: [
                        '端まで行くと先頭に戻るワークスペース切り替え',
                        'Flatpak、Papirus、LibreOffice、Kitty、Kvantumのテーマ同期',
                        'Bluetoothのオン・オフ状態を記憶',
                        'パネルの自動非表示とショートカットの設定',
                    ],
                },
            },
        },
    ],
    linux: [
        {
            name: 'Plasma Material 3',
            logo: '/projects/plasma-material3-icon.svg',
            screenshot: shot('plasma-material3', 675),
            tech: ['KDE Plasma 6', 'Python', 'Shell', 'Copr'],
            repo: repo('plasma-material3'),
            homepage:
                'https://copr.fedorainfracloud.org/coprs/anifyuliansyah/plasma-material3/',
            text: {
                en: {
                    short: 'A Material 3 theme for KDE Plasma 6 in fourteen palettes',
                    description:
                        'Brings the style of Material 3 and ChromeOS to the whole Plasma desktop, from windows and panel to GTK apps. Made for and tested on Plasma 6.8.',
                    features: [
                        'Dark and light modes that follow the time of day',
                        'Fourteen palettes, including Gruvbox, Nord and Catppuccin, each with its own wallpaper',
                        'A panel modelled on the ChromeOS shelf',
                        'Apply it from a window or the command line, and go back to Breeze the same way',
                    ],
                },
                id: {
                    short: 'Tema Material 3 untuk KDE Plasma 6 dengan empat belas palet',
                    description:
                        'Membawa gaya Material 3 dan ChromeOS ke seluruh desktop Plasma, dari jendela dan panel sampai aplikasi GTK. Dibuat dan diuji di Plasma 6.8.',
                    features: [
                        'Mode gelap dan terang yang mengikuti waktu',
                        'Empat belas palet, termasuk Gruvbox, Nord, dan Catppuccin, masing-masing dengan wallpaper sendiri',
                        'Panel yang meniru bilah ChromeOS',
                        'Terapkan lewat jendela atau baris perintah, dan kembali ke Breeze dengan cara yang sama',
                    ],
                },
                ja: {
                    short: '14種類のパレットを備えたKDE Plasma 6向けMaterial 3テーマ',
                    description:
                        'ウィンドウやパネルからGTKアプリまで、Plasmaデスクトップ全体をMaterial 3とChromeOSのスタイルにします。Plasma 6.8向けに作成し、動作を確認しています。',
                    features: [
                        '時間帯に合わせて切り替わるダークモードとライトモード',
                        'Gruvbox、Nord、Catppuccinなど14種類のパレットと、それぞれの専用壁紙',
                        'ChromeOSのシェルフを手本にしたパネル',
                        'ウィンドウまたはコマンドラインから適用でき、同じ方法でBreezeに戻せます',
                    ],
                },
            },
        },
        {
            name: 'Plasma Groovbx',
            logo: siKdeplasma,
            screenshot: shot('plasma-groovbx', 675),
            tech: ['KDE Plasma 6', 'Shell', 'Python'],
            stars: 3,
            repo: repo('plasma-groovbx'),
            text: {
                en: {
                    short: 'A Gruvbox global theme for KDE Plasma 6',
                    description:
                        'Keeps the look and feel of Breeze and swaps in Gruvbox colors, icons and an original wallpaper.',
                    features: [
                        'Matching dark and light themes',
                        'Color schemes, icons, Plasma style and Yakuake skin',
                        'Each part also works on its own',
                        'Install script with an uninstall option',
                    ],
                },
                id: {
                    short: 'Tema global Gruvbox untuk KDE Plasma 6',
                    description:
                        'Tetap bergaya Breeze, tetapi dengan warna dan ikon Gruvbox serta wallpaper buatan sendiri.',
                    features: [
                        'Tema gelap dan terang yang serasi',
                        'Skema warna, ikon, gaya Plasma, dan skin Yakuake',
                        'Setiap bagian bisa dipakai terpisah',
                        'Skrip pemasangan yang juga bisa mencopot tema',
                    ],
                },
                ja: {
                    short: 'KDE Plasma 6向けのGruvboxグローバルテーマ',
                    description:
                        'Breezeの見た目を保ちながら、Gruvboxの配色とアイコン、自作の壁紙に置き換えます。',
                    features: [
                        'ダークとライトの両方に対応',
                        '配色、アイコン、Plasmaスタイル、Yakuakeスキン',
                        '各パーツは単体でも利用可能',
                        'アンインストールもできる導入スクリプト',
                    ],
                },
            },
        },
        {
            name: 'NixOS config',
            logo: siNixos,
            tech: ['Nix', 'Flakes', 'Home Manager'],
            stars: 12,
            repo: repo('my-nixos'),
            text: {
                en: {
                    short: 'A complete NixOS setup for a ThinkPad X280',
                    description:
                        'An archived but reusable configuration that describes a whole GNOME machine in code.',
                    features: [
                        'Built with flakes on the unstable channel',
                        'Home Manager included as a NixOS module',
                        'Split into modules for boot, networking, services and more',
                    ],
                },
                id: {
                    short: 'Konfigurasi NixOS lengkap untuk ThinkPad X280',
                    description:
                        'Konfigurasi yang sudah diarsipkan tetapi masih bisa dipakai ulang, menggambarkan satu mesin GNOME lewat kode.',
                    features: [
                        'Memakai flakes di kanal unstable',
                        'Home Manager sebagai modul NixOS',
                        'Terbagi dalam modul boot, jaringan, layanan, dan lainnya',
                    ],
                },
                ja: {
                    short: 'ThinkPad X280向けの完全なNixOS構成',
                    description:
                        'アーカイブ済みですが再利用できる構成で、GNOME環境のマシン全体をコードで記述しています。',
                    features: [
                        'unstableチャンネルでflakesを使用',
                        'Home ManagerをNixOSモジュールとして統合',
                        '起動、ネットワーク、サービスなどをモジュールに分割',
                    ],
                },
            },
        },
        {
            name: 'Scratch 3 RPM',
            logo: siScratch,
            tech: ['RPM', 'Copr'],
            stars: 4,
            repo: repo('scratch3-rpm'),
            homepage:
                'https://copr.fedorainfracloud.org/coprs/anifyuliansyah/scratch3/',
            text: {
                en: {
                    short: 'Scratch 3 Desktop packaged for Fedora and RHEL',
                    description:
                        'Unofficial RPM packages that make Scratch installable with a single dnf command.',
                    features: [
                        'Builds for x86_64 and aarch64',
                        'Opens Scratch project files from the file manager',
                        'Works offline',
                    ],
                },
                id: {
                    short: 'Paket Scratch 3 Desktop untuk Fedora dan RHEL',
                    description:
                        'Paket RPM tidak resmi supaya Scratch bisa dipasang dengan satu perintah dnf.',
                    features: [
                        'Tersedia untuk x86_64 dan aarch64',
                        'Berkas proyek Scratch bisa dibuka dari pengelola berkas',
                        'Bisa dipakai offline',
                    ],
                },
                ja: {
                    short: 'FedoraとRHEL向けのScratch 3デスクトップ版パッケージ',
                    description:
                        'dnfコマンド一つでScratchを導入できる非公式RPMパッケージです。',
                    features: [
                        'x86_64とaarch64に対応',
                        'ファイルマネージャーからScratchの作品を開ける',
                        'オフラインで動作',
                    ],
                },
            },
        },
        {
            name: 'Fedora Tweaks',
            logo: siFedora,
            tech: ['Shell', 'RPM', 'Copr'],
            repo: repo('my-tweaks'),
            homepage:
                'https://copr.fedorainfracloud.org/coprs/anifyuliansyah/my-tweaks/',
            text: {
                en: {
                    short: 'Small Fedora desktop fixes, packaged for Copr',
                    description:
                        'Fixes for everyday annoyances, packaged so they install and uninstall cleanly.',
                    features: [
                        'Keeps the sched_ext scheduler in sync with the power profile',
                        'LibreOffice tweaks for KDE Plasma',
                        'A separate LibreOffice variant for GTK and Niri',
                    ],
                },
                id: {
                    short: 'Perbaikan kecil desktop Fedora dalam paket Copr',
                    description:
                        'Perbaikan untuk gangguan sehari-hari, dikemas supaya mudah dipasang dan dicopot.',
                    features: [
                        'Menyelaraskan penjadwal sched_ext dengan profil daya',
                        'Penyesuaian LibreOffice untuk KDE Plasma',
                        'Varian LibreOffice terpisah untuk GTK dan Niri',
                    ],
                },
                ja: {
                    short: 'Fedoraデスクトップの小さな改善をCoprで配布',
                    description:
                        '日々の不便を解消する調整を、簡単に導入と削除ができるパッケージにしました。',
                    features: [
                        'sched_extスケジューラーを電源プロファイルと同期',
                        'KDE Plasma向けのLibreOffice調整',
                        'GTKとNiri向けのLibreOffice版も用意',
                    ],
                },
            },
        },
        {
            name: 'Dotfiles',
            logo: siGnubash,
            screenshot: shot('dotfiles', 803),
            tech: ['chezmoi', 'Fish', 'Neovim', 'Niri'],
            stars: 2,
            repo: repo('dotfiles'),
            text: {
                en: {
                    short: 'One set of config files for several machines',
                    description:
                        'Personal shell, terminal, editor and desktop settings, managed with chezmoi.',
                    features: [
                        'Templates handle the differences between machines',
                        'Fish, Kitty, Neovim, Tmux and Fastfetch',
                        'Niri session with Gruvbox themes',
                    ],
                },
                id: {
                    short: 'Satu kumpulan konfigurasi untuk beberapa mesin',
                    description:
                        'Pengaturan pribadi untuk shell, terminal, editor, dan desktop yang dikelola dengan chezmoi.',
                    features: [
                        'Perbedaan antar mesin diatur lewat templat',
                        'Fish, Kitty, Neovim, Tmux, dan Fastfetch',
                        'Sesi Niri dengan tema Gruvbox',
                    ],
                },
                ja: {
                    short: '複数のマシンで共有する設定ファイル',
                    description:
                        'シェル、ターミナル、エディター、デスクトップの個人設定をchezmoiで管理しています。',
                    features: [
                        'マシンごとの違いはテンプレートで対応',
                        'Fish、Kitty、Neovim、Tmux、Fastfetch',
                        'Gruvboxテーマを使ったNiriセッション',
                    ],
                },
            },
        },
    ],
    web: [
        {
            name: 'SirojulAnam ConnectHub',
            featured: true,
            logo: '/projects/sirojulanam-icon.webp',
            screenshot: shot('sirojulanam', 750),
            tech: ['TypeScript', 'React', 'Express', 'MariaDB'],
            live: 'https://sirojulanam.or.id',
            text: {
                en: {
                    short: 'The website of Sirojul Anam Mosque, live and in use',
                    description:
                        'A monorepo with the public website, REST API and admin dashboard for a mosque in Pasucen, Pati.',
                    features: [
                        'News, events, videos, opinions and quotes for the community',
                        'Dashboard for managing posts, events and prayer schedules',
                        'One shared package for the website, API and dashboard',
                    ],
                },
                id: {
                    short: 'Situs Masjid Sirojul Anam yang sudah online',
                    description:
                        'Monorepo berisi situs publik, REST API, dan dasbor admin untuk masjid di Pasucen, Pati.',
                    features: [
                        'Berita, agenda, video, opini, dan kutipan untuk jamaah',
                        'Dasbor untuk mengelola tulisan, agenda, dan jadwal salat',
                        'Satu paket bersama untuk situs, API, dan dasbor',
                    ],
                },
                ja: {
                    short: '公開中のシロジュル・アナム・モスク公式サイト',
                    description:
                        'パティ県パスチェン村のモスクのための、公開サイト、REST API、管理画面をまとめたモノレポです。',
                    features: [
                        'ニュース、行事、動画、コラム、名言を掲載',
                        '記事、行事、礼拝時間を管理画面で編集',
                        'サイト、API、管理画面で共通パッケージを利用',
                    ],
                },
            },
        },
        {
            name: 'TuxSanctuary',
            logo: '/projects/tuxsanctuary-icon.svg',
            tech: ['Vue.js', 'Express', 'MongoDB'],
            stars: 2,
            repo: repo('tux_sanctuary'),
            text: {
                en: {
                    short: 'A simple blogging platform about Linux and FLOSS',
                    description:
                        'A blogging platform for Linux and FLOSS news, built with Vue.js, Express and MongoDB.',
                    features: [
                        'Blog posts about Linux and FLOSS',
                        'REST API backend',
                        'MongoDB storage',
                    ],
                },
                id: {
                    short: 'Platform blog sederhana tentang Linux dan FLOSS',
                    description:
                        'Platform blog untuk kabar Linux dan FLOSS, dibuat dengan Vue.js, Express, dan MongoDB.',
                    features: [
                        'Artikel blog tentang Linux dan FLOSS',
                        'Backend REST API',
                        'Penyimpanan MongoDB',
                    ],
                },
                ja: {
                    short: 'LinuxとFLOSSのシンプルなブログプラットフォーム',
                    description:
                        'LinuxとFLOSSの最新情報を発信するブログプラットフォームです。Vue.js、Express、MongoDBで開発しました。',
                    features: [
                        'LinuxとFLOSSに関するブログ記事',
                        'REST APIバックエンド',
                        'MongoDBによるデータ保存',
                    ],
                },
            },
        },
        {
            name: 'Bakulan',
            logo: '/projects/bakulan-icon.svg',
            tech: ['Django', 'Bootstrap', 'Python'],
            stars: 2,
            repo: repo('bakulan'),
            text: {
                en: {
                    short: 'A simple online shop with Django and Bootstrap',
                    description:
                        'A small e-commerce application with a Django backend and Bootstrap styling.',
                    features: [
                        'Product listing',
                        'Basic cart and checkout flow',
                    ],
                },
                id: {
                    short: 'Toko online sederhana dengan Django dan Bootstrap',
                    description:
                        'Aplikasi e-commerce kecil dengan backend Django dan tampilan Bootstrap.',
                    features: [
                        'Daftar produk',
                        'Alur keranjang dan checkout dasar',
                    ],
                },
                ja: {
                    short: 'DjangoとBootstrapによるシンプルなネットショップ',
                    description:
                        'バックエンドにDjango、デザインにBootstrapを使用した小規模なECアプリです。',
                    features: ['商品一覧', '基本的なカートと購入手続き'],
                },
            },
        },
        {
            name: 'Eunomia',
            logo: siNestjs,
            tech: ['TypeScript', 'NestJS', 'PostgreSQL'],
            stars: 1,
            repo: repo('eunomia'),
            text: {
                en: {
                    short: 'A REST API for managing tasks',
                    description:
                        'A task management RESTful API written in TypeScript with NestJS, using PostgreSQL as its database.',
                    features: [
                        'RESTful task management API',
                        'PostgreSQL storage',
                    ],
                },
                id: {
                    short: 'REST API untuk mengelola tugas',
                    description:
                        'RESTful API manajemen tugas yang ditulis dalam TypeScript dengan NestJS dan basis data PostgreSQL.',
                    features: [
                        'RESTful API manajemen tugas',
                        'Penyimpanan PostgreSQL',
                    ],
                },
                ja: {
                    short: 'タスク管理のためのREST API',
                    description:
                        'TypeScriptとNestJSで開発したタスク管理用のRESTful APIです。データベースにはPostgreSQLを使用しています。',
                    features: [
                        'RESTfulなタスク管理API',
                        'PostgreSQLによるデータ保存',
                    ],
                },
            },
        },
        {
            name: 'Absensi KKN',
            logo: siSupabase,
            tech: ['TypeScript', 'Preact', 'Supabase', 'Tailwind CSS'],
            stars: 2,
            repo: repo('absensi-kkn'),
            text: {
                en: {
                    short: 'Shift attendance for a university community service team',
                    description:
                        'An attendance app built for the 2025/2026 community service program (KKN) in Pasucen village.',
                    features: [
                        'Morning, afternoon and night shifts',
                        'Separate pages for students and admins',
                        'Attendance records stored in Supabase (PostgreSQL)',
                    ],
                },
                id: {
                    short: 'Absensi per shift untuk tim KKN',
                    description:
                        'Aplikasi absensi untuk KKN Desa Pasucen 2025/2026.',
                    features: [
                        'Shift pagi, siang, dan malam',
                        'Halaman terpisah untuk mahasiswa dan admin',
                        'Data absensi disimpan di Supabase (PostgreSQL)',
                    ],
                },
                ja: {
                    short: '大学の地域奉仕活動(KKN)向けシフト制出席管理',
                    description:
                        'パスチェン村で行われた2025/2026年度の地域奉仕活動のために作った出席管理アプリです。',
                    features: [
                        '朝、昼、夜の3シフトに対応',
                        '学生用と管理者用の画面を分離',
                        '出席データをSupabase(PostgreSQL)に保存',
                    ],
                },
            },
        },
        {
            name: 'TokenMaster Clone',
            logo: siSolidity,
            tech: ['Solidity', 'Hardhat', 'Ethers.js', 'React'],
            stars: 5,
            repo: repo('tokenmaster-clone'),
            text: {
                en: {
                    short: 'Event tickets as NFTs, a modernized dApp University project',
                    description:
                        'A learning project: the TokenMaster tutorial by dApp University, rebuilt with TypeScript and newer libraries.',
                    features: [
                        'Smart contract that mints a ticket for a chosen seat',
                        'Seat chart showing which seats are taken',
                        'Wallet connection through MetaMask',
                    ],
                },
                id: {
                    short: 'Tiket acara berbentuk NFT, versi modern proyek dApp University',
                    description:
                        'Proyek belajar: tutorial TokenMaster dari dApp University yang dibangun ulang dengan TypeScript dan pustaka yang lebih baru.',
                    features: [
                        'Smart contract yang mencetak tiket untuk kursi pilihan',
                        'Denah kursi yang menunjukkan kursi terisi',
                        'Koneksi dompet lewat MetaMask',
                    ],
                },
                ja: {
                    short: 'NFTのイベントチケット。dApp University教材の現代版',
                    description:
                        '学習用プロジェクトです。dApp UniversityのTokenMasterを、TypeScriptと新しいライブラリで作り直しました。',
                    features: [
                        '選んだ座席のチケットを発行するスマートコントラクト',
                        '予約済みの座席がわかる座席表',
                        'MetaMaskによるウォレット接続',
                    ],
                },
            },
        },
    ],
    mobile: [
        {
            name: 'DakhilGate',
            featured: true,
            logo: '/projects/dakhilgate-icon.webp',
            screenshot: shot('dakhilgate', 750),
            tech: [
                'React Native',
                'Expo',
                'NestJS',
                'Go',
                'PostgreSQL',
                'MQTT',
                'K3s',
            ],
            text: {
                en: {
                    short: 'My thesis: school attendance with RFID cards',
                    description:
                        'Students tap an RFID card, an ESP32 device sends it over MQTT, and parents follow along in the app. First built as NestJS microservices on K3s, then rewritten as a lighter Go monolith.',
                    features: [
                        'Three Expo apps: admin dashboard, parents app and landing page',
                        'Push notifications for parents',
                        'ESP32 card reader connected over MQTT',
                        'Runs in Podman containers',
                    ],
                },
                id: {
                    short: 'Skripsi saya: absensi sekolah dengan kartu RFID',
                    description:
                        'Siswa menempelkan kartu RFID, perangkat ESP32 mengirimnya lewat MQTT, dan orang tua memantau lewat aplikasi. Awalnya dibuat sebagai microservices NestJS di K3s, lalu ditulis ulang menjadi monolit Go yang lebih ringan.',
                    features: [
                        'Tiga aplikasi Expo: dasbor admin, aplikasi orang tua, dan landing page',
                        'Notifikasi untuk orang tua',
                        'Pembaca kartu ESP32 yang terhubung lewat MQTT',
                        'Berjalan di kontainer Podman',
                    ],
                },
                ja: {
                    short: '卒業論文のプロジェクト:RFIDカードによる学校の出席管理',
                    description:
                        '生徒がRFIDカードをかざすと、ESP32端末がMQTTで送信し、保護者はアプリで確認できます。最初はK3s上のNestJSマイクロサービスとして開発し、その後より軽量なGoのモノリスに書き直しました。',
                    features: [
                        '3つのExpoアプリ:管理画面、保護者用アプリ、ランディングページ',
                        '保護者へのプッシュ通知',
                        'MQTTで接続するESP32カードリーダー',
                        'Podmanコンテナで動作',
                    ],
                },
            },
        },
        {
            name: 'Simple To-Do List',
            logo: siExpo,
            tech: ['Expo', 'React Native', 'JSON'],
            stars: 1,
            repo: repo('simple-todo-list'),
            text: {
                en: {
                    short: 'A simple to-do list app built with Expo',
                    description:
                        'A simple to-do list app built with Expo that saves its data as JSON.',
                    features: [
                        'Add, edit and delete tasks',
                        'Local JSON data storage',
                    ],
                },
                id: {
                    short: 'Aplikasi daftar tugas sederhana dengan Expo',
                    description:
                        'Aplikasi daftar tugas sederhana yang dibuat dengan Expo dan menyimpan data dalam format JSON.',
                    features: [
                        'Tambah, ubah, dan hapus tugas',
                        'Penyimpanan data JSON lokal',
                    ],
                },
                ja: {
                    short: 'Expoで作ったシンプルなToDoアプリ',
                    description:
                        'Expoで開発した、データをJSON形式で保存するシンプルなToDoリストアプリです。',
                    features: [
                        'タスクの追加、編集、削除',
                        'ローカルのJSONデータ保存',
                    ],
                },
            },
        },
        {
            name: 'MyPati',
            logo: '/projects/mypati-icon.webp',
            tech: ['Flutter', 'Dart'],
            stars: 3,
            repo: repo('dicoding-submission-flutter-rookie'),
            text: {
                en: {
                    short: 'An introduction to Pati regency, built with Flutter',
                    description:
                        'A simple Flutter app that introduces Pati regency in Central Java. I made it as a submission for a beginner Flutter course at Dicoding.',
                    features: [
                        'Introduces places in Pati',
                        'Flutter interface',
                    ],
                },
                id: {
                    short: 'Pengenalan Kabupaten Pati, dibuat dengan Flutter',
                    description:
                        'Aplikasi Flutter sederhana yang memperkenalkan Kabupaten Pati di Jawa Tengah. Saya membuatnya sebagai submission kelas Flutter pemula di Dicoding.',
                    features: [
                        'Mengenalkan tempat-tempat di Pati',
                        'Antarmuka Flutter',
                    ],
                },
                ja: {
                    short: 'Flutterで作ったパティ県の紹介アプリ',
                    description:
                        '中部ジャワ州のパティ県を紹介するシンプルなFlutterアプリです。Dicodingの初心者向けFlutterコースの課題として制作しました。',
                    features: ['パティ県の名所を紹介', 'FlutterによるUI'],
                },
            },
        },
        {
            name: 'SimpleToDo List',
            logo: siKotlin,
            tech: ['Kotlin', 'PHP', 'MariaDB'],
            repo: repo('SimpleToDoList'),
            text: {
                en: {
                    short: 'An older to-do list with Kotlin and PHP',
                    description:
                        'An older to-do list project with a Kotlin Android app, a PHP API and a MariaDB database.',
                    features: [
                        'Android app in Kotlin',
                        'PHP REST API',
                        'MariaDB database',
                    ],
                },
                id: {
                    short: 'Daftar tugas versi lama dengan Kotlin dan PHP',
                    description:
                        'Proyek daftar tugas versi lama dengan aplikasi Android Kotlin, API PHP, dan basis data MariaDB.',
                    features: [
                        'Aplikasi Android dengan Kotlin',
                        'REST API PHP',
                        'Basis data MariaDB',
                    ],
                },
                ja: {
                    short: 'KotlinとPHPで作った以前のToDoアプリ',
                    description:
                        'KotlinのAndroidアプリ、PHPのAPI、MariaDBのデータベースで構成した、以前のToDoリストプロジェクトです。',
                    features: [
                        'KotlinによるAndroidアプリ',
                        'PHPのREST API',
                        'MariaDBデータベース',
                    ],
                },
            },
        },
    ],
} satisfies Record<string, ProjectInfo[]>
