// Darts-Akademie: führt Lehrplan + Schwächen-Module zusammen (siehe docs/KURS-SPEC.md, Version 2)
import * as S1 from './stufe-1.mjs';
import * as S2 from './stufe-2.mjs';
import * as S3 from './stufe-3.mjs';
import * as S4 from './stufe-4.mjs';
import * as S5 from './stufe-5.mjs';
import { schwaechen } from './remedial.mjs';
const P = [S1, S2, S3, S4, S5];
export const KURS = {
  version: 2,
  stufen: P.flatMap(p => p.stufen).sort((a, b) => a.n - b.n),
  tage: P.flatMap(p => p.tage).sort((a, b) => a.tag - b.tag),
  schwaechen
};
