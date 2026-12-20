# Skill: Granice wiedzy świadka (knowledge-boundary)

> **Kiedy używać:** gdy prawnik wskaże w poleceniu manewr „Granice wiedzy świadka” (knowledge boundary)

**Opis:** Ustala, co świadek wie osobiście (z własnej percepcji), a co zna z relacji innych osób, z dokumentów, z domysłu lub z wiedzy nabytej po zdarzeniu. Dla każdego twierdzenia wyznacza granicę wiedzy świadka, wskazuje, gdzie świadek ją przekracza, i jak obrona może to wykorzystać (ograniczenie wartości dowodowej, pytania na rozprawie, wniosek dowodowy). Nie ocenia, czy świadek mówi prawdę, tylko skąd mógł to wiedzieć.

## Cel

Ustalić, co świadek wie **osobiście** (z własnej percepcji), a co zna **z relacji innych osób, z dokumentów, z domysłu lub z wiedzy nabytej po zdarzeniu**. Skill wyznacza dla każdego twierdzenia świadka granicę jego wiedzy i wskazuje, gdzie świadek tę granicę przekracza, oraz jak obrona może to wykorzystać (ograniczenie wartości dowodowej, pytania na rozprawie, wniosek dowodowy).

Skill nie ocenia, czy świadek mówi prawdę. Ocenia, **skąd świadek mógł to wiedzieć**.

## Kiedy używać

- Zeznania obciążające opierają się na „wiem, że…", „słyszałem, że…", „wszyscy wiedzieli…", „było oczywiste, że…".
- Świadek relacjonuje cudze zamiary, wiedzę, motywy lub stany psychiczne (typowo w sprawach o świadomość lub zamiar sprawcy).
- Świadek zmienił treść zeznań między przesłuchaniami i podejrzewasz, że jego wiedza uległa „uzupełnieniu" po zdarzeniu.
- Świadek zeznaje o zdarzeniach, przy których nie był obecny.
- Zeznania kilku świadków są zaskakująco zbieżne w szczegółach, których żaden nie mógł znać osobiście.

## Dane wejściowe

1. Protokoły przesłuchań świadka (wszystkie, w porządku chronologicznym), w tym zeznania z postępowania przygotowawczego i z rozprawy.
2. Graf akt: osoby, zdarzenia, dokumenty, relacje, daty (jeśli dostępny).
3. Teza oskarżenia, do której zeznanie ma się odnosić.
4. Chronologia: data zdarzenia, daty przesłuchań, daty udostępnienia akt i kontaktów świadka z innymi osobami (jeśli znane).

Gdy brak któregoś elementu, skill wykonuje analizę na dostępnych danych i oznacza lukę jako `Missing`. Nie zgaduje.

## Klasyfikacja źródła wiedzy

Każde ustalone twierdzenie świadka musi otrzymać **jedną** kategorię źródła wiedzy:

| Kod | Źródło wiedzy | Znaczenie |
|---|---|---|
| P | Percepcja własna | Świadek sam widział, słyszał, czuł, dotknął, uczestniczył. Wymaga wskazania zmysłu, miejsca i momentu. |
| R1 | Relacja bezpośrednia | Świadek usłyszał od uczestnika lub obserwatora zdarzenia (jeden poziom pośrednictwa). |
| R2+ | Relacja wielostopniowa | Informacja przeszła przez dwie lub więcej osób. Każdy poziom obniża wiarygodność. |
| D | Dokument | Świadek zna treść z pisma, maila, nagrania lub wydruku. Nie wie nic ponad dokument. |
| W | Wniosek lub ocena | Świadek wyprowadził twierdzenie z faktów, których nie przytacza, albo wyraża opinię, domysł, przekonanie. |
| N | Wiedza nabyta po zdarzeniu | Świadek dowiedział się później: z akt, z przesłuchań, od pokrzywdzonego, od innych świadków, z mediów, od pełnomocnika. |
| O | Wiedza „ogólna" | „Wszyscy wiedzieli", „było powszechnie wiadome", „w firmie tak się robiło". Brak wskazania źródła. |
| ? | Nieustalone | Z treści zeznania nie wynika, skąd świadek to wie. |

Kategorie P zawsze wymagają weryfikacji warunków percepcji (krok 5). Kategorie R2+, W, N, O i ? są kandydatami do kwestionowania.

## Typy relacji w grafie (obowiązują w całej analizie)

| Typ | Znaczenie dla analizy |
|---|---|
| Direct | Relacja bezpośrednio potwierdzona źródłem (cytat, strona, dokument). |
| Inferred | Relacja wywnioskowana przez system lub analizującego. Wymaga uzasadnienia źródłowego. |
| Contradictory | Relacje wzajemnie sprzeczne. |
| Missing | Oczekiwana relacja nieznaleziona (np. brak dowodu, że świadek był w danym miejscu). |
| Unverified | Relacja wymagająca potwierdzenia. |

**Zasada nadrzędna:** nie wolno mieszać `Inferred` z faktami potwierdzonymi dokumentami. Każdy wniosek musi być możliwy do prześledzenia do źródła (dokument, strona, cytat). Wniosek bez źródła jest oznaczany jako `Unverified`, nie jako ustalenie.

## Procedura

### Krok 1. Rozbij zeznania na twierdzenia atomowe
Podziel zeznania świadka na pojedyncze, sprawdzalne twierdzenia. Jedno zdanie może zawierać kilka twierdzeń o różnym źródle wiedzy („Kowalski wiedział, że towar jest kradziony, bo rozmawiał z Nowakiem" to co najmniej trzy twierdzenia: rozmowa, treść rozmowy, stan wiedzy Kowalskiego).
Dla każdego zapisz: numer, treść dosłowną, lokalizację (protokół, strona, data przesłuchania).

### Krok 2. Oddziel fakt od oceny
Dla każdego twierdzenia oznacz, czy jest:
- **faktem** (zdarzenie, zachowanie, słowa),
- **oceną** (np. „agresywny", „podejrzany", „oszukał"),
- **wnioskiem o cudzym stanie wewnętrznym** (zamiar, wiedza, motyw, strach).

Twierdzenia o cudzym stanie wewnętrznym domyślnie otrzymują kategorię W, chyba że świadek przytacza konkretne słowa lub zachowania, z których to wywodzi. Wtedy rozbij je na te słowa i zachowania (kategoria P lub R) oraz wniosek (kategoria W).

### Krok 3. Ustal deklarowane źródło wiedzy
Dla każdego twierdzenia ustal, co świadek **sam** wskazał jako źródło („widziałem", „powiedział mi", „dowiedziałem się z…", „czytałem"). Zacytuj fragment wskazujący źródło.
Gdy świadek źródła nie wskazał, nadaj kategorię `?` i oznacz relację świadek–zdarzenie jako `Missing`.

### Krok 4. Zbuduj łańcuch przekazu dla relacji
Dla każdego twierdzenia R1, R2+ i N odtwórz łańcuch:

`zdarzenie → pierwotny obserwator → (pośrednicy) → świadek`

Dla każdego ogniwa ustal: kto, kiedy, w jakich okolicznościach przekazał informację, czy ogniwo zostało przesłuchane i czy potwierdziło przekaz. Każde ogniwo oznacz typem relacji (`Direct`, `Inferred`, `Missing`, `Unverified`).
Ogniwo, którego istnienia nie potwierdza żadne źródło poza deklaracją świadka, jest `Unverified`.

### Krok 5. Zweryfikuj warunki percepcji dla kategorii P
Dla każdego twierdzenia P sprawdź, czy z akt wynika, że świadek mógł to osobiście postrzec:
- obecność w miejscu i czasie (relacja świadek–miejsce–czas),
- odległość, oświetlenie, przeszkody, czas obserwacji,
- czas trwania zdarzenia w relacji do poziomu szczegółowości zeznania,
- stan świadka (zmęczenie, alkohol, stres, uwaga skupiona na czym innym),
- język i zrozumienie treści rozmowy (jeśli dotyczy słów).

Brak potwierdzenia któregokolwiek warunku oznacz jako `Missing`. Sprzeczne dane (np. świadek wskazuje, że stał w miejscu A, a z innych dowodów wynika, że był w miejscu B) oznacz jako `Contradictory`.

### Krok 6. Wykryj zanieczyszczenie wiedzy (knowledge contamination)
Porównaj zeznania świadka chronologicznie. Szukaj:
- szczegółów, które pojawiły się dopiero w późniejszym przesłuchaniu, a nie było ich we wcześniejszym,
- szczegółów, które wcześniej nie pojawiły się mimo bezpośrednich pytań,
- dosłownych lub quasi-dosłownych zbieżności z zeznaniami innych świadków, dokumentami lub treścią zarzutów,
- sformułowań prawniczych lub aktowych w ustach świadka niebędącego prawnikiem,
- zdarzeń między przesłuchaniami, które mogły dostarczyć wiedzy (udostępnienie akt, konfrontacja, rozmowa z pokrzywdzonym, kontakt z mediami, kontakt z oskarżycielem posiłkowym lub jego pełnomocnikiem).

Dla każdego takiego przypadku zapisz hipotezę: **szczegół X mógł pochodzić ze źródła Y** i oznacz ją jako `Inferred` z uzasadnieniem źródłowym (daty, numery kart). Bez uzasadnienia źródłowego hipotezę oznacz `Unverified`.

### Krok 7. Przeprowadź test granicy wiedzy
Dla każdego twierdzenia kategorii R2+, D, W, N, O, `?` odpowiedz na pięć pytań:

1. Czy świadek wskazał, skąd to wie?
2. Czy to źródło jest w aktach (i można je zweryfikować)?
3. Czy twierdzenie wykracza poza treść źródła?
4. Czy świadek odróżnia to, co zobaczył, od tego, co usłyszał lub wywnioskował?
5. Czy jest inna osoba (pierwotny obserwator), której przesłuchanie dałoby wiedzę z pierwszej ręki?

Odpowiedzi „nie" na pytania 1, 2, 4 lub „tak" na pytania 3 i 5 oznaczają przekroczenie granicy wiedzy.

### Krok 8. Sprawdź informację korzystną dla obrony w zeznaniu
Zanim uznasz twierdzenie za przeznaczone do zakwestionowania, sprawdź, czy:
- dowód potwierdzający twierdzenie nie zawiera także informacji korzystnej dla obrony,
- granica wiedzy świadka nie wyznacza jednocześnie czegoś, czego **nie widział** (np. nie widział udziału oskarżonego), co samo w sobie jest korzystne,
- świadek nie potwierdza w części P okoliczności ważnych dla obrony, które chciałbyś zachować.

Ten krok chroni przed zniszczeniem własnego dowodu przy atakowaniu świadka.

### Krok 9. Zbuduj argumentację obrony
Dla każdego twierdzenia, które przekracza granicę wiedzy, sformułuj:
- co świadek **faktycznie** wie osobiście (ograniczone, pewne jądro zeznania),
- co świadek **przejął od innych** lub **wywnioskował**,
- do jakiej części tezy oskarżenia zeznanie realnie się odnosi, a do jakiej nie,
- czy zeznanie, po odjęciu elementów spoza granicy wiedzy, nadal wspiera tezę oskarżenia.

### Krok 10. Przewidź kontrargument i oceń siłę
Wskaż najmocniejszy kontrargument oskarżenia (np. że świadek jest wiarygodny w części P, że relacja jest potwierdzona innymi dowodami, że świadek jest osobą doświadczoną, której ocena ma znaczenie, że kategoria W wynika z konkretnych zachowań przytoczonych w zeznaniu, że łańcuch przekazu jest potwierdzony przez pierwotnego obserwatora).
Oceń siłę argumentu obrony: **wysoka / średnia / niska**, z uzasadnieniem. Oceń wartość procesową: czy realnie zmienia ocenę dowodu, czy tylko go osłabia.

### Krok 11. Zaproponuj czynność procesową
Dobierz czynność do wyniku, np.:
- pytania do świadka na rozprawie (krzyżowe, ustalające źródło wiedzy, rozdzielające fakt od oceny),
- wniosek o przesłuchanie pierwotnego obserwatora,
- wniosek o odczytanie wcześniejszych zeznań i ujawnienie sprzeczności,
- wniosek o przedstawienie dokumentu, na którym świadek się opiera,
- wniosek o ustalenie kontaktów świadka z innymi osobami po zdarzeniu,
- uwaga w mowie końcowej o ograniczonej wartości dowodowej zeznania,
- brak działania, jeżeli zakwestionowanie szkodzi obronie (wynik kroku 8).

## Zasady jakości

1. **Cytuj, nie parafrazuj.** Każde twierdzenie i każde źródło wiedzy poparte dosłownym cytatem z protokołu, z numerem karty.
2. **Nie dodawaj faktów.** Skill nie uzupełnia akt wiedzą spoza nich. Brak informacji to `Missing`, nie domniemanie.
3. **Wniosek ≠ fakt.** Każdy wniosek oznacz `Inferred` lub `Unverified` i wskaż, z jakich źródeł wynika.
4. **Fragment, nie całość.** Jedno zeznanie może zawierać część P, część R i część W. Ocena dotyczy każdego twierdzenia osobno, nie świadka jako całości.
5. **Granica wiedzy nie jest zarzutem kłamstwa.** Wynik analizy dotyczy tego, co świadek mógł wiedzieć, nie jego szczerości. Nie sugeruj złej woli bez dowodu.
6. **Podstawy prawne tylko do weryfikacji.** Wskazane przepisy są podpowiedzią, każdorazowo wymagają sprawdzenia w aktualnym brzmieniu i orzecznictwie.
7. **Nie oceniaj prawdziwości relacji.** Ustalaj, czy świadek jest właściwym źródłem informacji, nie czy informacja jest prawdziwa.

## Wynik (kontrakt wyjściowy)

Dla każdego twierdzenia, które przekracza granicę wiedzy, zwróć rekord:

| Pole | Zawartość |
|---|---|
| maneuver | `knowledge-boundary` + wariant: `hearsay` / `inference-as-fact` / `post-event-knowledge` / `anonymous-consensus` / `perception-gap` / `unknown-source` |
| target | Świadek i twierdzenie (numer, cytat, karta akt) |
| thesis | Główne twierdzenie obrony: co świadek faktycznie wie osobiście, a czego nie wie |
| evidence_for | Dowody potwierdzające, że świadek przekracza granicę wiedzy (cytaty, karty, daty, brak źródła) |
| evidence_against | Dowody, że świadek mógł wiedzieć osobiście (obecność, relacja potwierdzona przez pierwotnego obserwatora, dokument) |
| sources | Dokumenty, strony i cytaty. Każde źródło z typem relacji: Direct / Inferred / Contradictory / Missing / Unverified |
| inferences | Wnioski wyprowadzone przez analizę, jawnie oznaczone `Inferred`, każdy z uzasadnieniem źródłowym lub oznaczony `Unverified` |
| counterattack | Najmocniejsza reakcja oskarżenia |
| weakness | Słabość własnej argumentacji (np. część P zeznania jest mocna, a korzystna informacja w zeznaniu może zniknąć po ataku) |
| legal_basis | Przepisy do weryfikacji (patrz niżej) |
| action | Proponowana czynność procesowa |
| confidence | Pewność ustaleń: wysoka / średnia / niska, z uzasadnieniem |

Dodatkowe pola skillu:

| Pole | Zawartość |
|---|---|
| source_category | Kod źródła wiedzy (P, R1, R2+, D, W, N, O, ?) |
| declared_source | Co świadek sam wskazał jako źródło (cytat) lub `brak` |
| chain | Łańcuch przekazu z typami relacji dla każdego ogniwa (dla R1, R2+, N) |
| perception_check | Wynik kroku 5 dla kategorii P: potwierdzone / `Missing` / `Contradictory` |
| contamination | Wynik kroku 6: hipoteza zanieczyszczenia wiedzy z uzasadnieniem lub `brak` |
| defense_value_check | Wynik kroku 8: czy zakwestionowanie nie szkodzi obronie |

Na końcu raportu dołącz **mapę granicy wiedzy świadka**: tabelę wszystkich twierdzeń z kolumnami: nr, twierdzenie, kategoria źródła, typ relacji, status (w granicy / poza granicą / do ustalenia).

## Podstawy prawne (do weryfikacji w aktualnym brzmieniu i orzecznictwie)

- art. 190 § 1 k.p.k. – świadek zeznaje o wszystkim, co jest mu wiadome na temat okoliczności, o których ma zeznawać,
- art. 191 k.p.k. oraz art. 233 k.k. – pouczenie świadka i odpowiedzialność za fałszywe zeznania,
- art. 171 § 1 k.p.k. – swobodna wypowiedź, a następnie pytania uzupełniające i kontrolne,
- art. 171 § 4 k.p.k. – zakaz pytań sugerujących,
- art. 172 k.p.k. – konfrontacja,
- art. 174 k.p.k. – zeznania nie mogą zastępować dokumentów,
- art. 389 i art. 391 k.p.k. – odczytywanie protokołów zeznań,
- art. 5 § 2 k.p.k. – rozstrzyganie nie dających się usunąć wątpliwości na korzyść oskarżonego,
- art. 7 i art. 410 k.p.k. – swobodna ocena dowodów oraz oparcie orzeczenia na ujawnionych dowodach.

Skill nie rozstrzyga o dopuszczalności zeznań de auditu ani o ich wadze w konkretnej sprawie. Wskazuje materiał do argumentacji, którą prawnik weryfikuje samodzielnie.

## Przykład działania

**Zeznanie świadka (fragment):** „Wiem, że Jan K. od początku wiedział, że faktury są puste. Wszyscy w firmie o tym mówili, a poza tym Anna M. mi powiedziała, że widziała, jak je wystawiał."

**Rozbicie (kroki 1–3):**

| Nr | Twierdzenie | Kategoria | Deklarowane źródło |
|---|---|---|---|
| 1 | Jan K. wiedział, że faktury są puste | W | brak |
| 2 | „Wszyscy w firmie o tym mówili" | O | brak konkretnych osób |
| 3 | Anna M. widziała, jak Jan K. wystawiał faktury | R1 | „Anna M. mi powiedziała" |

**Łańcuch (krok 4):** zdarzenie (wystawienie faktur) → Anna M. → świadek. Ogniwo „Anna M. widziała" jest `Unverified`, jeśli Anna M. nie została przesłuchana. Ogniwo „Anna M. powiedziała świadkowi" jest `Direct` tylko w zakresie deklaracji świadka.

**Test granicy (krok 7):** twierdzenie 1 nie ma źródła ani przytoczonych zachowań Jana K. Wniosek o jego wiedzy jest `Inferred`, bez uzasadnienia źródłowego, więc `Unverified`. Twierdzenie 3 pochodzi z relacji, a istnieje osoba z wiedzą z pierwszej ręki.

**Rekomendacja:** wniosek o przesłuchanie Anny M.; na rozprawie pytania ustalające, skąd świadek wie o stanie wiedzy Jana K.; w mowie końcowej wskazanie, że zeznanie w części dotyczącej świadomości sprawcy nie opiera się na percepcji własnej. Wcześniej wykonać krok 8: sprawdzić, czy świadek nie potwierdza w części P okoliczności korzystnych dla obrony (np. że Jan K. nie miał dostępu do dokumentów księgowych).
