// Darts-Akademie: führt Lehrplan + Schwächen-Module zusammen (siehe docs/KURS-SPEC.md)
import * as A from './stufen-1-2.mjs';
import * as B from './stufen-3-5.mjs';
import { schwaechen } from './remedial.mjs';
export const KURS = {
  version: 1,
  stufen: [...A.stufen, ...B.stufen].sort((a, b) => a.n - b.n),
  tage: [...A.tage, ...B.tage].sort((a, b) => a.tag - b.tag),
  schwaechen
};
