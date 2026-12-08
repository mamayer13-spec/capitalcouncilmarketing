/* Ruhige Einblend-Animationen (8.12.2026). Ohne JS bleibt alles sichtbar. */
(function () {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var root = document.documentElement;
  root.classList.add("bewegt");
  var ziele = document.querySelectorAll(".abschnitt h2, .abschnitt .leise, .karte, .projekt, .tafel h2, .schritte li, .fakten, #about .zwei > div, .station");
  ziele.forEach(function (el) {
    el.classList.add("auftauchen");
    var geschwister = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
    el.style.setProperty("--verz", Math.min(geschwister, 5) * 90 + "ms");
  });
  if (!("IntersectionObserver" in window)) { ziele.forEach(function (el) { el.classList.add("da"); }); return; }
  var gerufen = false;
  var io = new IntersectionObserver(function (eintraege) {
    gerufen = true;
    eintraege.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("da"); io.unobserve(e.target); }
    });
  }, { rootMargin: "0px 0px -12% 0px", threshold: 0.12 });
  ziele.forEach(function (el) { io.observe(el); });
  var weg = document.querySelector(".roadmap");
  // Sicherung: meldet sich der Beobachter nicht (manche eingebetteten Ansichten), alles zeigen
  setTimeout(function () { if (!gerufen) { ziele.forEach(function (el) { el.classList.add("da"); }); if (weg) weg.classList.add("da"); } }, 1500);
  if (weg) new IntersectionObserver(function (e, o) { if (e[0].isIntersecting) { weg.classList.add("da"); o.disconnect(); } }, { threshold: 0.25 }).observe(weg);
})();
