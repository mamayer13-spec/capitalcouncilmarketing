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
  var MR28FORM = "M0 70 V10 Q0 0 10 0 H22 Q26 0 28 3.5 L38 21 L48 3.5 Q50 0 54 0 H76 Q100 0 100 22 Q100 39 87 44 L99.5 73 Q102 80 94 80 H84 Q80 80 78.5 76.5 L69 54 H65 V74 Q65 80 59 80 H52 Q46 80 46 74 V62 Q46 57 41 57 H31 Q26 57 26 62 V74 Q26 80 20 80 H10 Q0 80 0 70 Z";
  var LOGOS = [
    { n: "MR²⁸ Blau", potenz: "blau" },
    { n: "MR²⁸ Dunkel", potenz: "dunkel" },
    { n: "Block", bloecke: 0 },
    { n: "Block Kachel", bloecke: 0, kachel: true },
    { n: "MR 28 rund", frei: true },
    { n: "Trichter", g: '<rect x="14" y="15" width="36" height="7" rx="3.5" fill="#fff" opacity=".5"/><rect x="19" y="26" width="26" height="7" rx="3.5" fill="#fff" opacity=".75"/><rect x="24" y="37" width="16" height="7" rx="3.5" fill="#fff"/><circle cx="32" cy="51" r="4" fill="#fff"/>' },
    { n: "Weg", g: '<path d="M19 40c0-10 26-6 26-16" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="4" stroke-linecap="round" stroke-dasharray="0.1 6"/><circle cx="19" cy="46" r="5" fill="none" stroke="#fff" stroke-width="3"/><circle cx="45" cy="19" r="6.5" fill="#fff"/>' },
    { n: "MR", g: '<path d="M13 46V19l11.5 13L36 19v27M36 19h6.5a7.5 7.5 0 0 1 0 15H36M42 34l9 12" fill="none" stroke="#fff" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/>' },
    { n: "Ebenen", g: '<rect x="13" y="22" width="29" height="29" rx="9" fill="#fff" opacity=".35"/><rect x="22" y="13" width="29" height="29" rx="9" fill="#fff"/><path d="M30.5 33.5l12-12M33 21.5h9.5V31" fill="none" style="stroke:var(--c3)" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>' },
    { n: "28", g: '<text x="31" y="43.5" text-anchor="middle" font-family="Inter, sans-serif" font-weight="800" font-size="29" letter-spacing="-2" fill="#fff">28</text>' },
    { n: "Winkel", g: '<path d="M18 48l14-11 14 11" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 38l14-11 14 11" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 28l14-11 14 11" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' }
  ];
  var stand = { s: 2, f: 3, l: 0 };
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
    '.auswahl button svg{width:22px!important;height:20px!important;filter:none!important;box-shadow:none!important}.marke__zeichen{display:block}.marke__zeichen--potenz{width:72px!important;height:42px!important;border-radius:0!important;box-shadow:none!important;background:none!important}.marke__zeichen--bloecke{width:68px!important;height:36px!important;border-radius:0!important;box-shadow:none!important;filter:drop-shadow(0 4px 8px color-mix(in srgb,var(--c2) 30%,transparent))}.marke__zeichen--frei{width:56px!important;height:45px!important;border-radius:0!important;box-shadow:none!important;filter:drop-shadow(0 4px 8px color-mix(in srgb,var(--c2) 30%,transparent))}';
  document.head.appendChild(stil);

  function bloeckeForm() {
    return '<path d="M12 0 Q15 0 17 2.6 L23.5 13.5 Q27 19.5 30.5 13.5 L37 2.6 Q39 0 42 0 H78 Q100 0 100 20 Q100 23.5 97 25.4 L86 32.5 Q81.5 35.5 86 38.5 L97 45.6 Q100 47.5 100 51 Q100 56 95 56 H12 Q0 56 0 44 V12 Q0 0 12 0 Z"/>';
  }
  function bloeckeMaske(id, gap) {
    var cx = 60.5;
    return '<mask id="lb' + id + '"><rect x="-10" y="-10" width="140" height="90" fill="#fff"/><g fill="none" stroke="#000" stroke-width="5.6" stroke-linecap="round" stroke-linejoin="round"><path d="M36 33.5 Q36 27 42.5 27 Q49 27 49 33 Q49 37 45 41 L36.5 48.5 H49.5"/><circle cx="' + cx + '" cy="32.2" r="4.6"/><circle cx="' + cx + '" cy="43" r="6"/></g></mask>';
  }
  function potenz(id, art) {
    var gv = '<linearGradient id="lg' + id + '" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="150" y2="90"><stop offset="0" style="stop-color:var(--c1)"/><stop offset=".5" style="stop-color:var(--c2)"/><stop offset="1" style="stop-color:var(--c3)"/></linearGradient>';
    var mr = art === "blau" ? "url(#lg" + id + ")" : "#23262F";
    var hoch = art === "blau" ? "url(#lg" + id + ")" : "var(--c2)";
    return '<svg class="marke__zeichen marke__zeichen--potenz" viewBox="0 0 150 87" aria-hidden="true"><defs>' + gv + '<clipPath id="lc' + id + '"><rect x="-5" y="0" width="160" height="100"/></clipPath></defs>' +
      '<g fill="none" stroke="' + mr + '" stroke-width="13" clip-path="url(#lc' + id + ')"><path d="M6.5 87 V0"/><path d="M4 -12 L30 62 Q34 72 40 72 Q46 72 50 62 L66 18 Q70 6.5 80 6.5 H88 Q108 6.5 108 26 Q108 45 88 45 H80"/><path d="M80 45 H82 Q92 45 97 54 L111 80"/></g>' +
      '<g fill="none" stroke="' + hoch + '" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"><path d="M119 10.5 Q119 4 125.5 4 Q132 4 132 10 Q132 14 128 18 L119.5 26.5 H132.5"/><circle cx="142.5" cy="9.2" r="4.6"/><circle cx="142.5" cy="20.6" r="5.8"/></g></svg>';
  }
  function logoSvg(i, id) {
    var L = LOGOS[i];
    if (L.potenz) return potenz(id, L.potenz);
    if (L.bloecke !== undefined) {
      var gv = '<linearGradient id="lg' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--c1)"/><stop offset=".5" style="stop-color:var(--c2)"/><stop offset="1" style="stop-color:var(--c3)"/></linearGradient>';
      var w = 100 + L.bloecke;
      if (L.kachel) return '<svg class="marke__zeichen" viewBox="0 0 64 64" width="34" height="34" aria-hidden="true"><defs>' + gv + bloeckeMaske(id, L.bloecke) + '</defs><rect width="64" height="64" rx="18" fill="url(#lg' + id + ')"/><g transform="translate(9 19.1) scale(.46)"><g fill="#fff" mask="url(#lb' + id + ')">' + bloeckeForm(L.bloecke) + '</g></g></svg>';
      return '<svg class="marke__zeichen marke__zeichen--bloecke" viewBox="0 0 ' + w + ' 56" aria-hidden="true"><defs>' + gv + bloeckeMaske(id, L.bloecke) + '</defs><g fill="url(#lg' + id + ')" mask="url(#lb' + id + ')">' + bloeckeForm(L.bloecke) + '</g></svg>';
    }
    var maske = '<mask id="lm' + id + '"><rect x="-10" y="-10" width="130" height="110" fill="#fff"/><text x="47" y="49" text-anchor="middle" font-family="Inter, sans-serif" font-weight="800" font-size="27" letter-spacing="-1.4" fill="#000">28</text></mask>';
    var verlauf = '<linearGradient id="lg' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--c1)"/><stop offset=".5" style="stop-color:var(--c2)"/><stop offset="1" style="stop-color:var(--c3)"/></linearGradient>';
    if (L.frei) return '<svg class="marke__zeichen marke__zeichen--frei" viewBox="0 0 100 80" width="43" height="34" aria-hidden="true"><defs>' + maske + verlauf + '</defs><path d="' + MR28FORM + '" fill="url(#lg' + id + ')" mask="url(#lm' + id + ')"/></svg>';
    if (L.kachel) return '<svg class="marke__zeichen" viewBox="0 0 64 64" width="34" height="34" aria-hidden="true"><defs>' + maske + verlauf + '</defs><rect width="64" height="64" rx="18" fill="url(#lg' + id + ')"/><g transform="translate(11 15.2) scale(.42)"><path d="' + MR28FORM + '" fill="#fff" mask="url(#lm' + id + ')"/></g></svg>';
    return '<svg class="marke__zeichen" viewBox="0 0 64 64" width="34" height="34" aria-hidden="true"><defs><linearGradient id="lg' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--c1)"/><stop offset=".5" style="stop-color:var(--c2)"/><stop offset="1" style="stop-color:var(--c3)"/></linearGradient><linearGradient id="lh' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient><filter id="ls' + id + '" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="1.5" stdDeviation="1.4" flood-color="#06123a" flood-opacity=".35"/></filter></defs><rect width="64" height="64" rx="18" fill="url(#lg' + id + ')"/><rect width="64" height="64" rx="18" fill="url(#lh' + id + ')"/><rect x=".75" y=".75" width="62.5" height="62.5" rx="17.3" fill="none" stroke="#fff" stroke-opacity=".2" stroke-width="1.2"/><g filter="url(#ls' + id + ')">' + LOGOS[i].g + '</g></svg>';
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
  window.MR28 = { LOGOS: LOGOS, logoSvg: logoSvg };
  document.body.appendChild(leiste);
  anwenden();
})();
