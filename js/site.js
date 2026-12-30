/* English contact destination. Set ER_EN_CONTACT to "fiverr", "upwork", or "email".
   HTML is written for the active "fiverr" destination so the site still works with JavaScript off.
   Thai LINE buttons are not affected. */
var ER_EN_CONTACT = "fiverr";
var ER_EN_CONTACT_URLS = {
  fiverr: "https://www.fiverr.com/chanakumsom/analyze-healthcare-quality-improvement-and-organizational-survey-data",
  upwork: "https://www.upwork.com/freelancers/~0128673c5bd2d91654",
  email: "mailto:chanayus.kumsom@gmail.com?subject=Free%203-point%20check"
};
var ER_EN_CONTACT_LABELS = {
  fiverr: "Order on Fiverr",
  email: "Email me"
};

(function () {
  if (document.documentElement.lang !== "en") return;
  var mode = ER_EN_CONTACT;
  if (mode !== "fiverr" && mode !== "upwork" && mode !== "email") return;
  var href = ER_EN_CONTACT_URLS[mode];
  document.querySelectorAll('a[data-cta="upwork"], a[data-cta="fiverr"], a[data-cta="email"]').forEach(function (link) {
    if (!link.hasAttribute("data-cta-upwork-label")) {
      link.setAttribute("data-cta-upwork-label", (link.textContent || "").trim());
    }
    link.setAttribute("href", href);
    link.setAttribute("data-cta", mode);
    if (mode === "email") {
      link.removeAttribute("target");
      link.removeAttribute("rel");
      link.textContent = ER_EN_CONTACT_LABELS.email;
      return;
    }
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener");
    if (mode === "fiverr") {
      link.textContent = ER_EN_CONTACT_LABELS.fiverr;
    } else {
      link.textContent = link.getAttribute("data-cta-upwork-label") || "Hire me on Upwork";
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
