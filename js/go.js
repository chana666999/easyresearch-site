/* Redirect after the page-view beacon, or after about 300 ms.
   The visible link and the noscript refresh remain if this script does not run. */
(function () {
  var link = document.querySelector("main a[href]");
  if (!link) return;
  var dest = link.href;
  var done = false;

  function go() {
    if (done) return;
    done = true;
    location.replace(dest);
  }

  var timer = setTimeout(go, 300);

  if (!window.PerformanceObserver) return;
  try {
    var observer = new PerformanceObserver(function (list) {
      list.getEntries().forEach(function (entry) {
        var name = entry.name || "";
        if (name.indexOf("/_vercel/insights/") !== -1 && name.indexOf("/view") !== -1) {
          clearTimeout(timer);
          go();
        }
      });
    });
    observer.observe({ type: "resource", buffered: true });
  } catch (err) {}
})();
