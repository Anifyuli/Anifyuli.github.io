import { siExpo, siKotlin, siNestjs, type SimpleIcon } from 'simple-icons'
import type { Localized } from './i18n'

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
    tech: string[]
    stars?: number
    repo: string
    homepage?: string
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
    web: [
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
    ],
    mobile: [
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
