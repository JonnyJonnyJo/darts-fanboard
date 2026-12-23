// Darts-Akademie: führt Lehrplan + Schwächen-Module zusammen (siehe docs/KURS-SPEC.md, Version 2 und „Vollkurs“)
// Öffentlich (kostenlos): Stufe 1 komplett (stufe-1.mjs) + der erste Tag jeder weiteren Stufe (schnupper.mjs).
// Alle anderen Tage stehen hier nur als Lehrplan-Eintrag (lehrplan.mjs, locked: true); ihre Inhalte liefert nach dem Kauf
// der Worker darts-kurs (Marvins Cloudflare, Repo ~/Projects/darts-kurs-worker) – sie gehören nicht in dieses Repo.
import * as S1 from './stufe-1.mjs';
import { tage as schnupper } from './schnupper.mjs';
import { stufen, gesperrt } from './lehrplan.mjs';
import { schwaechen } from './remedial.mjs';
export const KURS = {
  version: 2,
  stufen: [...stufen].sort((a, b) => a.n - b.n),
  tage: [...S1.tage, ...schnupper, ...gesperrt].sort((a, b) => a.tag - b.tag),
  schwaechen
};
export const FREI = [...S1.tage, ...schnupper].map(t => t.tag).sort((a, b) => a - b);
