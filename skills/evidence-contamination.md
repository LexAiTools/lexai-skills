# Skill: Skażenie dowodów (evidence-contamination)

> **Kiedy używać:** gdy prawnik wskaże w poleceniu manewr „Skażenie dowodów” (evidence contamination)

**Opis:** Bada zależności między dowodami i wykrywa, czy błędne, nielegalne, sugestywne lub nieweryfikowane założenie z jednego dowodu przeniosło się na kolejne dowody, opinie, analizy i wnioski. Mierzy rzeczywistą niezależność dowodów, wykrywa pozorne potwierdzenia (wspólne źródło, potwierdzenie w kółko) i „pranie wniosków” (relacja Inferred, która z czasem zaczęła występować jako Direct). Użyj, gdy użytkownik prosi o „skażenie dowodów”, „evidence contamination”, „czy dowody są niezależne”, „owoce zatrutego drzewa”, „skąd biegły / świadek to wiedział”, „czy wszystko nie wynika z jednej notatki”.

## 1. Cel

Ustalić, czy dowody, na których opiera się teza przeciwnika, są od siebie rzeczywiście niezależne, czy też wywodzą się ze wspólnego źródła, a jeśli tak, to czy wada tego źródła (błąd, sugestia, nielegalność, brak weryfikacji, założenie przyjęte bez dowodu) przeszła na dowody pochodne.

`evidence-attack` pyta, co jest nie tak z tym dowodem. Ten skill pyta o coś innego: **skąd ten dowód „wiedział” to, co stwierdza, i czy ta wiedza nie została mu podana przez inny, wadliwy dowód**.

Skill pracuje na trzech poziomach:

1. **Genealogia dowodów**: który dowód powstał dzięki któremu, kto co widział, czytał lub słyszał, zanim złożył zeznanie, sporządził opinię albo analizę.
2. **Przenoszenie założeń**: jakie założenie zawierał dowód źródłowy i czy pojawia się ono w dowodach pochodnych jako ich własne ustalenie.
3. **Skażenie grafu wniosków**: czy relacja, która na początku była `Inferred`, nie stała się `Direct` tylko dlatego, że ktoś ją powtórzył w późniejszym dokumencie (notatce, analizie, postanowieniu, akcie oskarżenia).

Główna myśl skilla: **cztery dowody z jednego źródła to jeden dowód powtórzony cztery razy**. Siła tezy zależy od liczby niezależnych źródeł, a nie od liczby kart w aktach.

## 2. Kiedy używać, a kiedy nie

**Używaj, gdy:**
- kilka dowodów „wzajemnie się potwierdza” i właśnie na tej zgodności przeciwnik buduje tezę;
- postępowanie zaczęło się od informacji operacyjnej, anonimu, donosu, notatki urzędowej, zawiadomienia z tezą lub publikacji medialnej;
- świadkowie byli przesłuchiwani po sobie, po konfrontacji, po okazaniu, po zapoznaniu się z materiałem lub po relacjach w mediach;
- biegły otrzymał wraz z materiałem opis tezy śledczych, wcześniejsze opinie albo pytania sformułowane jako twierdzenia;
- w sprawie jest analiza kryminalna, finansowa lub raport, na którym oparto dalsze czynności;
- dowód cyfrowy lub rzeczowy przechodził przez wiele rąk, narzędzi lub konwersji;
- czynności procesowe (przeszukanie, zatrzymanie, zabezpieczenie) wykonano na podstawie dowodu, którego legalność lub rzetelność jest wątpliwa.

**Nie używaj samodzielnie, gdy:**
- chodzi o słabość pojedynczego dowodu bez związku z innymi dowodami: użyj `evidence-attack`;
- skażony korzeń trzeba zaatakować bezpośrednio (legalność, autentyczność): po kroku 4 przekaż korzeń do `evidence-attack`;
- skażenie dotyczy wyłącznie wniosku o wiedzy lub zamiarze: przekaż łańcuch do `mens-rea-attack`;
- dowód pochodny zawiera informacje korzystne dla nas: przekaż do `argument-reversal`.

## 3. Wejście

| Wejście | Wymagane | Opis |
|---|---|---|
| Twierdzenia przeciwnika | Tak | Akt oskarżenia, pozew, uzasadnienie, pismo, z lokalizacją w aktach |
| Materiał dowodowy | Tak | Dokumenty, protokoły, opinie, notatki, nagrania, wraz z lokalizacją (tom, karta, strona) |
| Chronologia czynności | Tak | Daty i godziny powstania każdego dowodu i każdej czynności (przesłuchania, okazania, zlecenia opinii, zabezpieczenia) |
| Graf sprawy | Zalecane | Obiekty i relacje z oznaczeniem źródła i typu relacji |
| Postanowienia o dopuszczeniu dowodu z opinii, zlecenia, pisma przewodnie | Zalecane | Pokazują, co biegły lub analityk dostał i jakie pytania mu zadano |
| Materiały medialne, publikacje, wpisy | Opcjonalne | Gdy istnieje ryzyko skażenia świadków informacją zewnętrzną |
| Etap postępowania | Zalecane | Zmienia dostępne manewry |

**Chronologia jest wejściem obowiązkowym.** Bez dat nie da się ustalić, czy dowód B mógł zostać skażony przez dowód A. Jeżeli dat brak, skill buduje chronologię roboczą z akt i oznacza każdą datę niepotwierdzoną jako `Unverified`.

## 4. Zasady nadrzędne

1. **Separacja faktów i wniosków.** Typ relacji przypisuje się dwa razy: relacji, którą dowód stwierdza (np. „A był na miejscu”), i relacji zależności między dowodami (np. „świadek W2 znał treść zeznań W1”). Obie mają własny typ: `Direct`, `Inferred`, `Contradictory`, `Missing`, `Unverified`.
2. **Zależność trzeba udowodnić tak samo jak fakt.** Twierdzenie, że dowód B jest skażony przez A, wymaga wskazania kanału przeniesienia ze źródłem: protokół, pismo przewodnie, zlecenie, adnotacja o zapoznaniu, zbieżność sformułowań, chronologia. Samo podobieństwo treści to tylko `Inferred`.
3. **Chronologia rozstrzyga możliwość.** Dowód nie może być skażony przez źródło, które w chwili jego powstania nie istniało albo było dla jego autora niedostępne. Sprawdzaj to przed każdym zarzutem skażenia.
4. **Zgodność nie jest potwierdzeniem, dopóki nie ma niezależności.** Dwa dowody potwierdzają się tylko wtedy, gdy nie mają wspólnego przodka, który mógł przekazać tę samą treść.
5. **Brak ≠ zaprzeczenie.** Brak dokumentacji kanału przeniesienia (np. brak informacji, co biegły dostał) to `Missing` lub `Unverified`, a nie dowód skażenia. Taki brak jest jednak ustaleniem samym w sobie: przeciwnik nie wykazał niezależności.
6. **Skażenie nie jest automatycznie dyskwalifikacją.** Skażony dowód może mieć wartość w części, która nie pochodzi ze skażonego źródła. Skill wskazuje dokładnie, która część jest skażona.
7. **Podstawa prawna zawsze do weryfikacji.** Szczególnie dotyczy to dopuszczalności dowodów pochodnych od dowodów nielegalnych. Polska procedura nie przyjmuje wprost amerykańskiej doktryny „owoców zatrutego drzewa”, a brzmienie art. 168a k.p.k. było wielokrotnie zmieniane. Skill nie wymyśla sygnatur orzeczeń.
8. **Test dotyczy też nas.** Jeśli nasze dowody (świadkowie obrony, prywatne opinie) mają wspólne źródło, skill to wykazuje w polu `weakness`.

## 5. Klasyfikacja relacji

| Typ | Znaczenie dla relacji faktycznej | Znaczenie dla relacji zależności |
|---|---|---|
| `Direct` | Fakt bezpośrednio potwierdzony źródłem | Kanał przeniesienia udokumentowany (np. protokół okazania, pismo przewodnie z załącznikami, adnotacja „świadek zapoznał się z...”) |
| `Inferred` | Fakt wywnioskowany | Zależność wywnioskowana (np. zbieżność nietypowych sformułowań, chronologia wskazująca możliwość) |
| `Contradictory` | Relacje sprzeczne | Przeciwnik twierdzi, że dowody są niezależne, a akta pokazują wspólne źródło (lub odwrotnie) |
| `Missing` | Oczekiwana relacja nieznaleziona | Brak dokumentacji, skąd autor dowodu miał wiedzę (np. brak spisu materiałów przekazanych biegłemu) |
| `Unverified` | Relacja do potwierdzenia | Zależność wskazana, ale niesprawdzona (np. informacja z mediów, że świadek czytał artykuł) |

**Reguła łańcucha:** relacja faktyczna, która w genealogii przechodzi przez skażony węzeł, dziedziczy najsłabszy status całej ścieżki.

**Reguła prania wniosków (inference laundering):** jeżeli relacja ma status `Direct` tylko dlatego, że wpisano ją do dokumentu urzędowego (notatki, analizy, postanowienia o przedstawieniu zarzutów), a pierwotnie była wnioskiem, to jej rzeczywisty status to `Inferred`. Skill zawsze szuka pierwszego wystąpienia relacji w aktach i ustala jej status w tym miejscu.

## 6. Graf zależności dowodów (Evidence Dependency Graph)

Skill buduje osobny graf, w którym węzłami są **dowody**, a krawędziami są **zależności** między nimi. Ten graf istnieje obok grafu sprawy (osoby, zdarzenia, transakcje), ale go nie zastępuje.

### 6.1. Typy krawędzi zależności

| Kod | Krawędź | Znaczenie | Przykład |
|---|---|---|---|
| D1 | `derived_from` | B powstał przez przetworzenie A | stenogram z nagrania, zestawienie z billingów, tłumaczenie |
| D2 | `informed_by` | Autor B znał treść A przed sporządzeniem B | świadek odczytano mu zeznania innego świadka; biegły dostał akt oskarżenia |
| D3 | `triggered_by` | Czynność, która dała B, została wykonana na podstawie A | przeszukanie na podstawie notatki operacyjnej |
| D4 | `analyzed_by` | B jest analizą, opinią lub oceną A | opinia biegłego z dokumentu, analiza kryminalna połączeń |
| D5 | `exposed_to` | Autor B miał kontakt z informacją zewnętrzną dotyczącą tezy | media, rozmowy między świadkami, wspólne zamieszkanie |
| D6 | `shared_source` | A i B pochodzą od tej samej osoby lub dokumentu źródłowego | dwóch świadków „ze słyszenia” od tej samej osoby |
| D7 | `handled_by` | Dowód rzeczowy lub cyfrowy przeszedł przez osobę, miejsce lub narzędzie | łańcuch przechowania, narzędzie do ekstrakcji danych |
| D8 | `framed_by` | Pytanie, zlecenie lub okazanie, w którym powstał B, zawierało tezę z A | pytanie sugerujące, zlecenie biegłemu „ustalić, w jaki sposób A dokonał...” |

Każda krawędź ma: typ krawędzi, typ relacji (`Direct`/`Inferred`/...), źródło udokumentowania, datę.

### 6.2. Węzeł korzeniowy

Korzeń to dowód lub informacja, która nie ma przodków w grafie zależności: pierwsza notatka, pierwsze zawiadomienie, pierwsza relacja, pierwszy zabezpieczony nośnik. Skażenie zawsze ma swój początek w korzeniu albo w krawędzi, która wprowadziła wadę po drodze.

## 7. Mechanizmy skażenia (taksonomia)

| Kod | Mechanizm | Pytanie testowe | Typowe krawędzie |
|---|---|---|---|
| C1 | Skażenie informacyjne świadka | Czy przed przesłuchaniem świadek poznał treść innych dowodów, zeznań, tezy śledczych, publikacji? | D2, D5 |
| C2 | Skażenie identyfikacji | Czy przed okazaniem świadek widział wizerunek podejrzanego (zdjęcie, media, wcześniejsze okazanie, korytarz)? Czy okazanie było sugestywne (skład, instrukcja, prowadzący znał podejrzanego)? | D2, D5, D8 |
| C3 | Skażenie przez pytanie | Czy pytanie lub polecenie zawierało odpowiedź albo tezę (pytanie sugerujące, odczytanie poprzednich zeznań przed swobodną relacją)? | D8 |
| C4 | Skażenie kontekstowe biegłego | Czy biegły dostał tezę śledczych, informacje niepotrzebne do badania (przyznanie się, karalność, wynik innych badań), pytania sformułowane jako twierdzenia? | D2, D8 |
| C5 | Dziedziczenie podstawy | Czy opinia, analiza lub raport przyjmuje jako dane wejściowe dowód wadliwy lub niezweryfikowany, a potem przedstawia wynik jako niezależny? | D1, D4 |
| C6 | Dowód z czynności wywołanej | Czy dowód uzyskano w czynności, której podstawą był dowód nielegalny, wadliwy albo niesprawdzona informacja? | D3 |
| C7 | Pozorna niezależność | Czy dowody uznane za niezależne mają wspólnego przodka (to samo źródło ze słyszenia, ta sama notatka, ten sam informator)? | D6 |
| C8 | Potwierdzenie w kółko | Czy dowód A jest potwierdzany przez dowód B, który sam powstał na podstawie A? | cykl w grafie |
| C9 | Pranie wniosków | Czy relacja `Inferred` z wczesnego dokumentu jest w późniejszych dokumentach przedstawiana jako ustalona i stąd trafia do grafu jako `Direct`? | D1, D4 |
| C10 | Skażenie przetworzeniem | Czy tłumaczenie, transkrypcja, streszczenie lub konwersja dodały interpretację (np. przypisanie wypowiedzi osobie, uzupełnienie niezrozumiałych fragmentów)? | D1 |
| C11 | Skażenie fizyczne i cyfrowe | Czy w łańcuchu przechowania mogło dojść do przeniesienia śladu, nadpisania danych, zmiany metadanych, wspólnego przechowywania materiału porównawczego i dowodowego? | D7 |
| C12 | Konformizm i wymiana relacji | Czy świadkowie rozmawiali ze sobą przed przesłuchaniem, uczestniczyli w konfrontacji, są powiązani (rodzina, praca, interes)? | D5, D6 |

## 8. Procedura (algorytm)

Każdy krok ma: czynność, wynik i regułę. Kroków nie wolno pomijać; jeżeli krok jest niewykonalny, zapisz powód w polu `weakness`.

### Krok 1. Wyodrębnij twierdzenia przeciwnika i dowody na ich poparcie

- **Czynność:** rozbij stanowisko przeciwnika na twierdzenia atomowe `T1...Tn`. Dla każdego `T` wypisz dowody `E`, które przeciwnik wskazuje jako potwierdzenie.
- **Wynik:** macierz `T × E` z liczbą dowodów deklarowanych dla każdej tezy (`N_dekl`).
- **Reguła:** jeżeli przeciwnik używa sformułowań typu „zgodne”, „wzajemnie się uzupełniające”, „spójne zeznania”, „potwierdzone przez”, oznacz tę tezę jako priorytetową do testu niezależności.

### Krok 2. Zbuduj chronologię powstania dowodów

- **Czynność:** dla każdego `E` ustal datę i godzinę powstania, autora, czynność, w której powstał, oraz co autor miał wtedy w zasięgu (dokumenty, osoby, media).
- **Wynik:** oś czasu dowodów i czynności.
- **Reguła:** każda data bez źródła ma status `Unverified`. Dowody z tą samą datą i nieustaloną godziną oznacz jako „kolejność nieustalona”. Nie zakładaj kolejności na korzyść własnej tezy.

### Krok 3. Zbuduj graf zależności dowodów

- **Czynność:** dla każdej pary dowodów, w której chronologia na to pozwala, sprawdź, czy istnieje krawędź D1–D8. Szukaj w szczególności:
  - w protokołach przesłuchań: adnotacji o odczytaniu, okazaniu, zapoznaniu, pytań zawierających informacje z innych dowodów;
  - w postanowieniach o dopuszczeniu dowodu z opinii i pismach przewodnich: listy materiałów przekazanych biegłemu i treści pytań;
  - w notatkach urzędowych: źródła informacji („z informacji operacyjnych wynika”, „ustalono”);
  - w uzasadnieniach postanowień o przeszukaniu, zatrzymaniu, zabezpieczeniu: na jakim materiale oparto czynność;
  - w analizach: jakie dane wejściowe i założenia przyjęto;
  - w treści dowodów: nietypowe sformułowania, błędy, nazwy, kwoty powtórzone w kilku dowodach.
- **Wynik:** graf zależności z typem krawędzi, typem relacji i źródłem dla każdej krawędzi.
- **Reguła:** zbieżność sformułowań (zwłaszcza błędów, literówek, nietypowych określeń) między dowodami, które miały być niezależne, to krawędź `Inferred` typu D2 lub D6 i obowiązkowo trafia do kroku 5. Wspólny błąd jest silniejszym śladem zależności niż wspólna prawda.

### Krok 4. Zidentyfikuj korzenie i ich założenia

- **Czynność:** wskaż wszystkie węzły korzeniowe. Dla każdego korzenia zapisz:
  - co stwierdza (treść literalna, cytat);
  - jakie założenia przyjmuje bez dowodu (np. „rozmówca o pseudonimie X to A”, „konto należy do B”, „kwota dotyczy transakcji Y”);
  - jaki ma status: legalność pozyskania, weryfikacja źródła, typ relacji.
- **Test wady korzenia:** korzeń jest **wadliwy**, jeżeli spełnia co najmniej jeden warunek:
  - pozyskany z naruszeniem przepisów (sprawdzenie szczegółowe: handoff do `evidence-attack`, wektor V2);
  - źródło nieujawnione lub niezweryfikowane (informator, anonim);
  - zawiera założenie `Inferred` przedstawione jako fakt;
  - powstał w warunkach sugestii (C1–C4);
  - jest wewnętrznie sprzeczny lub sprzeczny z innym dowodem `Direct`.
- **Wynik:** lista korzeni z oceną: `wadliwy` / `czysty` / `nieustalony`, oraz lista ich założeń.

### Krok 5. Wykryj punkty skażenia na krawędziach

- **Czynność:** dla każdej krawędzi wychodzącej z wadliwego korzenia (i z każdego węzła już skażonego) ustal:
  - **mechanizm** (C1–C12);
  - **ładunek**: co dokładnie przeszło (które założenie, który fakt, które sformułowanie);
  - **okno ekspozycji**: od kiedy do kiedy autor dowodu pochodnego miał dostęp do skażonej treści, i czy dowód powstał w tym oknie;
  - **ślad przeniesienia**: czy ładunek jest widoczny w treści dowodu pochodnego.
- **Wynik:** lista punktów skażenia z ładunkiem i dowodem przeniesienia.
- **Reguła:** krawędź bez ładunku widocznego w dowodzie pochodnym to **ekspozycja**, a nie **skażenie**. Ekspozycja obniża wartość dowodu jako potwierdzenia niezależnego, ale nie przesądza o jego treści. Te kategorie trzeba rozróżniać w wyniku.

### Krok 6. Propaguj status skażenia w dół grafu

Przejdź graf od korzeni w dół i każdemu węzłowi nadaj status:

| Status | Warunek |
|---|---|
| `skażony` | Ładunek z wadliwego źródła jest widoczny w dowodzie, a dowód nie ma innej, czystej ścieżki do tej samej treści |
| `częściowo skażony` | Część treści pochodzi ze skażonego źródła, część ma niezależną czystą ścieżkę; wskaż dokładnie granicę |
| `eksponowany` | Autor miał dostęp do skażonej treści, ale ładunku nie da się wykazać w dowodzie |
| `czysty` | Brak ścieżki do wadliwego korzenia albo ścieżka przerwana |
| `nieustalony` | Brak danych, aby ocenić zależność (`Missing` lub `Unverified`) |

**Przerwanie propagacji.** Skażenie nie przechodzi dalej, jeżeli przeciwnik może wykazać (ze źródłem):
- **niezależne źródło**: ta sama treść została uzyskana równolegle drogą, która nie przechodzi przez wadliwy węzeł;
- **nieuchronne odkrycie**: dowód zostałby uzyskany w zwykłym toku czynności, które już trwały niezależnie od wadliwego źródła (wymaga dokumentacji tych czynności, a nie hipotezy);
- **osłabienie więzi**: znaczny upływ czasu, samodzielna decyzja osoby trzeciej, nowe okoliczności, które same uzasadniają czynność.

Każde przerwanie wymaga źródła. Przerwanie oparte tylko na `Inferred` nie przerywa propagacji, a jedynie obniża pewność ustalenia.

**Wynik:** graf z kolorowaniem statusów (w formie tekstowej: lista węzłów ze statusem i ścieżką do korzenia).

### Krok 7. Zmierz rzeczywistą niezależność dowodów każdej tezy

- **Czynność:** dla każdej tezy `T` policz:
  - `N_dekl`: liczba dowodów, które przeciwnik wskazuje;
  - `N_niez`: liczba **niezależnych linii pochodzenia**, czyli różnych czystych korzeni, z których prowadzi ścieżka do treści potwierdzającej `T`; dowody o wspólnym przodku liczą się jako jedna linia;
  - **wskaźnik niezależności** `I = N_niez / N_dekl`.
- **Test potwierdzenia w kółko (C8):** wyszukaj cykle i ścieżki, w których A potwierdza B, a B jest potomkiem A. Każdy taki przypadek usuń z liczenia `N_niez`.
- **Test prania wniosków (C9):** dla każdej relacji `Direct`, która podtrzymuje `T`, znajdź jej pierwsze wystąpienie w aktach. Jeżeli przy pierwszym wystąpieniu była wnioskiem, zmień status na `Inferred` i zapisz ścieżkę prania (dokument źródłowy → kolejne dokumenty, które ją powtórzyły).
- **Wynik:** tabela `T | N_dekl | N_niez | I | cykle | pranie wniosków`.
- **Interpretacja:**
  - `I = 1`: dowody niezależne, skażenie nie dotyczy tej tezy jako całości;
  - `0,5 ≤ I < 1`: częściowa zależność, potwierdzenie słabsze niż deklarowane;
  - `I < 0,5`: teza opiera się w przeważającej części na jednym źródle; to główna oś ataku;
  - `N_niez = 1`: teza ma w rzeczywistości jeden dowód; jej siła równa się sile korzenia;
  - `N_niez = 0`: wszystkie linie prowadzą do wadliwego korzenia.

### Krok 8. Test wycięcia

- **Czynność:** dla każdej tezy usuń z materiału wszystkie węzły `skażone` oraz skażoną część węzłów `częściowo skażonych`. Oceń, co zostaje:
  - czy pozostałe dowody nadal podtrzymują `T`;
  - czy podtrzymują je relacjami `Direct`, czy już tylko `Inferred`;
  - czy pojawia się luka `Missing`, którą wcześniej zakrywał skażony dowód.
- **Wynik:** dla każdej tezy jeden z trzech wyników:
  - `teza upada`: po wycięciu brak dowodu `Direct`;
  - `teza osłabiona`: zostaje dowód, ale słabszy lub wyłącznie `Inferred`;
  - `teza nienaruszona`: istnieje czysta, niezależna linia `Direct`.
- **Reguła:** teza nienaruszona oznacza, że atak przez skażenie nie zmieni rozstrzygnięcia w tym zakresie. Ustalenie zostaje w notatce, ale nie trafia do rekomendacji jako główna oś.

### Krok 9. Steelman: najmocniejsza obrona niezależności

- **Czynność:** dla każdego ustalenia sformułuj najlepszą odpowiedź przeciwnika. Sprawdź:
  - czy przeciwnik może wykazać niezależne źródło, nieuchronne odkrycie lub osłabienie więzi (krok 6), i czy ma na to dokumenty;
  - czy ekspozycja nie była tylko teoretyczna (świadek miał dostęp, ale nic nie wskazuje, że z niego skorzystał);
  - czy zbieżność treści nie wynika po prostu z tego, że obaj autorzy opisują ten sam prawdziwy fakt;
  - czy sąd może uznać, że skażenie dotyczy tylko szczegółów, a nie istoty;
  - czy skażony dowód da się powtórzyć w czystych warunkach (nowa opinia z innym biegłym i bez informacji kontekstowych, ponowne przesłuchanie) i czy wynik nie byłby taki sam;
  - czy nasz zarzut skażenia nie otwiera drogi do ujawnienia dowodu dla nas niekorzystnego (np. ujawnienie materiałów operacyjnych).
- **Wynik:** pole `counterattack` oraz odporność `R` w skali 1–5 (5 – skażenia nie da się usunąć ani obejść; 1 – przeciwnik łatwo wykaże niezależne źródło albo powtórzy dowód w czystych warunkach).

### Krok 10. Oceń siłę ustalenia

Dla każdego ustalenia:

- `W` – waga tezy (1–5), zgodnie z wynikiem testu wycięcia:
  - 5 – teza upada, a jest istotna dla odpowiedzialności lub roszczenia;
  - 4 – teza istotna zostaje osłabiona do poziomu `Inferred`;
  - 3 – teza istotna osłabiona, ale z dowodem `Direct`;
  - 2 – teza poboczna;
  - 1 – teza nienaruszona albo bez znaczenia dla rozstrzygnięcia.
- `S` – stopień skażenia (1–5): 5 = skażenie korzenia nośnego z widocznym ładunkiem w kilku dowodach pochodnych; 4 = skażenie z widocznym ładunkiem w dowodzie nośnym; 3 = częściowe skażenie lub `I < 0,5`; 2 = sama ekspozycja; 1 = zależność teoretyczna.
- `R` – odporność z kroku 9.
- `K` – współczynnik udokumentowania zależności: `Direct` = 1,0; `Contradictory` udokumentowane = 1,0; `Missing` (brak dokumentacji tego, co autor dowodu znał, przy obowiązku jej prowadzenia) = 0,8; `Unverified` = 0,5; zależność oparta wyłącznie na `Inferred` (np. tylko zbieżność treści) = 0,3; zbieżność wspólnego błędu = 0,6.

**Priorytet = W × S × R × K** (maks. 125).

| Priorytet | Kategoria | Postępowanie |
|---|---|---|
| ≥ 60 | Krytyczny | Główna oś ataku; manewr do natychmiastowego przygotowania |
| 30–59 | Istotny | Atak uzupełniający; element przesłuchania, pisma, wniosku o nową opinię |
| 10–29 | Pomocniczy | Do oceny całokształtu, głosu końcowego, apelacji |
| < 10 | Odrzucony | Nie zgłaszać; zapisać w notatce roboczej |

### Krok 11. Dobierz manewr procesowy

Przypisania poniżej to punkt wyjścia. Podstawa prawna zawsze wymaga weryfikacji w aktualnym stanie prawnym i dla właściwej procedury.

| Ustalenie | Typowy manewr | Kierunek podstawy prawnej do weryfikacji (proces karny) |
|---|---|---|
| C1/C12 skażenie informacyjne świadka | Pytania o źródła wiedzy świadka i kontakty z innymi świadkami; wniosek o ujawnienie wcześniejszych relacji; argument o braku samodzielności relacji | art. 171 § 1, § 4, § 5, art. 7, art. 391 k.p.k. |
| C2 skażenie identyfikacji | Zarzut wadliwego okazania; wniosek o przesłuchanie prowadzącego okazanie; argument o niemożności powtórzenia okazania (skażenie trwałe) | art. 173 k.p.k. i przepisy wykonawcze w sprawie okazania |
| C3 pytanie sugerujące | Zastrzeżenie do protokołu; wniosek o uchylenie pytania; argument o wartości odpowiedzi | art. 171 § 4, § 7, art. 370 § 4 k.p.k. |
| C4 skażenie kontekstowe biegłego | Wniosek o ujawnienie pełnego materiału przekazanego biegłemu; wniosek o opinię nowego biegłego bez informacji kontekstowych (procedura „ślepa”); pytania o wpływ informacji na wynik | art. 193, 196, 197, 201 k.p.k. |
| C5 dziedziczenie podstawy | Wykazanie, że opinia lub analiza nie jest niezależnym dowodem; żądanie wskazania danych wejściowych; wniosek o opinię uzupełniającą | art. 201, art. 7, art. 410 k.p.k. |
| C6 dowód z czynności wywołanej | Wniosek o nieuwzględnianie dowodu; zarzut co do podstawy czynności; zażalenie na czynność | art. 168a, 168b, 236, 237 k.p.k.; stan prawny art. 168a wymaga szczególnej weryfikacji |
| C7/C8 pozorna niezależność, potwierdzenie w kółko | Argument o rzeczywistej liczbie źródeł (tabela niezależności); zarzut błędu w ustaleniach faktycznych | art. 5 § 2, art. 7, art. 410, art. 424, art. 438 pkt 3 k.p.k. |
| C9 pranie wniosków | Żądanie wskazania pierwotnego źródła relacji; argument, że powtórzenie wniosku w dokumencie urzędowym nie jest dowodem | art. 7, art. 174, art. 393 k.p.k. |
| C10 skażenie przetworzeniem | Wniosek o odtworzenie nagrania; nowy tłumacz; weryfikacja transkrypcji z oryginałem | art. 204, art. 393 k.p.k. |
| C11 skażenie fizyczne lub cyfrowe | Przesłuchanie osób z łańcucha przechowania; biegły od ponownej ekstrakcji, sum kontrolnych, badania kontaminacji | art. 167, art. 193, art. 236 k.p.k. |

W postępowaniu cywilnym kierunek weryfikacji: art. 227, 232, 233, 278, 286 k.p.c.

**Reguły taktyczne:**
- Jeżeli skażenie jest **trwałe** (okazanie, świadek, który zna już treść innych zeznań), dowodu nie da się powtórzyć w czystych warunkach. To podnosi `R` i jest argumentem samodzielnym: przeciwnik nie może naprawić dowodu.
- Jeżeli skażenie jest **usuwalne** (nowa opinia z innym biegłym), rozważ, czy zgłoszenie teraz nie da przeciwnikowi czystego dowodu z tym samym wynikiem. Jeżeli `R` ≤ 2, rozważ zachowanie argumentu na etap, w którym naprawa nie będzie możliwa, i zapisz to w polu `action`.
- Przy ataku na korzeń z materiałów operacyjnych oceń, czy żądanie ich ujawnienia nie spowoduje wprowadzenia do sprawy materiału dla nas niekorzystnego.

### Krok 12. Bramka jakości

Wynik nie zostaje wydany, dopóki każda odpowiedź nie brzmi „tak”:

- [ ] Każda zależność między dowodami ma typ krawędzi, typ relacji i źródło.
- [ ] Każdy zarzut skażenia przeszedł test chronologii (dowód pochodny powstał po źródle skażenia i w oknie ekspozycji).
- [ ] Rozróżniono `skażony` od `eksponowany`; ekspozycja nie została przedstawiona jako skażenie.
- [ ] Wskaźnik niezależności policzono dla każdej tezy priorytetowej.
- [ ] Wszystkie relacje `Direct` podtrzymujące tezy sprawdzono pod kątem prania wniosków (pierwsze wystąpienie).
- [ ] Test wycięcia wykonano dla każdej tezy, której dotyczy ustalenie.
- [ ] Każda rekomendacja ma steelman w polu `counterattack`, w tym próbę wykazania niezależnego źródła.
- [ ] Podstawy prawne oznaczono jako wymagające weryfikacji; nie podano wymyślonych sygnatur.
- [ ] Sprawdzono niezależność własnych dowodów; wynik jest w polu `weakness`.

## 9. Kontrakt wyjściowy

Wynik to lista ustaleń. Jedno ustalenie = jeden punkt skażenia (jedna krawędź lub jeden korzeń z jego potomstwem) albo jeden wynik testu niezależności dla jednej tezy. Ustalenia sortowane malejąco według priorytetu.

### 9.1. Pola obowiązkowe

| Pole | Wymaganie w tym skillu |
|---|---|
| `maneuver` | `evidence-contamination/<kod mechanizmu>`, np. `evidence-contamination/C7-pozorna-niezaleznosc` |
| `target` | Korzeń skażenia, dowody skażone, teza przeciwnika, której dotyczą |
| `thesis` | Jedno zdanie: co się przeniosło, skąd, dokąd i jaki to ma skutek dla tezy przeciwnika |
| `evidence_for` | Źródła dokumentujące zależność i przeniesienie ładunku, każde z typem relacji |
| `evidence_against` | Źródła przemawiające za niezależnością (wynik steelmana) |
| `sources` | Dokumenty, strony, cytaty dosłowne, w tym cytaty pokazujące ładunek w dowodzie źródłowym i pochodnym obok siebie |
| `inferences` | Wszystkie wnioski skilla, każdy oddzielnie, z oznaczeniem `Inferred` i wskazaniem, z czego wyprowadzony |
| `counterattack` | Najmocniejsza reakcja przeciwnika: niezależne źródło, nieuchronne odkrycie, osłabienie więzi, powtórzenie dowodu |
| `weakness` | Słabość naszego ustalenia (np. zależność tylko `Inferred`, ekspozycja bez ładunku, zależności między naszymi dowodami) |
| `legal_basis` | Kierunek podstawy prawnej z adnotacją „do weryfikacji” |
| `action` | Konkretna czynność procesowa, moment jej podjęcia i forma |
| `confidence` | `wysoka` / `średnia` / `niska` według pkt 9.3 |

### 9.2. Pola dodatkowe tego skilla

| Pole | Opis |
|---|---|
| `contamination_mechanism` | Kod C1–C12 |
| `root_source` | Korzeń: id, treść, założenia, ocena wady |
| `payload` | Co dokładnie przeszło (założenie, fakt, sformułowanie) |
| `propagation_path` | Ścieżka od korzenia do dowodu skażonego z typami krawędzi, np. `N1 -[D3]-> E4 -[D4]-> E7` |
| `exposure_window` | Daty: od kiedy skażona treść była dostępna, kiedy powstał dowód pochodny |
| `node_status` | Status każdego dowodu na ścieżce: `skażony` / `częściowo skażony` / `eksponowany` / `czysty` / `nieustalony` |
| `independence` | `N_dekl`, `N_niez`, `I`, wykryte cykle, przypadki prania wniosków |
| `excision_result` | `teza upada` / `teza osłabiona` / `teza nienaruszona` + co zostaje po wycięciu |
| `contamination_permanence` | `trwałe` (dowodu nie da się powtórzyć w czystych warunkach) / `usuwalne` |
| `scores` | `W`, `S`, `R`, `K`, priorytet, kategoria |
| `handoff` | `evidence-attack` (atak na korzeń), `mens-rea-attack`, `argument-reversal` lub `brak` |

### 9.3. Poziom pewności

| Poziom | Warunek |
|---|---|
| `wysoka` | Zależność udokumentowana (`Direct`), ładunek widoczny w dowodzie pochodnym, chronologia potwierdzona, steelman nie wskazuje niezależnego źródła |
| `średnia` | Zależność wynika z udokumentowanego braku (`Missing`) albo ze zbieżności wspólnego błędu; albo zależność `Direct`, ale przeciwnik ma realną drogę wykazania niezależnego źródła |
| `niska` | Zależność `Unverified` lub `Inferred` (sama zbieżność treści, sama możliwość czasowa); sama ekspozycja bez ładunku |

### 9.4. Szablon (JSON)

```json
{
  "maneuver": "evidence-contamination/C7-pozorna-niezaleznosc",
  "target": {
    "root": "N1",
    "contaminated_evidence": ["E2", "E4", "E7"],
    "claim": "T2: osoba o pseudonimie X to A"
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
  "contamination_mechanism": "C7",
  "root_source": {
    "id": "N1",
    "content": "",
    "assumptions": [""],
    "defect": "źródło niezweryfikowane"
  },
  "payload": "",
  "propagation_path": "N1 -[D2]-> E2; N1 -[D3]-> E4; E4 -[D4]-> E7",
  "exposure_window": { "source_available_from": "", "derived_created_at": "" },
  "node_status": { "N1": "wadliwy korzeń", "E2": "skażony", "E4": "skażony", "E7": "częściowo skażony" },
  "independence": { "N_dekl": 0, "N_niez": 0, "I": 0, "cycles": [], "laundered_inferences": [] },
  "excision_result": { "result": "teza upada", "remaining": "" },
  "contamination_permanence": "trwałe",
  "scores": { "W": 0, "S": 0, "R": 0, "K": 0, "priority": 0, "category": "" },
  "handoff": "evidence-attack"
}
```

### 9.5. Raport dla prawnika (forma czytelna)

Po liście ustaleń skill wydaje krótki raport:

1. **Drzewo genealogiczne dowodów**: korzenie i ich potomstwo w formie wcięć tekstowych, ze statusem każdego węzła i typem krawędzi.
2. **Tabela niezależności**: `T | N_dekl | N_niez | I | wynik testu wycięcia` dla każdej tezy priorytetowej.
3. **Ustalenia krytyczne i istotne**: po jednym akapicie: korzeń, ładunek, ścieżka, skutek dla tezy, odpowiedź przeciwnika, manewr.
4. **Pranie wniosków**: lista relacji, które w aktach występują jako ustalone, a których pierwotne źródło było wnioskiem, z ich pierwszym wystąpieniem.
5. **Do weryfikacji**: zależności `Unverified` i `Missing`, z informacją, jaki dokument trzeba uzyskać (np. pismo przewodnie do biegłego, protokół okazania, rejestr przekazania nośnika).
6. **Przekazania**: co trafia do `evidence-attack`, `mens-rea-attack`, `argument-reversal`.

## 10. Przykład (ilustracyjny, dane fikcyjne)

**Twierdzenie przeciwnika:** `T2` – osoba posługująca się pseudonimem „Szef” w rozmowach to oskarżony A. Akt oskarżenia (s. 9) wskazuje cztery „zgodne i wzajemnie się potwierdzające” dowody.

**Dowody deklarowane (`N_dekl` = 4):**
- `E2` – zeznanie świadka W1 rozpoznające A jako „Szefa” (t. II, k. 30).
- `E4` – protokół okazania wizerunku: W2 rozpoznaje A (t. II, k. 61).
- `E7` – opinia fonoskopijna: głos „Szefa” zgodny z głosem A (t. IV, k. 12).
- `E9` – analiza kryminalna połączeń wskazująca A jako centralną postać (t. V, k. 3).

**Chronologia i graf zależności (kroki 2–3):**
- `N1` – notatka urzędowa z 02.02: „z informacji operacyjnych wynika, że »Szef« to A” (t. I, k. 4). Korzeń. Źródło nieujawnione.
- `N1 -[D8]-> E2` – `Direct`: protokół W1 z 10.02 zawiera pytanie: „Co pan wie o działalności A, zwanego Szefem?” (k. 30). Pseudonim i nazwisko połączył przesłuchujący, nie świadek.
- `N1 -[D5]-> E4` – `Direct`: z protokołu W2 z 15.02 (k. 58) wynika, że przed okazaniem funkcjonariusz pokazał mu „zdjęcie podejrzanego w celu ustalenia, czy go zna”. Okazanie odbyło się trzy dni później.
- `N1 -[D2, D8]-> E7` – `Direct`: postanowienie o dopuszczeniu dowodu z opinii (t. IV, k. 2) zleca „porównanie głosu oskarżonego A ps. Szef z głosem z nagrań”; biegły otrzymał tylko jedną próbkę porównawczą (A).
- `N1 -[D4, D9]-> E9` – `Direct`: analiza (k. 3) przyjmuje jako daną wejściową „numer użytkowany przez A ps. Szef”, wskazując jako źródło `N1`.

**Krok 4:** `N1` jest wadliwym korzeniem: źródło niezweryfikowane, założenie tożsamości „Szef = A” przedstawione jako fakt (`Inferred` podane jako `Direct`).

**Krok 6, statusy:** `E2` – skażony (C3, ładunek: utożsamienie w pytaniu); `E4` – skażony trwale (C2, ładunek: wizerunek A pokazany przed okazaniem); `E7` – częściowo skażony (C4: kontekst i brak innych próbek; sam pomiar akustyczny pozostaje, ale porównanie tylko z jedną osobą nie wyklucza innych); `E9` – skażony (C5 i C9: założenie z `N1` wprowadzone jako dana wejściowa, a wynik przedstawiony jako niezależne ustalenie).

**Krok 7:** `N_dekl` = 4, `N_niez` = 1 (wszystkie linie prowadzą do `N1`), `I` = 0,25. Pranie wniosków: relacja „Szef = A” pierwszy raz pojawia się w `N1` jako niezweryfikowana informacja, a w akcie oskarżenia ma postać ustalenia.

**Krok 8:** po wycięciu `E2`, `E4`, `E9` i skażonej części `E7` zostaje tylko wynik akustyczny `E7` bez porównania z innymi osobami. Wynik: **teza osłabiona do poziomu `Inferred`**, bez czystego dowodu `Direct`.

**Krok 9:** przeciwnik może wnioskować o nową opinię fonoskopijną z próbkami porównawczymi kilku osób (skażenie usuwalne); może twierdzić, że W1 znał pseudonim niezależnie. Okazania `E4` nie da się powtórzyć w czystych warunkach (skażenie trwałe). `R` = 4 dla `E4`, `R` = 2 dla `E7`.

**Krok 10 (ustalenie główne – C7, pozorna niezależność):** `W` = 4, `S` = 5, `R` = 3, `K` = 1,0 → priorytet 60 → **Krytyczny**.

**Ustalenie (skrót):**
- `thesis`: Cztery dowody tożsamości „Szefa” mają jeden wspólny korzeń: niezweryfikowaną informację operacyjną z notatki N1, której założenie przeniesiono do pytania do świadka, do okazania, do zlecenia dla biegłego i do danych wejściowych analizy; teza ma w rzeczywistości jedno niezweryfikowane źródło.
- `action`: w piśmie lub na rozprawie: przedstawienie drzewa zależności i tabeli niezależności; zarzut wadliwego okazania (`E4`, skażenie trwałe) zgłosić od razu; zarzut kontekstowego skażenia opinii (`E7`) rozważyć dopiero na etapie, w którym nie da się już powołać nowego biegłego, albo zgłosić wraz z wnioskiem o opinię przeprowadzoną bez informacji kontekstowych, jeśli obrona ocenia, że nowy wynik będzie korzystny.
- `weakness`: brak dostępu do źródła `N1`; nie da się wykluczyć, że informacja operacyjna była prawdziwa.
- `handoff`: `evidence-attack` (`N1`, wektor V2/V10), `evidence-attack` (`E4`, wektor V2).
- `confidence`: wysoka.

## 11. Błędy zakazane

- Zarzucanie skażenia bez wskazania kanału przeniesienia i bez sprawdzenia chronologii.
- Mylenie ekspozycji ze skażeniem: to, że świadek „mógł” coś przeczytać, nie znaczy, że jego relacja z tego pochodzi.
- Traktowanie samej zgodności dowodów jako dowodu zależności. Dwaj świadkowie prawdziwego zdarzenia też mówią podobnie. Silny ślad to wspólny błąd albo wspólne nietypowe sformułowanie.
- Uznawanie całego dowodu za bezwartościowy, gdy skażona jest tylko jego część.
- Przyjmowanie, że polskie prawo automatycznie wyklucza dowody pochodne od dowodów nielegalnych. To wymaga weryfikacji w aktualnym stanie prawnym i orzecznictwie.
- Liczenie dowodów zamiast linii pochodzenia, także przy ocenie własnych dowodów.
- Pomijanie prania wniosków we własnym grafie systemu: relacja, którą system wywnioskował, nie staje się `Direct` dlatego, że została zapisana w kolejnym raporcie skilla.
- Podawanie przepisów jako pewnych oraz tworzenie sygnatur orzeczeń z pamięci.

## 12. Współpraca z innymi skillami

| Skill | Co przekazuje evidence-contamination | Co otrzymuje |
|---|---|---|
| `evidence-attack` | Wadliwe korzenie do ataku bezpośredniego (V1, V2, V3, V10) i listę dowodów, które straciły niezależność | Ocenę legalności i wiarygodności korzenia; wynik zwrotnie zmienia status korzenia w kroku 4 |
| `mens-rea-attack` | Łańcuchy, w których wiedza lub zamiar opierają się na skażonym lub „wypranym” wniosku | Ocenę udokumentowania strony podmiotowej |
| `argument-reversal` | Dowody pochodne zawierające elementy korzystne, których nie da się przypisać skażonemu źródłu | Alternatywną interpretację |
| Skille piszące (głos końcowy, apelacja, pisma) | Ustalenia kategorii Krytyczny i Istotny, drzewo zależności, tabelę niezależności | Tekst procesowy |

<!-- lexai-skill: wersja=1.0.0; kontrakt=lex-skill-contract-v1 -->
