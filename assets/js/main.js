/* iPortfolio interaction refinements. Original template by BootstrapMade. */
(() => {
  "use strict";
  const header = document.querySelector("#header");
  const toggle = document.querySelector("#menu-toggle");
  const mobile = matchMedia("(max-width: 1199px)");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const links = Array.from(document.querySelectorAll("#navmenu a"));
  const main = document.querySelector("main");

  function menu(open, focusToggle = false) {
    if (focusToggle) toggle.focus();
    header.classList.toggle("header-show", open);
    header.inert = mobile.matches && !open;
    toggle.classList.toggle("bi-list", !open);
    toggle.classList.toggle("bi-x", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  }
  mobile.addEventListener("change", () => menu(false, mobile.matches && header.contains(document.activeElement)));
  menu(false);
  toggle.addEventListener("click", () => {
    const open = !header.classList.contains("header-show");
    menu(open);
    if (open) links[0].focus();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && header.classList.contains("header-show")) menu(false, true);
  });
  document.addEventListener("click", (event) => {
    if (header.classList.contains("header-show") && !header.contains(event.target) && !toggle.contains(event.target))
      menu(false);
  });
  [...links, header.querySelector(".logo")].forEach((link) =>
    link.addEventListener("click", () => {
      if (!mobile.matches) return;
      menu(false);
      if (link.pathname === location.pathname || link.getAttribute("href").startsWith("#")) {
        document.getElementById(link.hash.slice(1))?.focus({ preventScroll: true });
      }
    }),
  );

  const preloader = document.querySelector("#preloader");
  if (!motion.matches && document.readyState !== "complete") {
    preloader.hidden = false;
    const finish = () => {
      preloader.hidden = true;
    };
    window.addEventListener("load", finish, { once: true });
    setTimeout(finish, 900);
  }
  if (window.AOS)
    AOS.init({ duration: 600, easing: "ease-in-out", once: true, mirror: false, disable: () => motion.matches });
  else document.querySelectorAll("[data-aos]").forEach((el) => el.removeAttribute("data-aos"));

  const role = document.querySelector(".typed");
  if (role && window.Typed) {
    const pause = document.querySelector("#pause-typing");
    const strings = role.dataset.typedItems.split(",");
    let typed;
    function syncTyping() {
      typed?.destroy();
      typed = null;
      role.textContent = strings[0];
      pause.hidden = motion.matches;
      pause.setAttribute("aria-pressed", "false");
      pause.firstElementChild.className = "bi bi-pause";
      if (!motion.matches) typed = new Typed(role, { strings, loop: true, typeSpeed: 100, backSpeed: 50, backDelay: 2000 });
    }
    syncTyping();
    motion.addEventListener("change", syncTyping);
    pause.addEventListener("click", () => {
      const stopped = pause.getAttribute("aria-pressed") === "true";
      if (stopped) typed?.start();
      else typed?.stop();
      pause.setAttribute("aria-pressed", String(!stopped));
      pause.firstElementChild.className = stopped ? "bi bi-pause" : "bi bi-play";
    });
  }

  if (window.GLightbox) {
    const lightbox = GLightbox({
      selector: ".glightbox",
      openEffect: motion.matches ? "none" : "zoom",
      closeEffect: motion.matches ? "none" : "zoom",
    });
    let opener;
    document.querySelectorAll(".glightbox").forEach((link) =>
      link.addEventListener(
        "click",
        () => {
          opener = link;
        },
        true,
      ),
    );
    lightbox.on("open", () => {
      const dialog = document.querySelector(".glightbox-container");
      dialog?.setAttribute("role", "dialog");
      dialog?.setAttribute("aria-modal", "true");
      dialog?.setAttribute("aria-label", "Project screenshot");
      dialog?.querySelector(".gclose")?.focus();
    });
    lightbox.on("close", () => opener?.focus({ preventScroll: true }));
  }

  const topLink = document.querySelector("#scroll-top");
  const sections = Array.from(document.querySelectorAll(".index-page main section[id]"));
  let queued = false;
  function updateScroll() {
    queued = false;
    const visible = scrollY > 100;
    topLink.classList.toggle("active", visible);
    topLink.inert = !visible;
    if (!sections.length) return;
    let current = sections[0];
    for (const section of sections) if (section.getBoundingClientRect().top <= 200) current = section;
    if (Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight) current = sections.at(-1);
    for (const link of links) {
      const active = link.hash === "#" + current.id;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  }
  topLink.addEventListener("click", (event) => {
    event.preventDefault();
    main.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: motion.matches ? "instant" : "smooth" });
  });
  updateScroll();
  window.addEventListener(
    "scroll",
    () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(updateScroll);
      }
    },
    { passive: true },
  );

  const form = document.querySelector("#contact-draft");
  if (form) {
    form.hidden = false;
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const value = (id) => form.querySelector(id).value.trim();
      const body = value("#message-field") + "\n\n" + value("#name-field") + "\n" + value("#email-field");
      const url =
        "mailto:murugamadhukeshwaran@gmail.com?subject=" +
        encodeURIComponent(value("#subject-field")) +
        "&body=" +
        encodeURIComponent(body);
      const status = document.querySelector("#draft-status");
      status.textContent = "Continue in your email app. If it does not open, use the email address beside this form.";
      location.href = url;
    });
  }
})();
