/* Aligno website — language data and configurable links.
   To go live: set FREE_DOWNLOAD_URL to the hosted .dmg/.zip URL.
   Leaving it empty shows a "coming soon" state instead of a broken link. */
const SITE_CONFIG = {
  FREE_DOWNLOAD_URL: "",
  TRIAL_DOWNLOAD_URL: "https://fukai7722.github.io/aligno/downloads/Aligno-Pro-0.2.0.dmg",
  PRO_URL_EN: "https://www.zhengban.app/apps/aligno/",
  PRO_URL_ZH: "https://www.zhengban.app/zh/apps/aligno-zh/",
  RECOVER_URL: "https://www.zhengban.app/my-licenses/"
};

const LANGS = {
  en: {
    name: "English", docTitle: "Aligno — Lightweight window management for macOS",
    metaDesc: "Aligno is a lightweight macOS window manager. Snap windows by dragging, split the screen with shortcuts, support multiple displays and 7 languages.",
    skipLink: "Skip to content",
    navFeatures: "Features", navShortcuts: "Shortcuts", navEditions: "Editions", navFAQ: "FAQ", navGet: "Get Aligno",
    heroEyebrow: "macOS 12+ · Native Swift · 7 languages",
    heroTitleA: "Every window,", heroTitleB: "right where you want it.",
    heroSub: "Aligno is a lightweight window manager for macOS. Drag a window to an edge to snap it, or press a shortcut to split the screen. No clutter — it stays out of your way.",
    heroPrimary: "Get Aligno", heroSecondary: "See how it works",
    heroNote: "All layouts are free · Pro includes a 30-day trial · One purchase covers up to 3 Macs",
    demoWindowTitle: "Desktop · Aligno preview", demoPaneLabel: "Placed window", demoHint: "Pick a layout to try it",
    trust1: "Lives in the menu bar, not the Dock", trust2: "Runs locally — no window data leaves your Mac", trust3: "Universal build for Intel and Apple silicon",
    featuresKicker: "FEATURES", featuresTitle: "Complex layouts, reduced to one drag",
    featuresSub: "Aligno does one thing — arranging windows — and makes it feel effortless.",
    features: [
      { icon: "i-magnet", title: "Edge snapping", desc: "Grab a title bar and drag to an edge or corner. A preview shows exactly where the window will land before you let go." },
      { icon: "i-keyboard", title: "Global shortcuts", desc: "⌃⌥ + arrow keys for halves, U/I/J/K for quarters. Every layout is reachable without leaving the keyboard." },
      { icon: "i-grid", title: "Thirds and displays", desc: "Left, center and right thirds, plus next/previous display shortcuts for multi-monitor setups." },
      { icon: "i-eye", title: "Placement preview", desc: "See the target area before you release the window. No more guessing how things will line up." },
      { icon: "i-ban", title: "Ignore an app", desc: "Add apps with unusual windows to the ignore list — shortcuts and snapping will leave them alone." },
      { icon: "i-menubar", title: "Quiet by design", desc: "A menu bar icon only. Turn shortcuts, previews, drag snapping and launch-at-login on or off in Preferences." }
    ],
    shortcutsKicker: "KEYBOARD FIRST", shortcutsTitle: "Keep your hands on the keyboard",
    shortcutsSub: "Hold ⌃ Control + ⌥ Option, then press an arrow or letter key. Everything can be disabled in Preferences.",
    shortcutsFootnote: "The menu bar also offers the full layout list, ignore list, Preferences and Help.",
    shortcutGroups: [
      { title: "Halves", items: [["⌃⌥←", "Left half"], ["⌃⌥→", "Right half"], ["⌃⌥↑", "Top half"], ["⌃⌥↓", "Bottom half"]] },
      { title: "Quarters & center", items: [["⌃⌥U", "Top left"], ["⌃⌥I", "Top right"], ["⌃⌥J", "Bottom left"], ["⌃⌥K", "Bottom right"], ["⌃⌥C", "Center"]] },
      { title: "Thirds & commands", items: [["⌃⌥D", "Left third"], ["⌃⌥F", "Center third"], ["⌃⌥G", "Right third"], ["⌃⌥⌘→", "Next display"], ["⌃⌥↩", "Maximize"], ["⌃⌥⌫", "Restore"]] }
    ],
    editionsKicker: "TWO EDITIONS", editionsTitle: "Start free, upgrade when you need to",
    editionsSub: "Every window layout is available in the free build. Pro adds licensing and membership benefits.",
    freeName: "Aligno Free", freePrice: "Free", freeDesc: "The complete window-arranging toolkit, with no strings attached.",
    freeFeatures: ["All 15 layouts", "Edge drag snapping", "Global shortcuts", "7 interface languages"],
    freeCTA: "Get the free version", freeNote: "macOS 12+ · Universal binary",
    proBadge: "POPULAR", proDesc: "One purchase, yours forever — on up to 3 Macs.",
    proFeatures: ["Everything in the free version", "30-day full trial", "Up to 3 Macs per license", "Xingkong membership benefits"],
    proCTA: "Buy Aligno Pro", proNote: "Includes a 30-day trial · Price as shown on the purchase page",
    guideKicker: "THREE STEPS", guideTitle: "Install, allow, arrange",
    steps: [
      { title: "Install and launch", desc: "Download Aligno and open it. It lives in the menu bar — no Dock icon." },
      { title: "Grant permission", desc: "In System Settings › Privacy & Security › Accessibility, switch Aligno on." },
      { title: "Start arranging", desc: "Drag a window to an edge, or press ⌃⌥ + an arrow key." }
    ],
    faqKicker: "FAQ", faqTitle: "Good to know", faqSub: "Still curious? Reach out through the contact details on the purchase page.",
    faqs: [
      { q: "Why does Aligno need Accessibility access?", a: "macOS only lets apps read and resize other apps' windows through the Accessibility API. Aligno uses it solely to move and size windows — nothing about your windows is uploaded." },
      { q: "Shortcuts stopped working after a rebuild?", a: "Unsigned builds get a new signature each time, so macOS may revoke the permission. Remove Aligno from the Accessibility list and add it again." },
      { q: "What's the difference between Free and Pro?", a: "The free build includes every layout feature. Pro adds the licensing system, a 30-day trial, up to 3 Macs and Xingkong membership benefits." },
      { q: "Which systems and languages are supported?", a: "macOS 12 or later on Intel and Apple silicon. The interface comes in English, Simplified Chinese, German, French, Spanish, Japanese and Russian, and can also follow your system language." }
    ],
    downloadTitle: "Put your windows in order", downloadSub: "Start with the free build, or buy Pro for the full licensed experience.",
    downloadFree: "Get the free version", downloadSoon: "Free download coming soon", downloadTrial: "Download 30-day trial", downloadPro: "Buy Aligno Pro",
    downloadNote: "Requires macOS 12 or later · Apple silicon and Intel supported",
    footerTagline: "Lightweight window management for macOS", footerRecover: "Recover a license", footerRelease: "Download page",
    footerRights: "© 2026 Aligno Team. All rights reserved.",
    layoutTl: "Top left", layoutT: "Top half", layoutTr: "Top right", layoutL: "Left half", layoutC: "Center", layoutR: "Right half", layoutBl: "Bottom left", layoutB: "Bottom half", layoutBr: "Bottom right",
    extraThirds: "Thirds", extraMaximize: "Maximize", extraRestore: "Restore"
  },

  zh: {
    name: "简体中文", docTitle: "Aligno — 轻量的 macOS 窗口管理工具",
    metaDesc: "Aligno 是一款轻量的 macOS 窗口管理工具：拖到边缘即可吸附，快捷键即可分屏，支持多显示器与 7 种语言。",
    skipLink: "跳到主要内容",
    navFeatures: "功能", navShortcuts: "快捷键", navEditions: "版本", navFAQ: "常见问题", navGet: "获取 Aligno",
    heroEyebrow: "macOS 12+ · 原生 Swift · 7 种语言",
    heroTitleA: "让每个窗口，", heroTitleB: "各就其位。",
    heroSub: "Aligno 是一款轻量的 macOS 窗口管理工具。拖到边缘即可吸附，按下快捷键即可分屏。没有多余界面，只在你需要时出现。",
    heroPrimary: "获取 Aligno", heroSecondary: "看看它如何工作",
    heroNote: "全部布局免费可用 · Pro 提供 30 天试用 · 一次购买最多 3 台 Mac",
    demoWindowTitle: "桌面 · Aligno 演示", demoPaneLabel: "窗口落位", demoHint: "试试点选一种布局",
    trust1: "只在菜单栏，不占 Dock", trust2: "纯本地运行，窗口内容不上传", trust3: "兼容 Intel 与 Apple 芯片",
    featuresKicker: "核心功能", featuresTitle: "把复杂的排布，变成一次拖动",
    featuresSub: "Aligno 只做窗口排布这一件事，并把它做到顺手。",
    features: [
      { icon: "i-magnet", title: "边缘拖拽吸附", desc: "抓住标题栏拖向屏幕边缘或四角，松手前就能看到窗口会落在哪里。" },
      { icon: "i-keyboard", title: "全局快捷键", desc: "⌃⌥ + 方向键二分屏，U/I/J/K 分四角，整套布局随手可达。" },
      { icon: "i-grid", title: "三分屏与多显示器", desc: "左、中、右三分之一布局，以及跨屏幕的「下一个 / 上一个显示器」。" },
      { icon: "i-eye", title: "落位预览", desc: "拖动时显示半透明的目标区域，排布结果不再靠猜。" },
      { icon: "i-ban", title: "忽略某个应用", desc: "把窗口形状特殊的应用加入忽略名单，快捷键和吸附都不会动它。" },
      { icon: "i-menubar", title: "安静地待着", desc: "只有一个菜单栏图标。快捷键、预览、拖拽吸附与开机自启都可在设置中开关。" }
    ],
    shortcutsKicker: "键盘优先", shortcutsTitle: "手不离键盘，窗口各就各位",
    shortcutsSub: "按住 ⌃ Control + ⌥ Option，再按方向键或字母键。所有快捷键都可在设置中关闭。",
    shortcutsFootnote: "菜单栏里还有完整的布局列表、忽略应用、偏好设置与帮助。",
    shortcutGroups: [
      { title: "二分屏", items: [["⌃⌥←", "左半屏"], ["⌃⌥→", "右半屏"], ["⌃⌥↑", "上半屏"], ["⌃⌥↓", "下半屏"]] },
      { title: "四角与居中", items: [["⌃⌥U", "左上角"], ["⌃⌥I", "右上角"], ["⌃⌥J", "左下角"], ["⌃⌥K", "右下角"], ["⌃⌥C", "居中"]] },
      { title: "三分屏与命令", items: [["⌃⌥D", "左三分之一"], ["⌃⌥F", "中三分之一"], ["⌃⌥G", "右三分之一"], ["⌃⌥⌘→", "下一个显示器"], ["⌃⌥↩", "最大化"], ["⌃⌥⌫", "还原"]] }
    ],
    editionsKicker: "两个版本", editionsTitle: "从免费开始，需要时再升级",
    editionsSub: "窗口排布功能在免费版中完整可用；Pro 增加授权系统与会员权益。",
    freeName: "Aligno 免费版", freePrice: "免费", freeDesc: "完整的窗口排布能力，没有使用门槛。",
    freeFeatures: ["全部 15 种布局", "拖拽边缘吸附", "全局快捷键", "7 种界面语言"],
    freeCTA: "获取免费版", freeNote: "macOS 12+ · 通用二进制",
    proBadge: "推荐", proDesc: "一次购买永久使用，最多 3 台 Mac。",
    proFeatures: ["包含免费版全部功能", "30 天完整试用", "一个授权最多 3 台 Mac", "星空会员权益"],
    proCTA: "购买 Aligno Pro", proNote: "含 30 天试用 · 价格以购买页为准",
    guideKicker: "三步上手", guideTitle: "安装、授权，然后开始排布",
    steps: [
      { title: "安装并启动", desc: "下载并打开 Aligno，它只会出现在菜单栏。" },
      { title: "授予权限", desc: "在系统设置 › 隐私与安全性 › 辅助功能中勾选 Aligno。" },
      { title: "开始排布", desc: "拖动窗口到边缘，或按下 ⌃⌥ + 方向键。" }
    ],
    faqKicker: "常见问题", faqTitle: "你可能想知道", faqSub: "还有其他问题？欢迎通过购买页的联系方式反馈。",
    faqs: [
      { q: "为什么需要辅助功能权限？", a: "macOS 只允许通过辅助功能 API 读取和调整其他应用的窗口。Aligno 仅用它来移动和缩放窗口，不会上传任何窗口内容。" },
      { q: "重新编译后快捷键失效了？", a: "未签名构建每次打包的签名都会变化，macOS 可能撤销授权。在辅助功能列表移除 Aligno 再重新添加即可。" },
      { q: "免费版和 Pro 有什么区别？", a: "免费版包含全部布局功能；Pro 增加授权系统、30 天试用、最多 3 台 Mac 以及星空会员权益。" },
      { q: "支持哪些系统和语言？", a: "支持 macOS 12 及更新版本，Intel 与 Apple 芯片通用。界面提供英、简中、德、法、西、日、俄 7 种语言，也可跟随系统语言。" }
    ],
    downloadTitle: "现在就把窗口摆整齐", downloadSub: "下载免费版开始使用，或购买 Pro 解锁完整授权。",
    downloadFree: "获取免费版", downloadSoon: "免费版下载即将开放", downloadTrial: "下载 30 天试用版", downloadPro: "购买 Aligno Pro",
    downloadNote: "需要 macOS 12 或更新版本 · 支持 Apple 芯片与 Intel",
    footerTagline: "轻量的 macOS 窗口管理工具", footerRecover: "找回授权", footerRelease: "发行网站",
    footerRights: "© 2026 Aligno Team. 保留所有权利。",
    layoutTl: "左上角", layoutT: "上半屏", layoutTr: "右上角", layoutL: "左半屏", layoutC: "居中", layoutR: "右半屏", layoutBl: "左下角", layoutB: "下半屏", layoutBr: "右下角",
    extraThirds: "三分屏", extraMaximize: "最大化", extraRestore: "还原"
  },

  de: {
    name: "Deutsch", docTitle: "Aligno — Schlanke Fensterverwaltung für macOS",
    metaDesc: "Aligno ist ein schlanker Fenstermanager für macOS: Einrasten durch Ziehen, Splitten per Tastenkürzel, mehrere Bildschirme und 7 Sprachen.",
    skipLink: "Zum Inhalt springen",
    navFeatures: "Funktionen", navShortcuts: "Tastenkürzel", navEditions: "Versionen", navFAQ: "FAQ", navGet: "Aligno holen",
    heroEyebrow: "macOS 12+ · Nativ in Swift · 7 Sprachen",
    heroTitleA: "Jedes Fenster,", heroTitleB: "genau richtig platziert.",
    heroSub: "Aligno ist ein schlanker Fenstermanager für macOS. Ziehe ein Fenster an den Rand zum Einrasten oder nutze ein Tastenkürzel zum Teilen des Bildschirms. Ohne unnötige Oberfläche.",
    heroPrimary: "Aligno holen", heroSecondary: "So funktioniert's",
    heroNote: "Alle Layouts kostenlos · Pro mit 30-Tage-Test · Eine Lizenz für bis zu 3 Macs",
    demoWindowTitle: "Schreibtisch · Aligno-Vorschau", demoPaneLabel: "Platziertes Fenster", demoHint: "Layout auswählen und ausprobieren",
    trust1: "In der Menüleiste, nicht im Dock", trust2: "Alles bleibt lokal – keine Fensterdaten verlassen deinen Mac", trust3: "Universal-Build für Intel und Apple Silicon",
    featuresKicker: "FUNKTIONEN", featuresTitle: "Komplexe Layouts mit einer Bewegung",
    featuresSub: "Aligno macht eine Sache – Fenster anordnen – und macht sie besonders einfach.",
    features: [
      { icon: "i-magnet", title: "Einrasten am Rand", desc: "Titelbar greifen und zu einer Kante oder Ecke ziehen. Eine Vorschau zeigt vor dem Loslassen, wo das Fenster landet." },
      { icon: "i-keyboard", title: "Globale Tastenkürzel", desc: "⌃⌥ plus Pfeiltasten für Hälften, U/I/J/K für Viertel. Alle Layouts ohne Maus erreichbar." },
      { icon: "i-grid", title: "Drittel und Displays", desc: "Links, Mitte und Rechts als Drittel sowie Tastenkürzel für den nächsten oder vorherigen Bildschirm." },
      { icon: "i-eye", title: "Platzierungsvorschau", desc: "Das Zielgebiet ist schon vor dem Loslassen sichtbar. Kein Rätselraten mehr." },
      { icon: "i-ban", title: "App ignorieren", desc: "Apps mit ungewöhnlichen Fenstern auf die Ignorierliste setzen – Shortcuts und Einrasten lassen sie in Ruhe." },
      { icon: "i-menubar", title: "Dezent im Hintergrund", desc: "Nur ein Symbol in der Menüleiste. Shortcuts, Vorschau, Einrasten und Autostart lassen sich in den Einstellungen schalten." }
    ],
    shortcutsKicker: "TASTATUR ZUERST", shortcutsTitle: "Die Hände an der Tastatur",
    shortcutsSub: "⌃ Control + ⌥ Option halten, dann eine Pfeil- oder Buchstabentaste drücken. Alles lässt sich in den Einstellungen deaktivieren.",
    shortcutsFootnote: "Die Menüleiste bietet außerdem alle Layouts, die Ignorierliste, Einstellungen und Hilfe.",
    shortcutGroups: [
      { title: "Hälften", items: [["⌃⌥←", "Linke Hälfte"], ["⌃⌥→", "Rechte Hälfte"], ["⌃⌥↑", "Obere Hälfte"], ["⌃⌥↓", "Untere Hälfte"]] },
      { title: "Viertel & Mitte", items: [["⌃⌥U", "Oben links"], ["⌃⌥I", "Oben rechts"], ["⌃⌥J", "Unten links"], ["⌃⌥K", "Unten rechts"], ["⌃⌥C", "Zentrieren"]] },
      { title: "Drittel & Befehle", items: [["⌃⌥D", "Linkes Drittel"], ["⌃⌥F", "Mittleres Drittel"], ["⌃⌥G", "Rechtes Drittel"], ["⌃⌥⌘→", "Nächster Bildschirm"], ["⌃⌥↩", "Maximieren"], ["⌃⌥⌫", "Wiederherstellen"]] }
    ],
    editionsKicker: "ZWEI VERSIONEN", editionsTitle: "Kostenlos starten, bei Bedarf upgraden",
    editionsSub: "Alle Fenster-Layouts sind in der kostenlosen Version enthalten. Pro ergänzt Lizenzierung und Mitgliedschaft.",
    freeName: "Aligno Free", freePrice: "Kostenlos", freeDesc: "Das komplette Werkzeug zum Fensteranordnen – ohne Bedingungen.",
    freeFeatures: ["Alle 15 Layouts", "Einrasten per Ziehen", "Globale Tastenkürzel", "7 Oberflächensprachen"],
    freeCTA: "Kostenlose Version holen", freeNote: "macOS 12+ · Universal-Build",
    proBadge: "BELIEBT", proDesc: "Einmal kaufen, dauerhaft nutzen – auf bis zu 3 Macs.",
    proFeatures: ["Alles aus der kostenlosen Version", "30 Tage Volltest", "Bis zu 3 Macs pro Lizenz", "Vorteile der Xingkong-Mitgliedschaft"],
    proCTA: "Aligno Pro kaufen", proNote: "30-Tage-Test inklusive · Preis laut Kaufseite",
    guideKicker: "IN DREI SCHRITTEN", guideTitle: "Installieren, erlauben, anordnen",
    steps: [
      { title: "Installieren und starten", desc: "Aligno herunterladen und öffnen. Es erscheint nur in der Menüleiste." },
      { title: "Berechtigung erteilen", desc: "In Systemeinstellungen › Datenschutz & Sicherheit › Bedienungshilfen Aligno aktivieren." },
      { title: "Los geht's", desc: "Fenster an eine Kante ziehen oder ⌃⌥ plus Pfeiltaste drücken." }
    ],
    faqKicker: "FAQ", faqTitle: "Gut zu wissen", faqSub: "Noch Fragen? Die Kontaktdaten findest du auf der Kaufseite.",
    faqs: [
      { q: "Warum braucht Aligno Zugriff auf Bedienungshilfen?", a: "macOS erlaubt Apps nur über die Bedienungshilfen-API, Fenster anderer Apps zu lesen und zu verändern. Aligno nutzt sie ausschließlich zum Verschieben und Skalieren von Fenstern – es werden keine Daten hochgeladen." },
      { q: "Funktionieren die Shortcuts nach einem Neubau nicht mehr?", a: "Unsignierte Builds erhalten bei jedem Packen eine neue Signatur, daher kann macOS die Berechtigung entziehen. Aligno aus der Liste der Bedienungshilfen entfernen und erneut hinzufügen." },
      { q: "Was ist der Unterschied zwischen Free und Pro?", a: "Die kostenlose Version enthält alle Layout-Funktionen. Pro ergänzt das Lizenzsystem, 30 Tage Test, bis zu 3 Macs und die Vorteile der Xingkong-Mitgliedschaft." },
      { q: "Welche Systeme und Sprachen werden unterstützt?", a: "macOS 12 oder neuer auf Intel und Apple Silicon. Die Oberfläche gibt es auf Englisch, vereinfachtem Chinesisch, Deutsch, Französisch, Spanisch, Japanisch und Russisch – oder folgt der Systemsprache." }
    ],
    downloadTitle: "Fenster endlich sortiert", downloadSub: "Mit der kostenlosen Version starten oder Pro mit voller Lizenz nutzen.",
    downloadFree: "Kostenlose Version holen", downloadSoon: "Kostenloser Download folgt in Kürze", downloadTrial: "30-Tage-Test herunterladen", downloadPro: "Aligno Pro kaufen",
    downloadNote: "Erfordert macOS 12 oder neuer · Apple Silicon und Intel",
    footerTagline: "Schlanke Fensterverwaltung für macOS", footerRecover: "Lizenz wiederherstellen", footerRelease: "Download-Seite",
    footerRights: "© 2026 Aligno Team. Alle Rechte vorbehalten.",
    layoutTl: "Oben links", layoutT: "Obere Hälfte", layoutTr: "Oben rechts", layoutL: "Linke Hälfte", layoutC: "Mitte", layoutR: "Rechte Hälfte", layoutBl: "Unten links", layoutB: "Untere Hälfte", layoutBr: "Unten rechts",
    extraThirds: "Drittel", extraMaximize: "Maximieren", extraRestore: "Wiederherstellen"
  },

  fr: {
    name: "Français", docTitle: "Aligno — Gestion de fenêtres légère pour macOS",
    metaDesc: "Aligno est un gestionnaire de fenêtres léger pour macOS : ancrage par glissement, division par raccourci, multi-écrans et 7 langues.",
    skipLink: "Aller au contenu",
    navFeatures: "Fonctionnalités", navShortcuts: "Raccourcis", navEditions: "Éditions", navFAQ: "FAQ", navGet: "Obtenir Aligno",
    heroEyebrow: "macOS 12+ · Swift natif · 7 langues",
    heroTitleA: "Chaque fenêtre,", heroTitleB: "à sa juste place.",
    heroSub: "Aligno est un gestionnaire de fenêtres léger pour macOS. Glissez une fenêtre vers un bord pour l'ancrer, ou utilisez un raccourci pour partager l'écran. Aucune interface superflue.",
    heroPrimary: "Obtenir Aligno", heroSecondary: "Voir comment ça marche",
    heroNote: "Tous les agencements sont gratuits · Pro avec 30 jours d'essai · Une licence pour 3 Mac",
    demoWindowTitle: "Bureau · Aperçu Aligno", demoPaneLabel: "Fenêtre placée", demoHint: "Choisissez un agencement",
    trust1: "Dans la barre des menus, pas dans le Dock", trust2: "Tout reste local — aucune donnée de fenêtre n'est envoyée", trust3: "Build universel Intel et Apple Silicon",
    featuresKicker: "FONCTIONNALITÉS", featuresTitle: "Des agencements complexes en un seul geste",
    featuresSub: "Aligno ne fait qu'une chose : organiser vos fenêtres, et le fait avec simplicité.",
    features: [
      { icon: "i-magnet", title: "Ancrage par glissement", desc: "Saisissez la barre de titre et glissez vers un bord ou un coin. Un aperçu montre la position finale avant de relâcher." },
      { icon: "i-keyboard", title: "Raccourcis globaux", desc: "⌃⌥ + flèches pour les moitiés, U/I/J/K pour les quarts. Tous les agencements sans quitter le clavier." },
      { icon: "i-grid", title: "Tiers et écrans", desc: "Tiers gauche, centre et droite, plus les raccourcis écran suivant et écran précédent pour les configurations multi-écrans." },
      { icon: "i-eye", title: "Aperçu du placement", desc: "Voyez la zone cible avant de relâcher la fenêtre. Fini les approximations." },
      { icon: "i-ban", title: "Ignorer une app", desc: "Ajoutez les applications aux fenêtres inhabituelles à la liste d'ignorance : raccourcis et ancrage les laissent tranquilles." },
      { icon: "i-menubar", title: "Discrètement présent", desc: "Une simple icône dans la barre des menus. Raccourcis, aperçu, ancrage et démarrage automatique se règlent dans les préférences." }
    ],
    shortcutsKicker: "CLAVIER D'ABORD", shortcutsTitle: "Gardez les mains sur le clavier",
    shortcutsSub: "Maintenez ⌃ Control + ⌥ Option, puis appuyez sur une flèche ou une lettre. Tout peut être désactivé dans les préférences.",
    shortcutsFootnote: "La barre des menus propose aussi la liste complète des agencements, la liste d'ignorance, les préférences et l'aide.",
    shortcutGroups: [
      { title: "Moitiés", items: [["⌃⌥←", "Moitié gauche"], ["⌃⌥→", "Moitié droite"], ["⌃⌥↑", "Moitié haute"], ["⌃⌥↓", "Moitié basse"]] },
      { title: "Quarts & centre", items: [["⌃⌥U", "En haut à gauche"], ["⌃⌥I", "En haut à droite"], ["⌃⌥J", "En bas à gauche"], ["⌃⌥K", "En bas à droite"], ["⌃⌥C", "Centrer"]] },
      { title: "Tiers & commandes", items: [["⌃⌥D", "Tiers gauche"], ["⌃⌥F", "Tiers central"], ["⌃⌥G", "Tiers droit"], ["⌃⌥⌘→", "Écran suivant"], ["⌃⌥↩", "Agrandir"], ["⌃⌥⌫", "Restaurer"]] }
    ],
    editionsKicker: "DEUX ÉDITIONS", editionsTitle: "Commencez gratuitement, évoluez si besoin",
    editionsSub: "Tous les agencements sont disponibles dans la version gratuite. Pro ajoute la licence et les avantages membres.",
    freeName: "Aligno Free", freePrice: "Gratuit", freeDesc: "Tous les outils d'agencement, sans condition.",
    freeFeatures: ["Les 15 agencements", "Ancrage par glissement", "Raccourcis globaux", "7 langues d'interface"],
    freeCTA: "Obtenir la version gratuite", freeNote: "macOS 12+ · Binaire universel",
    proBadge: "POPULAIRE", proDesc: "Achat unique, à vie — sur jusqu'à 3 Mac.",
    proFeatures: ["Tout de la version gratuite", "30 jours d'essai complet", "Jusqu'à 3 Mac par licence", "Avantages de l'abonnement Xingkong"],
    proCTA: "Acheter Aligno Pro", proNote: "30 jours d'essai inclus · Prix indiqué sur la page d'achat",
    guideKicker: "EN TROIS ÉTAPES", guideTitle: "Installer, autoriser, agencer",
    steps: [
      { title: "Installer et lancer", desc: "Téléchargez Aligno et ouvrez-le. Il vit dans la barre des menus, sans icône dans le Dock." },
      { title: "Accorder l'autorisation", desc: "Dans Réglages système › Confidentialité et sécurité › Accessibilité, activez Aligno." },
      { title: "Commencer à agencer", desc: "Glissez une fenêtre vers un bord ou appuyez sur ⌃⌥ + une flèche." }
    ],
    faqKicker: "FAQ", faqTitle: "Bon à savoir", faqSub: "Une autre question ? Utilisez les coordonnées indiquées sur la page d'achat.",
    faqs: [
      { q: "Pourquoi Aligno a-t-il besoin d'Accessibilité ?", a: "macOS n'autorise la lecture et le redimensionnement des fenêtres d'autres apps que via l'API Accessibilité. Aligno l'utilise uniquement pour déplacer et redimensionner les fenêtres — aucune donnée n'est envoyée." },
      { q: "Les raccourcis ne marchent plus après une reconstruction ?", a: "Les builds non signés reçoivent une nouvelle signature à chaque empaquetage ; macOS peut alors révoquer l'autorisation. Retirez Aligno de la liste Accessibilité et ajoutez-le à nouveau." },
      { q: "Quelle différence entre Free et Pro ?", a: "La version gratuite contient toutes les fonctions d'agencement. Pro ajoute le système de licence, 30 jours d'essai, jusqu'à 3 Mac et les avantages de l'abonnement Xingkong." },
      { q: "Quels systèmes et langues sont pris en charge ?", a: "macOS 12 ou plus récent sur Intel et Apple Silicon. L'interface existe en anglais, chinois simplifié, allemand, français, espagnol, japonais et russe, et peut suivre la langue du système." }
    ],
    downloadTitle: "Remettez vos fenêtres en ordre", downloadSub: "Commencez avec la version gratuite, ou achetez Pro pour la licence complète.",
    downloadFree: "Obtenir la version gratuite", downloadSoon: "Téléchargement gratuit bientôt disponible", downloadTrial: "Télécharger l'essai de 30 jours", downloadPro: "Acheter Aligno Pro",
    downloadNote: "Nécessite macOS 12 ou plus récent · Apple Silicon et Intel pris en charge",
    footerTagline: "Gestion de fenêtres légère pour macOS", footerRecover: "Retrouver une licence", footerRelease: "Page de téléchargement",
    footerRights: "© 2026 Aligno Team. Tous droits réservés.",
    layoutTl: "En haut à gauche", layoutT: "Moitié haute", layoutTr: "En haut à droite", layoutL: "Moitié gauche", layoutC: "Centre", layoutR: "Moitié droite", layoutBl: "En bas à gauche", layoutB: "Moitié basse", layoutBr: "En bas à droite",
    extraThirds: "Tiers", extraMaximize: "Agrandir", extraRestore: "Restaurer"
  },

  es: {
    name: "Español", docTitle: "Aligno — Gestor de ventanas ligero para macOS",
    metaDesc: "Aligno es un gestor de ventanas ligero para macOS: acopla arrastrando, divide con atajos, admite varios monitores y 7 idiomas.",
    skipLink: "Ir al contenido",
    navFeatures: "Funciones", navShortcuts: "Atajos", navEditions: "Ediciones", navFAQ: "Preguntas", navGet: "Conseguir Aligno",
    heroEyebrow: "macOS 12+ · Swift nativo · 7 idiomas",
    heroTitleA: "Cada ventana,", heroTitleB: "en su lugar.",
    heroSub: "Aligno es un gestor de ventanas ligero para macOS. Arrastra una ventana al borde para acoplarla o pulsa un atajo para dividir la pantalla. Sin interfaz innecesaria.",
    heroPrimary: "Conseguir Aligno", heroSecondary: "Ver cómo funciona",
    heroNote: "Todas las disposiciones gratis · Pro incluye 30 días de prueba · Una compra para 3 Mac",
    demoWindowTitle: "Escritorio · Vista previa de Aligno", demoPaneLabel: "Ventana colocada", demoHint: "Prueba una disposición",
    trust1: "Vive en la barra de menús, no en el Dock", trust2: "Todo funciona en local; no se envían datos de ventanas", trust3: "Build universal para Intel y Apple Silicon",
    featuresKicker: "FUNCIONES", featuresTitle: "Disposiciones complejas con un solo gesto",
    featuresSub: "Aligno hace una cosa: ordenar ventanas, y lo hace de forma sencilla.",
    features: [
      { icon: "i-magnet", title: "Acoplamiento al arrastrar", desc: "Toma la barra de título y arrastra hacia un borde o esquina. Una vista previa muestra dónde caerá la ventana antes de soltarla." },
      { icon: "i-keyboard", title: "Atajos globales", desc: "⌃⌥ + flechas para mitades, U/I/J/K para cuartos. Todas las disposiciones sin soltar el teclado." },
      { icon: "i-grid", title: "Tercios y pantallas", desc: "Tercios izquierdo, central y derecho, además de atajos para la pantalla siguiente y anterior." },
      { icon: "i-eye", title: "Vista previa", desc: "Mira la zona de destino antes de soltar la ventana. No más conjeturas." },
      { icon: "i-ban", title: "Ignorar una app", desc: "Añade aplicaciones con ventanas peculiares a la lista de ignoradas: los atajos y el acoplamiento no las tocarán." },
      { icon: "i-menubar", title: "Discreto por diseño", desc: "Solo un icono en la barra de menús. Atajos, vista previa, acoplamiento e inicio automático se controlan en Preferencias." }
    ],
    shortcutsKicker: "PRIMERO EL TECLADO", shortcutsTitle: "Mantén las manos en el teclado",
    shortcutsSub: "Mantén ⌃ Control + ⌥ Option y pulsa una flecha o una letra. Todo puede desactivarse en Preferencias.",
    shortcutsFootnote: "La barra de menús ofrece también la lista completa de disposiciones, las apps ignoradas, Preferencias y Ayuda.",
    shortcutGroups: [
      { title: "Mitades", items: [["⌃⌥←", "Mitad izquierda"], ["⌃⌥→", "Mitad derecha"], ["⌃⌥↑", "Mitad superior"], ["⌃⌥↓", "Mitad inferior"]] },
      { title: "Cuartos y centro", items: [["⌃⌥U", "Arriba a la izquierda"], ["⌃⌥I", "Arriba a la derecha"], ["⌃⌥J", "Abajo a la izquierda"], ["⌃⌥K", "Abajo a la derecha"], ["⌃⌥C", "Centrar"]] },
      { title: "Tercios y comandos", items: [["⌃⌥D", "Tercio izquierdo"], ["⌃⌥F", "Tercio central"], ["⌃⌥G", "Tercio derecho"], ["⌃⌥⌘→", "Pantalla siguiente"], ["⌃⌥↩", "Maximizar"], ["⌃⌥⌫", "Restaurar"]] }
    ],
    editionsKicker: "DOS EDICIONES", editionsTitle: "Empieza gratis, actualiza cuando lo necesites",
    editionsSub: "Todas las disposiciones están disponibles en la versión gratuita. Pro añade la licencia y las ventajas de socio.",
    freeName: "Aligno Free", freePrice: "Gratis", freeDesc: "El conjunto completo para ordenar ventanas, sin condiciones.",
    freeFeatures: ["Las 15 disposiciones", "Acoplamiento arrastrando", "Atajos globales", "7 idiomas de interfaz"],
    freeCTA: "Conseguir la versión gratuita", freeNote: "macOS 12+ · Binario universal",
    proBadge: "POPULAR", proDesc: "Una compra, para siempre — hasta en 3 Mac.",
    proFeatures: ["Todo lo de la versión gratuita", "30 días de prueba completa", "Hasta 3 Mac por licencia", "Ventajas de la membresía Xingkong"],
    proCTA: "Comprar Aligno Pro", proNote: "Incluye 30 días de prueba · Precio según la página de compra",
    guideKicker: "EN TRES PASOS", guideTitle: "Instala, autoriza, ordena",
    steps: [
      { title: "Instalar y abrir", desc: "Descarga Aligno y ábrelo. Vive en la barra de menús, sin icono en el Dock." },
      { title: "Dar permiso", desc: "En Ajustes del Sistema › Privacidad y seguridad › Accesibilidad, activa Aligno." },
      { title: "Empezar a ordenar", desc: "Arrastra una ventana a un borde o pulsa ⌃⌥ + una flecha." }
    ],
    faqKicker: "PREGUNTAS", faqTitle: "Conviene saberlo", faqSub: "¿Más dudas? Escríbenos usando los datos de contacto de la página de compra.",
    faqs: [
      { q: "¿Por qué Aligno necesita Accesibilidad?", a: "macOS solo permite leer y redimensionar las ventanas de otras apps mediante la API de Accesibilidad. Aligno la usa únicamente para mover y ajustar ventanas; no se sube ningún dato." },
      { q: "¿Los atajos dejaron de funcionar tras recompilar?", a: "Las compilaciones sin firmar cambian de firma en cada empaquetado, por lo que macOS puede retirar el permiso. Quita Aligno de la lista de Accesibilidad y vuelve a añadirlo." },
      { q: "¿Qué diferencia hay entre Free y Pro?", a: "La versión gratuita incluye todas las funciones de disposición. Pro añade el sistema de licencias, 30 días de prueba, hasta 3 Mac y las ventajas de la membresía Xingkong." },
      { q: "¿Qué sistemas e idiomas se admiten?", a: "macOS 12 o posterior en Intel y Apple Silicon. La interfaz está en inglés, chino simplificado, alemán, francés, español, japonés y ruso, y también puede seguir el idioma del sistema." }
    ],
    downloadTitle: "Pon tus ventanas en orden", downloadSub: "Empieza con la versión gratuita o compra Pro para disfrutar de la licencia completa.",
    downloadFree: "Conseguir la versión gratuita", downloadSoon: "Descarga gratuita próximamente", downloadTrial: "Descargar prueba de 30 días", downloadPro: "Comprar Aligno Pro",
    downloadNote: "Requiere macOS 12 o posterior · Compatible con Apple Silicon e Intel",
    footerTagline: "Gestor de ventanas ligero para macOS", footerRecover: "Recuperar una licencia", footerRelease: "Página de descarga",
    footerRights: "© 2026 Aligno Team. Todos los derechos reservados.",
    layoutTl: "Arriba a la izquierda", layoutT: "Mitad superior", layoutTr: "Arriba a la derecha", layoutL: "Mitad izquierda", layoutC: "Centro", layoutR: "Mitad derecha", layoutBl: "Abajo a la izquierda", layoutB: "Mitad inferior", layoutBr: "Abajo a la derecha",
    extraThirds: "Tercios", extraMaximize: "Maximizar", extraRestore: "Restaurar"
  },

  ja: {
    name: "日本語", docTitle: "Aligno — macOS 用の軽量ウィンドウマネージャー",
    metaDesc: "Aligno は軽量な macOS ウィンドウマネージャーです。ドラッグでスナップ、ショートカットで画面分割、マルチディスプレイと 7 言語に対応。",
    skipLink: "本文へスキップ",
    navFeatures: "機能", navShortcuts: "ショートカット", navEditions: "エディション", navFAQ: "よくある質問", navGet: "Aligno を入手",
    heroEyebrow: "macOS 12+ · ネイティブ Swift · 7 言語",
    heroTitleA: "すべてのウィンドウを、", heroTitleB: "あるべき場所へ。",
    heroSub: "Aligno は軽量な macOS ウィンドウマネージャーです。端にドラッグしてスナップ、ショートカットで画面分割。余計な画面は出さず、必要なときだけ動きます。",
    heroPrimary: "Aligno を入手", heroSecondary: "使い方を見る",
    heroNote: "すべてのレイアウトは無料 · Pro は 30 日間トライアル · 1 回の購入で最大 3 台",
    demoWindowTitle: "デスクトップ · Aligno プレビュー", demoPaneLabel: "配置されたウィンドウ", demoHint: "レイアウトを選んで試す",
    trust1: "Dock ではなくメニューバーに常駐", trust2: "すべてローカルで動作、ウィンドウ情報は送信しません", trust3: "Intel と Apple シリコン両対応",
    featuresKicker: "主な機能", featuresTitle: "複雑な配置を、ひとつのドラッグで",
    featuresSub: "Aligno はウィンドウの配置だけに集中し、使いやすさを追求しました。",
    features: [
      { icon: "i-magnet", title: "端へのスナップ", desc: "タイトルバーをつかんで端や角へドラッグ。離す前に配置先をプレビューで確認できます。" },
      { icon: "i-keyboard", title: "グローバルショートカット", desc: "⌃⌥ + 矢印キーで半分、U/I/J/K で四分割。キーボードから離れずに配置できます。" },
      { icon: "i-grid", title: "3 分割とマルチディスプレイ", desc: "左・中央・右の 3 分割に加え、次のディスプレイ／前のディスプレイへのショートカットも。" },
      { icon: "i-eye", title: "配置プレビュー", desc: "離す前に半透明の配置先が見えるので、位置を猜する必要はありません。" },
      { icon: "i-ban", title: "アプリを無視", desc: "特殊なウィンドウを持つアプリを無視リストに追加すれば、ショートカットもスナップも影響しません。" },
      { icon: "i-menubar", title: "静かな存在感", desc: "メニューバーのアイコンだけ。ショートカット、プレビュー、スナップ、ログイン時起動は設定で切り替えられます。" }
    ],
    shortcutsKicker: "キーボード優先", shortcutsTitle: "キーボードから手を離さずに",
    shortcutsSub: "⌃ Control + ⌥ Option を押しながら、矢印キーまたは文字キー。すべて設定で無効化できます。",
    shortcutsFootnote: "メニューバーには全レイアウト、無視リスト、環境設定、ヘルプもあります。",
    shortcutGroups: [
      { title: "半分に分ける", items: [["⌃⌥←", "左半分"], ["⌃⌥→", "右半分"], ["⌃⌥↑", "上半分"], ["⌃⌥↓", "下半分"]] },
      { title: "四分割と中央", items: [["⌃⌥U", "左上"], ["⌃⌥I", "右上"], ["⌃⌥J", "左下"], ["⌃⌥K", "右下"], ["⌃⌥C", "中央"]] },
      { title: "3 分割とコマンド", items: [["⌃⌥D", "左 1/3"], ["⌃⌥F", "中央 1/3"], ["⌃⌥G", "右 1/3"], ["⌃⌥⌘→", "次のディスプレイ"], ["⌃⌥↩", "最大化"], ["⌃⌥⌫", "元に戻す"]] }
    ],
    editionsKicker: "2 つのエディション", editionsTitle: "まずは無料で、必要ならアップグレード",
    editionsSub: "ウィンドウ配置機能は無料版で全て利用可能。Pro はライセンスと会員特典を追加します。",
    freeName: "Aligno 無料版", freePrice: "無料", freeDesc: "ウィンドウ配置のすべてが揃った、制限のないツール。",
    freeFeatures: ["15 種類すべてのレイアウト", "ドラッグでスナップ", "グローバルショートカット", "7 言語対応"],
    freeCTA: "無料版を入手", freeNote: "macOS 12+ · ユニバーサルバイナリ",
    proBadge: "おすすめ", proDesc: "一度購入で永続利用、最大 3 台の Mac。",
    proFeatures: ["無料版のすべて", "30 日間のフルトライアル", "1 ライセンスで最大 3 台", "星空メンバー特典"],
    proCTA: "Aligno Pro を購入", proNote: "30 日間トライアル付き · 価格は購入ページに準拠",
    guideKicker: "3 ステップ", guideTitle: "インストール、許可、配置",
    steps: [
      { title: "インストールして起動", desc: "Aligno をダウンロードして開きます。Dock には出ず、メニューバーに常駐します。" },
      { title: "権限を許可", desc: "システム設定 › プライバシーとセキュリティ › アクセシビリティで Aligno をオンにします。" },
      { title: "配置を始める", desc: "ウィンドウを端へドラッグ、または ⌃⌥ + 矢印キーを押します。" }
    ],
    faqKicker: "よくある質問", faqTitle: "知っておきたいこと", faqSub: "他にご質問があれば、購入ページの連絡先までお願いします。",
    faqs: [
      { q: "なぜアクセシビリティ権限が必要ですか？", a: "macOS ではアクセシビリティ API を通じてのみ、他のアプリのウィンドウを読み取り・変更できます。Aligno は移動とサイズ変更だけに使用し、ウィンドウ情報の送信は行いません。" },
      { q: "再ビルドするとショートカットが効かなくなりました", a: "未署名ビルドは再 packaging ごとに署名が変わるため、 macOS が権限を取り消すことがあります。アクセシビリティ一覧から Aligno を削除し、再度追加してください。" },
      { q: "無料版と Pro の違いは？", a: "無料版にはすべてのレイアウト機能が含まれます。Pro はライセンス機能、30 日間のトライアル、最大 3 台の Mac、星空会員特典を追加します。" },
      { q: "対応 OS と言語は？", a: "Intel と Apple シリコンで macOS 12 以降に対応。英語・簡体字中国語・ドイツ語・フランス語・スペイン語・日本語・ロシア語の 7 言語を搭載し、システム言語にも追随できます。" }
    ],
    downloadTitle: "ウィンドウを整えよう", downloadSub: "無料版で始めるか、Pro で完全なライセンスを入手。",
    downloadFree: "無料版を入手", downloadSoon: "無料ダウンロードは近日公開", downloadTrial: "30 日間トライアルをダウンロード", downloadPro: "Aligno Pro を購入",
    downloadNote: "macOS 12 以降が必要 · Apple シリコンと Intel に対応",
    footerTagline: "macOS 用の軽量ウィンドウマネージャー", footerRecover: "ライセンスを探す", footerRelease: "ダウンロードページ",
    footerRights: "© 2026 Aligno Team. All rights reserved.",
    layoutTl: "左上", layoutT: "上半分", layoutTr: "右上", layoutL: "左半分", layoutC: "中央", layoutR: "右半分", layoutBl: "左下", layoutB: "下半分", layoutBr: "右下",
    extraThirds: "3 分割", extraMaximize: "最大化", extraRestore: "元に戻す"
  },

  ru: {
    name: "Русский", docTitle: "Aligno — лёгкий менеджер окон для macOS",
    metaDesc: "Aligno — лёгкий менеджер окон для macOS: привязка перетаскиванием, разделение экрана сочетаниями клавиш, несколько мониторов и 7 языков.",
    skipLink: "Перейти к содержимому",
    navFeatures: "Возможности", navShortcuts: "Горячие клавиши", navEditions: "Версии", navFAQ: "Вопросы", navGet: "Скачать Aligno",
    heroEyebrow: "macOS 12+ · Нативный Swift · 7 языков",
    heroTitleA: "Каждое окно —", heroTitleB: "на своём месте.",
    heroSub: "Aligno — лёгкий менеджер окон для macOS. Перетащите окно к краю, чтобы привязать его, или нажмите сочетание клавиш для разделения экрана. Ничего лишнего.",
    heroPrimary: "Скачать Aligno", heroSecondary: "Как это работает",
    heroNote: "Все раскладки бесплатны · Pro с пробным периодом 30 дней · Одна покупка до 3 Mac",
    demoWindowTitle: "Рабочий стол · Демо Aligno", demoPaneLabel: "Размещённое окно", demoHint: "Выберите раскладку",
    trust1: "Работает в строке меню, не в Dock", trust2: "Всё локально — данные об окнах не отправляются", trust3: "Универсальная сборка для Intel и Apple Silicon",
    featuresKicker: "ВОЗМОЖНОСТИ", featuresTitle: "Сложные раскладки одним движением",
    featuresSub: "Aligno делает одно дело — размещает окна — и делает его удобно.",
    features: [
      { icon: "i-magnet", title: "Привязка к краям", desc: "Возьмите окно за заголовок и потяните к краю или углу. Предпросмотр покажет, где оно окажется, до отпускания." },
      { icon: "i-keyboard", title: "Глобальные сочетания", desc: "⌃⌥ + стрелки для половин, U/I/J/K для четвертей. Все раскладки без мыши." },
      { icon: "i-grid", title: "Трети и мониторы", desc: "Левая, центральная и правая трети, а также сочетания для перехода к следующему и предыдущему монитору." },
      { icon: "i-eye", title: "Предпросмотр размещения", desc: "Целевая область видна до отпускания окна — больше не нужно угадывать." },
      { icon: "i-ban", title: "Игнорировать приложение", desc: "Добавьте приложения с необычными окнами в список игнорирования — сочетания и привязка их не тронут." },
      { icon: "i-menubar", title: "Ничего лишнего", desc: "Только значок в строке меню. Горячие клавиши, предпросмотр, привязка и автозапуск настраиваются в настройках." }
    ],
    shortcutsKicker: "СНАЧАЛА КЛАВИАТУРА", shortcutsTitle: "Руки остаются на клавиатуре",
    shortcutsSub: "Удерживайте ⌃ Control + ⌥ Option и нажмите стрелку или букву. Всё можно отключить в настройках.",
    shortcutsFootnote: "В строке меню также есть полный список раскладок, список игнорирования, настройки и справка.",
    shortcutGroups: [
      { title: "Половины", items: [["⌃⌥←", "Левая половина"], ["⌃⌥→", "Правая половина"], ["⌃⌥↑", "Верхняя половина"], ["⌃⌥↓", "Нижняя половина"]] },
      { title: "Четверти и центр", items: [["⌃⌥U", "Верхний левый"], ["⌃⌥I", "Верхний правый"], ["⌃⌥J", "Нижний левый"], ["⌃⌥K", "Нижний правый"], ["⌃⌥C", "По центру"]] },
      { title: "Трети и команды", items: [["⌃⌥D", "Левая треть"], ["⌃⌥F", "Центральная треть"], ["⌃⌥G", "Правая треть"], ["⌃⌥⌘→", "Следующий монитор"], ["⌃⌥↩", "Развернуть"], ["⌃⌥⌫", "Восстановить"]] }
    ],
    editionsKicker: "ДВЕ ВЕРСИИ", editionsTitle: "Начните бесплатно, обновите при необходимости",
    editionsSub: "Все раскладки доступны в бесплатной версии. Pro добавляет лицензию и преимущества подписки.",
    freeName: "Aligno Free", freePrice: "Бесплатно", freeDesc: "Полный набор для размещения окон без ограничений.",
    freeFeatures: ["Все 15 раскладок", "Привязка перетаскиванием", "Глобальные сочетания", "7 языков интерфейса"],
    freeCTA: "Скачать бесплатную версию", freeNote: "macOS 12+ · Универсальная сборка",
    proBadge: "ПОПУЛЯРНО", proDesc: "Одна покупка навсегда — до 3 Mac.",
    proFeatures: ["Всё из бесплатной версии", "30 дней полного пробного периода", "До 3 Mac на лицензию", "Преимущества подписки Xingkong"],
    proCTA: "Купить Aligno Pro", proNote: "30 дней пробного периода · Цена на странице покупки",
    guideKicker: "ЗА ТРИ ШАГА", guideTitle: "Установите, разрешите, размещайте",
    steps: [
      { title: "Установить и запустить", desc: "Скачайте Aligno и откройте его. Он живёт в строке меню, без значка в Dock." },
      { title: "Дать разрешение", desc: "В Системных настройках › Конфиденциальность и безопасность › Универсальный доступ включите Aligno." },
      { title: "Начать размещать", desc: "Перетащите окно к краю или нажмите ⌃⌥ и стрелку." }
    ],
    faqKicker: "ВОПРОСЫ", faqTitle: "Полезно знать", faqSub: "Остались вопросы? Напишите через контакты на странице покупки.",
    faqs: [
      { q: "Зачем Aligno нужен Универсальный доступ?", a: "macOS позволяет читать и изменять окна других приложений только через API Универсального доступа. Aligno использует его исключительно для перемещения и изменения размера окон — никакие данные не отправляются." },
      { q: "Сочетания перестали работать после пересборки?", a: "Неподписанные сборки при каждом пакетировании получают новую подпись, поэтому macOS может отозвать разрешение. Удалите Aligno из списка Универсального доступа и добавьте снова." },
      { q: "В чём разница между Free и Pro?", a: "Бесплатная версия включает все функции раскладки. Pro добавляет систему лицензий, 30 дней пробного периода, до 3 Mac и преимущества подписки Xingkong." },
      { q: "Какие системы и языки поддерживаются?", a: "macOS 12 и новее на Intel и Apple Silicon. Интерфейс доступен на английском, упрощённом китайском, немецком, французском, испанском, японском и русском, а также может следовать языку системы." }
    ],
    downloadTitle: "Наведите порядок в окнах", downloadSub: "Начните с бесплатной версии или купите Pro для полной лицензии.",
    downloadFree: "Скачать бесплатную версию", downloadSoon: "Бесплатная загрузка скоро появится", downloadTrial: "Скачать пробную версию на 30 дней", downloadPro: "Купить Aligno Pro",
    downloadNote: "Требуется macOS 12 или новее · Apple Silicon и Intel",
    footerTagline: "Лёгкий менеджер окон для macOS", footerRecover: "Восстановить лицензию", footerRelease: "Страница загрузки",
    footerRights: "© 2026 Aligno Team. Все права защищены.",
    layoutTl: "Верхний левый", layoutT: "Верхняя половина", layoutTr: "Верхний правый", layoutL: "Левая половина", layoutC: "Центр", layoutR: "Правая половина", layoutBl: "Нижний левый", layoutB: "Нижняя половина", layoutBr: "Нижний правый",
    extraThirds: "Трети", extraMaximize: "Развернуть", extraRestore: "Восстановить"
  }
};
