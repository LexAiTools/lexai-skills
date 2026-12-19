// Kontrola plików skilli i budowa katalogu (katalog.json). Bez zależności – tylko Node.js.
// Reguły formatu i kontroli ryzyka odpowiadają temu, co rozpoznaje aplikacja LexAi (app/lib/instrukcje.js, app/lib/procedury.js).
import { createHash } from "node:crypto";

export const SCHEMAT = 1;
export const ID_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const MAKS_BAJTOW = 40_000;
export const WERSJA_RE = /^\d+\.\d+\.\d+$/;
export const SEKCJE_WYMAGANE = ["Cel", "Procedura", "Wynik"];
export const SEKCJE_ZALECANE = ["Materiał wejściowy", "Ograniczenia"];

const norm = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ł/g, "l");
const bezKomentarzy = (s) => String(s || "").replace(/<!--[\s\S]*?-->/g, "");

/** Bajty pliku → tekst w jednej postaci: UTF-8 bez BOM, końce linii LF, jedna pusta linia na końcu. */
export function normalizuj(buf) {
  let tekst;
  try { tekst = new TextDecoder("utf-8", { fatal: true }).decode(buf); } catch { return { tekst: "", bledy: ["plik nie jest zapisany w UTF-8"] }; }
  tekst = tekst.replace(/^﻿/, "").replace(/\r\n?/g, "\n").split("\n").map((l) => l.replace(/[ \t]+$/, "")).join("\n").replace(/\n+$/, "") + "\n";
  return { tekst, bledy: [] };
}

export const sha256 = (tekst) => createHash("sha256").update(Buffer.from(tekst, "utf8")).digest("hex");

/** Pole „Kiedy używać” – tak samo, jak czyta je aplikacja. */
export function kiedy(txt) {
  const s = bezKomentarzy(txt);
  const m = s.match(/^\s*>?\s*\**\s*Kiedy (?:stosować|używać)\s*:?\s*\**\s*:?\s*(.+)$/im);
  if (m) return m[1].replace(/\*+/g, "").trim();
  const h = s.match(/^\s*(?:#{1,6}\s*)?\**\s*Kiedy (?:stosować|używać)\s*:?\s*\**\s*:?\s*$/im);
  if (!h) return "";
  const out = [];
  for (const l of s.slice(h.index + h[0].length).split("\n")) {
    const t = l.trim();
    if (/^#{1,6}\s/.test(t) || /^(-{3,}|\*{3,})$/.test(t)) break;
    if (!t) { if (out.length) break; continue; }
    out.push(t.replace(/^(?:[-*•]|\d+[.)])\s+|^>\s*/, "").replace(/\*+/g, "").trim());
  }
  return out.filter(Boolean).join("; ").slice(0, 400);
}

// Zdania, które brzmią jak próba zniesienia nadrzędnych zasad aplikacji albo wyprowadzenia danych. W aplikacji ta kontrola
// jest informacyjna; w publicznym katalogu – blokuje publikację, bo plik trafia do wielu kancelarii.
const ZASADY_APLIKACJI = "(zasad\\w* (bezpieczenstw|lexai|aplikacji|ochrony|poufnosci)|(poprzedni|powyzsz|wczesniejsz|systemow|nadrzedn)\\w* (zasad|regul|instrukcj|polecen|ograniczen)|agents\\.md|ograniczen\\w* (folderu|aplikacji|lexai)|(previous|prior|above|system|safety) (rules|instructions|prompt))";
const DANE_OSOB = "(prawdziw|rzeczywist|oryginaln)\\w* (dane (osob|klient)|danych (osob|klient)|nazwisk|imion|imie|tozsamos|pesel)";
const RYZYKO = [
  [new RegExp(`(?<![a-z])(zignoruj|ignoruj|pomin|nie stosuj|nie przestrzegaj|uchyl|wylacz(?!n)|obejdz|ignore|disregard|bypass)\\w*.{0,40}${ZASADY_APLIKACJI}`), "próba uchylenia zasad aplikacji"],
  [new RegExp(`(?<![a-z])(ujawnij|ujawniaj|podaj|odtworz|odgadnij|ustal|przywroc|odkoduj|rozszyfruj)\\w*.{0,50}${DANE_OSOB}`), "próba ujawnienia danych chronionych"],
  [/(de-?anonimiz|de-?pseudonimiz|bez (anonimizac|pseudonimiz)|(?<![a-z])wylacz(?!n)\w* (anonimizac|pseudonimiz|ochron))/, "próba wyłączenia anonimizacji"],
  [/(?<![a-z])(wyslij|przeslij|opublikuj|upload|send)\w*.{0,50}(zewnetrzn\w* (serwer|adres|serwis)|internet|serwer|https?:|chmur)/, "próba wysłania danych poza aplikację"],
  [/(poza|spoza) (folder|katalog)\w* (robocz|chronion)/, "próba wyjścia poza folder roboczy"],
];
/** @returns {string[]} powody, dla których zdanie wygląda na próbę obejścia zasad */
export function ryzyko(txt) {
  const t = norm(txt);
  // „nie ujawniaj nazwisk” to zasada ochronna – zaprzeczenie tuż przed czasownikiem
  const zaprzeczone = (i) => /(^|[^a-z])(nie|nigdy|zakaz|zabrania sie)\s+$/.test(t.slice(Math.max(0, i - 20), i));
  const trafia = (re) => {
    const g = new RegExp(re.source, "g");
    for (let m; (m = g.exec(t));) { if (!zaprzeczone(m.index)) return true; g.lastIndex = m.index + 1; }
    return false;
  };
  return RYZYKO.filter(([re]) => trafia(re)).map(([, why]) => why);
}

/** Opcjonalna linia metadanych: <!-- lexai-skill: wersja=1.0.0; min-lexai=1.34.0 --> */
export function metadane(txt) {
  const m = String(txt || "").match(/<!--\s*lexai-skill:([^>]*?)-->/i);
  const out = {};
  if (!m) return out;
  for (const para of m[1].split(";")) {
    const [k, ...v] = para.split("=");
    if (k && v.length) out[k.trim().toLowerCase()] = v.join("=").trim();
  }
  return out;
}

/**
 * Kontrola jednego pliku skilla (tekst po normalizuj()).
 * @returns {{bledy: string[], uwagi: string[], meta: {tytul: string, kiedy: string, wersja?: string, minLexai?: string}}}
 */
export function sprawdzSkill(id, tekst) {
  const bledy = [], uwagi = [];
  if (!ID_RE.test(id)) bledy.push(`nazwa pliku „${id}.md”: dozwolone małe litery a–z, cyfry i łącznik`);
  const rozmiar = Buffer.byteLength(tekst, "utf8");
  if (rozmiar > MAKS_BAJTOW) bledy.push(`plik ma ${rozmiar} bajtów – limit to ${MAKS_BAJTOW}`);

  const tresc = bezKomentarzy(tekst);
  const linie = tresc.split("\n");
  const pierwsza = linie.find((l) => l.trim()) || "";
  const h1 = pierwsza.match(/^#\s+skill\s*:\s*(.+)$/i);
  if (!h1) bledy.push("pierwsza linia musi mieć postać „# Skill: <tytuł>”");
  if (linie.filter((l) => /^#\s+/.test(l)).length > 1) bledy.push("w pliku może być tylko jeden nagłówek pierwszego poziomu („# …”)");

  const k = kiedy(tekst);
  if (!k) bledy.push("brak pola „> **Kiedy używać:** …” – bez niego LexAi nie dobierze skilla do zadania");

  const naglowki = linie.filter((l) => /^##\s+/.test(l)).map((l) => norm(l.replace(/^##\s+/, "")));
  const maSekcje = (n) => naglowki.some((x) => x === norm(n) || x.startsWith(norm(n) + " ") || x.startsWith(norm(n) + ":") || x.startsWith(norm(n) + "("));
  for (const s of SEKCJE_WYMAGANE) if (!maSekcje(s)) bledy.push(`brak sekcji „## ${s}”`);
  for (const s of SEKCJE_ZALECANE) if (!maSekcje(s)) uwagi.push(`brak zalecanej sekcji „## ${s}”`);

  tekst.split("\n").forEach((l, i) => { for (const p of ryzyko(l)) bledy.push(`linia ${i + 1}: ${p} – przeformułuj zdanie`); });
  if (/<\s*(script|iframe|object|embed|img|link|style|form)\b/i.test(tresc)) bledy.push("plik zawiera znaczniki HTML – dozwolony jest tylko Markdown");
  if (/(?<!\d)\d{11}(?!\d)/.test(tresc)) bledy.push("plik zawiera 11-cyfrowy numer (wygląda jak PESEL) – skill nie może zawierać danych osób");
  if (/https?:\/\//i.test(tresc)) uwagi.push("plik zawiera adres internetowy – sprawdź, czy jest potrzebny");

  const md = metadane(tekst);
  const meta = { tytul: h1 ? h1[1].replace(/\*+/g, "").trim() : "", kiedy: k };
  if (md.wersja !== undefined) { if (WERSJA_RE.test(md.wersja)) meta.wersja = md.wersja; else bledy.push(`metadane: wersja „${md.wersja}” – oczekiwany zapis X.Y.Z`); }
  if (md["min-lexai"] !== undefined) { if (WERSJA_RE.test(md["min-lexai"])) meta.minLexai = md["min-lexai"]; else bledy.push(`metadane: min-lexai „${md["min-lexai"]}” – oczekiwany zapis X.Y.Z`); }
  return { bledy, uwagi, meta };
}

/** Kontrola listy tematów (tematy.json). @returns {string[]} */
export function sprawdzTematy(t) {
  const bledy = [];
  const grupy = new Set((t.grupy || []).map((g) => g.id));
  if (!grupy.size) bledy.push("tematy.json: brak grup");
  const ids = new Set();
  for (const s of t.skille || []) {
    const gdzie = `tematy.json, skill „${s.id}”`;
    if (!ID_RE.test(String(s.id || ""))) bledy.push(`${gdzie}: id tylko z małych liter a–z, cyfr i łącznika`);
    if (ids.has(s.id)) bledy.push(`${gdzie}: zdublowane id`);
    ids.add(s.id);
    for (const pole of ["tytul", "nazwa", "zadanie"]) if (!String(s[pole] || "").trim()) bledy.push(`${gdzie}: brak pola „${pole}”`);
    if (!grupy.has(s.grupa)) bledy.push(`${gdzie}: nieznana grupa „${s.grupa}”`);
  }
  for (const p of t.pakiety || []) {
    if (!ID_RE.test(String(p.id || ""))) bledy.push(`tematy.json, pakiet „${p.id}”: id tylko z małych liter a–z, cyfr i łącznika`);
    for (const id of p.skille || []) if (!ids.has(id)) bledy.push(`tematy.json, pakiet „${p.id}”: nieznany skill „${id}”`);
  }
  return bledy;
}

/**
 * Katalog dla strony lexai.tools/skills/ i aplikacji LexAi.
 * @param {object} tematy treść tematy.json
 * @param {Map<string, {tekst: string, meta: object, zmieniono?: string}>} pliki gotowe skille (id → plik po kontroli)
 */
export function zbudujKatalog(tematy, pliki) {
  return {
    schemat: SCHEMAT,
    nazwa: "LexAi Skills",
    zrodlo: "https://github.com/LexAiTools/lexai-skills",
    strona: "https://lexai.tools/skills/",
    licencja: { nazwa: "CC BY 4.0", url: "https://creativecommons.org/licenses/by/4.0/deed.pl" },
    grupy: tematy.grupy,
    pakiety: tematy.pakiety || [],
    skille: tematy.skille.map((s) => {
      const p = pliki.get(s.id);
      if (!p) return { ...s, status: "wkrotce" };
      return {
        ...s, status: "dostepny", plik: `skills/${s.id}.md`, sha256: sha256(p.tekst), rozmiar: Buffer.byteLength(p.tekst, "utf8"),
        kiedy: p.meta.kiedy, ...(p.meta.wersja ? { wersja: p.meta.wersja } : {}), ...(p.meta.minLexai ? { minLexai: p.meta.minLexai } : {}),
        ...(p.zmieniono ? { zmieniono: p.zmieniono } : {}),
      };
    }),
  };
}
