/* Sri Radhe Radhe Furniture — page behaviour */
(function () {
  "use strict";

  var siteHeader = document.querySelector(".site-header");
  var menuToggle = document.getElementById("menuToggle");
  var menuClose = document.getElementById("menuClose");
  var mobileMenu = document.getElementById("mobileMenu");
  var mobileBar = document.querySelector(".mobile-bar");
  var form = document.getElementById("enquiryForm");
  var formNote = document.getElementById("formNote");
  var year = document.getElementById("year");

  var WHATSAPP_NUMBER = "919876543210";
  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Header border after scrolling */
  function onScrollHeader() {
    if (!siteHeader) return;
    siteHeader.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  onScrollHeader();
  window.addEventListener("scroll", onScrollHeader, { passive: true });

  /* Footer year */
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- Mobile menu ---------- */
  var lastFocused = null;

  function focusableInMenu() {
    if (!mobileMenu) return [];
    return Array.prototype.slice
      .call(mobileMenu.querySelectorAll("a[href], button:not([disabled])"))
      .filter(function (el) {
        return el.offsetParent !== null;
      });
  }

  function openMenu() {
    if (!mobileMenu) return;
    lastFocused = document.activeElement;
    mobileMenu.classList.add("is-open");
    mobileMenu.setAttribute("aria-hidden", "false");
    menuToggle.setAttribute("aria-expanded", "true");
    document.body.classList.add("menu-open");
    if (menuClose) menuClose.focus();
  }

  function closeMenu() {
    if (!mobileMenu) return;
    mobileMenu.classList.remove("is-open");
    mobileMenu.setAttribute("aria-hidden", "true");
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  if (menuToggle) menuToggle.addEventListener("click", openMenu);
  if (menuClose) menuClose.addEventListener("click", closeMenu);

  if (mobileMenu) {
    mobileMenu.querySelectorAll("a[href]").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });
  }

  document.addEventListener("keydown", function (event) {
    if (!mobileMenu || !mobileMenu.classList.contains("is-open")) return;

    if (event.key === "Escape") {
      closeMenu();
      return;
    }

    if (event.key === "Tab") {
      var items = focusableInMenu();
      if (!items.length) return;
      var first = items[0];
      var last = items[items.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  /* ---------- Reveal on scroll ---------- */
  var revealItems = document.querySelectorAll(".reveal");

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach(function (el) {
      el.classList.add("is-visible");
    });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealItems.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* ---------- Mobile action bar: hide on scroll down ---------- */
  var lastY = window.scrollY;

  window.addEventListener(
    "scroll",
    function () {
      if (!mobileBar) return;

      var y = window.scrollY;
      var goingDown = y > lastY && y > 320;
      var scrollingUp = y < lastY;

      if (document.body.classList.contains("menu-open")) {
        mobileBar.classList.add("is-hidden");
      } else if (goingDown) {
        mobileBar.classList.add("is-hidden");
      } else if (scrollingUp || y < 80) {
        mobileBar.classList.remove("is-hidden");
      }

      lastY = y;
    },
    { passive: true }
  );

  /* ---------- Enquiry form -> WhatsApp ---------- */
  function showFormNote(message, isError) {
    if (!formNote) return;
    formNote.textContent = message;
    formNote.classList.toggle("is-error", Boolean(isError));
  }

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var nameField = form.querySelector("#name");
      var phoneField = form.querySelector("#phone");
      var lookingField = form.querySelector("#looking");
      var messageField = form.querySelector("#message");

      var name = nameField.value.trim();
      var phone = phoneField.value.trim().replace(/[\s-]/g, "");
      var looking = lookingField.value;
      var details = messageField.value.trim();

      if (!name) {
        showFormNote("Please add your name so we know who we are writing to.", true);
        nameField.focus();
        return;
      }

      if (!/^(\+91)?[6-9]\d{9}$/.test(phone)) {
        showFormNote("Please enter a valid 10-digit Indian mobile number.", true);
        phoneField.focus();
        return;
      }

      var lines = [
        "Hello Sri Radhe Radhe Furniture,",
        "I am " + name + ".",
        "I am looking for: " + looking + ".",
      ];

      if (details) lines.push("Details: " + details);
      lines.push("You can reach me on +91 " + phone.replace(/^\+91/, "") + ".");

      var url =
        "https://wa.me/" +
        WHATSAPP_NUMBER +
        "?text=" +
        encodeURIComponent(lines.join("\n"));

      showFormNote("Opening WhatsApp with your message ready to send…", false);
      window.open(url, "_blank", "noopener");
    });
  }
})();
