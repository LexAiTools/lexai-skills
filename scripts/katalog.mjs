// Kontrola skilli i budowa katalogu.
//   node scripts/katalog.mjs            – kontrola + zapis dist/ (katalog.json i skills/*.md w postaci do publikacji)
//   node scripts/katalog.mjs --sprawdz  – sama kontrola
// Kod wyjścia 1, gdy którykolwiek plik nie przechodzi kontroli – wtedy nic nie jest publikowane.
import { readFileSync, readdirSync, writeFileSync, mkdirSync, rmSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { normalizuj, naPostacAplikacji, sprawdzSkill, sprawdzTematy, zbudujKatalog } from "./lib.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SKILLS = join(ROOT, "skills");
const DIST = join(ROOT, "dist");
const tylkoKontrola = process.argv.includes("--sprawdz");

// data ostatniej zmiany pliku z historii Git (brak historii, np. plik jeszcze niezapisany w repozytorium – bez daty)
const zmieniono = (rel) => {
  try { return execFileSync("git", ["log", "-1", "--format=%cs", "--", rel], { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim() || undefined; } catch { return undefined; }
};

const bledy = [], uwagi = [];
let tematy;
try { tematy = JSON.parse(readFileSync(join(ROOT, "tematy.json"), "utf8")); } catch (e) { console.error(`✗ tematy.json: ${e.message}`); process.exit(1); }
bledy.push(...sprawdzTematy(tematy));
const znane = new Set((tematy.skille || []).map((s) => s.id));

const pliki = new Map();
for (const nazwa of existsSync(SKILLS) ? readdirSync(SKILLS).sort() : []) {
  if (nazwa.startsWith("_") || nazwa.startsWith(".")) continue; // szablon i pliki pomocnicze
  const gdzie = `skills/${nazwa}`;
  if (!nazwa.endsWith(".md")) { bledy.push(`${gdzie}: w folderze skills/ mogą być tylko pliki .md`); continue; }
  const id = nazwa.slice(0, -3);
  if (!znane.has(id)) { bledy.push(`${gdzie}: brak tematu „${id}” w tematy.json – dopisz go tam albo popraw nazwę pliku`); continue; }
  const n = normalizuj(readFileSync(join(SKILLS, nazwa)));
  if (n.bledy.length) { bledy.push(...n.bledy.map((b) => `${gdzie}: ${b}`)); continue; }
  // plik w formacie autora (nagłówek „---” albo sam tytuł „# SKILL: …”) jest publikowany w postaci, którą rozpoznaje aplikacja
  const a = naPostacAplikacji(id, n.tekst, tematy.skille.find((s) => s.id === id));
  if (a.bledy.length) { bledy.push(...a.bledy.map((b) => `${gdzie}: ${b}`)); continue; }
  const w = sprawdzSkill(id, a.tekst, a.linia);
  bledy.push(...w.bledy.map((b) => `${gdzie}: ${b}`));
  uwagi.push(...w.uwagi.map((u) => `${gdzie}: ${u}`));
  if (!w.bledy.length) pliki.set(id, { tekst: a.tekst, meta: { ...w.meta, ...(a.opis ? { opis: a.opis } : {}) }, zmieniono: zmieniono(gdzie) });
}

for (const u of uwagi) console.warn(`! ${u}`);
if (bledy.length) {
  for (const b of bledy) console.error(`✗ ${b}`);
  console.error(`\nKontrola nie przeszła: ${bledy.length} ${bledy.length === 1 ? "błąd" : "błędów"}. Nic nie zostało opublikowane.`);
  process.exit(1);
}

const katalog = zbudujKatalog(tematy, pliki);
const gotowe = katalog.skille.filter((s) => s.status === "dostepny").length;
console.log(`✓ Kontrola przeszła: ${katalog.skille.length} tematów, ${gotowe} gotowych skilli, ${katalog.skille.length - gotowe} w przygotowaniu.`);
if (tylkoKontrola) process.exit(0);

rmSync(DIST, { recursive: true, force: true });
mkdirSync(join(DIST, "skills"), { recursive: true });
writeFileSync(join(DIST, "katalog.json"), JSON.stringify(katalog, null, 2) + "\n", "utf8");
for (const [id, p] of pliki) writeFileSync(join(DIST, "skills", `${id}.md`), p.tekst, "utf8");
writeFileSync(join(DIST, "README.md"), [
  "# LexAi Skills – opublikowany katalog",
  "",
  "Ta gałąź powstaje automatycznie z gałęzi `main` po przejściu kontroli. Nie edytuj jej ręcznie.",
  "",
  "- `katalog.json` – lista skilli dla strony https://lexai.tools/skills/ i aplikacji LexAi",
  "- `skills/` – pliki skilli w postaci do pobrania",
  "",
].join("\n"), "utf8");
console.log(`✓ Zapisano dist/ (katalog.json + ${pliki.size} plików skilli).`);
