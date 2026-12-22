// Affiliate-Links in den Kaufratgebern (/dartscheibe-kaufen/ usw.) – EIN Schalter.
//
// So lange amazonTag leer ist, ist alles AUS:
//   - es werden keine Shop-Links gezeigt (nur Produktart, Bauart, Preisrahmen),
//   - es erscheint kein Werbehinweis,
//   - die Datenschutzerklärung bekommt keinen Affiliate-Absatz.
//
// Einschalten (erst nach Anmeldung bei Amazon PartnerNet, Entscheidung Jonas/Marvin):
//   amazonTag: 'deine-tracking-id-21'
// Dann zeigen die Ratgeber Links „Bei Amazon ansehen*“ (rel="sponsored nofollow"),
// oben auf jeder Ratgeber-Seite den Hinweis „Werbung / Affiliate-Links“ und in der
// Datenschutzerklärung einen Absatz zu Amazon. Keine Fremd-Skripte, keine Cookies auf unserer Seite.
// Keine Wettanbieter – das gilt auch hier.
export const AFFILIATE = {
  amazonTag: ''
};

export const affOn = () => /^[a-z0-9-]{3,40}$/i.test(AFFILIATE.amazonTag || '');

const enc = encodeURIComponent;
export const affLink = q => affOn() ? `https://www.amazon.de/s?k=${enc(q)}&tag=${enc(AFFILIATE.amazonTag)}` : '';

export const affNotice = () => affOn()
  ? '<p class="aff-note"><b>Werbung / Affiliate-Links:</b> Links mit * führen zu Amazon. Kaufst du darüber etwas, bekommen wir eine kleine Provision – für dich ändert sich am Preis nichts. Als Amazon-Partner verdienen wir an qualifizierten Verkäufen. Unsere Empfehlungen hängen davon nicht ab.</p>'
  : '';

// Absatz für die Datenschutzerklärung – wird nur eingefügt, wenn die Links an sind
export const affPrivacy = () => affOn()
  ? '<h2 id="affiliate">Affiliate-Links (Amazon PartnerNet)</h2><p>In unseren Kaufratgebern setzen wir Links zu Amazon.de, die mit einem * gekennzeichnet sind. Wir nehmen am Partnerprogramm von Amazon Europe S.à r.l. teil. Wenn du auf einen solchen Link klickst, wirst du zu Amazon weitergeleitet; erst dort können Cookies gesetzt und Daten verarbeitet werden, damit Amazon nachvollziehen kann, dass der Kauf über unseren Link kam (Rechtsgrundlage auf unserer Seite: Art. 6 Abs. 1 lit. f DSGVO, unser Interesse an der Finanzierung der Seite). Auf dartsaktuell.com selbst laden wir dafür keine Skripte und setzen keine Cookies. Details: <a href="https://www.amazon.de/gp/help/customer/display.html?nodeId=201909010" rel="noopener" target="_blank">Datenschutzerklärung von Amazon</a>.</p>'
  : '';
