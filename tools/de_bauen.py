#!/usr/bin/env python3
"""Baut die deutschen Seiten unter de/ aus den englischen (8.12.2026).
Nach jeder Textänderung an index.html hier die Übersetzung ergänzen und neu laufen lassen:
  python3 tools/de_bauen.py
Bricht ab, wenn ein englischer Text nicht mehr gefunden wird."""
import os, sys
os.chdir(os.path.join(os.path.dirname(__file__), '..'))

START = [
 ('<html lang="en">', '<html lang="de">'),
 ('<title>MR 28 Growth LLC | B2B sales and marketing</title>', '<title>MR 28 Growth LLC | B2B-Vertrieb und Marketing</title>'),
 ('content="MR 28 Growth LLC is a B2B sales and marketing agency. We run paid advertising and book qualified sales meetings for our clients."', 'content="MR 28 Growth LLC ist eine B2B-Agentur für Vertrieb und Marketing. Wir schalten bezahlte Werbung und vereinbaren qualifizierte Verkaufstermine für unsere Kunden."'),
 ('>Services</a>', '>Leistungen</a>'), ('>Work</a>', '>Projekte</a>'), ('>Approach</a>', '>Ablauf</a>'), ('>About</a>', '>Über uns</a>'),
 ('Media buying · Meeting setting</p>', 'Media Buying · Terminvereinbarung</p>'),
 ('<h1>From the first ad ', '<h1>Von der ersten Anzeige '),
 ('<span class="blau">to the signed deal.</span>', '<span class="blau">bis zum Abschluss.</span>'),
 ('<p class="hero__lead">MR 28 Growth LLC is a B2B sales and marketing agency. We run paid advertising and book qualified sales meetings for our clients.</p>',
  '<p class="hero__lead">MR 28 Growth LLC ist eine B2B-Agentur für Vertrieb und Marketing. Wir schalten bezahlte Werbung und vereinbaren qualifizierte Verkaufstermine für unsere Kunden.</p>'),
 ('>How we work</a>', '>So arbeiten wir</a>'),
 ('aria-label="From paid ads to qualified leads, booked meetings and closed deals"', 'aria-label="Von bezahlten Anzeigen zu qualifizierten Leads, gebuchten Terminen und Abschlüssen"'),
 ('<b>Paid ads</b><span>Meta campaigns</span>', '<b>Bezahlte Anzeigen</b><span>Meta-Kampagnen</span>'),
 ('<b>Qualified leads</b>', '<b>Qualifizierte Leads</b>'),
 ('<b>Booked meetings</b>', '<b>Gebuchte Termine</b>'),
 ("<b>Closed deals</b><span>by the client's closers</span>", '<b>Abschlüsse</b><span>durch die Closer des Kunden</span>'),
 ('<h2>Services</h2>', '<h2>Leistungen</h2>'),
 ('<em>Sponsored</em>', '<em>Gesponsert</em>'), ('<b>Learn more</b>', '<b>Mehr dazu</b>'),
 ('Hook &amp; caption<b', 'Hook &amp; Text<b'), ('Multi-format creative</div>', 'Creatives in allen Formaten</div>'),
 ('<h3>Paid advertising &amp; media buying</h3>', '<h3>Bezahlte Werbung &amp; Media Buying</h3>'),
 ('<p>Planning, producing and running paid social campaigns that bring in leads.</p>', '<p>Planung, Produktion und Betreuung bezahlter Social-Media-Kampagnen, die Leads bringen.</p>'),
 ('<li>Meta ad strategy and media buying</li>', '<li>Meta-Werbestrategie und Media Buying</li>'),
 ('<li>Ad scripts, hooks and captions</li>', '<li>Werbeskripte, Hooks und Texte</li>'),
 ('<li>Creative direction for multi-format ads</li>', '<li>Kreative Leitung für Anzeigen in allen Formaten</li>'),
 ('<b>Sales calls</b>', '<b>Verkaufsgespräche</b>'),
 ('<span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span>', '<span>Mo</span><span>Di</span><span>Mi</span><span>Do</span><span>Fr</span>'),
 ('<b>Sales call booked</b><em>Video call</em>', '<b>Termin gebucht</b><em>Videocall</em>'),
 ('Lead contacted<b', 'Lead kontaktiert<b'), ('Lead qualified<b', 'Lead qualifiziert<b'),
 ('<h3>Meeting setting</h3>', '<h3>Terminvereinbarung</h3>'),
 ("<p>Contacting and qualifying leads, then booking sales calls for the client's closers.</p>", '<p>Wir kontaktieren und qualifizieren Leads und buchen Verkaufsgespräche für die Closer des Kunden.</p>'),
 ('<li>Outreach by phone and message</li>', '<li>Kontakt per Telefon und Nachricht</li>'),
 ('<li>Lead qualification</li>', '<li>Qualifizierung der Leads</li>'),
 ('<li>Booking and preparing sales calls</li>', '<li>Verkaufsgespräche buchen und vorbereiten</li>'),
 ('<h2>Selected work</h2>', '<h2>Ausgewählte Projekte</h2>'),
 ('<p class="leise">Client names are kept confidential and are available on request.</p>', '<p class="leise">Kundennamen behandeln wir vertraulich und nennen sie auf Anfrage.</p>'),
 ('<li>DACH</li><li>Paid advertising</li>', '<li>DACH</li><li>Bezahlte Werbung</li>'),
 ('<h3>Online education brand</h3>', '<h3>Marke für Online-Weiterbildung</h3>'),
 ('<p class="meta">German-speaking market (DACH) · Paid advertising</p>', '<p class="meta">Deutschsprachiger Markt (DACH) · Bezahlte Werbung</p>'),
 ("<p>Multi-format Meta ad production for the brand's online course: ad scripts, hooks, captions and creative direction, written in the founder's own voice for an audience in Germany, Austria and Switzerland.</p>",
  '<p>Produktion von Meta-Anzeigen in allen Formaten für den Onlinekurs der Marke: Werbeskripte, Hooks, Texte und kreative Leitung, geschrieben in der Sprache des Gründers für ein Publikum in Deutschland, Österreich und der Schweiz.</p>'),
 ('<li>Dubai, UAE</li><li>Meeting setting</li>', '<li>Dubai, VAE</li><li>Terminvereinbarung</li>'),
 ('<h3>Online education company</h3>', '<h3>Unternehmen für Online-Weiterbildung</h3>'),
 ('<p class="meta">Dubai, UAE · Meeting setting · Since October 2026</p>', '<p class="meta">Dubai, VAE · Terminvereinbarung · Seit Oktober 2026</p>'),
 ('<p>Ongoing sales partnership: contacting and qualifying prospects and booking sales calls, invoiced as commission.</p>', '<p>Laufende Vertriebspartnerschaft: Interessenten kontaktieren und qualifizieren und Verkaufsgespräche buchen, abgerechnet auf Provision.</p>'),
 ('<h2>How we work</h2>', '<h2>So arbeiten wir</h2>'),
 ('<h3>Direct outreach</h3><p>New clients come through direct outreach and referrals.</p>', '<h3>Direkte Ansprache</h3><p>Neue Kunden kommen über direkte Ansprache und Empfehlungen.</p>'),
 ('<h3>Call</h3><p>Scope and terms are agreed on a phone or video call.</p>', '<h3>Gespräch</h3><p>Umfang und Konditionen vereinbaren wir am Telefon oder im Videocall.</p>'),
 ('<h3>Delivery</h3><p>Campaigns and outreach are delivered remotely.</p>', '<h3>Umsetzung</h3><p>Kampagnen und Kundenansprache setzen wir aus der Ferne um.</p>'),
 ('<h3>Invoice</h3><p>Work is invoiced per agreed period or as commission.</p>', '<h3>Rechnung</h3><p>Abgerechnet wird pro vereinbartem Zeitraum oder auf Provision.</p>'),
 ('<h2>About</h2>', '<h2>Über uns</h2>'),
 ('<p>MR 28 Growth LLC is founded and run by Michael Reichl, who works in sales and marketing from Sofia, Bulgaria. The company is registered in Wyoming, USA, and works with clients internationally, with a focus on the German-speaking market.</p>',
  '<p>MR 28 Growth LLC wurde von Michael Reichl gegründet und wird von ihm geführt. Er arbeitet von Sofia in Bulgarien aus in Vertrieb und Marketing. Die Firma ist in Wyoming, USA eingetragen und arbeitet international mit Kunden, mit Schwerpunkt auf dem deutschsprachigen Markt.</p>'),
 ('<p class="leise">Formerly MR 28 Media Consulting LLC.</p>', '<p class="leise">Früher MR 28 Media Consulting LLC.</p>'),
 ('<dt>Company</dt>', '<dt>Firma</dt>'), ('<dt>Owner</dt>', '<dt>Inhaber</dt>'), ('<dt>Registered address</dt>', '<dt>Eingetragene Adresse</dt>'),
 ('<dt>Services</dt><dd>Media buying · Meeting setting</dd>', '<dt>Leistungen</dt><dd>Media Buying · Terminvereinbarung</dd>'),
 ('>Contact</a>', '>Kontakt</a>'),
 ('>Book a call</a>', '>Termin buchen</a>'),
 ('<meta property="og:title" content="MR 28 Growth LLC | B2B sales and marketing">', '<meta property="og:title" content="MR 28 Growth LLC | B2B-Vertrieb und Marketing">'),
 ('content="We run paid advertising and book qualified sales meetings for our clients."', 'content="Wir schalten bezahlte Werbung und vereinbaren qualifizierte Verkaufstermine für unsere Kunden."'),
 ('<meta property="og:url" content="https://www.diekundenmaschine.de/">', '<meta property="og:url" content="https://www.diekundenmaschine.de/de/">'),
 ('vorschau-en.jpg', 'vorschau-de.jpg'), ('content="en_US"', 'content="de_DE"'),
 ('<h2>Book a call</h2>', '<h2>Termin buchen</h2>'),
 ('<p>Pick a day and a time that suits you. Michael confirms the appointment by email.</p>', '<p>Wählen Sie einen Tag und eine Uhrzeit, die Ihnen passen. Michael bestätigt den Termin per E-Mail.</p>'),
 ('<p class="leise">Or write directly: ', '<p class="leise">Oder direkt schreiben: '),
 ('<b>Choose a day</b><span>Times in CET · 30 min · video call</span>', '<b>Tag wählen</b><span>Zeiten in MEZ · 30 Min. · Videocall</span>'),
 ('aria-label="Day"', 'aria-label="Tag"'), ('aria-label="Time"', 'aria-label="Uhrzeit"'),
 ('<b>Choose a time</b>', '<b>Uhrzeit wählen</b>'),
 ('<label>Company<input', '<label>Firma<input'), ('<label class="breit">Email<input', '<label class="breit">E-Mail<input'),
 ('>Request appointment</button>', '>Termin anfragen</button>'),
 ('>Your email program opens with the request filled in.</p>', '>Ihr E-Mail-Programm öffnet sich mit der fertigen Anfrage.</p>'),
 ('src="termin.js"', 'src="/termin.js"'),
]
GEMEINSAM = [
 ('>Imprint</a>', '>Impressum</a>'), ('>Privacy</a>', '>Datenschutz</a>'),
 ('<a class="an" href="#" aria-current="true">EN</a>', '§EN§'),
 ('aria-label="Language"', 'aria-label="Sprache"'),
]

def pfade(s, en_ziel):
    s = s.replace('href="mr28.css"', 'href="/mr28.css"').replace('src="bewegung.js"', 'src="/bewegung.js"')
    s = s.replace('href="assets/', 'href="/assets/').replace('src="assets/', 'src="/assets/')
    s = s.replace('href="impressum.html"', 'href="/de/impressum.html"').replace('href="datenschutz.html"', 'href="/de/datenschutz.html"')
    s = s.replace('<a class="marke" href="/">', '<a class="marke" href="/de/">')
    for a in ['services', 'work', 'approach', 'about', 'contact']:
        s = s.replace(f'href="/#{a}"', f'href="/de/#{a}"')
    return s

def sprache(s, en_ziel, de_ziel):
    import re
    s = re.sub(r'<a href="/de/[^"]*" hreflang="de" lang="de">DE</a>', '', s)
    return s.replace('§EN§', f'<a href="{en_ziel}" hreflang="en" lang="en">EN</a><a class="an" href="#" aria-current="true">DE</a>')

def ersetze(s, paare, datei):
    for a, b in paare:
        if a not in s: sys.exit(f'{datei}: nicht gefunden: {a[:80]}')
        s = s.replace(a, b)
    return s

os.makedirs('de', exist_ok=True)
s = open('index.html').read()
s = ersetze(s, START + GEMEINSAM, 'index.html')
open('de/index.html', 'w').write(sprache(pfade(s, '/'), '/', '/de/'))

MAIL = '<a href="mailto:reichl.michael11@gmail.com">reichl.michael11@gmail.com</a>'
ADR = '<p>MR 28 Growth LLC<br>4008 Laramie Street<br>Cheyenne, WY 82001<br>USA</p>'
RECHT = {
 'impressum.html': ('Impressum', 'Impressum der MR 28 Growth LLC nach § 5 DDG.', f'''    <h1>Impressum</h1>
    <p class="leise">Angaben gemäß § 5 DDG</p>

    <h2>Anbieter</h2>
    {ADR}

    <h2>Vertreten durch</h2>
    <p>Michael Reichl (Inhaber)</p>

    <h2>Kontakt</h2>
    <p>E-Mail: {MAIL}</p>

    <h2>Registrierung</h2>
    <p>Limited Liability Company (LLC), eingetragen beim Secretary of State des Bundesstaats Wyoming, USA. Früher MR 28 Media Consulting LLC.</p>

    <h2>Umsatzsteuer</h2>
    <p>Eine Umsatzsteuer-Identifikationsnummer nach § 27a Umsatzsteuergesetz liegt nicht vor.</p>

    <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
    <p>Michael Reichl, Anschrift wie oben.</p>

    <h2>Streitschlichtung</h2>
    <p>Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen. Unsere Leistungen richten sich ausschließlich an Unternehmen.</p>

    <h2>Haftung für Inhalte</h2>
    <p>Als Diensteanbieter sind wir gemäß § 7 Abs. 1 DDG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 DDG sind wir jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen. Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt. Eine Haftung ist erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich. Sobald uns eine Rechtsverletzung bekannt wird, entfernen wir den Inhalt umgehend.</p>

    <h2>Urheberrecht</h2>
    <p>Die vom Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem Urheberrecht. Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechts bedürfen der schriftlichen Zustimmung des jeweiligen Autors oder Erstellers.</p>
'''),
 'datenschutz.html': ('Datenschutz', 'Datenschutzerklärung der MR 28 Growth LLC.', f'''    <h1>Datenschutz</h1>
    <p class="leise">Informationen nach Art. 13 DSGVO</p>

    <h2>1. Verantwortlicher</h2>
    {ADR}
    <p>Vertreten durch Michael Reichl<br>E-Mail: {MAIL}</p>

    <h2>2. Überblick</h2>
    <p>Diese Website ist eine Unternehmensvorstellung. Sie enthält keine serverseitigen Kontaktformulare, keinen Newsletter, keine Analyse- oder Tracking-Werkzeuge, keine Werbe-Cookies und keine eingebetteten Inhalte sozialer Netzwerke. Personenbezogene Daten werden nur im unten beschriebenen Umfang verarbeitet.</p>

    <h2>3. Hosting und Server-Logdateien</h2>
    <p>Diese Website wird bei Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA gehostet. Beim Besuch der Website erhebt der Hosting-Anbieter automatisch Informationen, die Ihr Browser übermittelt (Server-Logdateien): IP-Adresse, Datum und Uhrzeit der Anfrage, aufgerufene Seite, Browsertyp und -version, Betriebssystem und Referrer-URL. Diese Daten sind für eine sichere und zuverlässige Auslieferung der Website erforderlich und werden nach kurzer Zeit gelöscht.</p>
    <p>Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse ist die technisch fehlerfreie und sichere Bereitstellung der Website. Dabei können Daten in die USA übermittelt werden. Vercel ist nach dem EU-U.S. Data Privacy Framework zertifiziert; zusätzlich gilt ein Auftragsverarbeitungsvertrag mit Standardvertragsklauseln (Art. 46 DSGVO).</p>

    <h2>4. Schriftarten</h2>
    <p>Die auf dieser Website verwendeten Schriftarten (Inter und Archivo) sind lokal auf unserem eigenen Server eingebunden. Es wird keine Verbindung zu Servern von Google oder anderen Schriftanbietern aufgebaut.</p>

    <h2>5. Kontakt per E-Mail</h2>
    <p>Wenn Sie uns per E-Mail kontaktieren, verarbeiten wir die von Ihnen mitgeteilten Daten (z. B. Name, E-Mail-Adresse, Inhalt Ihrer Nachricht), um Ihre Anfrage zu bearbeiten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, wenn Ihre Anfrage mit einem Vertrag oder vorvertraglichen Maßnahmen zusammenhängt, sonst Art. 6 Abs. 1 lit. f DSGVO. Die Daten werden gelöscht, sobald sie für den Zweck nicht mehr erforderlich sind, sofern keine gesetzlichen Aufbewahrungspflichten entgegenstehen.</p>

    <p>Das Terminformular auf dieser Website sendet oder speichert keine Daten. Es öffnet nur Ihr eigenes E-Mail-Programm mit einer vorausgefüllten Nachricht an uns; verarbeitet werden die Daten erst, wenn Sie diese E-Mail absenden.</p>

    <h2>6. Cookies</h2>
    <p>Diese Website setzt keine einwilligungspflichtigen Cookies.</p>

    <h2>7. Ihre Rechte</h2>
    <p>Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) und Widerspruch gegen eine Verarbeitung auf Grundlage berechtigter Interessen (Art. 21 DSGVO). Außerdem haben Sie das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren, insbesondere in dem EU-Mitgliedstaat Ihres gewöhnlichen Aufenthalts oder Arbeitsplatzes.</p>
'''),
}
for datei, (titel, desc, inhalt) in RECHT.items():
    s = open(datei).read()
    a = s.index('<div class="rahmen recht__inner">') + len('<div class="rahmen recht__inner">\n')
    b = s.index('  </div>\n</main>')
    s = s[:a] + inhalt + s[b:]
    import re
    s = re.sub(r'<title>[^<]*</title>', f'<title>{titel} | MR 28 Growth LLC</title>', s)
    s = re.sub(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{desc}">', s)
    s = s.replace('<html lang="en">', '<html lang="de">')
    s = ersetze(s, [('>Services</a>', '>Leistungen</a>'), ('>Work</a>', '>Projekte</a>'), ('>Approach</a>', '>Ablauf</a>'), ('>About</a>', '>Über uns</a>'), ('>Contact</a>', '>Kontakt</a>'), ('>Book a call</a>', '>Termin buchen</a>')] + GEMEINSAM, datei)
    open('de/' + datei, 'w').write(sprache(pfade(s, '/' + datei), '/' + datei, '/de/' + datei))
print('de/ gebaut')
