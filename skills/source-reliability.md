# Skill: Wiarygodność źródeł (source-reliability)

> **Kiedy używać:** gdy prawnik wskaże w poleceniu manewr „Wiarygodność źródeł” (source reliability)

**Opis:** Bada wiarygodność źródeł informacji w sprawie - osobno ocenia rzetelność źródła i wiarygodność samej informacji, odtwarza łańcuch pochodzenia każdej informacji do źródła pierwotnego, wykrywa pozorne potwierdzenia (kilka dowodów z jednego źródła), skażenie relacji i zależności między źródłami. Działa w trybie ATAK (źródła przeciwnika) i AUDYT (własne źródła przed ich powołaniem). Użyj, gdy użytkownik prosi o „wiarygodność źródeł", „source reliability", „czy temu świadkowi/dokumentowi można wierzyć", „skąd ta informacja pochodzi", „czy te dowody są niezależne", „ocena pomówienia", „ocena informatora / notatki / świadka ze słyszenia".

## 1. Cel

Ustalić, ile naprawdę jest warta każda informacja w sprawie, przez odpowiedź na cztery pytania:

1. **Skąd pochodzi?** - kto jest źródłem pierwotnym i przez ile ogniw informacja przeszła, zanim trafiła do akt.
2. **Czy źródło mogło wiedzieć i czy chciało powiedzieć prawdę?** - dostęp, kompetencja, interes, historia relacji, warunki pozyskania.
3. **Czy sama informacja się broni?** - spójność, szczegółowość, sprawdzalność, potwierdzenie przez inne źródła.
4. **Czy potwierdzenia są niezależne?** - czy trzy dowody to trzy źródła, czy jedno źródło powtórzone trzy razy.

Kluczowa metoda skilla to **rozdzielenie oceny źródła od oceny informacji** (dwie osobne osie, oznaczenie w formacie `B2`, `D4` itd.) oraz **graf pochodzenia**, który sprowadza każdą informację do jej źródła pierwotnego. Rzetelne źródło może przekazać fałszywą informację, a źródło niewiarygodne może powiedzieć prawdę - dlatego oś źródła i oś informacji nigdy nie są uśredniane w jedną ocenę.

## 2. Kiedy używać, a kiedy nie

**Używaj, gdy:**
- sprawa opiera się na źródłach osobowych (świadkowie, pomówienie współoskarżonego, pokrzywdzony, funkcjonariusze, świadek ze słyszenia, świadek anonimowy, informator);
- w aktach są dokumenty wtórne: notatki urzędowe, raporty, analizy kryminalne, zestawienia, streszczenia, wydruki, zrzuty ekranu, publikacje medialne, materiał z internetu;
- kilka dowodów „wzajemnie się potwierdza" i trzeba sprawdzić, czy naprawdę są niezależne;
- przed powołaniem własnego świadka lub dokumentu (tryb AUDYT) - aby przewidzieć atak przeciwnika.

**Nie używaj samodzielnie, gdy:**
- potrzebny jest pełny atak na dowód jako przedmiot (legalność, łańcuch przechowania, autentyczność techniczna) - przekaż do `evidence-attack` (wektory V1-V3);
- chodzi o wiedzę lub zamiar oskarżonego - przekaż łańcuchy do `mens-rea-attack`;
- źródło niewiarygodne zawiera informacje korzystne dla nas - przekaż do `argument-reversal`.

**Relacja do `evidence-attack`:** wektor V4 tamtego skilla to skrócony test wiarygodności jednego źródła osobowego. Ten skill robi pełną analizę dla wszystkich typów źródeł, a przede wszystkim bada **relacje między źródłami** (niezależność, wspólne pochodzenie, skażenie), czego `evidence-attack` nie robi.

## 3. Wejście

| Wejście | Wymagane | Opis |
|---|---|---|
| Tryb pracy | Tak | `ATAK` (źródła przeciwnika) albo `AUDYT` (własne źródła) |
| Materiał źródłowy | Tak | Protokoły, dokumenty, notatki, opinie, dane, publikacje - z lokalizacją (tom, karta, strona, plik, znacznik czasu) |
| Twierdzenia, których dotyczy ocena | Tak | Teza przeciwnika lub własna teza, którą źródła mają podtrzymywać |
| Graf sprawy | Zalecane | Obiekty i relacje z oznaczeniem źródła; relacje kontaktu między osobami |
| Chronologia czynności | Zalecane | Daty przesłuchań, okazań, publikacji medialnych, zatrzymań, porozumień procesowych - potrzebne do testu skażenia |
| Etap postępowania | Zalecane | Zmienia dostępne manewry |

Jeżeli brak chronologii czynności, skill buduje ją z dat w protokołach i oznacza każdą lukę jako `Missing`.

## 4. Zasady nadrzędne

1. **Dwie osie, nigdy jedna liczba.** Ocena źródła (A-F) i ocena informacji (1-6) są zawsze podawane osobno. Zakaz uśredniania i zakaz wnioskowania z jednej osi o drugiej bez źródła.
2. **Źródło pierwotne decyduje.** Wartość informacji nie może być wyższa niż wartość jej źródła pierwotnego powiększona o niezależne potwierdzenia. Pośrednik (protokolant, funkcjonariusz, dziennikarz, analityk) nie podnosi wartości informacji - może ją tylko obniżyć.
3. **Liczy się tylko potwierdzenie niezależne.** Dwa dowody o wspólnym źródle pierwotnym to jedno potwierdzenie, nie dwa.
4. **Separacja faktów i wniosków.** Każde ustalenie ma typ relacji (pkt 5). Ocena „świadek kłamie" jest zawsze `Inferred`, chyba że istnieje dowód `Direct` (np. prawomocne skazanie za fałszywe zeznania w tej sprawie).
5. **Ocena osoby ≠ ocena moralna.** Skill ocenia zdolność i warunki przekazania prawdziwej informacji, nie charakter człowieka. Uprzednia karalność czy styl życia mają znaczenie tylko wtedy, gdy łączą się z konkretnym interesem lub udokumentowaną nieprawdomównością w podobnej sytuacji.
6. **Śledzalność i podstawa prawna.** Każda ocena wskazuje źródło (dokument + lokalizacja + cytat). Przepisy są hipotezą do weryfikacji; skill nie tworzy sygnatur orzeczeń - pisze „wymaga wyszukania orzecznictwa w zakresie: ...".
7. **Symetria.** W trybie AUDYT własne źródła przechodzą dokładnie ten sam test co źródła przeciwnika. Słabość własnego źródła ukryta przed prawnikiem jest gorsza niż jej ujawnienie.

## 5. Klasyfikacja relacji

| Typ | Znaczenie | Zastosowanie w tym skillu |
|---|---|---|
| `Direct` | Relacja bezpośrednio potwierdzona źródłem | Np. „świadek X w protokole z 12.03 podał Y" - sam fakt złożenia relacji jest `Direct`, prawdziwość jej treści już nie |
| `Inferred` | Relacja wywnioskowana przez przeciwnika lub system | Np. „X i Y uzgodnili zeznania" wywiedzione z tego, że są znajomymi |
| `Contradictory` | Relacje wzajemnie sprzeczne | Sprzeczne relacje tego samego źródła w czasie lub różnych źródeł co do tego samego faktu |
| `Missing` | Oczekiwana relacja nieznaleziona | Np. brak protokołu pierwszej rozmowy z informatorem, brak informacji, skąd świadek ze słyszenia wie to, co wie |
| `Unverified` | Relacja wymagająca potwierdzenia | Np. źródło anonimowe, publikacja bez wskazania źródła, kopia bez oryginału |

**Rozróżnienie podstawowe:** dla źródła osobowego zawsze rozdzielaj dwie relacje:
- `R_akt` - źródło *powiedziało / napisało* X (zwykle `Direct`);
- `R_treść` - X *jest prawdą* (nigdy automatycznie `Direct`; jego typ wynika z potwierdzeń).

Przeciwnik bardzo często traktuje `R_akt` jak `R_treść`. Wykrycie tego przeskoku to podstawowy wynik skilla.

## 6. Narzędzia oceny

### 6.1. Typy źródeł

| Kod | Typ źródła | Typowe ryzyka do sprawdzenia |
|---|---|---|
| Z1 | Świadek naoczny | Warunki percepcji, upływ czasu, sugestia, interes |
| Z2 | Świadek ze słyszenia | Kto jest źródłem pierwotnym, ile ogniw, czy źródło pierwotne przesłuchano |
| Z3 | Pokrzywdzony | Interes w wyniku, emocje, roszczenia majątkowe |
| Z4 | Współoskarżony / współpodejrzany (pomówienie) | Korzyść procesowa (nadzwyczajne złagodzenie, status świadka koronnego), przerzucanie odpowiedzialności, moment pojawienia się relacji |
| Z5 | Funkcjonariusz / organ | Relacja z czynności własnych, interes w utrzymaniu prawidłowości czynności, notatka zamiast protokołu |
| Z6 | Informator / świadek anonimowy | Nieznana tożsamość, brak możliwości weryfikacji przez obronę, motyw współpracy |
| Z7 | Biegły / specjalista | Zakres materiału, metodologia, źródła danych przyjętych za podstawę |
| Z8 | Dokument urzędowy | Czy dokument stwierdza to, co urzędnik sam spostrzegł, czy powtarza oświadczenia stron |
| Z9 | Dokument prywatny / korespondencja | Autorstwo, kompletność, kontekst, data powstania |
| Z10 | Dane systemowe / cyfrowe | Kto wprowadził dane, czy dane są zapisem zdarzenia, czy ludzkim wpisem; logi, znaczniki czasu |
| Z11 | Media / źródła otwarte (OSINT) | Źródło dziennikarza, data, możliwość ekspozycji świadków na publikację |
| Z12 | Analiza / raport / zestawienie | Dokument wtórny: jakie źródła pierwotne zestawia i czy coś dodaje od siebie |

### 6.2. Oś źródła: rzetelność (A-F)

Źródło ocenia się w sześciu wymiarach, każdy 0-2 pkt (0 = negatywnie, 1 = neutralnie lub częściowo, 2 = pozytywnie). Wymiar, którego nie da się ocenić z akt, otrzymuje `?` i status `Missing`.

| Wymiar | Pytanie | 2 pkt | 0 pkt |
|---|---|---|---|
| D1 Dostęp | Czy źródło miało bezpośredni dostęp do faktu? | Bezpośrednia percepcja / sam wytworzył dane | Wiedza z drugiej ręki, źródło pierwotne nieznane |
| D2 Zdolność | Czy mogło fakt prawidłowo spostrzec, zrozumieć i zapamiętać? | Dobre warunki, kompetencja, krótki czas | Złe warunki (ciemność, odległość, stres, substancje), brak kompetencji, długi upływ czasu |
| D3 Interes | Czy ma interes w określonej treści relacji? | Brak udokumentowanego interesu | Korzyść procesowa, majątkowa, osobista, konflikt z oskarżonym |
| D4 Historia relacji | Czy relacje źródła są stałe w czasie? | Stałe w istotnych elementach | Zmiany w istotnych elementach bez wiarygodnego wyjaśnienia |
| D5 Warunki pozyskania | Czy informację pozyskano w warunkach chroniących jej rzetelność? | Protokół, pouczenia, pytania otwarte, brak sugestii | Notatka zamiast protokołu, pytania sugerujące, okazanie wadliwe, nacisk |
| D6 Przejrzystość | Czy tożsamość i pochodzenie źródła są znane i weryfikowalne dla obu stron? | Pełna jawność, możliwość zadawania pytań | Anonimowość, brak możliwości konfrontacji, źródło nieujawnione |

| Suma | Ocena | Znaczenie |
|---|---|---|
| 11-12 | `A` | Źródło w pełni rzetelne |
| 9-10 | `B` | Źródło zazwyczaj rzetelne |
| 7-8 | `C` | Źródło dość rzetelne, z zastrzeżeniami |
| 5-6 | `D` | Źródło wątpliwe |
| 0-4 | `E` | Źródło nierzetelne |
| ≥ 2 wymiary `?` | `F` | Rzetelności nie da się ocenić |

**Reguła blokady:** D1 = 0 obniża ocenę o jedną literę niezależnie od sumy (źródło bez dostępu do faktu nie może być oceną `A` ani `B`).

### 6.3. Oś informacji: wiarygodność (1-6)

| Ocena | Znaczenie | Warunek |
|---|---|---|
| `1` | Potwierdzona | Potwierdzona przez co najmniej dwa **niezależne** źródła pierwotne, w tym co najmniej jedno nieosobowe (dokument, dane, ślad) |
| `2` | Prawdopodobnie prawdziwa | Potwierdzona przez jedno niezależne źródło, spójna wewnętrznie i z grafem |
| `3` | Możliwa | Spójna, nieskażona, ale niepotwierdzona niezależnie; nie przeczy jej żaden dowód `Direct` |
| `4` | Wątpliwa | Niepotwierdzona i ma elementy niespójności, nieprawdopodobieństwa lub skażenia |
| `5` | Nieprawdopodobna | Sprzeczna z dowodem `Direct` o ocenie źródła `A`-`B` |
| `6` | Nie da się ocenić | Brak danych do oceny spójności lub potwierdzeń |

Cechy podnoszące ocenę informacji w ramach jednego poziomu (do uzasadnienia, nie do automatycznego liczenia): szczegóły sprawdzalne, które później się potwierdziły; szczegóły niekorzystne dla samego źródła; okoliczności, których źródło nie mogło znać z innego miejsca niż własna percepcja.

### 6.4. Czynniki skażenia (test niezależności)

| Kod | Czynnik | Pytanie testowe | Skutek |
|---|---|---|---|
| K1 | Wspólne źródło pierwotne | Czy dwa dowody prowadzą do tej samej osoby, dokumentu lub publikacji? | Liczone jako jedno potwierdzenie |
| K2 | Kontakt między źródłami | Czy źródła kontaktowały się między zdarzeniem a relacją (rodzina, współpracownicy, wspólna cela, komunikatory)? | Potwierdzenie obniżone; do zbadania |
| K3 | Ekspozycja na informację | Czy źródło przed relacją miało dostęp do akt, publikacji, cudzych zeznań, zdjęć oskarżonego, treści zarzutu? | Szczegóły zbieżne z materiałem eksponowanym nie mają wartości potwierdzającej |
| K4 | Dokument wtórny powielający | Czy notatka, raport, analiza tylko powtarza wcześniejsze źródło? | Nie jest odrębnym źródłem |
| K5 | Zależność i wspólny interes | Czy źródła łączy podległość służbowa, wspólny interes procesowy lub majątkowy? | Potwierdzenie obniżone |
| K6 | Sugestia organu | Czy w protokole widać pytania sugerujące, okazanie jednej osoby, przekazanie źródłu wersji organu? | D5 = 0 dla tej relacji |
| K7 | Chronologia podejrzana | Czy istotny element relacji pojawił się dopiero po K2-K6 lub po uzyskaniu korzyści procesowej? | Element oznaczony jako możliwie skażony |

**Indeks niezależności** dla informacji: `N` = liczba źródeł pierwotnych potwierdzających informację, które nie mają między sobą żadnego czynnika K1, K4 i nie mają nierozstrzygniętego K2, K5. Pozorna liczba potwierdzeń `P` to liczba wszystkich dowodów przytaczanych na poparcie. **Różnica `P − N` to miara pozornego potwierdzenia** - im większa, tym silniejszy argument.

## 7. Procedura (algorytm)

Kroków nie wolno pomijać. Jeżeli krok jest niewykonalny, zapisz powód w polu `weakness`.

### Krok 1. Ustal tryb i zakres

- **Czynność:** określ tryb (`ATAK` / `AUDYT`) i listę tez `T1...Tn`, których dotyczy analiza. Rozbij tezy na twierdzenia atomowe (jeden fakt lub jedna relacja).
- **Wynik:** lista tez z lokalizacją.
- **Reguła:** w trybie `ATAK` priorytet mają tezy przesądzające o odpowiedzialności lub roszczeniu; w trybie `AUDYT` - tezy, na których opiera się własna linia.

### Krok 2. Rozbij materiał na jednostki informacji

- **Czynność:** z każdego dowodu wyodrębnij jednostki informacji `I1...Im`: jedno stwierdzenie faktu przypisane do jednego źródła, z cytatem i lokalizacją.
- **Wynik:** rejestr jednostek: `id | treść | dowód | lokalizacja | cytat | teza, którą wspiera`.
- **Reguła:** jeżeli ta sama osoba podała to samo w trzech protokołach - to trzy jednostki tego samego źródła, a nie trzy potwierdzenia. Zaznacz je jako serię jednego źródła (potrzebne w kroku 5, D4).

### Krok 3. Odtwórz łańcuch pochodzenia każdej jednostki

- **Czynność:** dla każdej jednostki zadaj pytanie „skąd to źródło to wie?" i powtarzaj je aż do źródła pierwotnego (osoba, która sama spostrzegła; system, który sam zarejestrował; dokument, który sam stanowi zdarzenie, np. umowa).
- **Wynik:** łańcuch pochodzenia z typami relacji, np.
  `Analiza KWP (Z12) → notatka st. asp. N. (Z5) → rozmowa z informatorem (Z6) → „słyszał od znajomego" (Z2) → ? [Missing]`.
- **Reguły:**
  - ogniwo, którego nie da się ustalić, to `Missing` i jest samodzielnym ustaleniem;
  - liczba ogniw między faktem a aktami to `L`; każde ogniwo osobowe ponad pierwsze obniża ocenę D1 źródła końcowego;
  - jeżeli łańcuch kończy się na `Missing`, źródło końcowe nie może otrzymać D1 > 0.

### Krok 4. Zbuduj graf źródeł i przeprowadź test niezależności

- **Czynność:** narysuj (w formie listy relacji) graf, w którym węzłami są źródła pierwotne i pośrednie, a krawędziami: pochodzenie informacji (z kroku 3) oraz czynniki K2-K7 (kontakty, ekspozycje, zależności, chronologia). Każda krawędź ma typ relacji i źródło.
- **Wynik:** dla każdej tezy: lista źródeł pierwotnych, czynniki skażenia, wartości `P` i `N`.
- **Reguły:**
  - czynnik K oparty wyłącznie na `Inferred` (np. „pewnie rozmawiali, bo są sąsiadami") ma status hipotezy do sprawdzenia, nie ustalenia; obniża `N` dopiero po potwierdzeniu;
  - porównaj chronologię: data zdarzenia → daty kontaktów i ekspozycji → daty relacji → daty korzyści procesowych. Każdy element relacji, który pojawił się po czynniku skażenia, oznacz K7.

### Krok 5. Oceń źródła (oś A-F)

- **Czynność:** dla każdego źródła pierwotnego i każdego istotnego pośrednika wypełnij tabelę D1-D6 (pkt 6.2). Każdy punkt uzasadnij cytatem lub wskaż `Missing`.
- **Szczególne testy dla typów źródeł:**
  - Z2: czy źródło pierwotne przesłuchano? Jeżeli tak - czy potwierdza? Jeżeli nie - dlaczego (`Missing`)?
  - Z4: kiedy pomówienie się pojawiło względem zatrzymania, zarzutu, wniosku o nadzwyczajne złagodzenie lub statusu świadka koronnego; czy pomawiający obciąża też siebie w tym samym zakresie;
  - Z5: czy funkcjonariusz relacjonuje to, co sam spostrzegł, czy to, co mu powiedziano; czy czynność udokumentowano protokołem, czy tylko notatką;
  - Z6: czy obrona ma jakąkolwiek możliwość zweryfikowania źródła; czy relacja jest potwierdzona przez źródła jawne;
  - Z8: oddziel część dokumentu urzędowego obejmującą spostrzeżenia urzędnika od części powtarzającej oświadczenia osób trzecich - tylko pierwsza korzysta z pełnej mocy dokumentu urzędowego (do weryfikacji w przepisach właściwej procedury);
  - Z10: czy dana jest automatycznym zapisem zdarzenia, czy wpisem człowieka (wpis człowieka = źródło osobowe w formie cyfrowej);
  - Z12: wypisz wszystkie źródła, na których analiza się opiera; elementy analizy bez źródła to `Inferred` autora analizy.
- **Wynik:** profil źródła z oceną A-F.

### Krok 6. Oceń informacje (oś 1-6)

- **Czynność:** dla każdej jednostki informacji istotnej dla tezy ustal ocenę 1-6 wg pkt 6.3, z wykorzystaniem `N` z kroku 4, a nie `P`.
- **Sprawdź:**
  - spójność wewnętrzną (daty, kolejność, liczby, opisy osób i miejsc);
  - spójność z dowodami nieosobowymi w grafie (`Contradictory`);
  - czy szczegóły zbieżne z innymi dowodami nie pochodzą z ekspozycji K3;
  - czy relacja zawiera szczegóły sprawdzalne i czy je sprawdzono (`Missing`, jeżeli nie).
- **Wynik:** ocena dwuosiowa każdej jednostki, np. `D4` (źródło wątpliwe, informacja wątpliwa) albo `B3`.

### Krok 7. Wykryj przeskoki przeciwnika

- **Czynność:** porównaj, jak przeciwnik (tryb `ATAK`) lub my sami (tryb `AUDYT`) wykorzystujemy źródła, z wynikiem kroków 3-6. Szukaj w szczególności:
  - **przeskoku akt → treść** - z tego, że ktoś coś powiedział, wyprowadzono, że to prawda;
  - **pozornego potwierdzenia** - teza przedstawiona jako potwierdzona przez kilka dowodów, gdy `N` < `P`;
  - **prania informacji** - informacja ze źródła `E`/`F` lub `Z6` wraca do akt jako notatka, raport lub analiza i jest cytowana jak dokument;
  - **selektywnej wiarygodności** - temu samemu źródłu wierzy się w części obciążającej, a odmawia w części odciążającej bez uzasadnienia;
  - **zastąpienia źródła pierwotnego pośrednikiem** - przesłuchano funkcjonariusza lub świadka ze słyszenia zamiast osoby, która fakt spostrzegła, choć była dostępna.
- **Wynik:** lista przeskoków z typem relacji i źródłami.

### Krok 8. Test obosieczności

- **Czynność:** przeczytaj pełne relacje źródeł ocenionych nisko i wysoko. Wypisz informacje korzystne dla naszej strony.
- **Reguła:** jeżeli przeciwnik opiera się na źródle w części obciążającej, a to samo źródło zawiera informację odciążającą, mamy argument niezależnie od oceny źródła: albo źródło jest wiarygodne (i wtedy wiarygodna jest też część odciążająca), albo nie (i wtedy upada część obciążająca). Oznacz do przekazania `argument-reversal`.

### Krok 9. Steelman

- **Czynność:** dla każdego ustalenia sformułuj najmocniejszą obronę źródła przez przeciwnika, w tym:
  - czy zmianę relacji da się wiarygodnie wyjaśnić (np. pierwsze przesłuchanie było krótkie, świadek bał się);
  - czy brak potwierdzenia da się uzupełnić (przesłuchanie źródła pierwotnego, dołączenie danych);
  - czy kontakt między źródłami (K2) faktycznie dotyczył sprawy;
  - czy interes źródła (D3) nie działa w przeciwną stronę (np. obciąża bliską osobę wbrew swojemu interesowi);
  - czy sąd w ramach swobodnej oceny może uznać relację za wiarygodną mimo słabości.
- **Wynik:** pole `counterattack` i odporność ustalenia `R` (1-5; 5 = przeciwnik nie ma jak naprawić).

### Krok 10. Oceń wagę i priorytet

- `W` - znaczenie źródła dla tezy (1-5): 5 = jedyne źródło tezy istotnej; 4 = główne źródło, inne tylko pośrednie; 3 = jedno z kilku równorzędnych; 2 = teza poboczna; 1 = tło.
- `G` - głębokość słabości (1-5), wyznaczana z oceny dwuosiowej:

| Ocena źródła \ informacji | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| A | 1 | 1 | 2 | 3 | 4 | 2 |
| B | 1 | 2 | 2 | 3 | 4 | 3 |
| C | 2 | 2 | 3 | 4 | 5 | 3 |
| D | 2 | 3 | 4 | 4 | 5 | 4 |
| E | 3 | 3 | 4 | 5 | 5 | 4 |
| F | 2 | 3 | 4 | 4 | 5 | 5 |

- **Premia za pozorne potwierdzenie:** jeżeli `P − N` ≥ 2, `G` + 1 (maks. 5).
- `K` - współczynnik źródła ustalenia: `Direct` = 1,0; `Contradictory` udokumentowane po obu stronach = 1,0; `Missing` z uzasadnieniem, dlaczego ogniwo powinno istnieć = 0,8; `Unverified` = 0,5; ustalenie oparte wyłącznie na `Inferred` = 0,3.

**Priorytet = W × G × R × K** (maks. 125).

| Priorytet | Kategoria | Tryb ATAK | Tryb AUDYT |
|---|---|---|---|
| ≥ 60 | Krytyczny | Główna oś podważenia źródła | Źródła nie powoływać bez wzmocnienia; przygotować odpowiedź na atak |
| 30-59 | Istotny | Element przesłuchania, pisma, głosu końcowego | Powołać tylko z niezależnym potwierdzeniem |
| 10-29 | Pomocniczy | Do oceny całokształtu | Ryzyko akceptowalne, odnotować |
| < 10 | Odrzucony | Nie zgłaszać | Źródło bezpieczne |

### Krok 11. Dobierz manewr procesowy

Poniższe przypisania to punkt wyjścia. Podstawa prawna zawsze wymaga weryfikacji w aktualnym stanie prawnym i dla właściwej procedury.

| Ustalenie | Typowy manewr | Kierunek podstawy prawnej do weryfikacji |
|---|---|---|
| Łańcuch kończy się na `Missing` / świadek ze słyszenia | Wniosek o przesłuchanie źródła pierwotnego; argument o niezweryfikowanym pochodzeniu | k.p.k.: art. 167, 170, 7, 5 § 2 |
| Pozorne potwierdzenie (`P − N` ≥ 2) | Mapa pochodzenia w piśmie lub głosie końcowym; pytania do świadków o źródło wiedzy | k.p.k.: art. 7, 410, 424 |
| Notatka / raport zamiast protokołu (K4, D5) | Sprzeciw wobec wykorzystania notatki jako dowodu treści relacji; wniosek o przesłuchanie osoby | k.p.k.: art. 174, 143, 389, 393 |
| Pytania sugerujące, wadliwe okazanie (K6) | Zastrzeżenie do protokołu; wniosek o pominięcie wyników okazania lub ich ocenę z ostrożnością | k.p.k.: art. 171 § 4 i 6, 173; rozporządzenie o okazaniu |
| Zmiany relacji (D4) | Ujawnienie wcześniejszych relacji, konfrontacja | k.p.k.: art. 391, 389, 172 |
| Pomówienie z korzyścią procesową (Z4, D3, K7) | Wniosek o dokumenty dotyczące porozumienia/statusu; pytania o chronologię | k.k.: art. 60 § 3-4; ustawa o świadku koronnym; wymaga wyszukania orzecznictwa w zakresie: ocena wiarygodności pomówienia |
| Wątpliwości co do zdolności percepcji (D2) | Wniosek o przesłuchanie z udziałem biegłego psychologa | k.p.k.: art. 192 § 2 |
| Świadek anonimowy jako źródło decydujące (Z6, D6) | Argument o niedopuszczalności oparcia rozstrzygnięcia w decydującym stopniu na takim źródle | k.p.k.: art. 184; art. 6 ust. 3 lit. d EKPC; wymaga wyszukania orzecznictwa ETPC w zakresie: dowód decydujący od świadka nieobecnego/anonimowego |
| Dokument urzędowy powtarzający cudze oświadczenia (Z8) | Argument o ograniczonej mocy dowodowej tej części | k.p.c.: art. 244, 245, 252-253; w k.p.k. - art. 7 |
| Ocena w procesie cywilnym | Analogiczne manewry, ocena wiarygodności i mocy dowodów | k.p.c.: art. 233 § 1, 227, 235² |

**Reguła taktyczna:** jeżeli `R` ≤ 2 (słabość łatwa do naprawienia przez przeciwnika), rozważ ujawnienie jej dopiero na etapie, na którym naprawa nie będzie możliwa, i zapisz to w polu `action`. W trybie `AUDYT` regułę stosuje się odwrotnie: słabości własnego źródła z `R` ≤ 2 naprawiamy przed powołaniem.

### Krok 12. Bramka jakości

Wynik nie zostaje wydany, dopóki każda odpowiedź nie brzmi „tak":

- [ ] Każde źródło ma ocenę A-F, a każda istotna informacja ocenę 1-6 - podane osobno.
- [ ] Każda informacja ma odtworzony łańcuch pochodzenia albo oznaczone ogniwo `Missing`.
- [ ] Potwierdzenia policzono jako `N` (niezależne), a nie `P` (wszystkie).
- [ ] Żadne `R_akt` nie zostało opisane jako `R_treść`.
- [ ] Czynniki skażenia oparte na `Inferred` są oznaczone jako hipotezy.
- [ ] Ocena nie odwołuje się do cech osoby niezwiązanych z D1-D6.
- [ ] Każde ustalenie ma steelman w polu `counterattack`.
- [ ] Podstawy prawne oznaczono „do weryfikacji"; nie podano wymyślonych sygnatur.
- [ ] W trybie AUDYT własne źródła oceniono tą samą miarą co źródła przeciwnika.

## 8. Kontrakt wyjściowy

Jedno ustalenie = jedna słabość jednego źródła, jednej informacji albo jednej relacji między źródłami. Ustalenia sortowane malejąco według priorytetu.

### 8.1. Pola obowiązkowe

| Pole | Wymaganie w tym skillu |
|---|---|
| `maneuver` | `source-reliability/<rodzaj>`, np. `source-reliability/pozorne-potwierdzenie`, `source-reliability/lancuch-missing`, `source-reliability/pomowienie-korzysc` |
| `target` | Źródło (id, typ Z1-Z12, lokalizacja) oraz teza, którą podtrzymuje |
| `thesis` | Jedno zdanie: na czym polega słabość źródła lub informacji i jaki ma skutek dla tezy |
| `evidence_for` | Źródła potwierdzające ustalenie, każde z typem relacji |
| `evidence_against` | Źródła przemawiające za wiarygodnością (wynik steelmana) |
| `sources` | Dokumenty, strony, cytaty dosłowne |
| `inferences` | Wnioski skilla, każdy osobno, oznaczone `Inferred`, ze wskazaniem, z czego wyprowadzone |
| `counterattack` | Najmocniejsza obrona źródła i możliwość naprawy |
| `weakness` | Słabość ustalenia (np. czynnik skażenia tylko hipotetyczny, brak chronologii) |
| `legal_basis` | Kierunek podstawy prawnej z adnotacją „do weryfikacji" |
| `action` | Konkretna czynność, moment i forma |
| `confidence` | `wysoka` / `średnia` / `niska` wg pkt 8.3 |

### 8.2. Pola dodatkowe tego skilla

| Pole | Opis |
|---|---|
| `mode` | `ATAK` / `AUDYT` |
| `source_type` | Z1-Z12 |
| `origin_chain` | Łańcuch pochodzenia od akt do źródła pierwotnego z typami relacji i liczbą ogniw `L` |
| `source_grade` | Ocena A-F z rozbiciem D1-D6 i uzasadnieniem każdego punktu |
| `info_grade` | Ocena 1-6 |
| `rating` | Ocena dwuosiowa, np. `D4` |
| `independence` | `P`, `N`, lista czynników K1-K7 z typem relacji |
| `leaps` | Wykryte przeskoki z kroku 7 |
| `scores` | `W`, `G`, `R`, `K`, priorytet, kategoria |
| `handoff` | `evidence-attack`, `argument-reversal`, `mens-rea-attack` albo `brak` |

### 8.3. Poziom pewności

| Poziom | Warunek |
|---|---|
| `wysoka` | Ustalenie oparte na `Direct` lub udokumentowanej `Contradictory`; łańcuch pochodzenia kompletny; steelman nie wskazuje łatwej naprawy |
| `średnia` | Ustalenie oparte na `Missing` z uzasadnieniem albo na `Direct`, ale przeciwnik ma realną drogę naprawy |
| `niska` | Ustalenie oparte na `Unverified` lub `Inferred` (np. kontakt między źródłami jedynie prawdopodobny) |

### 8.4. Szablon (JSON)

```json
{
  "maneuver": "source-reliability/pozorne-potwierdzenie",
  "mode": "ATAK",
  "target": {
    "source_id": "S4",
    "source_type": "Z2",
    "location": "t. III, k. 102-104",
    "supports_claim": "T2: A przekazał B pieniądze 5.05"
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
  "source_type": "Z2",
  "origin_chain": { "chain": "", "links": 0 },
  "source_grade": {
    "grade": "",
    "D1": { "score": 0, "basis": "" },
    "D2": { "score": 0, "basis": "" },
    "D3": { "score": 0, "basis": "" },
    "D4": { "score": 0, "basis": "" },
    "D5": { "score": 0, "basis": "" },
    "D6": { "score": 0, "basis": "" }
  },
  "info_grade": 0,
  "rating": "",
  "independence": {
    "P": 0,
    "N": 0,
    "contamination": [
      { "code": "K1", "description": "", "relation_type": "Direct", "source": "" }
    ]
  },
  "leaps": [""],
  "scores": { "W": 0, "G": 0, "R": 0, "K": 0, "priority": 0, "category": "" },
  "handoff": "argument-reversal"
}
```

### 8.5. Raport dla prawnika (forma czytelna)

1. **Tabela źródeł** - każde źródło: typ, ocena A-F, najważniejsza słabość, teza, którą podtrzymuje.
2. **Mapa pochodzenia** - dla każdej istotnej tezy: źródła pierwotne, ogniwa pośrednie, `P` i `N`. Zapis tekstowy lub prosty diagram (lista relacji).
3. **Ustalenia krytyczne i istotne** - po jednym akapicie: źródło, słabość, cytat, odpowiedź przeciwnika, manewr.
4. **Przeskoki przeciwnika** - lista z kroku 7.
5. **Do weryfikacji** - ogniwa `Missing`, czynniki skażenia w statusie hipotezy, z informacją, co i gdzie sprawdzić.
6. **Przekazania** - co trafia do `evidence-attack`, `argument-reversal`, `mens-rea-attack`.

## 9. Przykład (ilustracyjny, dane fikcyjne)

**Teza przeciwnika `T2`:** A przekazał B 50 000 zł w gotówce 5.05 w kawiarni. Akt oskarżenia (s. 9) wskazuje, że teza jest „potwierdzona zgodnie przez trzech świadków i analizę kryminalną".

**Materiał:**
- `S1` B (współpodejrzany, Z4) - wyjaśnienia z 20.06, t. II, k. 60: „A dał mi kopertę z pieniędzmi". W wyjaśnieniach z 3.06 (k. 31) nie wspomina o A. Między 3.06 a 20.06 - wniosek B o nadzwyczajne złagodzenie kary (k. 55).
- `S2` C (partnerka B, Z2) - t. II, k. 80: „B mówił mi, że dostał pieniądze od A".
- `S3` D (kelner, Z1) - t. II, k. 90: widział „dwóch mężczyzn przy stoliku, jeden coś podał drugiemu"; okazanie wizerunku A jako jedynego zdjęcia (protokół okazania, k. 92).
- `S4` Analiza kryminalna KWP (Z12) - t. III, k. 102: „ustalono przekazanie środków przez A na rzecz B w dniu 5.05". Źródła analizy (przypis, k. 104): wyjaśnienia B i zeznania C.
- Dane bankowe A (Z10) - t. III, k. 120: brak wypłaty gotówki w kwietniu i maju.

**Przebieg:**
- Krok 3 (pochodzenie): `S2 → S1`; `S4 → S1 + S2 → S1`. Źródłem pierwotnym tezy o udziale A jest wyłącznie B. `S3` nie identyfikuje A samodzielnie.
- Krok 4 (niezależność): `P` = 4 (S1, S2, S3, S4); K1 dla S2 i S4, K6 dla S3 (okazanie jednego wizerunku), K7 dla S1 (A pojawia się po wniosku o złagodzenie). `N` = 1. `P − N` = 3.
- Krok 5 (źródło B): D1 = 2, D2 = 2, D3 = 0 (korzyść procesowa, k. 55), D4 = 0 (zmiana relacji co do A), D5 = 1, D6 = 2 → suma 7 → `C`.
- Krok 6 (informacja): niepotwierdzona niezależnie, niespójna w czasie, brak śladu źródła gotówki u A (`Missing`) → `4`. Ocena `C4`.
- Krok 7 (przeskoki): pozorne potwierdzenie (akt oskarżenia: „trzech świadków"); pranie informacji (analiza S4 cytowana jak niezależne ustalenie).
- Krok 8 (obosieczność): D (S3, k. 91) opisuje mężczyznę „około 25 lat"; A ma 52 lata → przekazanie do `argument-reversal`.
- Krok 9 (steelman): przeciwnik może twierdzić, że B początkowo chronił A z obawy; może przesłuchać D ponownie. `R` = 4 (wadliwego okazania nie da się powtórzyć bez skażenia; brak wypłaty gotówki to dokument bankowy).
- Krok 10: `W` = 5, `G` = 4 + 1 (premia `P − N` = 3) = 5, `R` = 4, `K` = 1,0 → priorytet 100 → **Krytyczny**.

**Ustalenie (skrót):**
- `thesis`: Cztery dowody przedstawiane jako zgodne potwierdzenie przekazania pieniędzy przez A sprowadzają się do jednego źródła pierwotnego - współpodejrzanego B, który wskazał A dopiero po złożeniu wniosku o nadzwyczajne złagodzenie kary; jedyny świadek naoczny nie rozpoznał A samodzielnie, a okazanie było jednoosobowe.
- `rating`: `C4`; `independence`: `P` = 4, `N` = 1.
- `action`: w piśmie lub głosie końcowym - mapa pochodzenia czterech dowodów; przy przesłuchaniu C - pytania o źródło wiedzy; zastrzeżenie co do wyników okazania; wniosek o dokumenty dotyczące porozumienia procesowego B.
- `handoff`: `argument-reversal` (opis wieku przez D), `evidence-attack` V2/V3 (protokół okazania).
- `confidence`: wysoka.

## 10. Błędy zakazane

- Łączenie oceny źródła i informacji w jedną liczbę lub jedno słowo („wiarygodny").
- Liczenie potwierdzeń bez testu niezależności.
- Traktowanie faktu złożenia relacji (`R_akt`) jako dowodu jej prawdziwości (`R_treść`).
- Traktowanie notatki, raportu lub analizy jako odrębnego źródła, gdy powtarzają one inne źródło.
- Twierdzenie, że świadkowie się kontaktowali lub uzgodnili relacje, bez źródła - to najwyżej hipoteza `Inferred`.
- Ocena źródła na podstawie cech osoby niezwiązanych z D1-D6 (pochodzenie, styl życia, karalność bez związku z nieprawdomównością).
- Podawanie przepisów jako pewnych oraz tworzenie sygnatur orzeczeń z pamięci.
- Stosowanie łagodniejszej miary do własnych źródeł niż do źródeł przeciwnika.

## 11. Współpraca z innymi skillami

| Skill | Co przekazuje source-reliability | Co otrzymuje |
|---|---|---|
| `evidence-attack` | Profile źródeł (A-F), mapy pochodzenia i niezależności dla wektorów V4, V6, V10, V11 | Wyniki testów legalności i autentyczności (V1-V3), które zmieniają D5 i D6 |
| `argument-reversal` | Informacje korzystne zawarte w źródłach przeciwnika (krok 8) | Alternatywna interpretacja i argumentacja |
| `mens-rea-attack` | Źródła, na których opiera się teza o wiedzy lub zamiarze, z oceną dwuosiową | Ocena udokumentowania strony podmiotowej |
| Skille piszące (głos końcowy, apelacja, pisma) | Ustalenia kategorii Krytyczny i Istotny, mapy pochodzenia | Tekst procesowy |

<!-- lexai-skill: wersja=1.0.0; kontrakt=lex-skill-contract-v1 -->
