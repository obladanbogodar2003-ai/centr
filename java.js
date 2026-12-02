document.addEventListener("DOMContentLoaded", () => {
    const burger = document.querySelector(".burger");
    const nav = document.querySelector(".nav");
    const links = document.querySelectorAll(".nav__link");

    /* ---------- Бургер-меню ---------- */
    function setMenu(open) {
        nav.classList.toggle("nav--open", open);
        burger.classList.toggle("burger--open", open);
        burger.setAttribute("aria-expanded", String(open));
    }

    burger.addEventListener("click", () => {
        setMenu(!nav.classList.contains("nav--open"));
    });

    // закрити меню після кліку по пункту
    links.forEach((link) => link.addEventListener("click", () => setMenu(false)));

    // закрити по Escape
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") setMenu(false);
    });

    // якщо розтягнули вікно до планшета/ПК — скинути стан меню
    window.addEventListener("resize", () => {
        if (window.innerWidth > 768) setMenu(false);
    });

    /* ---------- Підсвітка активного пункту при скролі ---------- */
    const sections = Array.from(links)
        .map((link) => ({ link, el: document.querySelector(link.getAttribute("href")) }))
        .filter((item) => item.el);

    function updateActive() {
        const offset = 140;
        let current = sections[0];

        sections.forEach((item) => {
            if (item.el.getBoundingClientRect().top <= offset) current = item;
        });

        // внизу сторінки завжди активні «Контакти»
        if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 4) {
            current = sections[sections.length - 1];
        }

        links.forEach((l) => l.classList.remove("nav__link--active"));
        current.link.classList.add("nav__link--active");
    }

    window.addEventListener("scroll", updateActive, { passive: true });
    updateActive();
});