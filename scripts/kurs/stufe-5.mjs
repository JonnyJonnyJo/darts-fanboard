// Stufe 5 – Platzhalter (v1-Inhalt), wird vom Autor im v2-Format ersetzt (siehe docs/KURS-SPEC.md „Version 2“)
import * as V1 from './stufen-3-5.mjs';
export const stufen = V1.stufen.filter(s => s.n === 5);
export const tage = V1.tage.filter(t => t.stufe === 5);
