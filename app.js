/* app.js — EV-CLEAR site interactions */

(function () {
  "use strict";

  /* ──────────────────────────────────────────────
     Dark / Light Mode Toggle
     ────────────────────────────────────────────── */
  var toggle = document.querySelector("[data-theme-toggle]");
  var root = document.documentElement;
  var theme = window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";

  root.setAttribute("data-theme", theme);
  updateToggleIcon();

  if (toggle) {
    toggle.addEventListener("click", function () {
      theme = theme === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", theme);
      toggle.setAttribute(
        "aria-label",
        "Switch to " + (theme === "dark" ? "light" : "dark") + " mode"
      );
      updateToggleIcon();
    });
  }

  function updateToggleIcon() {
    if (!toggle) return;
    var svg = toggle.querySelector("svg");
    if (!svg) return;
    svg.innerHTML =
      theme === "dark"
        ? '<circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>'
        : '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
  }

  /* ──────────────────────────────────────────────
     Header scroll shadow
     ────────────────────────────────────────────── */
  var header = document.getElementById("header");
  var lastScroll = 0;

  function onScroll() {
    var currentScroll = window.scrollY;

    if (header) {
      if (currentScroll > 10) {
        header.classList.add("header--scrolled");
      } else {
        header.classList.remove("header--scrolled");
      }
    }

    lastScroll = currentScroll;
  }

  window.addEventListener("scroll", onScroll, { passive: true });

  /* ──────────────────────────────────────────────
     Active nav link tracking
     ────────────────────────────────────────────── */
  var navLinks = document.querySelectorAll(".nav-link");
  var sections = [];

  navLinks.forEach(function (link) {
    var href = link.getAttribute("href");
    if (href && href.startsWith("#")) {
      var section = document.querySelector(href);
      if (section) {
        sections.push({ el: section, link: link });
      }
    }
  });

  function updateActiveNav() {
    var scrollPos = window.scrollY + 120;

    for (var i = sections.length - 1; i >= 0; i--) {
      if (sections[i].el.offsetTop <= scrollPos) {
        navLinks.forEach(function (l) {
          l.classList.remove("active");
        });
        sections[i].link.classList.add("active");
        return;
      }
    }
    navLinks.forEach(function (l) {
      l.classList.remove("active");
    });
  }

  window.addEventListener("scroll", updateActiveNav, { passive: true });

  /* ──────────────────────────────────────────────
     Mobile menu
     ────────────────────────────────────────────── */
  var menuToggle = document.getElementById("menu-toggle");
  var mobileNav = document.getElementById("mobile-nav");
  var isMenuOpen = false;

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", function () {
      isMenuOpen = !isMenuOpen;
      mobileNav.classList.toggle("open", isMenuOpen);
      mobileNav.setAttribute("aria-hidden", String(!isMenuOpen));
      menuToggle.setAttribute("aria-expanded", String(isMenuOpen));
      menuToggle.querySelector("svg").innerHTML = isMenuOpen
        ? '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>'
        : '<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>';
    });

    /* Close mobile nav on link click */
    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        isMenuOpen = false;
        mobileNav.classList.remove("open");
        mobileNav.setAttribute("aria-hidden", "true");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.querySelector("svg").innerHTML =
          '<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>';
      });
    });
  }

  /* ──────────────────────────────────────────────
     Scroll reveal fallback (IntersectionObserver)
     for browsers without scroll-driven animations
     ────────────────────────────────────────────── */
  if (!CSS.supports || !CSS.supports("animation-timeline: scroll()")) {
    var observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -40px 0px",
    };

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    document.querySelectorAll(".fade-in").forEach(function (el) {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1)";
      observer.observe(el);
    });
  }
})();
