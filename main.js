/* Progressive enhancement only. The page is complete and readable without
   this file: every disclosure is a native <details> and the closing module
   is static now that the competition has ended.

   Handles: the mobile nav, scroll reveals, the photo duotone focus, the data
   table column highlight, the photo viewer, and the decorative texture. */
(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js");

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------------------------------------------------------- mobile nav */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.hidden = false;
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ------------------------------------------------------- scroll reveals */
  var targets = document.querySelectorAll(".reveal, .wc");
  if (reduced.matches || !("IntersectionObserver" in window)) {
    Array.prototype.forEach.call(targets, function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    Array.prototype.forEach.call(targets, function (el) { io.observe(el); });
  }

  /* ------------------------------------------------ photo duotone on focus */
  /* Hover is handled in CSS. Making each band focusable gives keyboard users
     the same reveal; the alt text carries the content either way. */
  Array.prototype.forEach.call(document.querySelectorAll(".band-frame"), function (el) {
    el.setAttribute("tabindex", "0");
  });

  /* -------------------------------------------------------- session photos */
  var viewer = document.querySelector(".photo-viewer");
  if (viewer && viewer.showModal) {
    var photo = viewer.querySelector("img");
    document.querySelectorAll(".session-photos a").forEach(function (link) {
      link.setAttribute("aria-haspopup", "dialog");
      link.addEventListener("click", function (event) {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        photo.alt = link.querySelector("img").alt;
        photo.src = link.href;
        viewer.showModal();
      });
    });
    viewer.addEventListener("click", function (event) {
      if (event.target === viewer) viewer.close();
    });
  }

  /* ------------------------------------------------ data table: read a column */
  var table = document.getElementById("instrument-table");
  if (table) {
    var hot = function (e) {
      var cell = e.target.closest("[data-c]");
      if (cell) { table.setAttribute("data-hot", cell.getAttribute("data-c")); }
    };
    var cool = function () { table.removeAttribute("data-hot"); };
    table.addEventListener("mouseover", hot);
    table.addEventListener("mouseleave", cool);
    table.addEventListener("focusin", hot);
    table.addEventListener("focusout", cool);
  }

  /* --------------------------------------------------- binary texture fill */
  /* Decorative, aria-hidden, and low contrast: the response alphabet of the
     task rather than generic ones and zeroes. */
  var tex = document.querySelector(".binary-texture");
  if (tex) {
    var tokens = ["0", "1", "0", "1", "NA_GATED", "1", "0", "Ω", "0", "1", "p̂", "1", "0", "0", "1"];
    var out = "";
    for (var i = 0; i < 320; i++) {
      out += tokens[(i * 7 + (i % 13)) % tokens.length] + " ";
    }
    tex.textContent = out;
  }
})();
