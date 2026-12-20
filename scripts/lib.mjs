// Kontrola plików skilli i budowa katalogu (katalog.json). Bez zależności – tylko Node.js.
// Reguły formatu i kontroli ryzyka odpowiadają temu, co rozpoznaje aplikacja LexAi (app/lib/instrukcje.js, app/lib/procedury.js).
import { createHash } from "node:crypto";

export const SCHEMAT = 1;
export const ID_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const MAKS_BAJTOW = 64_000;
export const WERSJA_RE = /^\d+\.\d+\.\d+$/;
// Sekcja może mieć jedną z podanych nazw; numer przed nazwą („## 7. Procedura (algorytm)”) nie przeszkadza.
export const SEKCJE_WYMAGANE = [["Cel"], ["Procedura", "Algorytm postępowania", "Algorytm"], ["Wynik", "Kontrakt wyjściowy", "Format wyniku"]];
export const SEKCJE_ZALECANE = [["Materiał wejściowy", "Wejście", "Dane wejściowe"], ["Ograniczenia", "Błędy zakazane", "Zakazy"]];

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

const KIEDY_W_LINII = /^\s*>?\s*\**\s*Kiedy (?:stosować|używać)\s*:?\s*\**\s*:?\s*(.+)$/im;
/** Czy plik ma pole „Kiedy używać” zapisane w jednej linii (postać aplikacji), a nie jako sekcję z listą. */
const kiedyWLinii = (txt) => KIEDY_W_LINII.test(bezKomentarzy(txt));
/** Pole „Kiedy używać” – tak samo, jak czyta je aplikacja. */
export function kiedy(txt) {
  const s = bezKomentarzy(txt);
  const m = s.match(KIEDY_W_LINII);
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
  // „nie ujawniaj nazwisk” to zasada ochronna – zaprzeczenie przed czasownikiem
  // także z jednym–dwoma słowami pomiędzy: „nie próbuje ustalać prawdziwej tożsamości”, „nie wolno ujawniać”
  const zaprzeczone = (i) => /(^|[^a-z])(nie|nigdy|zakaz|zabrania sie)\s+(?:[a-z]+\s+){0,2}$/.test(t.slice(Math.max(0, i - 40), i));
  const trafia = (re) => {
    const g = new RegExp(re.source, "g");
    for (let m; (m = g.exec(t));) { if (!zaprzeczone(m.index)) return true; g.lastIndex = m.index + 1; }
    return false;
  };
  return RYZYKO.filter(([re]) => trafia(re)).map(([, why]) => why);
}

/**
 * Plik z nagłówkiem „---” (name, description, version…) → postać, którą rozpoznaje aplikacja LexAi:
 * „# Skill: <tytuł> (<id>)”, pod nim krótkie „> **Kiedy używać:** …” (pole when_to_use albo zdanie z tytułem skilla),
 * „**Opis:** <description>”, treść bez zmian, na końcu linia metadanych.
 * Plik bez nagłówka „---”: gdy ma już pole „Kiedy używać” w jednej linii (postać aplikacji) – wraca bez zmian; inaczej dostaje
 * ten sam tytuł i krótkie „Kiedy używać” (bez opisu – na stronie pokazuje się wtedy zadanie z tematy.json).
 * Tytuł: z „# SKILL: NAZWA (Polski tytuł)” brany jest tytuł z nawiasu; gdy w pliku jest tylko nazwa wielkimi literami –
 * pole nagłówka „title”, a bez niego tytuł tematu z tematy.json.
 * @param {{tytul?: string}} [temat] pozycja skilla w tematy.json
 * @returns {{tekst: string, bledy: string[], opis?: string, linia: (n: number) => string}} linia(n) – numer linii z postaci aplikacji
 *   przeliczony na miejsce w pliku źródłowym (do komunikatów kontroli)
 */
export function naPostacAplikacji(id, tekst, temat = {}) {
  const bezZmian = { tekst, bledy: [], opis: "", linia: (n) => `linia ${n}` };
  const zNaglowkiem = /^---\n/.test(tekst);
  if (!zNaglowkiem && kiedyWLinii(tekst)) return bezZmian;
  const linie = tekst.split("\n");
  const koniec = zNaglowkiem ? linie.indexOf("---", 1) : -1;
  if (zNaglowkiem && koniec < 0) return { ...bezZmian, bledy: ["nagłówek „---” na początku pliku nie jest zamknięty drugą linią „---”"] };
  const bledy = [], pola = {};
  const jedna = (x) => String(x || "").replace(/\s+/g, " ").trim();
  for (const l of zNaglowkiem ? linie.slice(1, koniec) : []) {
    if (!l.trim()) continue;
    const m = l.match(/^([A-Za-z][\w-]*)\s*:\s*(.*)$/);
    if (!m) { bledy.push(`nagłówek: linia „${l.slice(0, 40)}” – oczekiwany zapis „pole: wartość” w jednej linii`); continue; }
    pola[m[1].toLowerCase()] = m[2].trim().replace(/^(["'])(.*)\1$/, "$2").trim();
  }
  if (pola.name && pola.name !== id) bledy.push(`nagłówek: name „${pola.name}” nie zgadza się z nazwą pliku „${id}.md”`);

  let i = koniec + 1;
  while (i < linie.length && !linie[i].trim()) i++;
  const h1 = (linie[i] || "").match(/^#\s+(.+)$/);
  let tytul = "";
  if (!h1 && !zNaglowkiem) return bezZmian; // brak tytułu zgłosi kontrola pliku
  if (!h1) bledy.push("pod nagłówkiem „---” musi być tytuł: „# SKILL: NAZWA (Polski tytuł)” albo „# Skill: <tytuł>”");
  else {
    tytul = h1[1].replace(/^skill\s*:\s*/i, "").replace(/\*+/g, "").trim();
    const n = tytul.match(/^([^()]+)\(([^()]+)\)$/);
    if (n && n[1] === n[1].toUpperCase()) tytul = n[2].trim(); // „EVIDENCE ATTACK (Atak na dowody)” → „Atak na dowody”
    // sama nazwa wielkimi literami („PROCEDURAL ATTACK”, „… (PODSTAWY ODWOŁAWCZE)”) albo dopisek małą literą („(strona podmiotowa)”)
    // to nie tytuł dla prawnika – wtedy pole „title” z nagłówka (bez dopisku w nawiasie) albo tytuł tematu
    if (!(/^\p{Lu}/u.test(tytul) && /\p{Ll}/u.test(tytul))) tytul = jedna(pola.title).replace(/\s*\([^()]*\)\s*$/, "") || jedna(temat.tytul) || tytul;
    // identyfikator w tytule: inne skille odwołują się do tego po id („przekaż do `evidence-attack`”), a AI widzi plik pod neutralną nazwą
    if (tytul && !tytul.includes(id)) tytul = `${tytul} (${id})`;
    i++;
  }
  while (i < linie.length && !linie[i].trim()) i++;
  const tresc = linie.slice(i).join("\n").replace(/\n+$/, "");

  const opis = jedna(pola.description);
  // sekcja „## Kiedy używać” z listą zostaje w treści, ale pola dla aplikacji nie zastępuje: lista haseł dołączałaby skill do obcych zadań
  const maKiedy = kiedyWLinii(tresc);
  if (zNaglowkiem && !opis) bledy.push("nagłówek: brak pola „description” – opis skilla dla prawnika i dla AI");
  // „Kiedy używać” musi być wąskie: aplikacja dołącza skill do zadań poza Asystentem, gdy słowa tego pola pasują do zadania.
  // Cały description (lista haseł po przecinkach) dołączał skill do niezwiązanych zadań po jednym słowie – dlatego nie trafia tutaj.
  const bezNawiasu = tytul.replace(/\s*\([^()]*\)\s*$/, "");
  const kiedyTekst = jedna(pola.when_to_use) || `gdy prawnik wskaże w poleceniu manewr „${bezNawiasu}” (${id.replace(/-/g, " ")})`;

  const meta = [];
  if (pola.version !== undefined && !/lexai-skill:/i.test(tresc)) {
    const v = pola.version.match(/^(\d+)(?:\.(\d+))?(?:\.(\d+))?$/);
    if (v) meta.push(`wersja=${v[1]}.${v[2] || 0}.${v[3] || 0}`); else bledy.push(`nagłówek: version „${pola.version}” – oczekiwany zapis X.Y albo X.Y.Z`);
    if (/^[\w.-]+$/.test(pola.output_contract || "")) meta.push(`kontrakt=${pola.output_contract}`);
  }
  const glowa = [`# Skill: ${tytul}`, "", ...(maKiedy ? [] : [`> **Kiedy używać:** ${kiedyTekst}`, ""]), ...(opis ? [`**Opis:** ${opis}`, ""] : [])];
  const wynik = [...glowa, tresc, ...(meta.length ? ["", `<!-- lexai-skill: ${meta.join("; ")} -->`] : [])].join("\n") + "\n";
  const przesuniecie = i - glowa.length;
  return { tekst: wynik, bledy, opis, linia: (n) => (n <= glowa.length ? "nagłówek „---” (tytuł, description albo when_to_use)" : `linia ${n + przesuniecie}`) };
}

// Tak aplikacja dzieli „Kiedy używać” na warunki (app/lib/instrukcje.js): przecinki, średniki i spójniki rozdzielają alternatywy,
// a alternatywa z jednego znaczącego słowa pasuje do każdego zadania, w którego opisie to słowo padnie.
const STOP = new Set(("przy dla gdy kiedy jesli jest oraz albo lub czy jak tak tez the and lub ten tej tego tym te to sie "
  + "kazdy kazdym kazdej kazdego kazde wszystkie wszystkich zawsze zadanie zadania zadaniu sprawa sprawy sprawie sprawe spraw "
  + "napisz przygotuj zrob pomoz prosze moze mozesz trzeba nalezy uzyj stosuj stosowac uzywac klient klienta klientem").split(/\s+/));
const slowa = (x) => norm(x).split(/[^a-z0-9]+/).filter((w) => w.length >= 3 && !STOP.has(w));
/** Hasła z pola „Kiedy używać”, które składają się z jednego znaczącego słowa. @returns {string[]} */
export function jednoslowne(k) {
  return String(k || "").split(/[;,\n]|\s(?:lub|albo|oraz|i)\s/i).map((a) => [...new Set(slowa(a))]).filter((t) => t.length === 1).map((t) => t[0]);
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
 * Kontrola jednego pliku skilla (tekst po normalizuj() i naPostacAplikacji()).
 * @param {(n: number) => string} [linia] opis miejsca dla numeru linii – gdy plik źródłowy miał nagłówek „---”
 * @returns {{bledy: string[], uwagi: string[], meta: {tytul: string, kiedy: string, wersja?: string, minLexai?: string}}}
 */
export function sprawdzSkill(id, tekst, linia = (n) => `linia ${n}`) {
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
  const szerokie = jednoslowne(k);
  if (szerokie.length) uwagi.push(`„Kiedy używać” ma hasła z jednego słowa (${szerokie.slice(0, 5).map((x) => `„${x}”`).join(", ")}) – LexAi dołączy skill do każdego zadania z takim słowem; napisz jedno zdanie bez wyliczeń`);

  const naglowki = linie.filter((l) => /^##\s+/.test(l)).map((l) => norm(l.replace(/^##\s+/, "").replace(/^\d+(?:\.\d+)*[.)]?\s+/, "")));
  const maSekcje = (nazwy) => nazwy.some((n) => naglowki.some((x) => x === norm(n) || x.startsWith(norm(n) + " ") || x.startsWith(norm(n) + ":") || x.startsWith(norm(n) + "(")));
  const opisSekcji = (nazwy) => `„## ${nazwy[0]}”` + (nazwy.length > 1 ? ` (albo ${nazwy.slice(1).map((n) => `„## ${n}”`).join(", ")})` : "");
  for (const s of SEKCJE_WYMAGANE) if (!maSekcje(s)) bledy.push(`brak sekcji ${opisSekcji(s)}`);
  for (const s of SEKCJE_ZALECANE) if (!maSekcje(s)) uwagi.push(`brak zalecanej sekcji ${opisSekcji(s)}`);

  tekst.split("\n").forEach((l, i) => { for (const p of ryzyko(l)) bledy.push(`${linia(i + 1)}: ${p} – przeformułuj zdanie`); });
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
        kiedy: p.meta.kiedy, ...(p.meta.opis ? { opis: p.meta.opis } : {}), ...(p.meta.wersja ? { wersja: p.meta.wersja } : {}), ...(p.meta.minLexai ? { minLexai: p.meta.minLexai } : {}),
        ...(p.zmieniono ? { zmieniono: p.zmieniono } : {}),
      };
    }),
  };
}
