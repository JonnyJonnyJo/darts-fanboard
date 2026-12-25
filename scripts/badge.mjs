/* Spieler-Abzeichen (25.12.2026) – eigenes Emblem statt Foto: Landesfarben als Ring, Initialen, Symbol zum Spitznamen,
   Ranglistenplatz. Bewusst KEINE Darstellung der Person (Persönlichkeits-/Bildrechte).
   Die Funktion ist in sich geschlossen (keine Variablen von außen), weil build.mjs ihren Quelltext auch in pcard.js einsetzt. */
export function badge(o) {
  const n = String(o.n || ''), id = String(o.id || 'x').replace(/[^a-z0-9-]/gi, '');
  const e = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const w = n.split(/\s+/).filter(Boolean);
  let ini = w.length > 2 && /^(van|de|der|den|von|da|du|le)$/i.test(w[1]) ? w[0][0] + w[1][0].toLowerCase() + w[w.length - 1][0] : (w[0] || '?')[0] + (w.length > 1 ? w[w.length - 1][0] : '');
  ini = ini.slice(0, 3);
  const nk = String(o.nick || '').toLowerCase();
  const G = '#f3c63f', D = '#14281f', S = 'fill="none" stroke="#2ad47d" stroke-width="2.2" opacity=".5"';
  let sym = '', top = false;
  if (/nuke|atom/.test(nk)) sym = `<g ${S}><ellipse cx="60" cy="60" rx="38" ry="13"/><ellipse cx="60" cy="60" rx="38" ry="13" transform="rotate(60 60 60)"/><ellipse cx="60" cy="60" rx="38" ry="13" transform="rotate(-60 60 60)"/></g>`;
  else if (/wall/.test(nk)) sym = `<g fill="#2ad47d" opacity=".3">${[[0, 0], [1, 10], [2, 0]].map(([r, dx]) => [0, 1, 2, 3, 4].map(i => `<rect x="${17 + dx + i * 20}" y="${74 + r * 10}" width="18" height="8" rx="1"/>`).join('')).join('')}</g>`;
  else if (/mighty|king|crown|champ|power/.test(nk)) { top = true; sym = `<path d="M43 42 L45 25 L53 34 L60 22 L67 34 L75 25 L77 42 z" fill="${G}"/>`; }
  else if (/ice|freeze|frost|snow/.test(nk)) sym = `<g stroke="#9fe0ff" stroke-width="2.2" opacity=".45" stroke-linecap="round">${[0, 60, 120].map(a => `<line x1="60" y1="24" x2="60" y2="96" transform="rotate(${a} 60 60)"/>`).join('')}</g>`;
  else if (/volt|bullet|pikachu|thunder|light/.test(nk)) sym = `<path d="M66 22 L42 64 h16 l-6 34 l26 -44 h-17 z" fill="${G}" opacity=".35"/>`;
  else if (/snake|asp|viper|cobra/.test(nk)) sym = `<path d="M22 78 q10 -14 20 0 t20 0 t20 0 t20 0" fill="none" stroke="#2ad47d" stroke-width="4" stroke-linecap="round" opacity=".45"/>`;
  else if (/giant|rock|mountain/.test(nk)) sym = `<path d="M18 96 L46 54 L60 72 L76 46 L104 96 z" fill="#2ad47d" opacity=".25"/>`;
  else sym = `<g fill="none" stroke="#2ad47d" opacity=".22" stroke-width="2"><circle cx="60" cy="60" r="30"/><circle cx="60" cy="60" r="18"/><circle cx="60" cy="60" r="6"/></g>`;
  const ring = o.flag ? `<g clip-path="url(#bc-${id})"><g transform="translate(-30 0) scale(6)">${o.flag}</g></g>` : `<circle cx="60" cy="60" r="56" fill="#1f6d45"/>`;
  const fs = ini.length > 2 ? 30 : 36, ty = top ? 74 : 72;
  const rk = o.rk ? `<rect x="${60 - (String(o.rk).length * 5 + 12)}" y="96" width="${String(o.rk).length * 10 + 24}" height="20" rx="10" fill="${G}" stroke="${D}" stroke-width="2"/><text x="60" y="111" text-anchor="middle" font-family="Oswald,Arial,sans-serif" font-weight="700" font-size="14" fill="#3a2a00">#${e(o.rk)}</text>` : '';
  return `<svg class="pbadge" viewBox="0 0 120 120" role="img" aria-label="${e(o.label || n)}"><defs><clipPath id="bc-${id}"><circle cx="60" cy="60" r="56"/></clipPath><clipPath id="bi-${id}"><circle cx="60" cy="60" r="44"/></clipPath></defs>${ring}<circle cx="60" cy="60" r="56.5" fill="none" stroke="${G}" stroke-width="2"/><circle cx="60" cy="60" r="44" fill="${D}" stroke="rgba(255,255,255,.2)" stroke-width="1.5"/><g clip-path="url(#bi-${id})">${sym}</g><text x="60" y="${ty}" text-anchor="middle" font-family="Oswald,Arial,sans-serif" font-weight="700" font-size="${fs}" fill="#fff" letter-spacing="1">${e(ini)}</text>${rk}</svg>`;
}
