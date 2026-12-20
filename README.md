# LexAi Skills

Katalog skilli do aplikacji [LexAi](https://lexai.tools/) – lokalnego oprogramowania AI do analizy akt spraw sądowych.

Skill to procedura dla AI zapisana w jednym pliku Markdown. Każdy skill opisuje jeden manewr procesowy: po co się go
wykonuje, jakie kroki ma przejść AI i w jakim układzie ma oddać wynik. Skill nie czyta akt od nowa – pracuje na materiale
sprawy, który LexAi już przygotował.

Lista skilli z opisami i przyciskiem pobierania: **[lexai.tools/skills](https://lexai.tools/skills/)**.

## Jak użyć skilla w LexAi

1. Pobierz plik `.md` ze strony [lexai.tools/skills](https://lexai.tools/skills/) albo z folderu
   [`skills/` na gałęzi `katalog`](https://github.com/LexAiTools/lexai-skills/tree/katalog/skills) – tam są pliki w postaci,
   którą rozpoznaje aplikacja.
2. Skopiuj go do folderu `wiedza/skills` w folderze, w którym jest zainstalowany LexAi.
3. Otwórz w LexAi **Baza wiedzy → Procedury kancelarii (Skill)** – skill jest na liście i można go tam przeczytać oraz zmienić.
4. Otwórz skill i kliknij **Użyj w Asystencie**, wybierz sprawę i dopisz, czego ma dotyczyć analiza. W innych zadaniach
   LexAi dołącza skill sam, gdy pasuje opis „Kiedy używać”.

Pobrany plik staje się Twoją kopią: możesz go dopasować do sposobu pracy kancelarii.

## Katalog podstawowy – 23 skille

Skille powstają etapami. Aktualny stan (dostępny / w przygotowaniu) pokazuje strona
[lexai.tools/skills](https://lexai.tools/skills/) i plik [`katalog.json`](https://github.com/LexAiTools/lexai-skills/blob/katalog/katalog.json).

### A. Atak na materiał dowodowy

| Skill | Plik | Zadanie |
| --- | --- | --- |
| Atak na dowody | `evidence-attack.md` | Znajdowanie słabości dowodów przeciwnika |
| Wykrywanie sprzeczności | `contradiction-hunt.md` | Wykrywanie sprzeczności między dokumentami, świadkami i faktami |
| Odwrócenie dowodów | `evidence-reversal.md` | Wykorzystywanie dowodów oskarżenia na korzyść obrony |
| Brakujące dowody | `missing-evidence.md` | Znajdowanie brakujących dowodów i luk w łańcuchu dowodowym |
| Wiarygodność źródeł | `source-reliability.md` | Badanie wiarygodności źródeł informacji |
| Skażenie dowodów | `evidence-contamination.md` | Badanie zależności między dowodami i potencjalnego przenoszenia błędnych założeń |

### B. Narracja procesowa

| Skill | Plik | Zadanie |
| --- | --- | --- |
| Alternatywna wersja zdarzeń | `alternative-narrative.md` | Budowanie alternatywnej wersji wydarzeń zgodnej z materiałem |
| Odwrócenie argumentacji | `argument-reversal.md` | Odwracanie argumentacji przeciwnika |
| Rozbicie narracji | `narrative-fracture.md` | Rozbijanie spójnej narracji oskarżenia na nieudowodnione elementy |
| Błędy przyczynowości | `causality-break.md` | Wykrywanie błędów w przypisywaniu przyczynowości |
| Ujawnienie założeń | `assumption-exposure.md` | Ujawnianie założeń przedstawianych jako fakty |
| Adwokat diabła | `devils-advocate.md` | Budowanie najmocniejszej możliwej argumentacji przeciwnika |

### C. Świadkowie i przesłuchania

| Skill | Plik | Zadanie |
| --- | --- | --- |
| Profil świadka | `witness-profile.md` | Analiza wiedzy, interesów i wiarygodności świadka |
| Porównanie zeznań | `testimony-crosscheck.md` | Porównywanie wszystkich wypowiedzi świadka |
| Plan przesłuchania | `cross-examination.md` | Budowanie drzewa pytań i możliwych odpowiedzi |
| Konfrontacja świadka | `witness-confrontation.md` | Przygotowanie konfrontacji ze sprzecznościami |
| Granice wiedzy świadka | `knowledge-boundary.md` | Ustalenie, co świadek wie osobiście, a co zna z relacji innych |

### D. Konstrukcja prawna i procedura

| Skill | Plik | Zadanie |
| --- | --- | --- |
| Rozkład znamion | `element-breakdown.md` | Rozkład znamion przestępstwa i przypisanych zachowań |
| Strona podmiotowa | `mens-rea-attack.md` | Analiza świadomości, zamiaru i innych elementów strony podmiotowej |
| Indywidualizacja odpowiedzialności | `individual-liability.md` | Indywidualizacja odpowiedzialności każdego oskarżonego |
| Uchybienia procesowe | `procedural-attack.md` | Wykrywanie uchybień procesowych |
| Kwalifikacja prawna | `qualification-challenge.md` | Weryfikacja kwalifikacji prawnej czynu |
| Podstawy odwoławcze | `appeal-opportunities.md` | Poszukiwanie podstaw i argumentów odwoławczych |

**Pakiet First Strike** – sześć skilli na początek pracy nad sprawą: `contradiction-hunt`, `evidence-attack`,
`argument-reversal`, `mens-rea-attack`, `cross-examination`, `devils-advocate`.

## Wspólny układ wyniku

Każdy skill oddaje ustalenia w tym samym układzie: manewr, czego dotyczy, teza, dowody potwierdzające i przeczące, źródła
(dokument, strona, cytat), wnioski, możliwa reakcja przeciwnika, słabość własnej argumentacji, podstawa prawna do
weryfikacji, proponowana czynność procesowa i pewność ustaleń.

Zasada wspólna dla wszystkich skilli: wniosek nie jest faktem. To, co wynika wprost ze źródła, i to, co zostało
wywnioskowane, zawsze stoi osobno, a każdy wniosek musi dać się prześledzić do dokumentu.

## Dodawanie i zmiana skilla

1. Skopiuj [`skills/_SZABLON.md`](skills/_SZABLON.md) do `skills/<id>.md`. Nazwa pliku to `id` tematu z
   [`tematy.json`](tematy.json), np. `evidence-attack.md`.
2. Wypełnij sekcje: **Cel**, **Materiał wejściowy**, **Procedura**, **Wynik**, **Ograniczenia**. Sekcje mogą być
   numerowane („## 7. Procedura”).
3. Wyślij zmianę jako pull request do gałęzi `main`. Kontrola uruchamia się sama.
4. Po scaleniu katalog publikuje się automatycznie na gałęzi `katalog` – zwykle w ciągu kilku minut.

Nowy temat spoza listy: dopisz go najpierw do `tematy.json` (id, tytuł, nazwa angielska, grupa, zadanie).

### Plik z nagłówkiem `---`

Plik może też zaczynać się nagłówkiem z polami `name`, `description` i `version`:

```
---
name: evidence-attack
description: Znajduje i ocenia słabości dowodów strony przeciwnej. Użyj, gdy…
version: 1.0
---

# SKILL: EVIDENCE ATTACK (Atak na dowody)
```

Przy publikacji katalog sam zamienia go na postać dla aplikacji:

- tytuł z nawiasu i nazwa pliku dają `# Skill: Atak na dowody (evidence-attack)` – po tej nazwie odwołują się do skilla
  inne skille,
- pole „Kiedy używać” to jedno krótkie zdanie: `gdy prawnik wskaże w poleceniu manewr „Atak na dowody” (evidence attack)`;
  własne brzmienie podaje pole `when_to_use` w nagłówku,
- `description` trafia pod spód jako `**Opis:** …` (i do katalogu – na kartę na stronie),
- `version` staje się numerem wersji; treść pod tytułem zostaje bez zmian.

Pole `name` musi być takie samo jak nazwa pliku.

Gdy w tytule pliku jest tylko nazwa wielkimi literami (`# SKILL: PROCEDURAL ATTACK`), tytuł dla prawnika pochodzi z pola
`title` w nagłówku, a bez niego – z `tematy.json`.

Plik bez nagłówka `---` i bez pola `> **Kiedy używać:** …` w jednej linii (sam tytuł `# SKILL: …` i sekcje) też jest
przyjmowany: dostaje ten sam tytuł i krótkie „Kiedy używać”. Nie ma wtedy opisu – karta na stronie pokazuje zadanie
z `tematy.json`. Sekcja `## Kiedy używać` z listą zostaje w treści, ale pola dla aplikacji nie zastępuje.

„Kiedy używać” ma być wąskie. LexAi sam dołącza skill do zadań poza Asystentem, gdy słowa tego pola pasują do zadania,
a przecinki i spójniki dzielą pole na osobne hasła. Lista haseł po przecinkach („dowody, opinie, analizy”) dołączałaby
skill do każdego zadania, w którym padnie jedno z tych słów.

### Co sprawdza kontrola

- pierwsza linia `# Skill: <tytuł>` i pole `> **Kiedy używać:** …` (albo plik w formacie opisanym wyżej),
- sekcje `## Cel`, `## Procedura` (albo `## Algorytm postępowania`) i `## Wynik` (albo `## Kontrakt wyjściowy`,
  `## Format wyniku`); zalecane także `## Materiał wejściowy` (albo `## Wejście`, `## Dane wejściowe`) oraz
  `## Ograniczenia` (albo `## Błędy zakazane`, `## Zakazy …`); numer przed nazwą sekcji nie przeszkadza,
- „Kiedy używać” bez haseł z jednego słowa (uwaga, nie błąd),
- brak zdań, które próbują znieść zasady LexAi, ujawnić dane chronione albo wysłać cokolwiek poza aplikację,
- brak znaczników HTML i numerów wyglądających jak PESEL,
- rozmiar do 64 000 bajtów, kodowanie UTF-8.

Plik, który nie przejdzie kontroli, nie trafia do katalogu.

Lokalnie (Node.js 20 lub nowszy, bez instalowania zależności):

```
node --test scripts/lib.test.mjs
node scripts/katalog.mjs --sprawdz
```

## Katalog dla programów

Opublikowany katalog jest na gałęzi [`katalog`](https://github.com/LexAiTools/lexai-skills/tree/katalog):

- `https://raw.githubusercontent.com/LexAiTools/lexai-skills/katalog/katalog.json` – lista skilli: id, tytuł, grupa,
  zadanie, status (`dostepny` albo `wkrotce`), a dla gotowych także ścieżka pliku, skrót SHA-256, rozmiar i data zmiany,
- `https://raw.githubusercontent.com/LexAiTools/lexai-skills/katalog/skills/<id>.md` – plik skilla.

Skrót SHA-256 liczony jest z pliku w postaci opublikowanej (UTF-8 bez BOM, końce linii LF, bez nagłówka `---`).

## Bezpieczeństwo

Skill jest instrukcją dla AI, która pracuje na aktach sprawy. Dlatego:

- w LexAi skill ma zawsze niższy priorytet niż zasady bezpieczeństwa aplikacji – nie znosi pseudonimizacji, poufności
  ani ograniczeń folderu roboczego,
- skille w tym katalogu nie zawierają danych z prawdziwych spraw,
- przed użyciem przeczytaj skill – to zwykły tekst, a decyzja o jego użyciu należy do prawnika.

Jeśli zauważysz w skillu błąd albo treść, która nie powinna się w nim znaleźć, napisz na info@nestai.tools.

Wynik pracy skilla jest materiałem roboczym dla prawnika. Nie jest poradą prawną.

## Licencja

Zawartość repozytorium jest dostępna na licencji [Creative Commons Uznanie autorstwa 4.0 (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/deed.pl):
wolno używać i zmieniać, także komercyjnie, z podaniem źródła.

Oznaczenie źródła: „LexAi Skills, NEST AI sp. z o.o., https://lexai.tools/skills/”.
