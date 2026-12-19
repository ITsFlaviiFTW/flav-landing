/* flavstudios.dev — small enhancements. The page works without this file. */
(function () {
  "use strict";

  /* ---------------------------------------------------------------
     Role links: flavstudios.dev/?role=sysadmin (etc.) swaps the
     headline and reorders the skill cards to match the job.
     Mirrors the tailored résumé versions.
  --------------------------------------------------------------- */
  var ROLES = {
    sysadmin: {
      tagline: "I support the servers, networks, and Windows endpoints a business runs on.",
      order: ["network", "identity", "endpoint", "security", "support", "dev"]
    },
    m365: {
      tagline: "I administer Microsoft 365 access, Intune devices, and Active Directory accounts.",
      order: ["identity", "endpoint", "security", "support", "network", "dev"]
    },
    itops: {
      tagline: "I take incidents and service requests from first triage to resolution.",
      order: ["support", "endpoint", "identity", "network", "security", "dev"]
    },
    desktop: {
      tagline: "I image, deploy, and support the Windows endpoints people rely on every day.",
      order: ["support", "endpoint", "identity", "security", "network", "dev"]
    },
    identity: {
      tagline: "I manage identity, access, and devices across Active Directory, Microsoft 365, and Intune.",
      order: ["identity", "security", "endpoint", "dev", "support", "network"]
    },
    security: {
      tagline: "I help harden endpoints and close vulnerabilities, with Defender for Endpoint, BitLocker, and admin-rights audits.",
      order: ["security", "endpoint", "identity", "network", "support", "dev"]
    }
  };
  var ALIASES = {
    sysadmin: "sysadmin", systems: "sysadmin", admin: "sysadmin", infrastructure: "sysadmin",
    m365: "m365", microsoft365: "m365", o365: "m365", intune: "m365",
    itops: "itops", ops: "itops", servicedesk: "itops", incident: "itops",
    desktop: "desktop", support: "desktop", helpdesk: "desktop", endpoint: "desktop", client: "desktop",
    identity: "identity", iam: "identity", access: "identity",
    security: "security", cyber: "security", secops: "security"
  };

  try {
    var params = new URLSearchParams(window.location.search);
    var key = (params.get("role") || params.get("for") || "").toLowerCase().replace(/[^a-z0-9]/g, "");
    var role = ROLES[ALIASES[key]];
    if (role) {
      var tagline = document.getElementById("tagline");
      if (tagline) tagline.textContent = role.tagline;
      var grid = document.getElementById("skills-grid");
      if (grid) {
        role.order.forEach(function (name) {
          var card = grid.querySelector('[data-skill="' + name + '"]');
          if (card) grid.appendChild(card);
        });
      }
    }
  } catch (e) { /* older browsers: keep the default content */ }

  /* ---------- Theme toggle ---------- */
  var root = document.documentElement;
  var toggle = document.getElementById("theme-toggle");
  var media = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  function currentTheme() {
    return root.dataset.theme || (media && media.matches ? "dark" : "light");
  }
  function labelToggle() {
    if (toggle) toggle.setAttribute("aria-label", currentTheme() === "dark" ? "Switch to light mode" : "Switch to dark mode");
  }
  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try { localStorage.setItem("theme", next); } catch (e) {}
      labelToggle();
    });
    labelToggle();
  }

  /* ---------- Header border on scroll ---------- */
  var header = document.getElementById("site-header");
  function onScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Reveal on scroll ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el, i) {
      el.style.transitionDelay = (i % 3) * 60 + "ms";
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Active nav link ---------- */
  var links = {};
  document.querySelectorAll(".nav-links a").forEach(function (a) {
    links[a.getAttribute("href").slice(1)] = a;
  });
  if ("IntersectionObserver" in window) {
    var navIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var link = links[entry.target.id];
        if (!link) return;
        if (entry.isIntersecting) {
          Object.keys(links).forEach(function (k) { links[k].classList.remove("active"); });
          link.classList.add("active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(links).forEach(function (id) {
      var section = document.getElementById(id);
      if (section) navIo.observe(section);
    });
  }

  /* ---------- Footer year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
