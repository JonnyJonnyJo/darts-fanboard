/* Newsletter: Anmeldung (Double-Opt-in), Bestätigung (?c=) und Abmeldung (?u=) – ohne Fremd-Skripte */
(function () {
  var EP = 'https://puxtqvnafzrbmynaefza.supabase.co/functions/v1/newsletter';
  var lang = (document.documentElement.lang || 'de').slice(0, 2);
  var MM = {
    de: { wait: 'Einen Moment …', sent: 'Fast geschafft: Wir haben dir eine Mail geschickt. Bitte klick dort auf „Anmeldung bestätigen“.', already: 'Du bist schon angemeldet – danke!', bad: 'Bitte gib eine gültige E-Mail-Adresse ein.', rate: 'Zu viele Versuche – bitte später noch einmal.', err: 'Das hat nicht geklappt. Bitte versuch es gleich noch einmal.', confirmed: '✅ Danke! Deine Anmeldung ist bestätigt. Der nächste Newsletter kommt zu dir.', unsubbed: 'Du bist abgemeldet und bekommst keinen Newsletter mehr.', badlink: 'Dieser Link ist ungültig oder abgelaufen.' },
    en: { wait: 'One moment …', sent: 'Almost there: we have sent you an email. Please click “Confirm sign-up” in it.', already: "You're already signed up – thanks!", bad: 'Please enter a valid email address.', rate: 'Too many attempts – please try again later.', err: "That didn't work. Please try again in a moment.", confirmed: "✅ Thanks! Your sign-up is confirmed. You'll get the next newsletter.", unsubbed: "You're unsubscribed and won't get the newsletter any more.", badlink: 'This link is invalid or has expired.' },
    nl: { wait: 'Even geduld …', sent: 'Bijna klaar: we hebben je een mail gestuurd. Klik daarin op „Aanmelding bevestigen”.', already: 'Je bent al aangemeld – bedankt!', bad: 'Vul een geldig e-mailadres in.', rate: 'Te veel pogingen – probeer het later nog eens.', err: 'Dat lukte niet. Probeer het zo nog eens.', confirmed: '✅ Bedankt! Je aanmelding is bevestigd. De volgende nieuwsbrief komt naar jou.', unsubbed: 'Je bent afgemeld en krijgt geen nieuwsbrief meer.', badlink: 'Deze link is ongeldig of verlopen.' } ,es:{"wait":"Un momento…","sent":"Ya casi está: te hemos enviado un email. Haz clic en «Confirmar suscripción».","already":"Ya estás suscrito. ¡Gracias!","bad":"Introduce un correo electrónico válido.","rate":"Demasiados intentos. Vuelve a intentarlo más tarde.","err":"No ha funcionado. Inténtalo de nuevo en un momento.","confirmed":"✅ ¡Gracias! Tu suscripción está confirmada. Recibirás el próximo boletín.","unsubbed":"Te has dado de baja y ya no recibirás el boletín.","badlink":"Este enlace no es válido o ha caducado."},fr:{"wait":"Un instant…","sent":"Presque fini : nous vous avons envoyé un e-mail. Cliquez sur « Confirmer l’inscription » dans ce message.","already":"Vous êtes déjà inscrit, merci !","bad":"Veuillez saisir une adresse e-mail valide.","rate":"Trop de tentatives, veuillez réessayer plus tard.","err":"Cela n’a pas fonctionné. Veuillez réessayer dans un instant.","confirmed":"✅ Merci ! Votre inscription est confirmée. Vous recevrez la prochaine newsletter.","unsubbed":"Vous êtes désinscrit et ne recevrez plus la newsletter.","badlink":"Ce lien n’est pas valide ou a expiré."}
  };
  if (!MM[lang]) lang = 'de';
  var M = MM[lang];
  function post(o) {
    return fetch(EP, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(o) })
      .then(function (r) { return r.json().catch(function () { return { ok: false }; }); })
      .catch(function () { return { ok: false }; });
  }
  Array.prototype.forEach.call(document.querySelectorAll('form.nl-form'), function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = f.querySelector('.nl-msg'), b = f.querySelector('button');
      b.disabled = true; msg.textContent = M.wait; msg.className = 'nl-msg';
      post({ action: 'subscribe', email: f.elements.email.value, lang: lang, source: f.getAttribute('data-src') || location.pathname, hp: f.elements.hp.value }).then(function (r) {
        b.disabled = false;
        msg.textContent = r.ok ? (r.already ? M.already : M.sent) : (r.error === 'email' ? M.bad : r.error === 'rate' ? M.rate : M.err);
        msg.className = 'nl-msg ' + (r.ok ? 'ok' : 'bad');
        if (r.ok && !r.already) f.elements.email.value = '';
      });
    });
  });
  var q = new URLSearchParams(location.search), box = document.getElementById('nlStatus');
  var c = q.get('c'), u = q.get('u');
  if (box && (c || u)) {
    box.hidden = false; box.textContent = M.wait;
    post({ action: c ? 'confirm' : 'unsubscribe', t: c || u }).then(function (r) {
      box.textContent = r.ok ? (c ? M.confirmed : M.unsubbed) : M.badlink;
      box.className = 'nl-status ' + (r.ok ? 'ok' : 'bad');
    });
    try { history.replaceState(null, '', location.pathname); } catch (e) { /* egal */ }
  }
})();
