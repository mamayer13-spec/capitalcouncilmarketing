/* Auswahl-Leiste für Manuel (8.12.2026): Schrift, Farbe, Logo live umschalten.
   Nur zum Aussuchen. Vor dem Livegang die Zeile <script src="auswahl.js"> aus index.html entfernen. */
(function () {
  var SCHRIFTEN = [
    { n: "Archivo", css: '"Archivo", sans-serif', ls: "-0.036em" },
    { n: "Archivo schmal", css: '"Archivo", sans-serif', ls: "-0.02em", stretch: "86%" },
    { n: "Inter", css: '"Inter", sans-serif', ls: "-0.045em" },
    { n: "Barlow", css: '"BarlowAuswahl", sans-serif', ls: "-0.015em", w: 700 },
    { n: "SF Pro (nur Mac)", css: '-apple-system, "SF Pro Display", sans-serif', ls: "-0.035em" },
    { n: "Helvetica Neue (nur Mac)", css: '"Helvetica Neue", sans-serif', ls: "-0.04em" },
    { n: "Avenir Next (nur Mac)", css: '"Avenir Next", sans-serif', ls: "-0.03em", w: 700 },
    { n: "Futura (nur Mac)", css: 'Futura, sans-serif', ls: "-0.02em", w: 700 }
  ];
  var FARBEN = [
    { n: "Royal-Blau", c: ["#4C8DFF", "#1F63F0", "#1648D8", "#38BDF8"] },
    { n: "Kundenmaschine-Blau", c: ["#3F7FE0", "#1B5FCC", "#144A9E", "#2BA8F0"] },
    { n: "Himmelblau", c: ["#6CBBFF", "#2B8CF0", "#1A6FD0", "#5BD0FA"] },
    { n: "Navy", c: ["#3B5BDB", "#1E3A8A", "#172C6B", "#60A5FA"] },
    { n: "Indigo", c: ["#8B8BFF", "#4F46E5", "#3730A3", "#818CF8"] },
    { n: "Petrol", c: ["#2BB3C9", "#0E7490", "#0B5566", "#22D3EE"] }
  ];
  var LOGOS = [
    { n: "Treppe", g: '<path d="M14 46h10v-9h10v-9h10v-9h6" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="50" cy="19" r="5" fill="#fff"/>' },
    { n: "Balken", g: '<rect x="14" y="36" width="9" height="14" rx="3" fill="#fff" opacity=".55"/><rect x="27.5" y="26" width="9" height="24" rx="3" fill="#fff" opacity=".8"/><rect x="41" y="14" width="9" height="36" rx="3" fill="#fff"/>' },
    { n: "M", g: '<path d="M15 46V20l17 17 17-17v26" fill="none" stroke="#fff" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>' },
    { n: "Ring", g: '<circle cx="32" cy="32" r="17" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="5"/><path d="M32 15a17 17 0 0 1 17 17" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="32" cy="32" r="6" fill="#fff"/>' },
    { n: "28", g: '<text x="32" y="43" text-anchor="middle" font-family="Archivo, sans-serif" font-weight="800" font-size="30" letter-spacing="-1.5" fill="#fff">28</text>' },
    { n: "Pfeil", g: '<path d="M18 46L46 18M26 18h20v20" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' }
  ];
  var stand = { s: 0, f: 0, l: 0 };
  try { var h = location.hash.match(/s(\d+)f(\d+)l(\d+)/); if (h) stand = { s: +h[1], f: +h[2], l: +h[3] }; } catch (e) {}

  var stil = document.createElement("style");
  stil.textContent =
    '@font-face{font-family:"BarlowAuswahl";src:url("assets/fonts/auswahl/barlow-700.woff2");font-weight:700}' +
    '.auswahl{position:fixed;right:20px;bottom:20px;z-index:99;width:300px;max-height:80vh;overflow:auto;background:#fff;border-radius:20px;padding:16px 18px;font:14px/1.4 Inter,sans-serif;color:#23262F;box-shadow:0 20px 60px rgba(10,20,50,.25);border:1px solid #E8ECF2}' +
    '.auswahl h4{margin:14px 0 8px;font-size:13px;color:#6B7280;font-weight:600}.auswahl h4:first-of-type{margin-top:4px}' +
    '.auswahl__knoepfe{display:flex;flex-wrap:wrap;gap:6px}.auswahl button{font:inherit;font-size:13px;border:1px solid #E3E9F1;background:#F6F8FB;border-radius:10px;padding:6px 10px;cursor:pointer;display:flex;align-items:center;gap:6px}' +
    '.auswahl button.an{background:#23262F;color:#fff;border-color:#23262F}.auswahl i{display:inline-block;width:14px;height:14px;border-radius:50%}' +
    '.auswahl__kopf{display:flex;justify-content:space-between;align-items:center;font-weight:700}.auswahl__zu{border:0!important;background:none!important;font-size:18px!important}' +
    '.auswahl--klein{width:auto}.auswahl--klein .auswahl__rumpf{display:none}.auswahl__stand{margin-top:12px;font-size:12px;color:#6B7280}' +
    '.marke__zeichen{display:block}';
  document.head.appendChild(stil);

  function logoSvg(i, id) {
    return '<svg class="marke__zeichen" viewBox="0 0 64 64" width="34" height="34" aria-hidden="true"><defs><linearGradient id="lg' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--c1)"/><stop offset=".5" style="stop-color:var(--c2)"/><stop offset="1" style="stop-color:var(--c3)"/></linearGradient><linearGradient id="lh' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><rect width="64" height="64" rx="18" fill="url(#lg' + id + ')"/><rect width="64" height="64" rx="18" fill="url(#lh' + id + ')"/>' + LOGOS[i].g + '</svg>';
  }
  function anwenden() {
    var r = document.documentElement.style, sch = SCHRIFTEN[stand.s], fa = FARBEN[stand.f];
    r.setProperty("--kopfschrift", sch.css);
    fa.c.forEach(function (c, i) { r.setProperty("--c" + (i + 1), c); });
    var css = document.getElementById("auswahl-schrift") || document.head.appendChild(Object.assign(document.createElement("style"), { id: "auswahl-schrift" }));
    css.textContent = "h1,h2,.hero h1,.karte>h3,.projekt h3,.schritte h3,.marke__wort{font-family:var(--kopfschrift)!important;letter-spacing:" + sch.ls + "!important;font-stretch:" + (sch.stretch || "100%") + "!important" + (sch.w ? ";font-weight:" + sch.w + "!important" : "") + "}";
    var alt = document.querySelector(".marke .marke__zeichen");
    if (alt) alt.outerHTML = logoSvg(stand.l, "k");
    history.replaceState(null, "", "#s" + stand.s + "f" + stand.f + "l" + stand.l);
    zeichnen();
  }
  var leiste = document.createElement("aside");
  leiste.className = "auswahl";
  function gruppe(titel, liste, key, extra) {
    return "<h4>" + titel + "</h4><div class='auswahl__knoepfe'>" + liste.map(function (x, i) {
      return "<button data-k='" + key + "' data-i='" + i + "' class='" + (stand[key] === i ? "an" : "") + "'>" + (extra ? extra(x, i) : "") + x.n + "</button>";
    }).join("") + "</div>";
  }
  function zeichnen() {
    var klein = leiste.classList.contains("auswahl--klein");
    leiste.innerHTML = "<div class='auswahl__kopf'>Auswahl<button class='auswahl__zu' data-zu>" + (klein ? "+" : "–") + "</button></div><div class='auswahl__rumpf'>" +
      gruppe("Schrift (Überschriften)", SCHRIFTEN, "s") +
      gruppe("Farbe", FARBEN, "f", function (x) { return "<i style='background:linear-gradient(135deg," + x.c[0] + "," + x.c[2] + ")'></i>"; }) +
      gruppe("Logo", LOGOS, "l", function (x, i) { return "<span style='width:20px;height:20px;display:inline-block'>" + logoSvg(i, "b" + i).replace('class="marke__zeichen" viewBox="0 0 64 64" width="34" height="34"', 'viewBox="0 0 64 64" width="20" height="20" style="border-radius:6px"') + "</span>"; }) +
      "<div class='auswahl__stand'>Gewählt: " + SCHRIFTEN[stand.s].n + " · " + FARBEN[stand.f].n + " · Logo " + LOGOS[stand.l].n + "</div></div>";
  }
  leiste.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b.hasAttribute("data-zu")) { leiste.classList.toggle("auswahl--klein"); zeichnen(); return; }
    stand[b.dataset.k] = +b.dataset.i; anwenden();
  });
  document.body.appendChild(leiste);
  anwenden();
})();
