/* Redirect after a short delay so the page can render.
   The visible link and the noscript refresh remain if this script does not run. */
(function () {
  var link = document.querySelector("main a[href]");
  if (!link) return;
  setTimeout(function () {
    location.replace(link.href);
  }, 300);
})();
