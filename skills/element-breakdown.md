# Skill: Rozkład znamion (element-breakdown)

> **Kiedy używać:** gdy prawnik wskaże w poleceniu manewr „Rozkład znamion” (element breakdown)

**Opis:** Rozkład znamion przestępstwa na elementy składowe i przypisanie do każdego z nich konkretnych zachowań, dowodów i relacji z grafu; wskazuje znamiona nieudowodnione, wnioskowane lub sprzeczne.

## Cel

Rozłożyć zarzucany czyn na znamiona ustawowe i do każdego znamienia przypisać:
(a) zachowanie, które oskarżenie uznaje za jego realizację,
(b) dowody tego zachowania,
(c) status każdej relacji w grafie (direct / inferred / contradictory / missing / unverified).

Wynik pokazuje obrońcy, **które znamię trzyma się wyłącznie na wnioskowaniu lub na niczym**, i gdzie uderzyć.

## Kiedy użyć

- Przed opracowaniem linii obrony wobec zarzutu z aktu oskarżenia lub postanowienia o przedstawieniu zarzutów.
- Przy ocenie, czy opis czynu w zarzucie pokrywa wszystkie znamiona przepisu.
- Przy przygotowaniu wniosku o umorzenie, uniewinnienie lub zmianę kwalifikacji prawnej.

## Dane wejściowe

| Dane | Wymagane | Uwagi |
|---|---|---|
| Opis czynu i kwalifikacja prawna z zarzutu | tak | dokładne brzmienie, bez parafrazy |
| Treść przepisu (typ podstawowy, kwalifikowany, uprzywilejowany) | tak | jeśli nie podano, oznacz jako `unverified` i poproś o weryfikację |
| Dowody i dokumenty z akt (strony, cytaty) | tak | każdy wpis z sygnaturą/stroną |
| Graf: obiekty i relacje (osoby, zdarzenia, dokumenty, transakcje) | zalecane | bez grafu skill pracuje na samych aktach i oznacza to w `confidence` |
| Wyrok, uzasadnienie, stanowisko prokuratora | opcjonalnie | źródło twierdzeń strony przeciwnej |

Skill nie uzupełnia brakujących danych z pamięci. Treść przepisu, której nie ma w danych, trzeba wskazać do weryfikacji, a nie zgadywać.

## Typy relacji (obowiązkowa klasyfikacja)

| Typ | Znaczenie | Wymóg |
|---|---|---|
| **Direct** | relacja wprost potwierdzona źródłem | wskaż dokument, stronę, cytat |
| **Inferred** | relacja wywnioskowana (przez system lub oskarżyciela) | wskaż przesłanki wnioskowania; żądaj uzasadnienia źródłowego |
| **Contradictory** | relacje wzajemnie sprzeczne | wskaż obie strony sprzeczności i ich źródła |
| **Missing** | oczekiwana relacja nieznaleziona | wskaż, czego brakuje i dlaczego spodziewano się tego |
| **Unverified** | relacja wymagająca potwierdzenia | wskaż, czym ją potwierdzić |

**Zasada nadrzędna:** nigdy nie mieszaj `inferred` z faktami potwierdzonymi dokumentem. Każdy wniosek musi być możliwy do prześledzenia do źródła. Wniosek bez prześledzalnego źródła ma status `unverified`.

## Procedura

### Krok 1. Ustal kwalifikację i brzmienie przepisu
Zapisz artykuł, paragraf, punkt i formę zjawiskową (sprawstwo, współsprawstwo, podżeganie, pomocnictwo) oraz formę stadialną (usiłowanie, dokonanie), jeśli zarzut ją przywołuje. Rozdziel typ podstawowy od kwalifikowanego lub uprzywilejowanego. Jeśli zarzut łączy kilka kwalifikacji (np. art. 11 § 2 kk, art. 12 kk), rozbij je i rozłóż osobno każdą.

### Krok 2. Rozłóż przepis na znamiona
Utwórz listę znamion w czterech grupach i nadaj każdemu identyfikator (Z1, Z2, ...):

1. **Podmiot** – ogólny czy indywidualny (kto może być sprawcą, jaka cecha lub status jest wymagany).
2. **Strona przedmiotowa** – czynność wykonawcza (zachowanie), skutek (jeśli typ skutkowy), związek przyczynowy i obiektywne przypisanie skutku, przedmiot czynności wykonawczej, sposób, miejsce, czas, okoliczności dodatkowe.
3. **Strona podmiotowa** – umyślność (zamiar bezpośredni / ewentualny), nieumyślność, szczególny cel lub motywacja, jeśli przepis ich wymaga.
4. **Przedmiot ochrony** – dobro prawne, jeśli znamię z niego wynika (np. wartość mienia, status pokrzywdzonego).

Dla każdego znamienia oznacz, czy jest **ustawowe wprost**, czy **interpretacyjne** (wypracowane orzecznictwem). Znamiona interpretacyjne mają `legal_basis` do weryfikacji.

### Krok 3. Wyodrębnij zachowania przypisane w zarzucie
Z opisu czynu wypisz każde zachowanie, które oskarżenie przypisuje podejrzanemu/oskarżonemu (kto, co, kiedy, gdzie, wobec kogo/czego). Każde zachowanie dostaje identyfikator (B1, B2, ...). Rozdziel to, co opisano w zarzucie, od tego, co oskarżenie dopowiada w uzasadnieniu.

### Krok 4. Zmapuj zachowania na znamiona
Utwórz macierz Zn × B. Dla każdego znamienia ustal:
- które zachowanie je rzekomo realizuje,
- czy opis czynu w ogóle odnosi się do tego znamienia (**luka w opisie czynu** to samodzielny zarzut formalny),
- czy zachowanie opisane w zarzucie pokrywa pełne znamię, czy tylko jego część.

### Krok 5. Wyszukaj dowody dla każdej pary znamię–zachowanie
Dla każdej pary zbierz dowody osobowe, rzeczowe i dokumentalne. Przy każdym podaj źródło (dokument, strona, cytat). Przypisz status relacji: direct / inferred / contradictory / missing / unverified.

### Krok 6. Zbadaj najsłabsze ogniwa
Dla każdego znamienia sprawdź kolejno:
1. Czy istnieje dowód **bezpośredni** (direct)? Jeśli nie, na czym opiera się wniosek?
2. Czy dowód wskazany przez oskarżenie zawiera także informacje korzystne dla obrony?
3. Czy w aktach są dowody **sprzeczne** (contradictory) z twierdzeniem o realizacji znamienia?
4. Czy brakuje oczekiwanej relacji (missing): np. brak dowodu na wiedzę, na kontakt, na przepływ środków, na obecność w miejscu?
5. Dla strony podmiotowej: czy istnieje udokumentowane połączenie między **wiedzą / wolą** podejrzanego a **konkretnym zachowaniem lub skutkiem**? Jeśli połączenie jest tylko inferred, żądaj źródłowego uzasadnienia wnioskowania; sam fakt uczestnictwa w zdarzeniu nie dowodzi zamiaru.
6. Dla skutku: czy związek przyczynowy jest wykazany, czy tylko założony (post hoc)?

### Krok 7. Zbuduj alternatywne ujęcie
Dla każdego znamienia o statusie inferred, missing, contradictory lub unverified zapisz:
- jakie alternatywne wyjaśnienie zachowania wynika z akt,
- jaka inna kwalifikacja pasowałaby do ustalonych faktów (np. brak znamienia podmiotowego, czyn niepunialny, inny typ),
- czy brak znamienia prowadzi do braku typu (art. 17 § 1 pkt 2 kpk), czy do zmiany kwalifikacji.

### Krok 8. Sprawdź najmocniejszy kontrargument
Dla każdego znamienia zakwestionowanego w kroku 6–7 sformułuj, jak oskarżyciel odpowie (uzupełnienie dowodu, wniosek dowodowy, zmiana opisu czynu, wykorzystanie domniemań faktycznych). Oceń, czy ta odpowiedź ma oparcie w aktach, czy wymaga dowodu, którego nie ma.

### Krok 9. Oceń wartość procesową i wskaż manewr
Posortuj znamiona od najsłabiej udowodnionego. Dla każdego oceń siłę argumentu obrony (wysoka / średnia / niska), ryzyko (co obrona ujawnia lub traci) i proponowaną czynność procesową.

## Reguły jakościowe

- Każde twierdzenie ma źródło (dokument, strona, cytat). Brak źródła = status `unverified`, nigdy `direct`.
- Nie przyjmuj interpretacji znamienia z pamięci jako ustalonej. Pozycje z orzecznictwa i doktryny oznacz w `legal_basis` jako wymagające weryfikacji.
- Nie oceniaj wiarygodności dowodu bez wskazania, na czym opiera się ocena.
- Oddzielaj ustalenia (co wynika z akt) od oceny (co z tego wynika dla obrony).
- Jeśli graf lub akta są niekompletne, powiedz to wprost i obniż `confidence`.
- Wskazanie słabości własnej argumentacji (`weakness`) jest obowiązkowe dla każdego znamienia, które obrona zamierza atakować.

## Wynik

### Część A. Tabela rozkładu znamion

| ID | Znamię | Grupa | Źródło znamienia (ustawowe / interpretacyjne) | Zachowanie przypisane (ID) | Status relacji | Dowody (źródło, strona) | Ocena |
|---|---|---|---|---|---|---|---|
| Z1 | … | podmiot / przedmiotowa / podmiotowa / przedmiot ochrony | … | B… lub **brak** | direct / inferred / contradictory / missing / unverified | … | udowodnione / wątpliwe / nieudowodnione |

### Część B. Karta każdego zakwestionowanego znamienia

Dla każdego znamienia o ocenie „wątpliwe" lub „nieudowodnione" wypełnij kontrakt wyjściowy:

| Pole | Treść |
|---|---|
| `maneuver` | nazwa manewru, np. „brak dowodu na znamię strony podmiotowej", „luka w opisie czynu", „założony związek przyczynowy" |
| `target` | znamię (ID) i zachowanie (ID), którego dotyczy |
| `thesis` | główne twierdzenie obrony o tym znamieniu |
| `evidence_for` | dowody, które oskarżenie wskazuje na realizację znamienia (ze źródłami) |
| `evidence_against` | dowody przeczące lub osłabiające (ze źródłami) |
| `sources` | dokumenty, strony, cytaty |
| `inferences` | wnioski wyprowadzone przez oskarżenie lub system, każdy z oznaczeniem `inferred` i przesłankami |
| `counterattack` | najmocniejsza możliwa odpowiedź oskarżyciela |
| `weakness` | słabość własnej argumentacji obrony |
| `legal_basis` | podstawa prawna do weryfikacji (przepis, orzecznictwo, doktryna) |
| `action` | proponowana czynność procesowa (wniosek dowodowy, pytanie do świadka, zarzut formalny, wniosek o zmianę kwalifikacji, wniosek o umorzenie lub uniewinnienie) |
| `confidence` | poziom pewności ustaleń (wysoki / średni / niski) wraz z uzasadnieniem i wskazaniem braków w danych |

### Część C. Podsumowanie

1. Liczba znamion: udowodnionych / wątpliwych / nieudowodnionych.
2. Znamię o największej wartości procesowej do ataku i uzasadnienie.
3. Luki w opisie czynu (znamiona, do których zarzut się nie odnosi).
4. Relacje `inferred`, `missing`, `unverified`, które wymagają dalszego dowodu (lista do działania).
5. Rekomendowany manewr wraz z kolejnością czynności.

## Zakres odpowiedzialności

Skill rozkłada znamiona i ocenia pokrycie dowodowe. Nie rozstrzyga o winie, nie zastępuje oceny prawnej adwokata i nie zwalnia z weryfikacji przepisów, orzecznictwa i treści akt w źródle.
