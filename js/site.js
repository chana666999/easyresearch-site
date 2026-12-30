/* English contact destination. Change "upwork" to "email" to use the mailto fallback.
   Change it back to "upwork" to restore the Upwork profile. Thai LINE buttons are not affected. */
var ER_EN_CONTACT = "upwork";
var ER_EN_CONTACT_URLS = {
  upwork: "https://www.upwork.com/freelancers/~0128673c5bd2d91654",
  email: "mailto:chanayus.kumsom@gmail.com?subject=Free%203-point%20check"
};

(function () {
  if (ER_EN_CONTACT !== "email") return;
  var emailHref = ER_EN_CONTACT_URLS.email;
  document.querySelectorAll('a[data-cta="upwork"]').forEach(function (link) {
    link.setAttribute("href", emailHref);
    link.removeAttribute("target");
    link.removeAttribute("rel");
    link.setAttribute("data-cta", "email");
    var label = (link.textContent || "").trim();
    if (label === "Upwork" || /upwork/i.test(label)) {
      link.textContent = "Email me";
    }
  });
})();

(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".site-nav");
  if (!toggle || !nav) return;

  function setOpen(open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  }

  toggle.addEventListener("click", function () {
    setOpen(!nav.classList.contains("is-open"));
  });

  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      setOpen(false);
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") setOpen(false);
  });
})();

(function () {
  if (!("serviceWorker" in navigator)) return;
  var parts = location.pathname.replace(/\/+$/, "").split("/").filter(Boolean);
  var depth = 0;
  if (parts[0] === "th") depth += 1;
  if (parts.indexOf("articles") !== -1) depth += 1;
  var prefix = depth === 0 ? "./" : depth === 1 ? "../" : "../../";
  navigator.serviceWorker.register(prefix + "sw.js");
})();

(function () {
  document.addEventListener("click", function (event) {
    var target = event.target.closest("[data-cta]");
    if (!target) return;
    document.dispatchEvent(new CustomEvent("er:cta", {
      detail: {
        cta: target.getAttribute("data-cta"),
        place: target.getAttribute("data-cta-place") || "",
        href: target.getAttribute("href") || ""
      }
    }));
  });
})();
