/* i18n.js — O'zbekcha matn index.html ichida turadi (asosiy til).
   Bu yerda faqat RU va EN tarjimalari + JS ishlatadigan matnlar. */
const I18N = {
    ru: {
        skip: "Перейти к содержимому", nHome: "Главная", nAbout: "Обо мне", nEdu: "Образование",
        nSkills: "Навыки", nProj: "Проекты", nContact: "Контакты",
        sub: "Здравствуйте! Давайте знакомиться",
        hi: "Привет, я <span>Абдурашид</span>",
        heroP: "Добро пожаловать на моё портфолио! Сейчас я изучаю IT. Меня увлекает создание современных, красивых и удобных сайтов. Каждый день я получаю новые знания и опыт и работаю над собой.",
        btnProj: "Мои проекты", btnContact: "Связаться со мной",
        stProj: "Проектов", stTech: "Технологии", stDays: "Дней обучения", stInt: "Интерес",
        abH: "Коротко обо мне", abName: "Я Абдурашид Хабибуллаев",
        ab1: "Я увлечённый IT учащийся, который хочет стать сильным программистом.",
        ab2: "Сейчас я учусь по направлению IT в Sazu Academy. Программирование, веб-дизайн и современные технологии — мои главные интересы.",
        ab3: "Для меня каждый новый проект — это новый опыт и новые возможности.",
        edH: "Мой путь в обучении", ed1S: "Направление IT",
        ed1P: "Сейчас я учусь в Sazu Academy по направлению IT. Изучаю программирование и веб-технологии.",
        ed1St: "В процессе", ed2T: "Английский язык", ed2S: "Английский",
        ed2P: "Я также хочу изучать английский, чтобы развивать IT-знания и получить международные возможности.",
        ed2St: "В развитии",
        skH: "Технологии, которые я изучаю",
        sk1: "Создание структуры веб-страниц", sk2: "Дизайн и анимации для сайтов",
        sk3: "Интерактивность сайтов", sk4: "Сайты, адаптированные под все устройства",
        projTitle: "Мои проекты: {n}", visit: "Открыть сайт →",
        ctH: "Свяжитесь со мной", ctT: "Открыт к сотрудничеству!",
        ctP: "Если вам понравились мои проекты или вы хотите связаться со мной, напишите мне в одной из социальных сетей ниже.",
        phName: "Ваше имя", phEmail: "Ваш email", phSubj: "Тема", phMsg: "Напишите сообщение...",
        send: "Отправить через Telegram",
        rights: "© 2026 Portfolio-AK7. Все права защищены.", up: "Наверх",
        menu: "Меню", close: "Закрыть",
        fEmpty: "Пожалуйста, заполните все поля.", fEmail: "Введите корректный email.",
        fOk: "Спасибо, {name}! Открываю Telegram, чтобы отправить сообщение.",
        altHero: "Портрет Абдурашида", altAbout: "Абдурашид за работой",
        themeToLight: "Включить светлую тему", themeToDark: "Включить тёмную тему",
        title: "Portfolio-AK7 | Абдурашид",
        desc: "Portfolio-AK7 — личное портфолио Абдурашида",
        typed: ["Будущий Front-End разработчик", "Веб-дизайнер", "Креативный кодер", "Вечный ученик"],
        projects: [
            "Сайт интернет-магазина", "Презентация автомобиля и информация о нём",
            "Сайт: хлеб, чай и соусы", "Онлайн-каталог косметики",
            "Премиальные автономера по доступным ценам", "Сайт кофейни",
            "Командный сайт: играй и учись вместе",
            "Новый проект — скоро"
        ]
    },
    en: {
        skip: "Skip to content", nHome: "Home", nAbout: "About", nEdu: "Education",
        nSkills: "Skills", nProj: "Projects", nContact: "Contact",
        sub: "Hello! Nice to meet you",
        hi: "Hi, I'm <span>Abdurashid</span>",
        heroP: "Welcome to my personal portfolio! I'm currently studying IT and I love building modern, beautiful and user-friendly websites. Every day I gain new knowledge and experience and keep working on myself.",
        btnProj: "My projects", btnContact: "Get in touch",
        stProj: "Projects", stTech: "Technologies", stDays: "Days of learning", stInt: "Passion",
        abH: "A short introduction", abName: "I'm Abdurashid Khabibullaev",
        ab1: "I'm a student passionate about IT, aiming to become a strong software developer.",
        ab2: "I'm currently studying IT at Sazu Academy. Programming, web design and modern technologies are among my main interests.",
        ab3: "For me, every new project is a new experience and a new opportunity.",
        edH: "My learning path", ed1S: "IT track",
        ed1P: "I'm currently studying IT at Sazu Academy, learning programming and web technologies.",
        ed1St: "In progress", ed2T: "English Language", ed2S: "English",
        ed2P: "I also plan to learn English to grow my IT skills and reach international opportunities.",
        ed2St: "Developing",
        skH: "Technologies I'm learning",
        sk1: "Building the structure of web pages", sk2: "Adding design and animations to sites",
        sk3: "Making websites interactive", sk4: "Sites that fit every device",
        projTitle: "My {n} projects", visit: "Visit site →",
        ctH: "Let's get in touch", ctT: "Open to collaboration!",
        ctP: "If you liked my projects or want to reach me, you can contact me through the social networks below.",
        phName: "Your name", phEmail: "Your email", phSubj: "Subject", phMsg: "Write your message...",
        send: "Send via Telegram",
        rights: "© 2026 Portfolio-AK7. All rights reserved.", up: "Back to top",
        menu: "Menu", close: "Close",
        fEmpty: "Please fill in all fields.", fEmail: "Please enter a valid email address.",
        fOk: "Thank you, {name}! Opening Telegram to send your message.",
        altHero: "Portrait of Abdurashid", altAbout: "Abdurashid at work",
        themeToLight: "Switch to light mode", themeToDark: "Switch to dark mode",
        title: "Portfolio-AK7 | Abdurashid",
        desc: "Portfolio-AK7 — Abdurashid's personal portfolio website",
        typed: ["Future Front-End Developer", "Web Designer", "Creative Coder", "Lifelong Learner"],
        projects: [
            "Online store website", "Car presentation and information site",
            "Bread, tea and sauces website", "Online cosmetics catalogue",
            "Premium car plates at affordable prices", "Coffee shop website",
            "Team website: play and learn together",
            "New project — coming soon"
        ]
    },
    /* O'zbekcha — faqat JS ishlatadigan matnlar (qolgani HTML'da) */
    uz: {
        projTitle: "Mening {n} ta loyiham", visit: "Saytni ko'rish →",
        menu: "Menu", close: "Yopish",
        fEmpty: "Iltimos, barcha maydonlarni to'ldiring.", fEmail: "Email manzilni to'g'ri kiriting.",
        fOk: "Rahmat, {name}! Xabarni yuborish uchun Telegram ochilmoqda.",
        themeToLight: "Yorug' rejimga o'tish", themeToDark: "Qorong'i rejimga o'tish",
        typed: ["Future Front-End Developer", "Web Designer", "Creative Coder", "Lifelong Learner"],
        projects: [
            "Onlayn do'kon sayti", "Avtomobil taqdimoti va ma'lumot sayti",
            "Non, choy va souslar sayti", "Kosmetika onlayn katalogi",
            "Arzon narxda premium avto raqamlar", "Kofe sayti",
            "Jamoa sayti: birga o'yna va o'rgan",
            "Yangi loyiha — tez orada"
        ]
    }
};


/* ============ LOYIHALAR — faqat shu yerni o'zgartiring ============
   Tavsif matnlari js/i18n.js ichida (projects massivi, shu tartibda). */
const projects = [
    { name: "AK7-MARKET",     url: "https://ak7-market.vercel.app/" },
    { name: "ZEEKR-X9",       url: "https://zeekrx9.vercel.app/" },
    { name: "gumma-xonim",    url: "https://gumma-xonim-teal.vercel.app/" },
    { name: "fayz-cosmetics", url: "https://fayz-cosmetics.vercel.app/" },
    { name: "auto-nomer-uzb", url: "https://auto-nomer-uzb.vercel.app/" },
    { name: "starbucks",      url: "https://starbucks-giiw.vercel.app/" },
    { name: "snowix-team",    url: "https://snowix-team-gamma.vercel.app/" },
    { name: "sazu-academy",   url: "https://sazu-academy-green.vercel.app/" }   
];
const gradients = ["#033da7,#00d4ff", "#330798,#ec4899", "#006fa2,#6366f1", "#089264,#06b6d4",
                   "#976000,#ef4444", "#7aae09,#3b82f6", "#5300a1,#1769ff", "#3b9a4c,#fb923c"];
const LANGS = ["uz", "ru", "en"];
const TELEGRAM = "Joker_7a";

document.addEventListener("DOMContentLoaded", () => {
    const $ = id => document.getElementById(id);
    const root = document.documentElement;
    const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    const safeGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
    const safeSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };

    /* ---------- TIL (i18n) ---------- */
    const nodes = document.querySelectorAll("[data-i18n]");
    const phNodes = document.querySelectorAll("[data-i18n-ph]");
    const altNodes = document.querySelectorAll("[data-i18n-alt]");
    nodes.forEach(el => el.dataset.uz = el.innerHTML);                 // asl (o'zbekcha) matnni eslab qolamiz
    phNodes.forEach(el => el.dataset.uz = el.placeholder);
    const uzTitle = document.title, uzDesc = document.querySelector('meta[name="description"]').content;
    const uzAlt = { altHero: "Abdurashid portfolio rasmi", altAbout: "Abdurashid ish joyida" };

    let lang = safeGet("lang");
    if (!LANGS.includes(lang)) {
        const n = (navigator.language || "uz").slice(0, 2);
        lang = LANGS.includes(n) ? n : "uz";
    }
    const t = (k, vars = {}) => {
        const s = (I18N[lang] && I18N[lang][k]) ?? I18N.uz[k] ?? "";
        return typeof s === "string" ? s.replace(/\{(\w+)\}/g, (_, v) => vars[v] ?? "") : s;
    };

    function renderProjects() {
        $("projectsGrid").innerHTML = projects.map((p, i) => `
            <article class="project-card">
                <div class="project-thumb" style="background:linear-gradient(135deg,${gradients[i % gradients.length]})" aria-hidden="true">
                    ${String(i + 1).padStart(2, "0")}<em>&lt;/&gt;</em></div>
                <div class="project-info">
                    <h3>${esc(p.name)}</h3>
                    <p>${esc(t("projects")[i] || "")}</p>
                    <div class="project-url">${esc(p.url.replace(/^https?:\/\//, "").replace(/\/$/, ""))}</div>
                    <a class="project-link" href="${esc(p.url)}" target="_blank" rel="noopener">${esc(t("visit"))}</a>
                </div>
            </article>`).join("");
    }

    function applyLang(next) {
        lang = next;
        root.lang = lang;
        safeSet("lang", lang);
        nodes.forEach(el => { el.innerHTML = lang === "uz" ? el.dataset.uz : (I18N[lang][el.dataset.i18n] ?? el.dataset.uz); });
        phNodes.forEach(el => { const v = lang === "uz" ? el.dataset.uz : I18N[lang][el.dataset.i18nPh]; el.placeholder = v; el.setAttribute("aria-label", v); });
        altNodes.forEach(el => { const k = el.dataset.i18nAlt; el.alt = lang === "uz" ? uzAlt[k] : I18N[lang][k]; });
        document.title = lang === "uz" ? uzTitle : I18N[lang].title;
        document.querySelector('meta[name="description"]').content = lang === "uz" ? uzDesc : I18N[lang].desc;
        $("projTitle").textContent = t("projTitle", { n: projects.length });
        document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
        menuBtn.textContent = navbar.classList.contains("active") ? t("close") : t("menu");
        renderProjects();
        paint();
        startTyping();
        $("formStatus").textContent = "";
    }

    /* ---------- Mobil menyu ---------- */
    const menuBtn = $("menuBtn"), navbar = $("navbar");
    const navLinks = document.querySelectorAll(".navbar a");
    const setMenu = open => {
        navbar.classList.toggle("active", open);
        menuBtn.textContent = open ? t("close") : t("menu");
        menuBtn.setAttribute("aria-expanded", open);
    };
    menuBtn.addEventListener("click", () => setMenu(!navbar.classList.contains("active")));
    navLinks.forEach(l => l.addEventListener("click", () => setMenu(false)));
    document.addEventListener("click", e => { if (!navbar.contains(e.target) && !menuBtn.contains(e.target)) setMenu(false); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
    window.addEventListener("resize", () => { if (innerWidth > 900) setMenu(false); });

    /* ---------- Dark / Light ---------- */
    const themeBtn = $("themeBtn");
    function paint() {
        const isDark = root.dataset.theme === "dark";
        themeBtn.querySelector("img").src = isDark ? "./images/light.png" : "./images/dark.png";
        themeBtn.setAttribute("aria-label", t(isDark ? "themeToLight" : "themeToDark"));
    }
    themeBtn.addEventListener("click", () => {
        const next = root.dataset.theme === "dark" ? "light" : "dark";
        root.setAttribute("data-theme", next);
        safeSet("theme", next);
        paint();
    });
    document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => applyLang(b.dataset.lang)));

    /* ---------- Scroll: aktiv menyu, progress, "Yuqoriga" ---------- */
    const sections = document.querySelectorAll("main section[id]");
    const backToTop = document.querySelector(".back-to-top");
    function onScroll() {
        let cur = "";
        sections.forEach(s => {
            const top = s.offsetTop - 150;
            if (scrollY >= top && scrollY < top + s.offsetHeight) cur = s.id;
        });
        navLinks.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + cur));
        const max = root.scrollHeight - innerHeight;
        $("progress").style.width = (max > 0 ? scrollY / max * 100 : 0) + "%";
    }
    addEventListener("scroll", onScroll, { passive: true });
    backToTop.addEventListener("click", e => { e.preventDefault(); scrollTo({ top: 0, behavior: "smooth" }); });

    /* ---------- Reveal + hisoblagich ---------- */
    function countUp() {
        document.querySelectorAll("[data-count]").forEach(el => {
            const end = +el.dataset.count, suffix = el.dataset.suffix || "", t0 = performance.now();
            (function tick(now) {
                const p = Math.min((now - t0) / 1600, 1);
                el.textContent = Math.floor(end * (1 - Math.pow(1 - p, 3))) + suffix;
                if (p < 1) requestAnimationFrame(tick);
            })(t0);
        });
    }
    document.querySelector(".stats-grid [data-count]").dataset.count = projects.length;   // har doim haqiqiy son
    const io = new IntersectionObserver(entries => entries.forEach(en => {
        if (!en.isIntersecting) return;
        const el = en.target;
        el.classList.add("show");
        if (el.classList.contains("stats-grid")) countUp();
        setTimeout(() => el.classList.remove("reveal"), 900);
        io.unobserve(el);
    }), { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });

    /* ---------- Yozuv effekti (til almashganda qayta boshlanadi) ---------- */
    const typed = $("typed");
    let token = 0;
    function startTyping() {
        const my = ++token, words = t("typed");
        let w = 0, c = 0, del = false;
        (function type() {
            if (my !== token) return;
            const word = words[w];
            typed.textContent = word.slice(0, c);
            if (!del && c === word.length) { del = true; return setTimeout(type, 1500); }
            if (del && c === 0) { del = false; w = (w + 1) % words.length; }
            c += del ? -1 : 1;
            setTimeout(type, del ? 40 : 90);
        })();
    }

    /* ---------- Birinchi chizish ---------- */
    applyLang(lang);
    document.querySelectorAll(".section-title, .about-content, .education-card, .skill-card, .project-card, .contact-content")
        .forEach(el => { el.classList.add("reveal"); io.observe(el); });
    io.observe(document.querySelector(".stats-grid"));
    onScroll();

    /* ---------- Hero fon: nuqtalar tarmog'i ---------- */
    const cv = $("bgCanvas");
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const ctx = cv.getContext("2d"), mouse = { x: null, y: null };
        let W, H, pts = [], rgb = "23,105,255", running = true;
        const resize = () => {
            W = cv.width = cv.offsetWidth; H = cv.height = cv.offsetHeight;
            pts = Array.from({ length: Math.min(70, Math.floor(W / 18)) }, () => ({
                x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .6, vy: (Math.random() - .5) * .6 }));
        };
        resize();
        let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(resize, 150); });
        cv.parentElement.addEventListener("mousemove", e => {
            const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
        cv.parentElement.addEventListener("mouseleave", () => { mouse.x = null; });
        const line = (a, b, x, y, d, max, k) => {
            ctx.strokeStyle = `rgba(${rgb},${k * (1 - d / max)})`;
            ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(x, y); ctx.stroke();
        };
        /* Hero ekrandan chiqsa yoki tab yopiq bo'lsa — animatsiya to'xtaydi (batareya/CPU tejaladi) */
        let visible = true;
        new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(cv.parentElement);
        document.addEventListener("visibilitychange", () => { running = !document.hidden; });
        (function draw() {
            requestAnimationFrame(draw);
            if (!visible || !running) return;
            ctx.clearRect(0, 0, W, H);
            rgb = root.dataset.theme === "dark" ? "90,160,255" : "23,105,255";
            pts.forEach((p, i) => {
                p.x += p.vx; p.y += p.vy;
                if (p.x < 0 || p.x > W) p.vx *= -1;
                if (p.y < 0 || p.y > H) p.vy *= -1;
                ctx.beginPath(); ctx.arc(p.x, p.y, 2, 0, 6.28); ctx.fillStyle = `rgba(${rgb},.6)`; ctx.fill();
                for (let j = i + 1; j < pts.length; j++) {
                    const d = Math.hypot(p.x - pts[j].x, p.y - pts[j].y);
                    if (d < 120) line(p.x, p.y, pts[j].x, pts[j].y, d, 120, .25);
                }
                if (mouse.x !== null) {
                    const d = Math.hypot(p.x - mouse.x, p.y - mouse.y);
                    if (d < 160) line(p.x, p.y, mouse.x, mouse.y, d, 160, .5);
                }
            });
        })();
    }

    /* ---------- Aloqa formasi: tekshiruv + Telegram'ga yuborish ---------- */
    const form = $("contactForm"), status = $("formStatus");
    const say = (msg, ok) => { status.textContent = msg; status.className = "form-status " + (ok ? "ok" : "err"); };
    form.addEventListener("submit", e => {
        e.preventDefault();
        const f = n => form.elements[n].value.trim();
        if (!f("name") || !f("email") || !f("subject") || !f("message")) return say(t("fEmpty"), false);
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f("email"))) return say(t("fEmail"), false);
        const text = `${f("subject")}\n\n${f("message")}\n\n— ${f("name")} (${f("email")})`;
        say(t("fOk", { name: f("name") }), true);
        window.open(`https://t.me/${TELEGRAM}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
        form.reset();
    });
});
