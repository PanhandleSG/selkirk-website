/* Selkirk Bin Solutions — script.js
   1) Mobile menu toggle
   2) Close mobile menu on link click
   3) Netlify form: AJAX submit -> friendly inline success message
   4) Auto-update footer year
*/
(function () {
  "use strict";

  /* ---------- Mobile menu ---------- */
  var toggle = document.getElementById("menuToggle");
  var menu = document.getElementById("mobileMenu");

  function setMenu(open) {
    if (!toggle || !menu) return;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.hidden = !open;
  }

  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      setMenu(menu.hidden);
    });
    // Close when a menu link is tapped
    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { setMenu(false); });
    });
    // Close on Escape
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !menu.hidden) { setMenu(false); toggle.focus(); }
    });
  }

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Quote form: AJAX submit to Netlify ---------- */
  var form = document.getElementById("quoteForm");
  var success = document.getElementById("formSuccess");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = "Sending…"; }

      var data = new FormData(form);
      var body = new URLSearchParams(data).toString();

      fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body
      })
        .then(function (res) {
          if (!res.ok) throw new Error("Network response was not ok");
          showSuccess();
        })
        .catch(function () {
          // Fallback: do a normal submit so the lead is never lost
          form.submit();
        });
    });
  }

  function showSuccess() {
    if (!form) return;
    // Hide the inputs, show the success panel
    Array.prototype.forEach.call(form.elements, function (el) {
      if (el.type !== "hidden") el.style.display = "none";
    });
    var fineprint = form.querySelector(".form-fineprint");
    if (fineprint) fineprint.style.display = "none";
    if (success) {
      success.hidden = false;
      success.scrollIntoView({ behavior: "smooth", block: "center" });
      success.focus && success.setAttribute("tabindex", "-1");
    }
  }
})();
