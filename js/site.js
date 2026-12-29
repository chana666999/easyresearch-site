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
