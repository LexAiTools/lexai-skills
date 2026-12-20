# Skill: Polowanie na sprzeczności (contradiction-hunt)

> **Kiedy używać:** gdy prawnik wskaże w poleceniu manewr „Polowanie na sprzeczności” (contradiction hunt)

**Opis:** Wykrywa, weryfikuje i ocenia sprzeczności między dokumentami, świadkami, wyjaśnieniami, opiniami, danymi cyfrowymi i twierdzeniami stron, odsiewa sprzeczności pozorne i przekłada sprzeczności rzeczywiste na manewr procesowy. Użyj, gdy użytkownik prosi o "sprzeczności", "rozbieżności w zeznaniach", "contradiction hunt", "porównaj zeznania", "czy świadek zmieniał wersję", "co się nie zgadza w aktach".

## 1. Cel

Znaleźć w materiale sprawy wszystkie rzeczywiste sprzeczności, oddzielić je od sprzeczności pozornych, ocenić, które z nich mają znaczenie dla rozstrzygnięcia, i wskazać, jak je wykorzystać procesowo.

Skill nie porównuje dokumentów „na oko". Działa w czterech ruchach:

1. **Atomizacja** - każde źródło rozbija na twierdzenia elementarne o jednolitej strukturze.
2. **Kotwiczenie** - porównuje tylko twierdzenia dotyczące tego samego zdarzenia, obiektu lub cechy (tej samej kotwicy).
3. **Filtrowanie** - każdą wykrytą rozbieżność przepuszcza przez testy pozorności i łagodnych wyjaśnień.
4. **Eksploatacja** - dla sprzeczności, które przetrwały, wybiera kierunek: którą wersję wspieramy, albo dlaczego żadnej nie da się przyjąć.

Sprzeczność sama w sobie nie jest argumentem. Argumentem jest dopiero odpowiedź na pytanie: **co z niej wynika dla twierdzenia, które ma udowodnić przeciwnik**.

## 2. Kiedy używać, a kiedy nie

**Używaj, gdy:**
- w sprawie jest kilka relacji tego samego zdarzenia (świadkowie, wyjaśnienia, notatki, nagrania);
- ten sam świadek był przesłuchiwany więcej niż raz;
- zeznania można zestawić z dokumentami lub danymi obiektywnymi (billingi, logowania, monitoring, GPS, operacje bankowe, metadane);
- przygotowujesz przesłuchanie, konfrontację, wniosek o odczytanie wcześniejszych zeznań, apelację z zarzutem błędu w ustaleniach faktycznych;
- chcesz sprawdzić własnych świadków przed rozprawą (tryb obronny, pkt 7, krok 10).

**Nie używaj samodzielnie, gdy:**
- chodzi o słabość pojedynczego dowodu niezwiązaną z innym dowodem (legalność, łańcuch przechowania) - użyj `evidence-attack`;
- sprzeczność dotyczy wyłącznie wiedzy lub zamiaru - przekaż ustalenie do `mens-rea-attack`;
- znaleziona sprzeczność działa na naszą korzyść tylko przy innej interpretacji dowodu - przekaż do `argument-reversal`.

## 3. Wejście

| Wejście | Wymagane | Opis |
|---|---|---|
| Materiał źródłowy | Tak | Protokoły przesłuchań, wyjaśnienia, notatki, dokumenty, opinie, dane cyfrowe - każdy z lokalizacją (tom, karta, strona, plik, znacznik czasu) i datą sporządzenia |
| Twierdzenia stron | Tak | Akt oskarżenia, pozew, uzasadnienie, pisma - z lokalizacją |
| Graf sprawy | Zalecane | Obiekty i relacje z typem i źródłem |
| Oś czasu sprawy | Zalecane | Daty czynności procesowych, ujawnień dowodów, kontaktów między świadkami, publikacji medialnych |
| Strona, którą reprezentujemy | Tak | Bez tego nie da się ocenić, czy sprzeczność jest atutem, czy zagrożeniem |
| Etap postępowania | Zalecane | Wpływa na dostępne manewry i moment ich użycia |

Jeżeli brakuje grafu, skill buduje graf roboczy z twierdzeń elementarnych (krok 1) i oznacza wszystkie relacje jako zbudowane przez skill.

## 4. Zasady nadrzędne

1. **Sprzeczność wymaga dwóch źródeł.** Każda sprzeczność ma dokładnie wskazane obie strony: dokument, lokalizację i dosłowny cytat. Bez drugiej strony nie ma sprzeczności, jest najwyżej wątpliwość.
2. **Brak ≠ zaprzeczenie.** To, że świadek o czymś nie wspomina, nie jest sprzecznością z innym świadkiem, który o tym mówi. To relacja `Missing` (milczenie), oceniana osobno (typ C8).
3. **Porównuj tylko w obrębie tej samej kotwicy.** Dwa twierdzenia o różnych zdarzeniach, momentach lub obiektach nie mogą być sprzeczne. Najczęstszy błąd to wykrycie „sprzeczności" między opisami dwóch różnych chwil.
4. **Sprzeczność między wnioskami to nie sprzeczność między faktami.** Jeżeli choć jedna strona porównania jest `Inferred`, cała sprzeczność dostaje status co najwyżej `Inferred` i trzeba ją oznaczyć jako sprzeczność wnioskowania, nie dowodów.
5. **Najpierw łagodne wyjaśnienie, potem zarzut.** Żadna sprzeczność nie trafia do rekomendacji przed testem pozorności (krok 5) i testem łagodnych wyjaśnień (krok 6).
6. **Sprzeczność jest symetryczna.** Ta sama metoda działa przeciwko naszym świadkom. Skill zawsze raportuje sprzeczności we własnym materiale.
7. **Podstawa prawna do weryfikacji.** Przepisy są kierunkiem, nie pewnikiem. Skill nie tworzy sygnatur orzeczeń z pamięci; pisze „wymaga wyszukania orzecznictwa w zakresie: ...".

## 5. Klasyfikacja relacji

| Typ | Znaczenie | Rola w polowaniu na sprzeczności |
|---|---|---|
| `Direct` | Relacja bezpośrednio potwierdzona źródłem | Pełnowartościowa strona porównania |
| `Inferred` | Relacja wywnioskowana przez przeciwnika lub system | Może być stroną porównania tylko jako „sprzeczność wnioskowania"; trzeba wskazać, z czego wniosek wyprowadzono |
| `Contradictory` | Relacje wzajemnie sprzeczne | Wynik tego skilla - nadawany dopiero po krokach 5 i 6 |
| `Missing` | Oczekiwana relacja nieznaleziona | Podstawa typu C8 (milczenie znaczące); nigdy nie jest sama w sobie sprzecznością |
| `Unverified` | Relacja wymagająca potwierdzenia | Sprzeczność z udziałem takiej relacji jest tylko kandydatem do weryfikacji |

**Reguła siły pary:** sprzeczność jest tak mocna jak słabsza z dwóch stron. Para `Direct × Direct` może dać sprzeczność udokumentowaną. Para `Direct × Unverified` daje kandydata. Para z udziałem `Inferred` daje sprzeczność wnioskowania.

## 6. Taksonomia sprzeczności

| Kod | Typ | Test | Przykład |
|---|---|---|---|
| C1 | Wykluczenie logiczne | Czy oba twierdzenia mogą być prawdziwe jednocześnie? Jeśli nie - C1 | „Drzwi były zamknięte" / „Wszedł przez otwarte drzwi" w tej samej chwili |
| C2 | Niemożliwość czasowa | Czy czas, kolejność lub czas trwania wykluczają jedno z twierdzeń? | Świadek widział A o 14:10 w Krakowie; logowanie A z karty w Gdańsku o 14:05 |
| C3 | Niemożliwość fizyczna lub przestrzenna | Czy warunki (odległość, oświetlenie, widoczność, przeszkody, zasięg) pozwalały na opisane spostrzeżenie lub działanie? | Świadek „widział twarz" z 80 m nocą bez oświetlenia |
| C4 | Rozbieżność ilościowa | Czy liczby, kwoty, liczby osób, odległości różnią się ponad próg tolerancji (krok 4)? | 20 000 zł w zeznaniu / 12 000 zł na potwierdzeniu przelewu |
| C5 | Rozbieżność kolejności | Czy zdarzenia ułożone są w niezgodnej kolejności? | Najpierw rozmowa, potem przelew / przelew przed rozmową |
| C6 | Rozbieżność tożsamości | Czy różne źródła przypisują to samo działanie różnym osobom albo opisują sprawcę niezgodnymi cechami? | „Wysoki blondyn" / „niski, ciemne włosy" |
| C7 | Ewolucja relacji | Czy to samo źródło zmieniło relację w czasie (dodanie, usunięcie, zmiana, wzrost pewności)? | Obecność A pojawia się dopiero w drugim przesłuchaniu |
| C8 | Milczenie znaczące (`Missing`) | Czy źródło, które musiało coś spostrzec, o tym nie mówi, choć mówi o okolicznościach bezpośrednio obok? | Świadek opisuje całe spotkanie, nie wspomina o kłótni, którą opisują trzy inne osoby |
| C9 | Dokument lub dane kontra relacja osobowa | Czy zeznanie przeczy dokumentowi, billingowi, metadanym, nagraniu? | Świadek „dzwonił do A wieczorem"; billing nie wykazuje połączenia |
| C10 | Sprzeczność wewnątrz dokumentu lub danych | Czy dokument przeczy sam sobie albo jego metadane przeczą treści? | Umowa „z 3 marca" utworzona w pliku 20 maja |
| C11 | Teza kontra własny dowód przeciwnika | Czy twierdzenie przeciwnika jest sprzeczne z dowodem, na który sam się powołuje? | Akt oskarżenia: „A był obecny do końca"; cytowany świadek: „A wyszedł wcześniej" |
| C12 | Podejrzana zgodność (sygnał, nie sprzeczność) | Czy relacje różnych osób są zgodne w sposób nienaturalny: identyczne sformułowania, identyczne błędy, szczegóły niemożliwe do zapamiętania? | Trzech świadków używa tego samego nietypowego zwrotu i tej samej błędnej daty |

C12 nigdy nie dostaje statusu `Contradictory`. Raportuje się go jako sygnał do sprawdzenia (możliwe uzgadnianie zeznań, wspólne źródło wiedzy, szablon protokołu) z pewnością niską, dopóki nie ma dowodu na wspólne źródło.

## 7. Procedura (algorytm)

Kroków nie wolno pomijać. Jeżeli krok jest niewykonalny, powód trafia do pola `weakness`.

### Krok 1. Atomizacja źródeł

- **Czynność:** każde źródło rozbij na twierdzenia elementarne `P1...Pn` według struktury:

| Pole | Treść |
|---|---|
| `id` | np. `P-S2-07` (źródło S2, twierdzenie 7) |
| `source` | dokument, osoba, data sporządzenia, numer relacji tej osoby (1., 2., 3. przesłuchanie) |
| `location` | tom, karta, strona, linia, znacznik czasu |
| `quote` | dosłowny fragment |
| `subject` | kto lub co |
| `predicate` | co zrobił, co się stało, jaka cecha |
| `object` | wobec kogo lub czego |
| `time` | moment lub przedział, z oznaczeniem precyzji (dokładnie / około / „wieczorem") |
| `place` | miejsce, z oznaczeniem precyzji |
| `quantity` | liczby, kwoty, jeżeli występują |
| `modality` | `spostrzeżenie własne` / `wiedza od innych` / `przypuszczenie` / `nie pamiętam` / `nie wiem` |
| `relation_type` | `Direct`, `Inferred`, `Unverified` |

- **Reguła:** jedno zdanie protokołu zawierające kilka faktów daje kilka twierdzeń. Zwroty „chyba", „wydaje mi się", „mówił mi X" zmieniają `modality` i muszą być zachowane - sprzeczność między spostrzeżeniem a przypuszczeniem ma inną wagę niż między dwoma spostrzeżeniami.

### Krok 2. Normalizacja

- **Czynność:** sprowadź twierdzenia do porównywalnej postaci:
  - **osoby i podmioty:** ujednolić imiona, pseudonimy, zdrobnienia, opisy („ten wysoki", „szef") do identyfikatorów z grafu; każde przypisanie opisu do osoby, które nie wynika wprost ze źródła, oznacz `Inferred`;
  - **czas:** jedna strefa czasowa, jeden format; dane cyfrowe sprawdź pod kątem UTC lub czasu lokalnego i zmiany czasu letniego;
  - **miejsca:** ujednolicone nazwy i adresy;
  - **kwoty i jednostki:** jedna waluta i jednostka, z zaznaczeniem brutto lub netto.
- **Reguła:** każda normalizacja, która nie jest oczywista, trafia do pola `inferences`. Błędna normalizacja (np. przypisanie „szefa" niewłaściwej osobie) jest najczęstszym źródłem fałszywych sprzeczności.

### Krok 3. Kotwiczenie

- **Czynność:** pogrupuj twierdzenia wokół kotwic `K1...Kn`. Kotwica to jedno zdarzenie, obiekt lub cecha, o którym wypowiada się więcej niż jedno źródło (lub to samo źródło więcej niż raz), np. „spotkanie 12.03 w biurze", „kwota przekazana B", „ubiór sprawcy".
- **Wynik:** macierz kotwic: wiersze = kotwice, kolumny = źródła, w komórkach identyfikatory twierdzeń.
- **Reguła:** kotwica, o której wypowiada się tylko jedno źródło, nie może dać sprzeczności (poza C10). Zapisz ją jako kotwicę niezweryfikowaną - przydatną do wniosku dowodowego.

### Krok 4. Porównanie par i wykrycie rozbieżności

- **Czynność:** w każdej kotwicy porównaj każdą parę twierdzeń w każdym wymiarze (`subject`, `predicate`, `object`, `time`, `place`, `quantity`, kolejność). Każdą różnicę zapisz jako kandydata `X1...Xn` z kodem typu C1-C12.
- **Progi tolerancji** (punkt wyjścia, do dostosowania do sprawy):
  - czas: różnica nie przekracza deklarowanej precyzji obu relacji („około 15:00" i „kwadrans po trzeciej" - brak rozbieżności); przy danych cyfrowych tolerancja = dokładność zapisu;
  - liczby i kwoty: różnica do 10% przy relacjach szacunkowych - brak rozbieżności; jakakolwiek różnica, gdy jedna strona to dokument;
  - odległości i czas trwania w relacjach osobowych: różnica do 50% - słaba rozbieżność, nie sprzeczność;
  - cechy wyglądu: rozbieżność w cesze stałej (wzrost, budowa, kolor skóry) waży więcej niż w zmiennej (ubiór, fryzura).
- **Dla C7 (ewolucja relacji):** dla każdego świadka ułóż oś relacji (notatka, przesłuchanie 1, przesłuchanie 2, rozprawa) i oznacz każdą zmianę jako `dodanie`, `usunięcie`, `zmiana`, `wzrost pewności` lub `spadek pewności`. Następnie sprawdź na osi czasu sprawy, **co wydarzyło się między relacjami**: ujawnienie dowodu, okazanie, kontakt z innym świadkiem, publikacja, zmiana statusu procesowego, zawarcie porozumienia. Zmiana, która następuje po takim zdarzeniu i dopasowuje się do niego, jest dużo mocniejsza niż zmiana bez wyzwalacza.
- **Dla C8 (milczenie):** sprawdź, czy źródło miało możliwość spostrzeżenia (obecność, czas, miejsce) i czy było o to pytane. Milczenie w odpowiedzi na pytanie otwarte waży mniej niż milczenie w opisie, który bezpośrednio otacza pominiętą okoliczność.
- **Wynik:** lista kandydatów z dwiema stronami, wymiarem i typem.

### Krok 5. Test pozorności

Każdy kandydat przechodzi przez filtry. Jeżeli którykolwiek filtr wyjaśnia rozbieżność w pełni i ma oparcie w materiale, kandydat dostaje status `pozorna` i odpada z rekomendacji (zostaje w notatce roboczej).

| Kod | Filtr | Pytanie |
|---|---|---|
| F1 | Różny przedmiot odniesienia | Czy oba twierdzenia na pewno dotyczą tej samej chwili, miejsca, osoby, rzeczy? |
| F2 | Różna perspektywa | Czy źródła obserwowały z innego miejsca, w innym czasie, z innym dostępem do informacji? |
| F3 | Różna precyzja | Czy jedno twierdzenie jest ogólne, a drugie szczegółowe i mieści się w pierwszym? |
| F4 | Błąd zapisu | Czy rozbieżność może wynikać z omyłki protokołu, tłumaczenia, transkrypcji, OCR, formatu daty? (sprawdź nagranie, jeżeli istnieje) |
| F5 | Zmiana stanu | Czy stan rzeczy zmienił się między momentami opisanymi przez źródła? |
| F6 | Różna terminologia | Czy źródła używają tych samych słów w innym znaczeniu (np. „umowa" jako dokument i jako ustalenie ustne)? |
| F7 | Artefakt normalizacji | Czy rozbieżność powstała dopiero w kroku 2 (błędne przypisanie osoby, strefa czasowa)? |

- **Reguła:** filtr stosuje się tylko, gdy ma oparcie w materiale. Hipotetyczne „może się pomylił" nie jest filtrem pozorności, tylko łagodnym wyjaśnieniem (krok 6).

### Krok 6. Test łagodnych wyjaśnień i odporności

- **Czynność:** dla każdej sprzeczności, która przeszła krok 5, sformułuj najmocniejsze niewinne wyjaśnienie, jakie poda przeciwnik lub sąd:
  - naturalne zacieranie się pamięci z upływem czasu;
  - stres, szybkość zdarzenia, warunki percepcji;
  - szczegółowość pytań w kolejnym przesłuchaniu („wcześniej nikt mnie o to nie pytał");
  - nieistotność szczegółu dla świadka w chwili zdarzenia;
  - świadek zeznaje o wiedzy pochodnej, a nie o własnym spostrzeżeniu.
- Następnie sprawdź, czy materiał **wyklucza** to wyjaśnienie (np. świadek w pierwszym przesłuchaniu był pytany o tę okoliczność i odpowiedział inaczej; szczegół był dla świadka centralny; zmiana nastąpiła po ujawnieniu dowodu).
- **Wynik:** ocena odporności `E` (1-5):
  - 5 - łagodne wyjaśnienie wykluczone przez materiał;
  - 4 - łagodne wyjaśnienie możliwe, ale sprzeczne z innym fragmentem materiału;
  - 3 - łagodne wyjaśnienie i zarzut równie prawdopodobne;
  - 2 - łagodne wyjaśnienie bardziej prawdopodobne;
  - 1 - łagodne wyjaśnienie oczywiste (np. drobny szczegół po kilku latach).

### Krok 7. Istotność dla rozstrzygnięcia

- **Czynność:** powiąż każdą sprzeczność z twierdzeniami stron. Ustal:
  - które twierdzenie przeciwnika (lub nasze) zależy od tej kotwicy;
  - czy jest to znamię czynu, przesłanka roszczenia, okoliczność wpływająca na wymiar kary lub wysokość roszczenia, czy tło;
  - czy sprzeczność dotyczy dowodu nośnego (jedynego dla danego twierdzenia).
- **Wynik:** istotność `M` (1-5):
  - 5 - dotyczy znamienia lub przesłanki i dowodu nośnego;
  - 4 - dotyczy znamienia lub przesłanki, są inne dowody;
  - 3 - dotyczy okoliczności istotnej dla wymiaru kary lub wysokości roszczenia;
  - 2 - dotyczy wiarygodności źródła ogólnie, nie konkretnej tezy;
  - 1 - szczegół tła.

### Krok 8. Rozstrzygnięcie sprzeczności - która wersja ma oparcie

- **Czynność:** dla każdej sprzeczności ustal, która wersja ma lepsze oparcie w materiale niezależnym od obu źródeł (dane obiektywne, trzecie źródło bez interesu, dokument sporządzony w czasie zdarzenia). Zapisz wynik jako jedną z czterech możliwości:
  - **W-A** - wersja A potwierdzona niezależnie;
  - **W-B** - wersja B potwierdzona niezależnie;
  - **W-0** - żadna wersja nie ma niezależnego potwierdzenia;
  - **W-X** - obie wersje częściowo potwierdzone, sprzeczność nierozstrzygalna na obecnym materiale.
- **Reguła:** jeżeli przeciwnik (lub sąd w uzasadnieniu) przyjął jedną wersję bez wyjaśnienia, dlaczego odrzucił drugą, zapisz to osobno - jest to samodzielne ustalenie (brak rozstrzygnięcia sprzeczności).

### Krok 9. Kierunek eksploatacji

Wybierz dokładnie jeden kierunek główny (może być jeden pomocniczy):

| Kod | Kierunek | Kiedy |
|---|---|---|
| D1 | Podważenie wiarygodności źródła | Sprzeczność dotyczy świadka lub dokumentu przeciwnika, `E` ≥ 3 |
| D2 | Przyjęcie wersji korzystnej | Jedna z wersji jest dla nas korzystna i ma oparcie (W-A lub W-B) |
| D3 | Niemożność ustalenia faktu | W-0 lub W-X dla okoliczności, którą musi udowodnić przeciwnik; w procesie karnym prowadzi do argumentu z niedających się usunąć wątpliwości |
| D4 | Wadliwe rozstrzygnięcie sprzeczności | Przeciwnik lub sąd wybrał wersję bez uzasadnienia (krok 8) |
| D5 | Pytanie do wyjaśnienia | Sprzeczność ma status kandydata; potrzebne przesłuchanie, dokument lub biegły, zanim zostanie użyta |
| D6 | Obrona własnego źródła | Sprzeczność dotyczy naszego świadka lub dokumentu (tryb obronny) |

- **Reguła spójności:** D1 i D2 wobec tego samego źródła wzajemnie się osłabiają (nie można jednocześnie twierdzić, że świadek jest niewiarygodny, i opierać się na jego korzystnej wersji) - chyba że wskażemy, dlaczego korzystna część ma niezależne potwierdzenie. Sprawdź to przed wydaniem wyniku.

### Krok 10. Tryb obronny - sprzeczności we własnym materiale

- **Czynność:** powtórz kroki 4-8 dla naszych źródeł (świadkowie, wyjaśnienia, dokumenty, które powołujemy). Dla każdej sprzeczności przygotuj:
  - najlepsze łagodne wyjaśnienie ze wskazaniem materiału, który je wspiera;
  - ocenę, czy przeciwnik ją już zauważył;
  - rekomendację: wyjaśnić wyprzedzająco, przygotować świadka do pytań, zrezygnować z dowodu albo ograniczyć tezę dowodową.
- **Wynik:** osobna sekcja raportu z kierunkiem D6.

### Krok 11. Ocena i priorytet

- `M` - istotność (krok 7), 1-5;
- `S` - siła sprzeczności, 1-5: 5 = C1, C2 lub C3 udokumentowane; 4 = C9, C10, C11 lub C4 z dokumentem po jednej stronie; 3 = C4-C7 między relacjami osobowymi; 2 = C8 z uzasadnieniem możliwości spostrzeżenia; 1 = rozbieżność szczegółu;
- `E` - odporność na łagodne wyjaśnienie (krok 6), 1-5;
- `K` - współczynnik źródła: `Direct × Direct` = 1,0; `Direct × Unverified` = 0,5; `Missing` (C8) z uzasadnieniem = 0,8; sprzeczność wnioskowania (udział `Inferred`) = 0,3.

**Priorytet = M × S × E × K** (maks. 125).

| Priorytet | Kategoria | Postępowanie |
|---|---|---|
| ≥ 60 | Krytyczna | Główna oś przesłuchania, konfrontacji lub zarzutu |
| 30-59 | Istotna | Element przesłuchania, pisma, głosu końcowego |
| 10-29 | Pomocnicza | Wykorzystać w ocenie całokształtu wiarygodności |
| < 10 | Odrzucona | Nie zgłaszać; zostaje w notatce roboczej |

C12 (podejrzana zgodność) nie dostaje priorytetu liczbowego - trafia do sekcji sygnałów.

### Krok 12. Dobór manewru

Podstawy prawne to kierunek do weryfikacji w aktualnym stanie prawnym i dla właściwej procedury.

| Sytuacja | Typowy manewr | Kierunek podstawy prawnej do weryfikacji (proces karny) |
|---|---|---|
| C7 - świadek zmienia relację | Ujawnienie lub odczytanie wcześniejszych zeznań, pytania o przyczynę zmiany | art. 391 § 1 k.p.k.; dla oskarżonego art. 389 § 1 k.p.k. |
| C1-C6 między świadkami | Wniosek o konfrontację | art. 172 k.p.k. |
| C9, C10 - dokument lub dane kontra relacja | Wniosek o dowód z dokumentu, billingów, metadanych; biegły informatyk lub od badania dokumentów | art. 167, 170, 193 k.p.k. |
| C3 - niemożliwość fizyczna | Eksperyment procesowy, oględziny miejsca, biegły | art. 207, 211 k.p.k. |
| C11 - teza kontra własny dowód | Argumentacja w piśmie, głosie końcowym, zarzut apelacyjny | art. 7, 410 k.p.k. |
| D3 - nierozstrzygalna sprzeczność | Argument z niedających się usunąć wątpliwości | art. 5 § 2 k.p.k. |
| D4 - wybór wersji bez uzasadnienia | Zarzut apelacyjny błędu w ustaleniach faktycznych lub obrazy przepisów o ocenie dowodów | art. 7, 410, 424 § 1 pkt 1, 438 pkt 2 i 3 k.p.k. |
| C12 - podejrzana zgodność | Pytania o źródło wiedzy, kontakty między świadkami, przygotowanie do przesłuchania | art. 171 k.p.k. (sposób przesłuchania) |

W procesie cywilnym analogiczne kierunki: art. 233 § 1 k.p.c. (ocena dowodów), art. 272 k.p.c. (konfrontacja świadków), art. 227 i 236 k.p.c. (wnioski dowodowe) - do weryfikacji.

**Reguła taktyczna (moment ujawnienia):**
- Jeżeli `E` ≥ 4 i świadek jeszcze nie był pytany o sprzeczność - ujawnij ją w toku przesłuchania, nie wcześniej w piśmie (inaczej świadek przygotuje wyjaśnienie).
- Jeżeli przeciwnik może łatwo usunąć sprzeczność dodatkowym dowodem - rozważ zachowanie jej na głos końcowy lub apelację i zapisz to w `action`.
- Konfrontacja daje świadkom możliwość uzgodnienia wersji. Rekomenduj ją tylko, gdy uzgodnienie jest dla nas korzystne albo gdy sprzeczność jest tak mocna, że uzgodnienie nie jest możliwe bez przyznania się do błędu.

### Krok 13. Bramka jakości

Wynik nie zostaje wydany, dopóki każda odpowiedź nie brzmi „tak":

- [ ] Każda sprzeczność ma obie strony z dokumentem, lokalizacją i dosłownym cytatem.
- [ ] Obie strony dotyczą tej samej kotwicy (sprawdzono F1).
- [ ] Każdy kandydat przeszedł filtry F1-F7; wynik zapisano.
- [ ] Milczenie (C8) nie zostało przedstawione jako sprzeczność `Direct`.
- [ ] Sprzeczności z udziałem `Inferred` oznaczono jako sprzeczności wnioskowania.
- [ ] Każda rekomendowana sprzeczność ma łagodne wyjaśnienie w polu `counterattack`.
- [ ] Sprawdzono spójność kierunków D1 i D2 wobec tego samego źródła.
- [ ] Wykonano tryb obronny (krok 10) albo zapisano w `weakness`, dlaczego nie.
- [ ] Podstawy prawne oznaczono „do weryfikacji"; brak wymyślonych sygnatur.

## 8. Kontrakt wyjściowy

Jedno ustalenie = jedna sprzeczność (jedna para lub jedna oś zmian w relacji jednego źródła). Ustalenia sortowane malejąco według priorytetu.

### 8.1. Pola obowiązkowe

| Pole | Wymaganie w tym skillu |
|---|---|
| `maneuver` | `contradiction-hunt/<kod typu>-<kierunek>`, np. `contradiction-hunt/C7-D1` |
| `target` | Kotwica (zdarzenie lub obiekt), oba źródła, twierdzenie strony, którego dotyczy |
| `thesis` | Jedno zdanie: na czym polega sprzeczność i co z niej wynika dla twierdzenia strony |
| `evidence_for` | Obie strony sprzeczności oraz materiał, który wyklucza łagodne wyjaśnienie - z typem relacji |
| `evidence_against` | Materiał wspierający łagodne wyjaśnienie lub pogodzenie wersji |
| `sources` | Dokumenty, lokalizacje, dosłowne cytaty obu stron |
| `inferences` | Każdy wniosek skilla osobno, w tym normalizacje z kroku 2, z oznaczeniem `Inferred` i wskazaniem, z czego wyprowadzony |
| `counterattack` | Najmocniejsze łagodne wyjaśnienie i sposób, w jaki przeciwnik może pogodzić wersje |
| `weakness` | Słabość naszego wykorzystania sprzeczności (np. ryzyko konfrontacji, zależność od `Unverified`, kolizja D1 i D2) |
| `legal_basis` | Kierunek podstawy prawnej z adnotacją „do weryfikacji" |
| `action` | Konkretna czynność, moment jej podjęcia i forma |
| `confidence` | `wysoka` / `średnia` / `niska` według pkt 8.3 |

### 8.2. Pola dodatkowe tego skilla

| Pole | Opis |
|---|---|
| `contradiction_type` | Kod C1-C12 |
| `anchor` | Identyfikator i opis kotwicy |
| `pair` | Identyfikatory twierdzeń `P` po obu stronach oraz wymiar rozbieżności |
| `tolerance_check` | Zastosowany próg i wynik |
| `apparent_filter` | Wynik filtrów F1-F7 (`przeszła` lub kod filtra, który ją wyjaśnił) |
| `testimony_timeline` | Dla C7: kolejne relacje, rodzaj zmiany, zdarzenie między relacjami |
| `resolution` | W-A / W-B / W-0 / W-X z uzasadnieniem |
| `exploitation` | Kierunek D1-D6 |
| `scores` | `M`, `S`, `E`, `K`, priorytet, kategoria |
| `handoff` | `evidence-attack`, `argument-reversal`, `mens-rea-attack` lub `brak` |

### 8.3. Poziom pewności

| Poziom | Warunek |
|---|---|
| `wysoka` | Para `Direct × Direct`, filtry pozorności nie wyjaśniają rozbieżności, `E` ≥ 4 |
| `średnia` | Para `Direct × Direct` z `E` = 3 albo C8 z udokumentowaną możliwością spostrzeżenia |
| `niska` | Udział `Unverified` lub `Inferred`, albo `E` ≤ 2; każdy sygnał C12 |

### 8.4. Szablon (JSON)

```json
{
  "maneuver": "contradiction-hunt/C7-D1",
  "target": {
    "anchor": "K3: obecność A na spotkaniu 12.03",
    "sources": ["S2: świadek C, przesłuchanie 1", "S5: świadek C, przesłuchanie 2"],
    "affects_claim": "T4: A świadomie uczestniczył w transakcji"
  },
  "thesis": "",
  "evidence_for": [
    { "source": "", "location": "", "quote": "", "relation_type": "Direct" }
  ],
  "evidence_against": [
    { "source": "", "location": "", "quote": "", "relation_type": "Direct" }
  ],
  "sources": [
    { "document": "", "location": "", "quote": "" }
  ],
  "inferences": [
    { "statement": "", "relation_type": "Inferred", "derived_from": [""] }
  ],
  "counterattack": "",
  "weakness": "",
  "legal_basis": [
    { "provision": "", "status": "do weryfikacji" }
  ],
  "action": { "step": "", "timing": "", "form": "" },
  "confidence": "średnia",
  "contradiction_type": "C7",
  "anchor": "K3",
  "pair": { "a": "P-S2-04", "b": "P-S5-02", "dimension": "subject" },
  "tolerance_check": "",
  "apparent_filter": "przeszła",
  "testimony_timeline": [
    { "relation": "przesłuchanie 1", "date": "", "location": "", "change": "-" },
    { "relation": "przesłuchanie 2", "date": "", "location": "", "change": "dodanie", "event_between": "" }
  ],
  "resolution": "W-0",
  "exploitation": "D1",
  "scores": { "M": 0, "S": 0, "E": 0, "K": 0, "priority": 0, "category": "" },
  "handoff": "mens-rea-attack"
}
```

### 8.5. Raport dla prawnika

Po liście ustaleń w formacie kontraktu skill wydaje raport:

1. **Macierz kotwic** - kotwice × źródła, z zaznaczeniem, gdzie wykryto sprzeczność.
2. **Sprzeczności krytyczne i istotne** - po jednym akapicie: obie wersje z cytatami, łagodne wyjaśnienie, kierunek, manewr, moment.
3. **Osie relacji świadków** - dla każdego świadka z typem C7: kolejne relacje, zmiany, zdarzenia między nimi.
4. **Sprzeczności nierozstrzygnięte** - W-0 i W-X dla okoliczności, które musi udowodnić przeciwnik.
5. **Sygnały C12** - podejrzana zgodność do sprawdzenia.
6. **Tryb obronny** - sprzeczności we własnym materiale i plan ich neutralizacji.
7. **Odrzucone jako pozorne** - krótka lista z kodem filtra (żeby nie zgłaszać ich ponownie).
8. **Przekazania** - co trafia do `evidence-attack`, `argument-reversal`, `mens-rea-attack`.

## 9. Przykład (ilustracyjny, dane fikcyjne)

**Źródła:**
- `S2` - świadek C, przesłuchanie 1, 14.04 (t. I, k. 88): „Na spotkaniu byłem ja, B i D." Brak wzmianki o A.
- `S5` - świadek C, przesłuchanie 2, 02.09 (t. II, k. 214): „Na spotkaniu był też A, siedział obok B." Na k. 215: „A wyszedł, zanim zaczęli mówić o pieniądzach."
- `S7` - billing telefonu A (t. III, k. 61): połączenie wychodzące 12.03, 17:52-18:20, logowanie do stacji BTS w innej dzielnicy.
- `S8` - zeznanie D (t. II, k. 230): spotkanie trwało „od piątej do mniej więcej siódmej".
- Oś czasu sprawy: 20.08 - pełnomocnik C uzyskał dostęp do akt, w tym do zeznań B wskazujących A.

**Przebieg:**
- Krok 3: kotwica `K3` - obecność A na spotkaniu 12.03; źródła S2, S5, S7, S8.
- Krok 4: `X1` - C7, zmiana typu `dodanie` między S2 a S5; zdarzenie między relacjami: dostęp do akt 20.08. `X2` - C2: S7 (logowanie A w innej dzielnicy 17:52-18:20) wobec S5 i S8 (A na spotkaniu, spotkanie 17:00-19:00) - z zastrzeżeniem, że C sam podaje, iż A wyszedł wcześniej.
- Krok 5: `X1` przechodzi filtry (to samo spotkanie, ta sama osoba, w przesłuchaniu 1 C wymienił obecnych - F3 nie ma zastosowania). `X2` - F5 częściowo: wyjście A przed 17:52 godzi S5 z S7. Sprzeczność `X2` zostaje przeklasyfikowana: nie przeczy obecności A, ale **potwierdza niezależnie wersję o wcześniejszym wyjściu**.
- Krok 6 dla `X1`: łagodne wyjaśnienie - „wcześniej nikt mnie nie pytał o A". Materiał je osłabia: w przesłuchaniu 1 C odpowiadał na pytanie „kto był obecny" (k. 88). Zmiana nastąpiła po dostępie do akt. `E` = 4.
- Krok 7: `K3` dotyczy jedynego dowodu kontaktu A z transakcją. `M` = 5.
- Krok 8: obecność A - W-0 (tylko S5, przeciwne S2 tego samego świadka). Wcześniejsze wyjście A - W-B (S5 k. 215 potwierdzone billingiem S7).
- Krok 9: `X1` - D1 (wiarygodność C co do obecności A); `X2` - D2 (wersja o wyjściu A przed rozmową o pieniądzach). Kontrola spójności: D1 i D2 dotyczą tego samego świadka - dopuszczalne, bo korzystna część ma niezależne potwierdzenie (billing).
- Krok 11 dla `X1`: `M` = 5, `S` = 3, `E` = 4, `K` = 1,0 → priorytet 60 → **Krytyczna**.

**Ustalenie (skrót):**
- `thesis`: Jedyny świadek obecności A na spotkaniu nie wymienił go, gdy pytano go o obecnych, a dodał go dopiero po uzyskaniu dostępu do zeznań B; ten sam świadek podaje, że A wyszedł przed rozmową o pieniądzach, co niezależnie potwierdza billing.
- `counterattack`: C może twierdzić, że pierwsze przesłuchanie było krótkie i dotyczyło innego wątku; prokurator może wnioskować o przesłuchanie B co do obecności A.
- `weakness`: brak nagrania pierwszego przesłuchania - nie wiadomo, jak dokładnie brzmiało pytanie; protokół może je streszczać (`Unverified` co do treści pytania).
- `action`: w toku przesłuchania C na rozprawie - najpierw pytania o kolejność zdarzeń i moment wyjścia A, następnie wniosek o odczytanie protokołu z k. 88, potem pytanie o to, co skłoniło do zmiany relacji i czy zapoznawał się z aktami. Billing ujawnić dopiero po utrwaleniu odpowiedzi C o momencie wyjścia A.
- `legal_basis`: art. 391 § 1 k.p.k., art. 7 k.p.k., art. 5 § 2 k.p.k. - do weryfikacji.
- `handoff`: `mens-rea-attack` (wiedza A o transakcji), `argument-reversal` (k. 215 + billing).
- `confidence`: wysoka.

## 10. Błędy zakazane

- Zgłaszanie sprzeczności bez wskazania obu stron z lokalizacją i cytatem.
- Porównywanie twierdzeń dotyczących różnych chwil, miejsc lub osób jako sprzecznych.
- Traktowanie milczenia świadka jako zaprzeczenia relacji innego świadka.
- Prezentowanie sprzeczności z udziałem `Inferred` jako sprzeczności między dowodami.
- Zgłaszanie każdej drobnej rozbieżności z równą siłą - lista bez priorytetów jest procesowo bezużyteczna i osłabia wiarygodność zarzutów istotnych.
- Atakowanie wiarygodności świadka i jednoczesne opieranie się na jego korzystnej relacji bez wskazania niezależnego potwierdzenia.
- Pomijanie sprzeczności we własnym materiale.
- Rekomendowanie konfrontacji bez oceny, czy świadkowie mogą w niej uzgodnić wersję na naszą niekorzyść.
- Podawanie przepisów jako pewnych i tworzenie sygnatur orzeczeń z pamięci.
- Traktowanie podejrzanej zgodności (C12) jako dowodu uzgadniania zeznań.

## 11. Współpraca z innymi skillami

| Skill | Co przekazuje contradiction-hunt | Co otrzymuje |
|---|---|---|
| `evidence-attack` | Sprzeczności C9 i C10 jako materiał dla wektorów V5 i V6 | Karty dowodów z kroku 3 (pochodzenie, forma, sposób pozyskania) jako wejście do atomizacji |
| `argument-reversal` | Wersje potwierdzone niezależnie (W-A, W-B) korzystne dla nas, kierunek D2 | Alternatywna interpretacja i argumentacja |
| `mens-rea-attack` | Sprzeczności dotyczące wiedzy, obecności przy rozmowach, dostępu do informacji | Ocena udokumentowania strony podmiotowej |
| Skille piszące (głos końcowy, apelacja, pisma) | Ustalenia Krytyczne i Istotne, sprzeczności nierozstrzygnięte (D3), wadliwe rozstrzygnięcia (D4) | Tekst procesowy |

<!-- lexai-skill: wersja=1.0.0; kontrakt=lex-skill-contract-v1 -->
