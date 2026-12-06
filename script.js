/* ============================================================
   TEIKOKU — Variant C script.js
   1 i18n (kk/ru/en) · 2 intro (once/skip) · 3 dust · 4 reveal
   5 nav curtain · 6 scrollbar · 7 boot. No frameworks, ES5.
   ============================================================ */
(function () {
  "use strict";

  var I18N = {
    en: {
      "meta.title": "Margulan Zhaskairatuly",
      "meta.description": "Margulan Zhaskairatuly — Computer Systems and Software student at KBTU. Low-level things, soldering, cryptography.",
      "a11y.skip": "Skip to content", "a11y.nav": "Sections", "a11y.toTop": "Back to top",
      "a11y.lang": "Language", "a11y.lang.kk": "Kazakh (Қазақша)", "a11y.lang.ru": "Russian (Русский)", "a11y.lang.en": "English",
      "a11y.menuOpen": "Open menu", "a11y.menuClose": "Close menu",
      "nav.projects": "PROJECTS", "nav.timeline": "TIMELINE", "nav.skills": "SKILLS", "nav.contact": "CONTACT",
      "hero.tagline": "Computer Systems and Software student at KBTU · Almaty",
      "hero.p1": "Third-year student at KBTU. I like low-level things — from soldering laptop boards to implementing cryptography byte by byte.",
      "hero.p2": "Outside class: J-rock (Yousei Teikoku), niche JRPGs, calisthenics. Next: embedded engineering.",
      "hero.mail": "Mail",
      "projects.title": "Projects",
      "projects.items": [
        ["FocusWithAI", "AI deep-work tracker for Windows: Gemini Live compares your activity with your sprint goal in real time.", "Python|WebSocket|Gemini Live|JavaScript"],
        ["Decentrathon 6.0", "Kazakhstan's largest multitrack hackathon — Support Copilot track. Team work under a deadline.", "Hackathon|Teamwork"],
        ["Hardware workshop", "Laptop repair and micro-soldering as a hobby: board-level diagnostics, component replacement.", "Soldering|Diagnostics"]
      ],
      "timeline.title": "Timeline",
      "timeline.rows": [
        ["2024 — now", "KBTU, Computer Systems and Software — 3rd year, SITE."],
        ["2020 — 2024", "Republican Physics-Mathematics School (RFMS), Almaty."],
        ["Oct 2026", "Decentrathon 6.0 — participant, Support Copilot track."]
      ],
      "skills.title": "Skills",
      "skills.chips": ["Python", "JavaScript", "WebSocket", "Gemini API", "Applied cryptography — NIST algorithms from scratch", "Algorithms and data structures", "OOP and design", "Linear algebra", "Soldering", "Laptop repair"],
      "footer.title": "Contact",
      "footer.mail": "Mail", "footer.mailLabel": "Send an email",
      "footer.githubLabel": "GitHub profile (opens in a new tab)",
      "footer.telegramLabel": "Telegram (opens in a new tab)",
      "footer.privacy": "Only information I chose to publish. No cookies, no analytics — the selected language is stored in this browser only."
    },
    ru: {
      "meta.title": "Маргулан Жаскайратулы",
      "meta.description": "Маргулан Жаскайратулы — студент KBTU «Вычислительная техника и программное обеспечение». Низкоуровневое, пайка, криптография.",
      "a11y.skip": "Перейти к содержимому", "a11y.nav": "Разделы", "a11y.toTop": "Наверх",
      "a11y.lang": "Язык", "a11y.lang.kk": "Казахский (Қазақша)", "a11y.lang.ru": "Русский", "a11y.lang.en": "Английский (English)",
      "a11y.menuOpen": "Открыть меню", "a11y.menuClose": "Закрыть меню",
      "nav.projects": "ПРОЕКТЫ", "nav.timeline": "ПУТЬ", "nav.skills": "НАВЫКИ", "nav.contact": "КОНТАКТЫ",
      "hero.tagline": "Студент «Вычислительная техника и программное обеспечение», KBTU · Алматы",
      "hero.p1": "Студент 3 курса KBTU. Люблю низкоуровневые вещи — от пайки плат ноутбуков до имплементации криптографии побайтно.",
      "hero.p2": "Вне учёбы: J-rock (Yousei Teikoku), нишевые JRPG, калистеника. Дальше: embedded-разработка.",
      "hero.mail": "Почта",
      "projects.title": "Проекты",
      "projects.items": [
        ["FocusWithAI", "ИИ-трекер глубокой работы для Windows: Gemini Live в реальном времени сверяет активность с целью спринта.", "Python|WebSocket|Gemini Live|JavaScript"],
        ["Decentrathon 6.0", "Крупнейший мультитрековый хакатон Казахстана — трек Support Copilot. Командная работа в условиях дедлайна.", "Хакатон|Команда"],
        ["Hardware-мастерская", "Ремонт ноутбуков и микропайка как хобби: диагностика на уровне плат, замена компонентов.", "Пайка|Диагностика"]
      ],
      "timeline.title": "Путь",
      "timeline.rows": [
        ["2024 — н.в.", "KBTU, «Вычислительная техника и программное обеспечение» — 3 курс, ШИТиИ."],
        ["2020 — 2024", "Республиканская физико-математическая школа (РФМШ), Алматы."],
        ["окт 2026", "Decentrathon 6.0 — участник, трек Support Copilot."]
      ],
      "skills.title": "Навыки",
      "skills.chips": ["Python", "JavaScript", "WebSocket", "Gemini API", "Прикладная криптография — NIST-алгоритмы с нуля", "Алгоритмы и структуры данных", "ООП и дизайн", "Линейная алгебра", "Пайка", "Ремонт ноутбуков"],
      "footer.title": "Контакты",
      "footer.mail": "Почта", "footer.mailLabel": "Написать письмо",
      "footer.githubLabel": "Профиль на GitHub (открывается в новой вкладке)",
      "footer.telegramLabel": "Telegram (открывается в новой вкладке)",
      "footer.privacy": "Здесь только информация, которую я решил публиковать. Без cookies и аналитики — выбранный язык хранится только в этом браузере."
    },
    kk: {
      "meta.title": "Марғұлан Жасқайратұлы",
      "meta.description": "Марғұлан Жасқайратұлы — KBTU «Есептеу техникасы және бағдарламалық қамтамасыз ету» студенты. Төменгі деңгей, пайка, криптография.",
      "a11y.skip": "Мазмұнға өту", "a11y.nav": "Бөлімдер", "a11y.toTop": "Жоғарыға",
      "a11y.lang": "Тіл", "a11y.lang.kk": "Қазақ тілі", "a11y.lang.ru": "Орыс тілі (Русский)", "a11y.lang.en": "Ағылшын тілі (English)",
      "a11y.menuOpen": "Мәзірді ашу", "a11y.menuClose": "Мәзірді жабу",
      "nav.projects": "ЖОБАЛАР", "nav.timeline": "ЖОЛ", "nav.skills": "ДАҒДЫЛАР", "nav.contact": "БАЙЛАНЫС",
      "hero.tagline": "«Есептеу техникасы және бағдарламалық қамтамасыз ету» студенты, KBTU · Алматы",
      "hero.p1": "KBTU-дің 3-курс студенты. Маған төменгі деңгейдегі нәрселер ұнайды — ноутбук платаларын пісуден криптографияны байттап жүзеге асыруға дейін.",
      "hero.p2": "Оқудан тыс: J-rock (Yousei Teikoku), нишалық JRPG, калистеника. Әрі қарай: embedded-әзірлеу.",
      "hero.mail": "Пошта",
      "projects.title": "Жобалар",
      "projects.items": [
        ["FocusWithAI", "Windows үшін AI-терең жұмыс трекері: Gemini Live белсенділікті спринт мақсатымен нақты уақытта салыстырады.", "Python|WebSocket|Gemini Live|JavaScript"],
        ["Decentrathon 6.0", "Қазақстанның ең ірі көпбағытты хакатоны — Support Copilot бағыты. Дедлайн жағдайында командалық жұмыс.", "Хакатон|Команда"],
        ["Hardware шеберхана", "Ноутбук жөндеу және микро-пайка — хобби: платалық диагностика, компоненттерді ауыстыру.", "Пайка|Диагностика"]
      ],
      "timeline.title": "Жол",
      "timeline.rows": [
        ["2024 — қазірге", "KBTU, «Есептеу техникасы және бағдарламалық қамтамасыз ету» — 3-курс, ШИТиИ."],
        ["2020 — 2024", "Алматы Республикалық физика-математика мектебі (РФМШ)."],
        ["2026 ж. қазан", "Decentrathon 6.0 — қатысушы, Support Copilot бағыты."]
      ],
      "skills.title": "Дағдылар",
      "skills.chips": ["Python", "JavaScript", "WebSocket", "Gemini API", "Қолданбалы криптография — NIST алгоритмдері нөлден", "Алгоритмдер және деректер құрылымдары", "ООП және дизайн", "Сызықтық алгебра", "Пайка", "Ноутбук жөндеу"],
      "footer.title": "Байланыс",
      "footer.mail": "Пошта", "footer.mailLabel": "Хат жіберу",
      "footer.githubLabel": "GitHub профилі (жаңа бетте ашылады)",
      "footer.telegramLabel": "Telegram (жаңа бетте ашылады)",
      "footer.privacy": "Бұл бетте мен жариялауды жөн көрген ақпарат қана бар. Cookies пен аналитика жоқ — таңдалған тіл тек осы браузерде сақталады."
    }
  };

  var LANG_KEY = "tsis01.lang";
  var currentLang = "en";
  function dict() { return I18N[currentLang] || I18N.en; }
  function t(k) { var v = dict()[k]; return v === undefined ? I18N.en[k] : v; }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  /* ---------- i18n ---------- */
  function applyStatic() {
    document.querySelectorAll("[data-i18n]").forEach(function (e) {
      var v = t(e.getAttribute("data-i18n"));
      if (typeof v !== "string") return;
      if (e.hasAttribute("data-i18n-attr")) e.setAttribute(e.getAttribute("data-i18n-attr"), v);
      else e.textContent = v;
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(function (e) {
      var attr = e.getAttribute("data-i18n-attr");
      var v = t(e.getAttribute("data-i18n"));
      if (typeof v === "string") e.setAttribute(attr, v);
    });
    document.documentElement.lang = currentLang;
    document.title = t("meta.title");
  }

  function renderCards() {
    var host = document.getElementById("proj-cards");
    if (!host) return;
    host.innerHTML = "";
    (t("projects.items") || []).forEach(function (item, i) {
      var c = el("article", "card");
      c.setAttribute("data-reveal", "");
      c.style.transitionDelay = (i * 0.07) + "s";
      c.appendChild(el("h3", "card__title", item[0]));
      c.appendChild(el("p", "card__text", item[1]));
      var tags = el("div", "tags");
      item[2].split("|").forEach(function (tg) { tags.appendChild(el("span", "tag", tg)); });
      c.appendChild(tags);
      host.appendChild(c);
    });
  }

  function renderTimeline() {
    var host = document.getElementById("timeline-list");
    if (!host) return;
    host.innerHTML = "";
    (t("timeline.rows") || []).forEach(function (row) {
      var li = el("li");
      li.setAttribute("data-reveal", "");
      li.appendChild(el("time", null, row[0]));
      li.appendChild(el("p", null, row[1]));
      host.appendChild(li);
    });
  }

  function renderSkills() {
    var host = document.getElementById("skills-chips");
    if (!host) return;
    host.innerHTML = "";
    (t("skills.chips") || []).forEach(function (chip) {
      var li = el("li", null, chip);
      li.setAttribute("data-reveal", "");
      host.appendChild(li);
    });
  }

  function setLang(lang, silent) {
    if (!I18N[lang]) lang = "en";
    currentLang = lang;
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
    document.querySelectorAll(".lang-switch .bar-btn").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false");
    });
    if (!silent) document.body.classList.add("is-switching");
    applyStatic(); renderCards(); renderTimeline(); renderSkills(); observeAll();
    if (!silent) setTimeout(function () { document.body.classList.remove("is-switching"); }, 160);
  }

  function bindLangButtons() {
    document.querySelectorAll(".lang-switch .bar-btn").forEach(function (b) {
      b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
    });
  }

  /* ---------- intro (once per session, skippable) ---------- */
  var INTRO_TOTAL = 3400;
  function finishIntro() {
    var intro = document.getElementById("intro");
    document.body.classList.remove("is-intro");
    document.body.classList.add("is-loaded");
    if (!intro) return;
    intro.classList.add("is-ready");
    setTimeout(function () { if (intro.parentNode) intro.parentNode.removeChild(intro); }, 700);
  }
  function runIntro() {
    var intro = document.getElementById("intro");
    if (!intro) { document.body.classList.add("is-loaded"); return; }
    var seen = false;
    try { seen = sessionStorage.getItem("tsis01.intro") === "seen"; } catch (e) {}
    if (seen || !window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
      finishIntro(); return;
    }
    try { sessionStorage.setItem("tsis01.intro", "seen"); } catch (e) {}
    document.body.classList.add("is-intro");
    document.getElementById("intro-skip").addEventListener("click", finishIntro);
    setTimeout(finishIntro, INTRO_TOTAL);
  }

  /* ---------- gold dust ---------- */
  function dust(id, count) {
    var cv = document.getElementById(id);
    if (!cv || !cv.getContext) return;
    var ctx = cv.getContext("2d");
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var parts = [];
    function size() { cv.width = cv.offsetWidth * dpr; cv.height = cv.offsetHeight * dpr; }
    function seed() {
      parts = [];
      var n = Math.max(18, Math.round(count * (cv.width / (1280 * dpr))));
      for (var i = 0; i < n; i++) parts.push({
        x: Math.random() * cv.width, y: Math.random() * cv.height,
        r: (Math.random() * 1.1 + .3) * dpr, a: Math.random() * .4 + .08,
        tw: Math.random() * .016 + .004, ph: Math.random() * Math.PI * 2,
        vy: (Math.random() * .07 + .02) * dpr, vx: (Math.random() - .5) * .05 * dpr
      });
    }
    function draw() {
      ctx.clearRect(0, 0, cv.width, cv.height);
      parts.forEach(function (s) {
        s.ph += s.tw;
        if (!reduce) {
          s.y += s.vy; s.x += s.vx;
          if (s.y > cv.height) s.y = 0;
          if (s.x < 0) s.x = cv.width; if (s.x > cv.width) s.x = 0;
        }
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(201,164,92," + (s.a * (.6 + .4 * Math.sin(s.ph))).toFixed(3) + ")";
        ctx.fill();
      });
      if (!reduce) requestAnimationFrame(draw);
    }
    size(); seed(); draw();
    window.addEventListener("resize", function () { size(); seed(); if (reduce) draw(); });
  }

  /* ---------- reveal ---------- */
  var io = null;
  function observeAll() {
    var els = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (e) { e.classList.add("is-visible"); });
      return;
    }
    if (io) io.disconnect();
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { threshold: .15, rootMargin: "0px 0px -6% 0px" });
    els.forEach(function (e) { if (!e.classList.contains("is-visible")) io.observe(e); });
  }

  /* ---------- nav curtain ---------- */
  function initNav() {
    var btn = document.getElementById("menu-toggle");
    var nav = document.getElementById("gnav");
    if (!btn || !nav) return;
    function close() {
      nav.classList.remove("is-open");
      btn.setAttribute("aria-expanded", "false");
      btn.setAttribute("aria-label", t("a11y.menuOpen"));
      document.body.classList.remove("-lock");
    }
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.setAttribute("aria-label", t(open ? "a11y.menuClose" : "a11y.menuOpen"));
      document.body.classList.toggle("-lock", open);
    });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  }

  /* ---------- custom scrollbar ---------- */
  function initScrollbar() {
    var bar = document.getElementById("cscroll");
    var thumb = bar ? bar.querySelector(".cscroll__thumb") : null;
    if (!bar || !thumb) return;
    if (window.matchMedia("(hover: none)").matches) { bar.style.display = "none"; return; }
    var dragging = false, startY = 0, startScroll = 0;
    function metrics() {
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      var h = max > 0 ? Math.max(40, window.innerHeight * (window.innerHeight / doc.scrollHeight)) : 0;
      var y = max > 0 ? (window.scrollY / max) * (window.innerHeight - h) : 0;
      return { max: max, h: h, y: y };
    }
    function render() {
      var m = metrics();
      thumb.style.height = m.h + "px";
      thumb.style.transform = "translateY(" + m.y + "px)";
    }
    bar.addEventListener("pointerdown", function (e) {
      var m = metrics();
      var rect = thumb.getBoundingClientRect();
      var onThumb = e.clientY >= rect.top && e.clientY <= rect.bottom;
      dragging = true; bar.classList.add("is-drag");
      startY = e.clientY;
      startScroll = onThumb ? window.scrollY : (e.clientY / window.innerHeight) * m.max;
      if (!onThumb) window.scrollTo(0, startScroll);
      bar.setPointerCapture(e.pointerId);
      e.preventDefault();
    });
    bar.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      var m = metrics();
      window.scrollTo(0, Math.max(0, Math.min(m.max, startScroll + (e.clientY - startY) * (m.max / (window.innerHeight - m.h || 1)))));
    });
    ["pointerup", "pointercancel"].forEach(function (ev) {
      bar.addEventListener(ev, function () { dragging = false; bar.classList.remove("is-drag"); });
    });
    window.addEventListener("scroll", render, { passive: true });
    window.addEventListener("resize", render);
    render();
  }

  /* ---------- boot ---------- */
  document.documentElement.classList.add("js");
  function boot() {
    var saved = "en";
    try { saved = localStorage.getItem(LANG_KEY) || "en"; } catch (e) {}
    bindLangButtons();
    setLang(saved, true);
    runIntro();
    dust("dust", 130);
    observeAll();
    initNav();
    initScrollbar();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
