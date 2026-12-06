/* ============================================================
   TEIKOKU — script.js
   Vanilla ES5, no dependencies, no build step, no globals.
     1 i18n dictionary · 2 helpers & i18n engine · 3 renderers
     4 letter splitters · 5 intro · 6 gold dust · 7 scroll reveals
     8 nav curtain · 9 media slider · 10 scroll effects (scrollbar,
     parallax, header) · 11 music · 12 boot
   ============================================================ */

/* Flag for CSS. This file is loaded in <head>, so the class lands before the
   first paint: the "hidden until revealed" rules only apply when scripting
   really runs, and a page without JS stays a fully readable static document. */
document.documentElement.className += " js";

(function () {
  "use strict";

  /* ---------- 1. Dictionary ---------- */
  var I18N = {
    en: {
      "meta.title": "Margulan Zhaskairatuly — Portfolio",
      "meta.description": "Personal portfolio of a Software Engineering student at KBTU: news, education, projects and future plans.",

      "a11y.skip": "Skip to content",
      "a11y.nav": "Main navigation",
      "a11y.menuOpen": "Open menu",
      "a11y.menuClose": "Close menu",
      "a11y.lang": "Language",
      "a11y.lang.kk": "Kazakh (Қазақша)",
      "a11y.lang.ru": "Russian (Русский)",
      "a11y.lang.en": "English",
      "a11y.music": "Background music",
      "a11y.musicMissing": "The music track was not found (assets/ambient.mp3).",
      "a11y.toTop": "Back to top",
      "a11y.sliderPrev": "Back",
      "a11y.sliderNext": "Forward",
      "a11y.slideOf": "Slide {n} of {total}",

      "nav.news": "NEWS",
      "nav.about": "ABOUT",
      "nav.education": "EDUCATION",
      "nav.media": "MEDIA",
      "nav.projects": "PROJECTS",
      "nav.plans": "PLANS",
      "nav.contact": "CONTACT",

      "brand.name": "MARGULAN",
      "brand.surname": "ZHASKAIRATULY",
      "brand.full": "Margulan Zhaskairatuly",

      "hero.kicker": "PERSONAL WEBSITE",
      "hero.tagline": "Computer Systems and Software student at KBTU · Almaty",
      "hero.scroll": "DESCEND",
      "hero.edge": "MARGULAN · ZHASKAIRATULY · MMXXVI",
      "gnav.jp": "妖精帝国 · PERSONAL SITE",

      "news.title": "NEWS",
      "news.items": [
        ["2026.12.01", "Personal website launch — TSIS #01", "#SITE"],
        ["2026.11.14", "Participant certificate — Decentrathon 6.0", "#HACKATHON"],
        ["2026.10.30", "Decentrathon 6.0 — Support Copilot track", "#HACKATHON"],
        ["2026.10.02", "Applied cryptography: NIST algorithms from scratch", "#STUDY"]
      ],

      "about.title": "ABOUT",
      "about.p1": "Third-year student of Computer Systems and Software at KBTU (School of Information Technology and Engineering, Almaty). Before that — the Republican Physics-Mathematics School, Almaty, 2020–2024. I care about how things work at the lowest level: from soldering a laptop mainboard to implementing cryptographic algorithms byte by byte.",
      "about.p2": "Outside the university: deep into J-rock and J-pop — Yousei Teikoku, Kishida Kyoudan, ALTIMA, MYTH & ROID, OxT. Niche JRPGs, calisthenics, and laptop repair with soldering as hands-on hobbies. FLOW's COLORS is on rotation too.",
      "about.photo": "PHOTO",
      "about.caption": "[Photo caption or source]",

      "education.title": "EDUCATION",
      "education.items": [
        ["KBTU — Kazakh-British Technical University", "Bachelor in Computer Systems and Software (SITE — School of Information Technology and Engineering), Almaty. Enrolled 2024, currently 3rd year. Completed: OOP and Design, Applied Cryptography (symmetric, asymmetric and hash algorithms implemented from scratch per NIST standards), Algorithms and Data Structures (every core structure implemented), Linear Algebra for Engineers, Calculus 2, Physics 1."],
        ["RFMS Almaty — Republican Physics-Mathematics School", "2020–2024. Physics and mathematics focus — where I learned to think in systems and prove things properly."],
        ["Decentrathon 6.0 — participant", "Kazakhstan's largest multitrack hackathon (Oct 30–31, 2026). Worked on the Support Copilot by Grand Mobile track; participant certificate."]
      ],

      "media.title": "MEDIA",
      "media.caption1": "[Photo or video 1 — short caption.]",
      "media.caption2": "[Photo or video 2 — short caption.]",
      "media.caption3": "[Photo or video 3 — short caption.]",
      "media.caption4": "[Photo or video 4 — short caption.]",

      "projects.title": "PROJECTS",
      "projects.items": [
        ["FocusWithAI", "AI-assisted deep-work tracker for Windows. Gemini Live evaluates activity against a sprint goal in real time (window capture, browser context via extension), drives a distraction HUD and intervenes with signals and voice. Full latency profiler (frame → classification, P50–P99) and a privacy-first design: screenshots stay in memory, API keys in Windows Credential Manager. Python, WebSocket, vanilla JS panel.", "CODE"],
        ["Decentrathon 6.0", "Participant of Kazakhstan's largest multitrack hackathon — Support Copilot by Grand Mobile track. Team work under a hard deadline; participant certificate.", "HACKATHON"],
        ["Hardware workshop", "Laptop repair and soldering as a hobby: board-level diagnostics, component replacement, micro-soldering. The hands-on side of my embedded-engineering path.", "OTHER"]
      ],

      "plans.title": "FUTURE PLANS",
      "plans.p1": "After the bachelor's degree I aim to work as an Embedded Engineer — the closest match for how I already spend my free time: repairing laptops and soldering.",
      "plans.p2": "Alternative track: network technician / data-center operations — keeping the infrastructure that everything else runs on. Either way, the direction is low-level systems.",

      "footer.title": "CONTACT",
      "footer.mail": "MAIL",
      "footer.github": "GITHUB",
      "footer.telegram": "TELEGRAM",
      "footer.mailLabel": "Send an email",
      "footer.githubLabel": "GitHub profile (opens in a new tab)",
      "footer.telegramLabel": "Telegram channel (opens in a new tab)",
      "footer.privacy": "This page contains only the information I chose to publish. No cookies, no analytics — the selected language is stored in this browser only.",
      "footer.copy": "© MMXXVI Margulan Zhaskairatuly"
    },
    ru: {
      "meta.title": "Маргулан Жаскайратулы — Портфолио",
      "meta.description": "Личное портфолио студента KBTU по специальности Software Engineering: новости, образование, проекты и планы на будущее.",

      "a11y.skip": "Перейти к содержимому",
      "a11y.nav": "Основная навигация",
      "a11y.menuOpen": "Открыть меню",
      "a11y.menuClose": "Закрыть меню",
      "a11y.lang": "Язык",
      "a11y.lang.kk": "Казахский (Қазақша)",
      "a11y.lang.ru": "Русский",
      "a11y.lang.en": "Английский (English)",
      "a11y.music": "Фоновая музыка",
      "a11y.musicMissing": "Аудиофайл не найден (assets/ambient.mp3).",
      "a11y.toTop": "Наверх",
      "a11y.sliderPrev": "Назад",
      "a11y.sliderNext": "Вперёд",
      "a11y.slideOf": "Слайд {n} из {total}",

      "nav.news": "НОВОСТИ",
      "nav.about": "О СЕБЕ",
      "nav.education": "ОБРАЗОВАНИЕ",
      "nav.media": "МЕДИА",
      "nav.projects": "ПРОЕКТЫ",
      "nav.plans": "ПЛАНЫ",
      "nav.contact": "КОНТАКТЫ",

      "brand.name": "MARGULAN",
      "brand.surname": "ZHASKAIRATULY",
      "brand.full": "Маргулан Жаскайратулы",

      "hero.kicker": "ЛИЧНЫЙ САЙТ",
      "hero.tagline": "Студент Computer Systems and Software (КТиПО) в KBTU · Алматы",
      "hero.scroll": "ВНИЗ",
      "hero.edge": "MARGULAN · ZHASKAIRATULY · MMXXVI",
      "gnav.jp": "妖精帝国 · ЛИЧНЫЙ САЙТ",

      "news.title": "НОВОСТИ",
      "news.items": [
        ["2026.12.01", "Запуск личного сайта — TSIS #01", "#САЙТ"],
        ["2026.11.14", "Сертификат участника — Decentrathon 6.0", "#ХАКАТОН"],
        ["2026.10.30", "Decentrathon 6.0 — трек Support Copilot", "#ХАКАТОН"],
        ["2026.10.02", "Прикладная криптография: NIST-алгоритмы с нуля", "#УЧЁБА"]
      ],

      "about.title": "О СЕБЕ",
      "about.p1": "Студент 3 курса специальности «Вычислительная техника и программное обеспечение» в KBTU (ШИТиИ, Алматы). До этого — РФМШ Алматы, 2020–2024. Мне интересно, как всё устроено на нижнем уровне: от пайки материнской платы ноутбука до имплементации криптографических алгоритмов побайтно.",
      "about.p2": "Вне университета: J-rock и J-pop — Yousei Teikoku, Kishida Kyoudan, ALTIMA, MYTH & ROID, OxT. Нишевые JRPG, калистеника, ремонт ноутбуков и пайка как hands-on хобби. В ротации и COLORS от FLOW.",
      "about.photo": "ФОТО",
      "about.caption": "[Подпись к фото или источник]",

      "education.title": "ОБРАЗОВАНИЕ",
      "education.items": [
        ["KBTU — Казахско-Британский технический университет", "Бакалавриат «Вычислительная техника и программное обеспечение» (ШИТиИ), Алматы. Поступил в 2024, сейчас 3 курс. Завершённые дисциплины: ООП и дизайн, Прикладная криптография (симметричные, асимметричные и хеш-алгоритмы по стандартам NIST — с нуля), Алгоритмы и структуры данных (реализованы все базовые структуры), Линейная алгебра для инженеров, Calculus 2, Физика 1."],
        ["РФМШ Алматы — Республиканская физико-математическая школа", "2020–2024. Физико-математический профиль — там я научился думать системами и строго доказывать."],
        ["Decentrathon 6.0 — участник", "Крупнейший мультиыкциональный хакатон Казахстана (30–31 октября 2026). Трек Support Copilot by Grand Mobile; сертификат участника."]
      ],

      "media.title": "МЕДИА",
      "media.caption1": "[Фото или видео 1 — короткая подпись.]",
      "media.caption2": "[Фото или видео 2 — короткая подпись.]",
      "media.caption3": "[Фото или видео 3 — короткая подпись.]",
      "media.caption4": "[Фото или видео 4 — короткая подпись.]",

      "projects.title": "ПРОЕКТЫ",
      "projects.items": [
        ["FocusWithAI", "ИИ-трекер глубокой работы для Windows. Gemini Live в реальном времени оценивает активность относительно цели спринта (захват окна, контекст браузера через расширение), ведёт HUD отвлечений и вмешивается сигналами и голосом. Полный профайлер задержек (кадр → классификация, P50–P99) и privacy-first дизайн: скриншоты только в памяти, API-ключ в диспетчере учётных данных Windows. Python, WebSocket, панель на чистом JS.", "КОД"],
        ["Decentrathon 6.0", "Участие в крупнейшем мультиыкциональном хакатоне Казахстана — трек Support Copilot by Grand Mobile. Командная работа в условиях дедлайна; сертификат участника.", "ХАКАТОН"],
        ["Hardware-мастерская", "Ремонт ноутбуков и пайка как хобби: диагностика на уровне плат, замена компонентов, микропайка. Hands-on сторона моего пути в embedded.", "ДРУГОЕ"]
      ],

      "plans.title": "ПЛАНЫ НА БУДУЩЕЕ",
      "plans.p1": "После бакалавриата хочу работать Embedded Engineer — это ближе всего к тому, чем я уже занимаюсь в свободное время: ремонт ноутбуков и пайка.",
      "plans.p2": "Альтернативный трек: сетевой техник / работа с ЦОД — следить за инфраструктурой, на которой всё держится. В любом случае направление — низкоуровневые системы.",

      "footer.title": "КОНТАКТЫ",
      "footer.mail": "ПОЧТА",
      "footer.github": "GITHUB",
      "footer.telegram": "TELEGRAM",
      "footer.mailLabel": "Написать письмо",
      "footer.githubLabel": "Профиль на GitHub (открывается в новой вкладке)",
      "footer.telegramLabel": "Канал в Telegram (открывается в новой вкладке)",
      "footer.privacy": "На этой странице размещена только та информация, которую я решил публиковать. Без cookies и аналитики — выбранный язык хранится только в этом браузере.",
      "footer.copy": "© MMXXVI Маргулан Жаскайратулы"
    },
    kk: {
      "meta.title": "Марғұлан Жасқайратұлы — Портфолио",
      "meta.description": "KBTU Software Engineering мамандығының студентінің жеке портфолиосы: жаңалықтар, білім, жобалар мен болашақ жоспарлар.",

      "a11y.skip": "Мазмұнға өту",
      "a11y.nav": "Негізгі навигация",
      "a11y.menuOpen": "Мәзірді ашу",
      "a11y.menuClose": "Мәзірді жабу",
      "a11y.lang": "Тіл",
      "a11y.lang.kk": "Қазақ тілі",
      "a11y.lang.ru": "Орыс тілі (Русский)",
      "a11y.lang.en": "Ағылшын тілі (English)",
      "a11y.music": "Фондық музыка",
      "a11y.musicMissing": "Аудиофайл табылмады (assets/ambient.mp3).",
      "a11y.toTop": "Жоғарыға",
      "a11y.sliderPrev": "Артқа",
      "a11y.sliderNext": "Алға",
      "a11y.slideOf": "Қазір {total} слайдтың {n}-шісі ашылып тұр",

      "nav.news": "ЖАҢАЛЫҚТАР",
      "nav.about": "МЕН ТУРАЛЫ",
      "nav.education": "БІЛІМ",
      "nav.media": "МЕДИА",
      "nav.projects": "ЖОБАЛАР",
      "nav.plans": "ЖОСПАРЛАР",
      "nav.contact": "БАЙЛАНЫС",

      "brand.name": "MARGULAN",
      "brand.surname": "ZHASKAIRATULY",
      "brand.full": "Марғұлан Жасқайратұлы",

      "hero.kicker": "ЖЕКЕ САЙТ",
      "hero.tagline": "KBTU Computer Systems and Software (Есептеу техникасы және бағдарламалық қамтамасыз ету) студенты · Алматы",
      "hero.scroll": "ТӨМЕН",
      "hero.edge": "MARGULAN · ZHASKAIRATULY · MMXXVI",
      "gnav.jp": "妖精帝国 · ЖЕКЕ САЙТ",

      "news.title": "ЖАҢАЛЫҚТАР",
      "news.items": [
        ["2026.12.01", "Жеке сайттың іске қосылуы — TSIS #01", "#САЙТ"],
        ["2026.11.14", "Қатысушы сертификаты — Decentrathon 6.0", "#ХАКАТОН"],
        ["2026.10.30", "Decentrathon 6.0 — Support Copilot бағыты", "#ХАКАТОН"],
        ["2026.10.02", "Қолданбалы криптография: NIST алгоритмдері нөлден", "#ОҚУ"]
      ],

      "about.title": "МЕН ТУРАЛЫ",
      "about.p1": "KBTU-дің «Есептеу техникасы және бағдарламалық қамтамасыз ету» мамандығының 3-курс студенты (ШИТиИ, Алматы). Одан бұрын — Алматы РФМШ, 2020–2024. Маған заттардың төменгі деңгейде қалай жұмыс істейтіні қызық: ноутбук аналық платасын пісуден бастап криптографиялық алгоритмдерді байттап жүзеге асыруға дейін.",
      "about.p2": "Университеттен тыс: J-rock және J-pop — Yousei Teikoku, Kishida Kyoudan, ALTIMA, MYTH & ROID, OxT. Нишалық JRPG, калистеника, ноутбук жөндеу және пайка — қолданбалы хобби. Rotation-та FLOW-дың COLORS әні де бар.",
      "about.photo": "ФОТО",
      "about.caption": "[Фото сипаттамасы немесе дереккөзі]",

      "education.title": "БІЛІМ",
      "education.items": [
        ["KBTU — Қазақ-Британ техникалық университеті", "«Есептеу техникасы және бағдарламалық қамтамасыз ету» бакалавриаты (ШИТиИ), Алматы. 2024 жылы түстім, қазір 3-курс. Аяқталған пәндер: ООП және дизайн, Қолданбалы криптография (NIST стандарттары бойынша симметриялық, асимметриялық және хеш алгоритмдерді нөлден жүзеге асыру), Алгоритмдер және деректер құрылымдары (негізгі құрылымдардың бәрі жүзеге асырылды), Инженерлерге арналған сызықтық алгебра, Calculus 2, Физика 1."],
        ["Алматы РФМШ — Республикалық физика-математика мектебі", "2020–2024. Физика-математика бағыты — жүйелермен ойлауды және қатаң дәлелдеуді сонда үйрендім."],
        ["Decentrathon 6.0 — қатысушы", "Қазақстанның ең ірі мультиык хакатоны (2026 ж. 30–31 қазан). Support Copilot by Grand Mobile бағыты; қатысушы сертификаты."]
      ],

      "media.title": "МЕДИА",
      "media.caption1": "[Фото немесе видео 1 — қысқаша сипаттама.]",
      "media.caption2": "[Фото немесе видео 2 — қысқаша сипаттама.]",
      "media.caption3": "[Фото немесе видео 3 — қысқаша сипаттама.]",
      "media.caption4": "[Фото немесе видео 4 — қысқаша сипаттама.]",

      "projects.title": "ЖОБАЛАР",
      "projects.items": [
        ["FocusWithAI", "Windows үшін AI-көмекші терең жұмыс трекері. Gemini Live спринт мақсатына қатысты белсенділікті нақты уақытта бағалайды (терезені түсіру, extension арқылы браузер контексті), алаңдау HUD-ін жүргізеді және сигналдармен, дауыспен араласады. Толық кешігу профайлері (кадр → классификация, P50–P99) және privacy-first дизайн: скриншоттар жадыда ғана, API-кілт Windows Credential Manager-де. Python, WebSocket, таза JS панель.", "КОД"],
        ["Decentrathon 6.0", "Қазақстанның ең ірі мультиык хакатонының қатысушысы — Support Copilot by Grand Mobile бағыты. Дедлайн жағдайында командалық жұмыс; қатысушы сертификаты.", "ХАКАТОН"],
        ["Hardware шеберхана", "Ноутбук жөндеу және пайка — хобби ретінде: платалық диагностика, компоненттерді ауыстыру, микро-пайка. Embedded жолымның қолданбалы жағы.", "БАСҚА"]
      ],

      "plans.title": "БОЛАШАҚ ЖОСПАРЛАР",
      "plans.p1": "Бакалавриаттан кейін Embedded Engineer болып жұмыс істеуді мақсат етемін — бұл бос уақытымда айналысатын ісіме ең жақын: ноутбук жөндеу және пайка.",
      "plans.p2": "Баламалы бағыт: желілік техник / деректер орталығы (ЦОД) жұмысы — барлығы тірек инфрақұрылымды бақылау. Кез келген жағдайда бағыт — төмендеу деңгейлі жүйелер.",

      "footer.title": "БАЙЛАНЫС",
      "footer.mail": "ПОШТА",
      "footer.github": "GITHUB",
      "footer.telegram": "TELEGRAM",
      "footer.mailLabel": "Хат жіберу",
      "footer.githubLabel": "GitHub профилі (жаңа бетте ашылады)",
      "footer.telegramLabel": "Telegram арнасы (жаңа бетте ашылады)",
      "footer.privacy": "Бұл бетте мен жариялауды жөн көрген ақпарат қана орналасқан. Cookies және аналитика жоқ — таңдалған тіл тек осы браузерде сақталады.",
      "footer.copy": "© MMXXVI Марғұлан Жасқайратұлы"
    }
  };

  /* Contact targets — real addresses. */
  var CONTACT = {
    mail: "mailto:margulan.zhaskairatuly@gmail.com",
    github: "https://github.com/LidLowe",
    telegram: "https://t.me/LidLowe"
  };

  var LANG_KEY = "tsis01.lang";
  var ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

  /* The intro score, in seconds. Every visual delay lives in style.css;
     JS only needs these to place the name letters and to end the sequence. */
  var INTRO = { nameAt: 3.1, stagger: 0.04, total: 3.9 };
  var HERO = { lag: 0.25, stagger: 0.035 };

  var currentLang = "en";
  var introTimer = 0;
  var afterLangChange = [];   /* callbacks re-run whenever the language changes */
  var mqMotion = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  var mqWide = window.matchMedia ? window.matchMedia("(min-width: 835px)") : null;

  /* ---------- 2. Helpers & i18n engine ---------- */
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function watchMedia(mq, handler) {
    if (!mq) return;
    if (mq.addEventListener) mq.addEventListener("change", handler);
    else if (mq.addListener) mq.addListener(handler);
  }

  /* reduced motion = no animation at all (CSS collapses everything on its own) */
  function motionAllowed() {
    return !(mqMotion && mqMotion.matches);
  }

  function isLang(code) {
    return Object.prototype.hasOwnProperty.call(I18N, code);
  }

  function dict() {
    return I18N[currentLang] || I18N.en;
  }

  function t(key) {
    var table = dict();
    return table[key] === undefined ? I18N.en[key] : table[key];
  }

  /* "Slide {n} of {total}" → "Slide 2 of 4" */
  function fmt(text, vars) {
    return String(text).replace(/\{(\w+)\}/g, function (match, name) {
      return vars[name] === undefined ? match : vars[name];
    });
  }

  /* Every text node carries data-i18n="key"; data-i18n-attr="aria-label"
     sends the value to an attribute instead of the text content. */
  function applyStatic() {
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var node = nodes[i];
      var value = t(node.getAttribute("data-i18n"));
      var attr = node.getAttribute("data-i18n-attr");
      if (typeof value !== "string") continue;
      if (attr) node.setAttribute(attr, value);
      else node.textContent = value;
    }
    document.documentElement.lang = currentLang;   // <title> is updated through data-i18n as well
  }

  function setLang(lang) {
    currentLang = isLang(lang) ? lang : "en";
    try {
      window.localStorage.setItem(LANG_KEY, currentLang);
    } catch (err) { /* storage blocked: the choice simply lasts for this session */ }

    var buttons = document.querySelectorAll("[data-lang]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute("aria-pressed", buttons[i].getAttribute("data-lang") === currentLang ? "true" : "false");
    }

    applyStatic();
    renderNews();
    renderCards("edu-cards", "education.items", false);
    renderCards("proj-cards", "projects.items", true);
    splitHero();
    for (var j = 0; j < afterLangChange.length; j++) afterLangChange[j]();
  }

  function initLangSwitch() {
    function pick() {
      setLang(this.getAttribute("data-lang"));
    }
    var buttons = document.querySelectorAll("[data-lang]");
    for (var i = 0; i < buttons.length; i++) buttons[i].addEventListener("click", pick);
  }

  /* ---------- 3. Renderers ---------- */
  /* Brings `host` to exactly `count` element children and returns them, so text
     can be updated in place: a language switch never rebuilds a card that has
     already been revealed, and nothing animates a second time. */
  function syncChildren(host, count, make) {
    while (host.children.length < count) host.appendChild(make());
    while (host.children.length > count) host.removeChild(host.children[host.children.length - 1]);
    return host.children;
  }

  function renderNews() {
    var host = document.getElementById("news-list");
    if (!host) return;
    var items = t("news.items") || [];
    var rows = syncChildren(host, items.length, function () {
      var row = el("li", "news__row");
      row.appendChild(el("time", "news__date"));
      row.appendChild(el("span", "news__title"));
      row.appendChild(el("span", "tag"));
      return row;
    });
    for (var i = 0; i < rows.length; i++) {
      var cells = rows[i].children;
      cells[0].textContent = items[i][0];
      cells[0].setAttribute("datetime", String(items[i][0]).replace(/\./g, "-"));
      cells[1].textContent = items[i][1];
      cells[2].textContent = items[i][2] || "";
    }
  }

  /* items: [title, text, tag?] */
  function renderCards(hostId, key, withTag) {
    var host = document.getElementById(hostId);
    if (!host) return;
    var items = t(key) || [];
    var cards = syncChildren(host, items.length, function () {
      var card = el("article", "card");
      card.appendChild(el("span", "card__num"));
      card.appendChild(el("h3", "card__title"));
      card.appendChild(el("p", "card__text"));
      if (withTag) card.appendChild(el("span", "tag card__tag"));
      return card;
    });
    for (var i = 0; i < cards.length; i++) {
      var nodes = cards[i].children;
      nodes[0].textContent = ROMAN[i] || String(i + 1);
      nodes[0].setAttribute("aria-hidden", "true");   // the numeral is ornament, the order is in the DOM
      nodes[1].textContent = items[i][0];
      nodes[2].textContent = items[i][1];
      if (withTag) nodes[3].textContent = items[i][2] || "";
    }
  }

  function applyContact() {
    var links = document.querySelectorAll("[data-contact]");
    for (var i = 0; i < links.length; i++) {
      var url = CONTACT[links[i].getAttribute("data-contact")];
      if (url) links[i].href = url;
    }
  }

  /* ---------- 4. Letter splitters ---------- */
  function splitIntro() {
    var host = document.querySelector("[data-intro-letters]");
    if (!host) return;
    var text = t("brand.name");
    host.textContent = "";
    for (var i = 0; i < text.length; i++) {
      var letter = el("span", "ch", text.charAt(i));
      letter.style.animationDelay = (INTRO.nameAt + i * INTRO.stagger).toFixed(3) + "s";
      host.appendChild(letter);
    }
  }

  /* Each hero letter becomes <span class="ch"><span class="ch__in">A</span></span>:
     the outer span is the overflow:hidden mask, the inner one rises out of it. */
  function splitHero() {
    var title = document.getElementById("hero-name");
    if (!title) return;
    var lines = title.querySelectorAll("[data-hero-letters]");
    var words = ["brand.name", "brand.surname"];
    var delay = HERO.lag;

    // after the first rise, a re-split (language switch) must settle instantly
    if (document.body.classList.contains("is-loaded")) title.classList.add("is-settled");

    for (var n = 0; n < lines.length; n++) {
      var text = t(words[n]);
      lines[n].textContent = "";
      lines[n].setAttribute("aria-hidden", "true");
      if (lines[n].hasAttribute("data-glow")) lines[n].setAttribute("data-text", text);
      for (var i = 0; i < text.length; i++) {
        var mask = el("span", "ch");
        var letter = el("span", "ch__in", text.charAt(i) === " " ? "\u00A0" : text.charAt(i));
        letter.style.animationDelay = delay.toFixed(3) + "s";
        mask.appendChild(letter);
        lines[n].appendChild(mask);
        delay += HERO.stagger;
      }
    }
    title.setAttribute("aria-label", t("brand.full"));   // screen readers get the name, not single letters
  }

  /* ---------- 5. Intro orchestration (the visuals are pure CSS) ---------- */
  function runIntro() {
    var intro = document.getElementById("intro");
    // no intro when the user asks for less motion, or when landing on a deep link
    if (!intro || !motionAllowed() || window.location.hash) {
      finishIntro();
      return;
    }
    splitIntro();
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    scrollToInstant(0);
    document.body.classList.add("is-intro");
    introTimer = window.setTimeout(finishIntro, INTRO.total * 1000);
  }

  function finishIntro() {
    window.clearTimeout(introTimer);
    var intro = document.getElementById("intro");
    document.body.classList.remove("is-intro");
    document.body.classList.add("is-loaded");     // hero letters start rising as the intro fades
    if (!intro) return;
    intro.classList.add("is-ready");              // opacity → 0
    window.setTimeout(function () {
      if (intro.parentNode) intro.parentNode.removeChild(intro);
    }, motionAllowed() ? 800 : 0);
  }

  /* Programmatic scroll that ignores the page's smooth scroll-behavior.
     The standard form first; the CSS switch is the fallback for engines that
     do not know scrollTo(options) or its "instant" behaviour. */
  function scrollToInstant(y) {
    var root = document.documentElement;
    try {
      window.scrollTo({ top: y, left: 0, behavior: "instant" });
    } catch (err) { /* older engine */ }
    root.classList.add("is-instant");
    window.scrollTo(0, y);
    root.classList.remove("is-instant");
  }

  /* ---------- 6. Gold dust (hero canvas) ---------- */
  function initDust() {
    var canvas = document.getElementById("dust");
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var COUNT = 150;
    var TAU = Math.PI * 2;
    var ratio = Math.min(window.devicePixelRatio || 1, 2);
    var parts = [];
    var width = 0;
    var height = 0;
    var frame = 0;
    var running = false;
    var inView = true;
    var last = 0;

    function seed() {
      parts = [];
      for (var i = 0; i < COUNT; i++) {
        parts.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: 0.3 + Math.random() * 1.1,                 // px
          alpha: 0.25 + Math.random() * 0.55,
          phase: Math.random() * TAU,                   // twinkle phase
          twinkle: 0.25 + Math.random() * 0.85,         // rad per second
          vy: 4 + Math.random() * 10,                   // slow fall, px per second
          vx: (Math.random() - 0.5) * 6                 // slight drift, px per second
        });
      }
    }

    function resize() {
      var w = canvas.clientWidth;
      var h = canvas.clientHeight;
      if (!w || !h || (w === width && h === height)) return;
      width = w;
      height = h;
      canvas.width = Math.round(w * ratio);
      canvas.height = Math.round(h * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      seed();
    }

    function step(dt) {
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        p.phase += p.twinkle * dt;
        p.y += p.vy * dt;
        p.x += p.vx * dt;
        if (p.y > height + 2) p.y = -2;
        if (p.x < -2) p.x = width + 2;
        else if (p.x > width + 2) p.x = -2;
      }
    }

    function paint() {
      ctx.clearRect(0, 0, width, height);
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, TAU);
        ctx.fillStyle = "rgba(201,164,92," + (p.alpha * (0.55 + 0.45 * Math.sin(p.phase))).toFixed(3) + ")";
        ctx.fill();
      }
    }

    function loop(now) {
      if (!running) return;
      var dt = last ? Math.min((now - last) / 1000, 0.05) : 0.016;   // seconds, capped after tab switches
      last = now;
      step(dt);
      paint();
      frame = window.requestAnimationFrame(loop);
    }

    function start() {
      if (running || !inView || !motionAllowed()) return;
      running = true;
      last = 0;
      frame = window.requestAnimationFrame(loop);
    }

    function stop() {
      running = false;
      window.cancelAnimationFrame(frame);
    }

    function refresh() {          // (re)build the field for the current size and motion setting
      stop();
      resize();
      if (motionAllowed()) start();
      else paint();               // reduced motion: one static render
    }

    window.addEventListener("resize", refresh);
    watchMedia(mqMotion, refresh);
    if ("IntersectionObserver" in window) {           // do not animate an off-screen hero
      new IntersectionObserver(function (entries) {
        inView = entries[0].isIntersecting;
        if (inView) start();
        else stop();
      }).observe(canvas);
    }
    refresh();
  }

  /* ---------- 7. Scroll reveals (codex panels, cards) ---------- */
  function initReveals() {
    var cards = document.querySelectorAll(".card");
    var panels = document.querySelectorAll(".codex");
    var i;

    function reveal(entries, observer) {
      for (var j = 0; j < entries.length; j++) {
        if (!entries[j].isIntersecting) continue;
        entries[j].target.classList.add("is-visible");
        observer.unobserve(entries[j].target);
      }
    }

    if (!("IntersectionObserver" in window)) {   // very old engine: show everything at once
      for (i = 0; i < cards.length; i++) cards[i].classList.add("is-visible");
      for (i = 0; i < panels.length; i++) panels[i].classList.add("is-visible");
      return;
    }

    var cardObserver = new IntersectionObserver(function (entries) {
      reveal(entries, cardObserver);
    }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });

    /* A panel clips itself to zero width until it is revealed, and Chromium hands
       that clipped shape to the observer (ratio 0, edge-adjacent only), so a
       15% threshold could never be met. Panels therefore go by isIntersecting
       alone: they reveal once their top edge passes 88% of the viewport. */
    var panelObserver = new IntersectionObserver(function (entries) {
      reveal(entries, panelObserver);
    }, { threshold: 0, rootMargin: "0px 0px -12% 0px" });

    for (i = 0; i < cards.length; i++) cardObserver.observe(cards[i]);
    for (i = 0; i < panels.length; i++) panelObserver.observe(panels[i]);
  }

  /* ---------- 8. Nav curtain ---------- */
  function initNav() {
    var button = document.getElementById("menu-toggle");
    var nav = document.getElementById("gnav");
    if (!button || !nav) return;
    var links = nav.getElementsByTagName("a");

    function isOpen() {
      return nav.classList.contains("is-open");
    }

    function setOpen(open) {
      if (open) nav.classList.add("is-open");
      else nav.classList.remove("is-open");
      button.setAttribute("aria-expanded", open ? "true" : "false");
      button.setAttribute("aria-label", t(open ? "a11y.menuClose" : "a11y.menuOpen"));
      if (open) document.body.classList.add("is-locked");
      else document.body.classList.remove("is-locked");
    }

    button.addEventListener("click", function () {
      var open = !isOpen();
      setOpen(open);
      if (open && links.length) links[0].focus();      // keyboard users land inside the curtain
    });
    nav.addEventListener("click", function () {        // a link was chosen: close, the anchor then scrolls on its own
      if (isOpen()) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (isOpen() && (e.key === "Escape" || e.keyCode === 27)) {
        setOpen(false);
        button.focus();
      }
    });
  }

  /* ---------- 9. Media slider: 2-up from 835px, 1-up below ---------- */
  function initSlider() {
    var track = document.getElementById("slider-track");
    var prev = document.getElementById("slide-prev");
    var next = document.getElementById("slide-next");
    var status = document.getElementById("slider-status");
    if (!track || !prev || !next) return;
    var total = track.children.length;
    var index = 0;
    var startX = null;

    function perView() {
      return mqWide && mqWide.matches ? 2 : 1;
    }

    function render() {
      var max = Math.max(0, total - perView());
      index = Math.max(0, Math.min(index, max));
      track.style.transform = "translate3d(" + (-index * 100 / perView()) + "%, 0, 0)";
      prev.disabled = index === 0;
      next.disabled = index === max;
      if (status) status.textContent = fmt(t("a11y.slideOf"), { n: index + 1, total: total });
    }

    prev.addEventListener("click", function () { index -= 1; render(); });
    next.addEventListener("click", function () { index += 1; render(); });
    watchMedia(mqWide, render);

    track.addEventListener("pointerdown", function (e) { startX = e.clientX; });
    track.addEventListener("pointerup", function (e) {   // swipe
      if (startX === null) return;
      var dx = e.clientX - startX;
      startX = null;
      if (Math.abs(dx) < 40) return;
      index += dx < 0 ? 1 : -1;
      render();
    });
    track.addEventListener("pointercancel", function () { startX = null; });

    render();
    afterLangChange.push(render);
  }

  /* ---------- 10. Scroll effects: custom scrollbar, hero parallax, header ---------- */
  function initScroll() {
    var root = document.documentElement;
    var hero = document.querySelector(".hero");
    var heroInner = document.querySelector(".hero__inner");
    var heroSigil = document.querySelector(".hero__sigil");
    var bar = document.querySelector(".bar");
    var rail = document.getElementById("cscroll");
    var thumb = document.getElementById("cscroll-thumb");
    if (!hero || !heroInner || !heroSigil || !bar) return;

    var coarse = window.matchMedia ? window.matchMedia("(hover: none), (pointer: coarse)").matches : true;
    var ticking = false;
    var dragging = false;
    var grabY = 0;
    var grabScroll = 0;
    var parallaxClear = true;

    function metrics() {
      var view = window.innerHeight;
      var max = Math.max(0, root.scrollHeight - view);
      return { max: max, view: view, thumb: max ? Math.max(40, view * view / root.scrollHeight) : 0 };
    }

    /* page offset that puts the thumb centre under a pointer position */
    function scrollAt(clientY) {
      var m = metrics();
      var track = m.view - m.thumb;
      return track > 0 ? ((clientY - m.thumb / 2) / track) * m.max : 0;
    }

    function render() {
      ticking = false;
      var y = window.pageYOffset;
      var m = metrics();

      if (rail && thumb) {           // thumb tracks the scroll 1:1 — never transition its transform
        thumb.style.height = (m.max ? m.thumb : 0).toFixed(1) + "px";
        if (m.max) thumb.style.transform = "translate3d(0," + ((y / m.max) * (m.view - m.thumb)).toFixed(2) + "px,0)";
      }

      if (y > 24) bar.classList.add("is-scrolled");
      else bar.classList.remove("is-scrolled");

      if (motionAllowed() && y < m.view) {            // hero parallax: content .26×, sigil .12×
        heroInner.style.transform = "translate3d(0," + (y * 0.26).toFixed(1) + "px,0)";
        heroInner.style.opacity = Math.max(0, 1 - y / (m.view * 0.85)).toFixed(3);
        heroSigil.style.transform = "translate3d(0," + (y * 0.12).toFixed(1) + "px,0)";
        parallaxClear = false;
      } else if (!parallaxClear) {
        heroInner.style.transform = "";
        heroInner.style.opacity = "";
        heroSigil.style.transform = "";
        parallaxClear = true;
      }
    }

    function request() {             // one update per frame at most
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(render);
    }

    if (rail && thumb && !coarse) {  // hidden on touch devices (CSS hides it as well)
      rail.addEventListener("pointerdown", function (e) {
        var box = thumb.getBoundingClientRect();
        var onThumb = e.clientY >= box.top - 3 && e.clientY <= box.bottom + 3;
        dragging = true;
        grabY = e.clientY;
        grabScroll = onThumb ? window.pageYOffset : scrollAt(e.clientY);
        if (!onThumb) scrollToInstant(grabScroll);   // click on the track: jump
        rail.classList.add("is-drag");
        if (rail.setPointerCapture) rail.setPointerCapture(e.pointerId);
        e.preventDefault();
      });
      rail.addEventListener("pointermove", function (e) {
        if (!dragging) return;
        var m = metrics();
        var track = m.view - m.thumb;
        if (track <= 0) return;
        var next = grabScroll + ((e.clientY - grabY) / track) * m.max;
        scrollToInstant(Math.max(0, Math.min(m.max, next)));
      });
      function release() {
        dragging = false;
        rail.classList.remove("is-drag");
      }
      rail.addEventListener("pointerup", release);
      rail.addEventListener("pointercancel", release);
    }

    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    window.addEventListener("load", request);
    if ("ResizeObserver" in window) new ResizeObserver(request).observe(document.body);   // content height changed
    watchMedia(mqMotion, request);
    render();
  }

  /* ---------- 11. Background music — starts only from the ♪ button ---------- */
  function initMusic() {
    var button = document.getElementById("music-toggle");
    var audio = document.getElementById("ambient");
    if (!button || !audio) return;
    audio.volume = 0.35;

    function unavailable() {        // no track at assets/ambient.mp3: never fake a "playing" state
      audio.pause();
      button.setAttribute("aria-pressed", "false");
      button.disabled = true;
      button.title = t("a11y.musicMissing");
    }

    button.addEventListener("click", function () {
      if (audio.paused) {
        try {
          var attempt = audio.play();
          if (attempt && typeof attempt.then === "function") attempt.then(null, unavailable);
        } catch (err) {
          unavailable();
          return;
        }
        button.setAttribute("aria-pressed", "true");
      } else {
        audio.pause();
        button.setAttribute("aria-pressed", "false");
      }
    });
    audio.addEventListener("error", unavailable);
  }

  /* ---------- 12. Boot ---------- */
  function init() {
    var saved = null;
    try {
      saved = window.localStorage.getItem(LANG_KEY);
    } catch (err) { /* storage blocked: the default language is used */ }
    currentLang = isLang(saved) ? saved : "en";

    applyContact();
    initLangSwitch();
    initNav();
    initSlider();
    initMusic();
    initReveals();
    initDust();
    initScroll();
    setLang(currentLang);     // applies all text (and re-renders lists) in the saved language
    runIntro();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
