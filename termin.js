/* Terminanfrage ohne Server (8.12.2026): Tag + Uhrzeit wählen, E-Mail an Michael wird vorausgefüllt. */
(function () {
  var form = document.getElementById("termin"); if (!form) return;
  var de = document.documentElement.lang === "de";
  var MAIL = "reichl.michael11@gmail.com";
  var ZEITEN = ["09:30", "11:00", "13:30", "15:00", "16:30"];
  var T = de ? { tage: ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"], monate: ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"],
      fehltTag: "Bitte Tag und Uhrzeit wählen.", fehltFeld: "Bitte Name und E-Mail angeben.", betreff: "Terminanfrage", ok: "Ihr E-Mail-Programm öffnet sich mit der fertigen Anfrage.",
      text: function (d, z, f) { return "Hallo Michael,\n\nich möchte gerne einen Termin vereinbaren.\n\nTag: " + d + "\nUhrzeit: " + z + " (MEZ)\nName: " + f.name + "\nFirma: " + (f.firma || "-") + "\nE-Mail: " + f.mail + "\n\nViele Grüße\n" + f.name; } }
    : { tage: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], monate: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      fehltTag: "Please choose a day and a time.", fehltFeld: "Please enter your name and email.", betreff: "Appointment request", ok: "Your email program opens with the request filled in.",
      text: function (d, z, f) { return "Hi Michael,\n\nI would like to book a call.\n\nDay: " + d + "\nTime: " + z + " (CET)\nName: " + f.name + "\nCompany: " + (f.firma || "-") + "\nEmail: " + f.mail + "\n\nBest regards\n" + f.name; } };
  var wahl = { tag: null, zeit: null };
  var tageBox = document.getElementById("termin-tage"), zeitBox = document.getElementById("termin-zeiten"), hinweis = document.getElementById("termin-hinweis");
  function knopf(html, wert, box, art) {
    var b = document.createElement("button"); b.type = "button"; b.className = "termin__wahl"; b.innerHTML = html; b.setAttribute("role", "option");
    b.addEventListener("click", function () { [].forEach.call(box.children, function (k) { k.classList.remove("an"); k.setAttribute("aria-selected", "false"); }); b.classList.add("an"); b.setAttribute("aria-selected", "true"); wahl[art] = wert; });
    box.appendChild(b);
  }
  var d = new Date(); d.setHours(12, 0, 0, 0); var n = 0;
  while (n < 10) {
    d.setDate(d.getDate() + 1); var w = d.getDay(); if (w === 0 || w === 6) continue;
    var lang = (de ? T.tage[w] + ", " + d.getDate() + ". " + T.monate[d.getMonth()] : T.tage[w] + ", " + T.monate[d.getMonth()] + " " + d.getDate());
    knopf("<small>" + T.tage[w] + "</small><b>" + d.getDate() + "</b><small>" + T.monate[d.getMonth()] + "</small>", lang, tageBox, "tag"); n++;
  }
  ZEITEN.forEach(function (z) { knopf(z, z, zeitBox, "zeit"); });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = { name: form.name.value.trim(), firma: form.firma.value.trim(), mail: form.mail.value.trim() };
    if (!wahl.tag || !wahl.zeit) { hinweis.textContent = T.fehltTag; hinweis.classList.add("fehler"); return; }
    if (!f.name || !/^\S+@\S+\.\S+$/.test(f.mail)) { hinweis.textContent = T.fehltFeld; hinweis.classList.add("fehler"); return; }
    hinweis.textContent = T.ok; hinweis.classList.remove("fehler");
    location.href = "mailto:" + MAIL + "?subject=" + encodeURIComponent(T.betreff + ": " + wahl.tag + ", " + wahl.zeit) + "&body=" + encodeURIComponent(T.text(wahl.tag, wahl.zeit, f));
  });
})();
