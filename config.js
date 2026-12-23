// Supabase-Projekt "darts-fanboard" (Frankfurt). Der anon-Key darf öffentlich sein –
// die Sicherheitsregeln in der Datenbank schützen die Daten.
window.DARTS_CONFIG = {
  supabaseUrl: 'https://puxtqvnafzrbmynaefza.supabase.co',
  supabaseAnonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB1eHRxdm5hZnpyYm15bmFlZnphIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU2MTYxMzgsImV4cCI6MjExMTE5MjEzOH0.kXmrQbTIS16EWhJzT6ZZ1a-alFNPyGlJ4s80k0-kvgE',
  // Anmeldung über Google (Apple folgt ggf. später)
  oauth: ['google']
};

// Anmeldung aus der dartsaktuell-App (22.12.2026): Die App meldet sich per Login-Link oder Google an.
// Steht die App-Adresse (dartsaktuell://login-callback) noch nicht in der Supabase-Liste der erlaubten
// Weiterleitungen, landet der Login hier mit ?code=… – die Webseite selbst nutzt dieses Verfahren nicht
// (sie bekommt #access_token). Dann den Code an die App weiterreichen: Knopf „In der App öffnen“.
(function () {
  try {
    var q = new URLSearchParams(location.search), c = q.get('code');
    if (!c || !/^[A-Za-z0-9-]{16,}$/.test(c)) return;
    for (var i = 0; i < localStorage.length; i++) if (/-code-verifier$/.test(localStorage.key(i) || '')) return; // eigener Web-Login
    var link = 'dartsaktuell://login-callback?code=' + encodeURIComponent(c);
    q.delete('code'); var rest = q.toString();
    history.replaceState(null, '', location.pathname + (rest ? '?' + rest : '') + location.hash);
    var show = function () {
      var d = document.createElement('div');
      d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', 'Anmeldung für die App');
      d.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(7,9,8,.92);display:flex;align-items:center;justify-content:center;padding:24px;font-family:Barlow,system-ui,sans-serif';
      d.innerHTML = '<div style="max-width:380px;background:#131816;border:1px solid #252c28;border-radius:16px;padding:24px;color:#eef2ef;text-align:center">'
        + '<p style="font:700 24px/1.15 Oswald,Impact,sans-serif;margin:0 0 10px">Anmeldung für die App</p>'
        + '<p style="margin:0 0 18px;color:#a3ada7">Tippe auf den Knopf, dann geht es in der dartsaktuell-App weiter. Öffne diese Seite auf dem Handy, auf dem die App installiert ist.</p>'
        + '<a href="' + link + '" style="display:block;background:#2bd67b;color:#04140b;font-weight:700;border-radius:12px;padding:14px;text-decoration:none">In der App öffnen</a>'
        + '<button type="button" style="margin-top:12px;background:none;border:0;color:#a3ada7;font:inherit;cursor:pointer">Schließen</button></div>';
      var close = function () { d.remove(); document.removeEventListener('keydown', esc); };
      var esc = function (e) { if (e.key === 'Escape') close(); };
      d.querySelector('button').onclick = close;
      document.addEventListener('keydown', esc);
      document.body.appendChild(d);
      d.querySelector('a').focus();
      setTimeout(function () { location.href = link; }, 300);
    };
    if (document.body) show(); else document.addEventListener('DOMContentLoaded', show);
  } catch (e) {}
})();
