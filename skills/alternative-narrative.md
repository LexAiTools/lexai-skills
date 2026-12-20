# Skill: Alternatywna wersja zdarzeń (alternative-narrative)

> **Kiedy używać:** gdy prawnik wskaże w poleceniu manewr „Alternatywna wersja zdarzeń” (alternative narrative)

**Opis:** Buduje alternatywną wersję zdarzeń zgodną z całym materiałem sprawy - wyznacza fakty kotwiczne, które każda wersja musi wyjaśnić, rozkłada narrację przeciwnika na ogniwa i znajduje jej szwy (ogniwa Inferred, Missing, Unverified), generuje warianty alternatywne, testuje je macierzą pokrycia kotwic, bilansem założeń, testem falsyfikacji i zgodnością z linią obrony, a następnie wybiera tryb przedstawienia (pozytywny, hipotetyczny, częściowy) i plan dowodowy. Użyj, gdy użytkownik prosi o "alternatywną wersję zdarzeń", "alternative narrative", "wersję obrony", "jak to mogło przebiegać inaczej", "hipotezę alternatywną", "czy oskarżenie wykluczyło inną wersję".

## 1. Cel

Zbudować jedną lub kilka wersji zdarzeń, które wyjaśniają wszystkie twarde fakty sprawy co najmniej tak dobrze jak wersja przeciwnika, nie wymagają więcej niepotwierdzonych założeń niż ona i są odporne na obalenie dowodami, które przeciwnik ma lub może uzyskać. Następnie dobrać sposób, w jaki obrona ją przedstawi, oraz czynności, które ją wzmocnią.

Skill odpowiada na cztery pytania:

1. **Co każda wersja musi wyjaśnić** - które fakty są na tyle pewne, że żadna narracja nie może ich pominąć ani im przeczyć.
2. **Gdzie wersja przeciwnika jest zszyta wnioskowaniem** - które ogniwa jej łańcucha nie mają oparcia w źródle `Direct`.
3. **Jaka wersja alternatywna przechodzi przez wszystkie kotwice** - przy najmniejszej liczbie założeń i najmniejszym ryzyku obalenia.
4. **Jak ją przedstawić** - jako twierdzenie obrony, jako niewykluczoną hipotezę, którą musi wykluczyć oskarżenie, czy jako korektę jednego odcinka wersji przeciwnika.

Różnica wobec pokrewnych skilli:

| Skill | Punkt wyjścia | Pytanie główne |
|---|---|---|
| `evidence-attack` | Pojedynczy dowód przeciwnika | Dlaczego ten dowód jest słaby? |
| `evidence-reversal` | Pojedynczy dowód przeciwnika | Co w tym dowodzie pracuje dla nas? |
| `contradiction-hunt` | Pary relacji | Gdzie materiał przeczy sam sobie? |
| `missing-evidence` | Oczekiwane relacje | Czego brakuje w materiale? |
| `alternative-narrative` | Cały materiał i cała wersja przeciwnika | Jaka spójna historia wyjaśnia te same fakty inaczej - i ile ryzykujemy, ją opowiadając? |

Zasada przewodnia: **obrona nie musi udowodnić swojej wersji; wystarczy, że oskarżenie nie zdoła jej wykluczyć.** Wersja alternatywna jest narzędziem do wykazania, że materiał dopuszcza rozsądne wyjaśnienie inne niż przyjęte przez przeciwnika. Jednak wersja przedstawiona jako twierdzenie, a następnie obalona, działa przeciwko oskarżonemu. Dlatego skill zawsze waży siłę narracji wobec ryzyka jej ogłoszenia.

## 2. Kiedy używać, a kiedy nie

**Używaj, gdy:**
- dowody przeciwnika są w przeważającej części poszlakowe, a jego wersja składa się z łańcucha wniosków;
- przygotowujesz wyjaśnienia oskarżonego, linię obrony przed rozprawą, głos końcowy lub apelację z zarzutem błędu w ustaleniach faktycznych;
- sąd lub przeciwnik twierdzi, że „nie ma innego rozsądnego wyjaśnienia" zgromadzonych faktów;
- wyniki `evidence-attack`, `evidence-reversal`, `contradiction-hunt` lub `missing-evidence` trzeba złożyć w jedną spójną historię.

**Nie używaj samodzielnie, gdy:**
- spór dotyczy wyłącznie oceny prawnej niespornych faktów (kwalifikacja, wykładnia) - narracja faktów niewiele tu doda;
- materiał jest niepełny w stopniu uniemożliwiającym wyznaczenie kotwic (brak dostępu do akt) - wynik będzie miał status `Unverified` w całości; najpierw uzyskaj dostęp;
- potrzebny jest gotowy tekst procesowy - wynik jest wejściem dla skilli piszących (np. `glos-koncowy-obroncy`).

**Granica etyczna:** skill buduje wersje wyłącznie z materiału sprawy i z informacji przekazanych przez obronę. Nie proponuje tworzenia dowodów, uzgadniania zeznań ze świadkami ani przedstawiania okoliczności, o których obrona wie, że są nieprawdziwe. Jeżeli obrońca posiada wiedzę wykluczającą daną wersję, wersja ta nie może zostać przedstawiona jako twierdzenie (tryb `N-POZ`); dopuszczalne pozostaje wyłącznie wskazywanie, że oskarżenie nie wykazało swojej wersji.

## 3. Wejście

| Wejście | Wymagane | Opis |
|---|---|---|
| Wersja przeciwnika | Tak | Opis czynu i uzasadnienie (akt oskarżenia, pozew, wyrok I instancji) - z oznaczeniem, które dowody podtrzymują które ustalenia |
| Materiał dowodowy | Tak | Pełne treści dowodów obu stron z lokalizacją (tom, karta, strona, znacznik czasu) |
| Graf sprawy | Zalecane | Obiekty, zdarzenia i relacje z typami (`Direct`, `Inferred`, `Contradictory`, `Missing`, `Unverified`) i źródłem |
| Stanowisko klienta | Zalecane | Wyjaśnienia złożone w sprawie, ich treść i daty; informacja, czy klient odmawia wyjaśnień; informacje przekazane obrońcy |
| Wyniki innych skilli | Opcjonalne | `evidence-attack`, `evidence-reversal`, `contradiction-hunt`, `missing-evidence`, `source-reliability`, `evidence-contamination` |
| Etap postępowania | Zalecane | Wpływa na tryb narracji i moment jej ujawnienia |

**Warunek startu:** jeśli wersja przeciwnika nie jest jeszcze sformułowana (np. etap wczesnego postępowania przygotowawczego), skill rekonstruuje ją z postanowienia o przedstawieniu zarzutów i czynności organu, oznacza całą rekonstrukcję jako `Inferred` i wskazuje to w polu `weakness`.

## 4. Zasady nadrzędne

1. **Kotwice są nienaruszalne.** Wersja, która przeczy twardemu faktowi kotwicznemu, jest eliminowana, niezależnie od tego, jak atrakcyjna wydaje się w pozostałym zakresie.
2. **Symetria rozliczenia.** Założenia wersji obrony i wnioskowania wersji przeciwnika liczy się według tych samych reguł. Skill nie może wytykać przeciwnikowi ogniw `Inferred`, ukrywając własne.
3. **Separacja faktów i wniosków.** Każde zdanie narracji ma przypisany typ: `Direct` (fakt ze źródła), `Inferred` (wniosek wyprowadzony z faktów), `Założenie` (element bez oparcia w materiale). Narracja oddana prawnikowi zawsze zawiera te oznaczenia.
4. **Brak ≠ zaprzeczenie.** To, że materiał nie potwierdza elementu wersji przeciwnika (`Missing`), nie dowodzi wersji obrony; wskazuje jedynie szew, w którym wersja alternatywna jest możliwa.
5. **Ryzyko ogłoszenia.** Każda wersja ma przypisany tryb przedstawienia. Domyślnym trybem jest tryb hipotetyczny (`N-HIP`); tryb pozytywny (`N-POZ`) wymaga spełnienia warunków z kroku 10.
6. **Zgodność z klientem.** Wersja nie może wymagać od klienta wyjaśnień sprzecznych z tym, co już powiedział w sprawie, bez wyraźnego wskazania tej sprzeczności i jej kosztu.
7. **Podstawa prawna zawsze do weryfikacji.** Przepisy podawane są jako kierunek do sprawdzenia w aktualnym stanie prawnym. Skill nie tworzy sygnatur orzeczeń z pamięci; jeśli potrzebne jest orzecznictwo, pisze: „wymaga wyszukania orzecznictwa w zakresie: ...".

## 5. Klasyfikacja relacji

| Typ | Znaczenie | Rola w budowie narracji |
|---|---|---|
| `Direct` | Relacja bezpośrednio potwierdzona źródłem | Materiał na kotwice; zdania narracji o najwyższej wadze |
| `Inferred` | Relacja wywnioskowana (przez przeciwnika, system lub obronę) | W wersji przeciwnika - szew do zbadania; w wersji obrony - ogniwo, które trzeba uzasadnić i policzyć |
| `Contradictory` | Relacje wzajemnie sprzeczne | Punkt rozwidlenia: przeciwnik wybrał jedną z relacji; wersja alternatywna może oprzeć się na drugiej |
| `Missing` | Oczekiwana relacja nieznaleziona | Szew w wersji przeciwnika; nie może być elementem pozytywnym wersji obrony |
| `Unverified` | Relacja wymagająca potwierdzenia | Nie może być kotwicą; w narracji obrony jest założeniem potwierdzalnym, z czynnością do wykonania |

Dodatkowo w narracji obrony stosuje się kategorię **`Założenie`** - element wersji, który nie ma oparcia w żadnej relacji grafu. Założenia rozlicza się w kroku 6.

**Reguła łańcucha:** wiarygodność odcinka narracji równa się wiarygodności najsłabszego ogniwa na tym odcinku.

## 6. Generatory wariantów (taksonomia)

Każdy wariant alternatywny powstaje przez zastosowanie w konkretnym szwie jednego lub kilku generatorów. Generator określa, *co* w wersji przeciwnika zostaje zastąpione.

| Kod | Generator | Pytanie testowe | Typowy szew |
|---|---|---|---|
| G1 | Inny sprawca | Czy fakty kotwiczne dopuszczają, że czynność wykonała inna osoba z dostępem lub możliwością? | Identyfikacja, dostęp do konta, urządzenia, miejsca |
| G2 | Inny cel | Czy zachowanie, które przeciwnik uznaje za przestępne, ma uchwytny cel zgodny z prawem? | Spotkania, przelewy, umowy, korespondencja |
| G3 | Brak wiedzy | Czy materiał dokumentuje moment i drogę, którą informacja miała dotrzeć do osoby? | Świadomość, zamiar, uzgodnienie |
| G4 | Inna chronologia | Czy zmiana kolejności lub czasu zdarzeń (w granicach kotwic) zmienia ich znaczenie? | Kolejność decyzji, „wiedział przed / dowiedział się po" |
| G5 | Inna rola | Czy osoba mogła pełnić rolę wykonawczą, rutynową, podrzędną zamiast kierowniczej lub inicjującej? | Struktura grupy, podpisy, obieg dokumentów |
| G6 | Rutyna i dobra wiara | Czy zachowanie mieści się w zwykłym, powtarzalnym trybie działania osoby lub branży? | Wzorce transakcji, procedury, praktyka firmowa |
| G7 | Inny mechanizm | Czy skutek mógł nastąpić inną drogą przyczynową (awaria, błąd systemu, działanie pokrzywdzonego, zdarzenie losowe)? | Przyczynowość, skutek, szkoda |
| G8 | Zbieg okoliczności | Czy współwystąpienie faktów da się wyjaśnić bez związku między nimi, przy realnym prawdopodobieństwie? | Obecność w tym samym miejscu, zbieżność dat |
| G9 | Działanie osoby trzeciej | Czy w grafie jest osoba z motywem i możliwością wpływu na przebieg zdarzeń (manipulacja, podstawienie, wprowadzenie w błąd)? | Pośrednicy, doradcy, informatorzy |
| G10 | Inny zakres | Czy zdarzenia miały miejsce, ale w mniejszej skali, krótszym okresie lub z innym skutkiem niż przyjął przeciwnik? | Kwoty, liczba czynów, okres, rozmiar szkody |

**Reguła doboru:** generator stosuje się tylko w szwie (krok 3). Zastosowanie generatora do ogniwa `Direct` oznacza zaprzeczenie kotwicy i jest zakazane.

## 7. Procedura (algorytm)

Kroków nie wolno pomijać. Jeżeli krok jest niewykonalny, powód trafia do pola `weakness`.

### Krok 1. Wyznaczenie faktów kotwicznych

- **Czynność:** z całego materiału wyodrębnij fakty, które każda wersja musi wyjaśnić. Oznacz je `K1...Kn`.
- **Kryteria kotwicy** (wystarczy jedno, jeśli relacja jest `Direct`):
  - fakt niesporny między stronami;
  - fakt wynikający z dowodu obiektywnego (dokument urzędowy, log systemowy, zapis monitoringu, billing, wyciąg bankowy, ślad kryminalistyczny) niezakwestionowanego przez `evidence-attack`;
  - fakt potwierdzony zgodnie przez co najmniej dwa niezależne źródła osobowe;
  - fakt przyznany przez klienta w złożonych wyjaśnieniach.
- **Podział kotwic:**
  - `K-twarda` - dowód obiektywny lub fakt przyznany; sprzeczność z nią eliminuje wersję;
  - `K-miękka` - zgodne źródła osobowe lub fakt niesporny; sprzeczność z nią wymaga uzasadnienia (np. wyniku `source-reliability`) i obniża ocenę.
- **Reguła:** relacja `Unverified`, `Inferred` lub `Contradictory` nie może być kotwicą. Dowód podważany w `evidence-attack` z oceną krytyczną nie tworzy `K-twardej`, najwyżej `K-miękką`.
- **Wynik:** rejestr kotwic z cytatem, lokalizacją, typem kotwicy i uzasadnieniem.

### Krok 2. Rozkład wersji przeciwnika na ogniwa

- **Czynność:** zapisz wersję przeciwnika jako uporządkowany łańcuch zdarzeń `P1...Pn`. Każde ogniwo to jedno zdarzenie, stan wiedzy, decyzja lub skutek.
- Dla każdego ogniwa ustal:
  - typ relacji (`Direct`, `Inferred`, `Contradictory`, `Missing`, `Unverified`);
  - dowody, na których przeciwnik je opiera;
  - czy jest to element znamienia (czyn, skutek, związek przyczynowy, strona podmiotowa, rola) - ogniwa znamienne mają wyższą wagę.
- **Wynik:** łańcuch wersji przeciwnika z adnotacją typu każdego ogniwa i **indeksem wnioskowania przeciwnika** `Ip` = liczba ogniw `Inferred` + `Missing` + `Unverified` w łańcuchu.

### Krok 3. Mapa szwów i punktów rozwidlenia

- **Czynność:** oznacz jako **szew** `S1...Sn` każde ogniwo wersji przeciwnika, które:
  - jest `Inferred` - zwłaszcza gdy łączy dwa ogniwa `Direct` (przeciwnik „dopowiada" przejście);
  - jest `Missing` - przeciwnik zakłada zdarzenie, którego materiał nie dokumentuje;
  - jest `Unverified`;
  - jest oparte na jednej z dwóch relacji `Contradictory` (punkt rozwidlenia - przeciwnik wybrał wersję korzystną dla siebie).
- Dla każdego szwu zapisz: między którymi kotwicami leży, jakie znamię podtrzymuje, i jakie generatory (G1-G10) są w nim możliwe.
- **Reguła:** szew w ogniwie znamiennym (np. wiedza o celu transakcji) ma priorytet. Szew w ogniwie tła jest analizowany tylko wtedy, gdy wpływa na szew znamienny.
- **Wynik:** mapa szwów z przypisanymi generatorami.

### Krok 4. Generowanie wariantów

- **Czynność:** dla szwów znamiennych zastosuj możliwe generatory, a następnie złóż warianty w pełne wersje `NA1...NAk`. Liczba wersji: 2-4. Każda wersja jest pełną historią od pierwszej do ostatniej kotwicy, nie listą zarzutów wobec wersji przeciwnika.
- **Reguły składania:**
  - wersja zachowuje wszystkie ogniwa `Direct` wersji przeciwnika - zmienia tylko szwy;
  - wersja **minimalna** (zawsze generowana jako `NA1`): zmienia tylko jeden szew - ten, który przesądza o znamieniu; reszta wersji przeciwnika zostaje;
  - wersja **pełna** (opcjonalnie): przebudowuje kilka szwów w jedną spójną historię;
  - warianty sprzeczne ze sobą (np. G1 inny sprawca i G3 brak wiedzy tego samego sprawcy) mogą istnieć jako odrębne wersje, ale nie w jednej wersji.
- **Wynik:** wersje `NA1...NAk` zapisane jako łańcuchy `A1...An`, z oznaczeniem, które ogniwa są przejęte z wersji przeciwnika, a które zmienione i jakim generatorem.

### Krok 5. Macierz pokrycia kotwic

- **Czynność:** dla każdej wersji (także wersji przeciwnika - dla porównania) oceń stosunek do każdej kotwicy:

| Ocena | Znaczenie | Wartość |
|---|---|---|
| `W` | Wersja wyjaśnia kotwicę - kotwica jest naturalną częścią historii | 1,0 |
| `N` | Kotwica jest neutralna - nie wpływa na wersję | 1,0 |
| `Z` | Wersja godzi się z kotwicą tylko przy dodatkowym założeniu | 0,5 (założenie trafia do kroku 6) |
| `S` | Wersja przeczy kotwicy | eliminacja przy `K-twardej`; 0 przy `K-miękkiej` |

- **Pokrycie** `P` (skala 0-5) = 5 × (suma wartości) / (liczba kotwic), zaokrąglone do 0,5.
- **Reguła eliminacji:** jedna ocena `S` wobec `K-twardej` usuwa wersję z dalszej analizy. Wersję usuniętą zapisuje się w raporcie z powodem, aby nie wracała w kolejnych analizach.
- **Reguła porównania:** jeżeli wersja przeciwnika również otrzymuje `Z` lub `S` wobec jakiejś kotwicy, jest to samodzielne ustalenie - kotwica, której oskarżenie nie wyjaśnia. Przekaż je do `contradiction-hunt` lub `argument-reversal`.
- **Wynik:** macierz kotwice × wersje.

### Krok 6. Bilans założeń

- **Czynność:** wypisz wszystkie elementy każdej wersji, które nie mają oparcia `Direct` (ogniwa `Inferred` oraz `Założenia`, także te powstałe w kroku 5 z ocen `Z`). Każde założenie klasyfikuj:

| Klasa | Znaczenie | Waga w indeksie |
|---|---|---|
| `Z-wsp` | Wspierane - wniosek jednostopniowy z relacji `Direct` | 0,5 |
| `Z-pot` | Potwierdzalne - nie ma go w materiale, ale da się je sprawdzić dostępnym dowodem (wniosek dowodowy, świadek, dokument) | 1,0 |
| `Z-neu` | Niefalsyfikowalne - nie da się go potwierdzić ani obalić (np. stan wiedzy, którego nikt nie może poznać) | 1,5 |
| `Z-ryz` | Ryzykowne - przeciwnik ma lub łatwo uzyska dowód, który może je obalić | 3,0 |

- **Indeks założeń obrony** `Id` = suma wag założeń wersji.
- **Indeks asymetrii** `A` = `Ip` (ważony według tej samej tabeli, krok 2) − `Id`. Wartość dodatnia oznacza, że wersja przeciwnika wymaga więcej niepotwierdzonych założeń niż wersja obrony - to gotowy argument procesowy.
- **Reguła symetrii:** ogniwa `Inferred` wersji przeciwnika klasyfikuje się według tej samej tabeli i z tą samą surowością. Wynik obu stron jest pokazywany obok siebie.
- **Wynik:** rejestr założeń każdej wersji, `Id`, `Ip`, `A`.

### Krok 7. Test spójności i doświadczenia życiowego

- **Czynność:** dla każdej wersji sprawdź:
  1. **Wykonalność fizyczną** - czasy, odległości, dostępność osób i środków; czy kolejność zdarzeń jest możliwa w granicach kotwic czasowych.
  2. **Spójność motywacyjną** - czy osoby w tej wersji zachowują się w sposób zrozumiały przy swoich celach i wiedzy.
  3. **Zachowanie poprzedzające i następcze** - czy zachowanie osób przed zdarzeniem i po nim (ucieczka, ukrywanie, kontynuacja zwykłej aktywności, zgłoszenie, korespondencja) pasuje do tej wersji. To test, który sądy stosują najczęściej; zachowanie następcze sprzeczne z wersją obrony jest najczęstszą przyczyną jej odrzucenia.
  4. **Spójność wewnętrzną** - czy ogniwa nie przeczą sobie nawzajem.
- **Ocena** `S` (spójność, 1-5): 5 - wersja naturalna, bez zachowań wymagających wyjaśnienia; 3 - jedno zachowanie wymaga wyjaśnienia, wyjaśnienie dostępne w materiale; 1 - wersja wymaga nietypowych zachowań bez oparcia w materiale.
- **Reguła:** test doświadczenia życiowego stosuje się z tą samą miarą do wersji przeciwnika. Zachowanie oskarżonego, które przy wersji przeciwnika byłoby irracjonalne (np. otwarta korespondencja w sprawie rzekomo ukrywanej), jest ustaleniem na korzyść obrony.
- **Wynik:** ocena `S` dla każdej wersji z jednozdaniowym uzasadnieniem (`Inferred`).

### Krok 8. Zgodność z linią obrony i stanowiskiem klienta

- **Czynność:** sprawdź dla każdej wersji:
  1. **Wyjaśnienia klienta** - czy wersja jest zgodna z treścią złożonych wyjaśnień; czy wymaga od klienta nowych wyjaśnień; czy wymaga zmiany wyjaśnień (koszt zmiany wersji w oczach sądu).
  2. **Milczenie klienta** - jeżeli klient odmawia wyjaśnień: czy wersja może zostać przedstawiona bez jego relacji (wyłącznie z materiału); jeśli nie - wersja może działać tylko w trybie `N-HIP`.
  3. **Wyniki innych skilli** - czy wersja nie opiera się na źródle, które obrona atakuje w `evidence-attack` (bez uzasadnienia częściowej wiarygodności); czy wykorzystuje odwrócenia z `evidence-reversal`.
  4. **Współoskarżeni** - czy wersja przerzuca odpowiedzialność na współoskarżonego lub inną osobę (G1, G9) i jakie są tego skutki procesowe (konflikt interesów obrońców, reakcja współoskarżonego, jego wyjaśnienia).
- **Ocena** `L` (zgodność z linią, 1-5): 5 - pełna zgodność, wersja nie wymaga żadnej nowej relacji klienta; 3 - wymaga uzupełnienia wyjaśnień bez sprzeczności; 1 - wymaga zmiany wyjaśnień lub opiera się na atakowanym źródle.
- **Wynik:** ocena `L` i lista konfliktów.

### Krok 9. Test falsyfikacji

- **Czynność:** dla każdej wersji wskaż dowody, które mogłyby ją obalić, i ustal ich status:
  - **jest w aktach** - dowód obalający już istnieje; skill musiał go przeoczyć w kroku 5 (powrót do kroku 5);
  - **dostępny dla przeciwnika** - przeciwnik może go łatwo uzyskać (np. pełne dane z banku, przesłuchanie wskazanej osoby, opinia biegłego);
  - **trudno dostępny** - wymaga czynności o niskim prawdopodobieństwie lub dowód mógł nie przetrwać;
  - **niedostępny** - nie istnieje lub nie da się go uzyskać.
- Dla każdego obalającego dowodu określ, który szew i które założenie by obalił.
- **Ocena** `F` (odporność, 1-5): 5 - brak dostępnych dowodów obalających; 3 - dowód obalający jest trudno dostępny lub obaliłby tylko element poboczny; 1 - przeciwnik może łatwo uzyskać dowód obalający element znamienny.
- **Reguła pułapki:** wersja przedstawiona jako twierdzenie obrony i obalona zostanie potraktowana jako okoliczność obciążająca (nieprawdziwa wersja oskarżonego). Dlatego przy `F` ≤ 2 wersja nie może być przedstawiona w trybie `N-POZ`.
- **Wynik:** lista obalających dowodów z ich statusem i ocena `F`.

### Krok 10. Steelman i wybór trybu

- **Czynność 1 - steelman:** dla każdej wersji sformułuj najmocniejszą odpowiedź przeciwnika, w szczególności:
  - „ta wersja wymaga, by klient zachowywał się nieracjonalnie w momencie X";
  - „ta wersja wymaga, by świadek Y się mylił, a nie ma podstaw";
  - „ta wersja pojawiła się dopiero na etapie Z - jest wersją obronną";
  - „ta wersja nie wyjaśnia kotwicy K".
- **Czynność 2 - wybór trybu:**

| Tryb | Znaczenie | Warunki |
|---|---|---|
| `N-POZ` | Wersja pozytywna - obrona twierdzi, że tak było, i przedstawia dowody | `P` ≥ 4, `F` ≥ 4, `L` ≥ 4, brak `Z-ryz` w ogniwie znamiennym, brak wiedzy obrońcy wykluczającej wersję |
| `N-HIP` | Wersja hipotetyczna - obrona wskazuje, że materiał dopuszcza tę wersję, a oskarżenie jej nie wykluczyło; nie twierdzi, że tak było | `P` ≥ 3 i wersja nie jest wyeliminowana; tryb domyślny |
| `N-CZ` | Wersja częściowa - obrona przyjmuje większość wersji przeciwnika i kwestionuje jeden odcinek (zwykle stronę podmiotową, rolę lub zakres) | Wersja minimalna `NA1` z jednym szwem znamiennym; często najbezpieczniejsza |

- **Reguła:** jeżeli żadna wersja nie spełnia warunków `N-POZ`, skill nie rekomenduje przedstawiania własnej historii, tylko wykazanie szwów wersji przeciwnika i niewykluczenia wersji alternatywnej.
- **Wynik:** pole `counterattack` oraz tryb dla każdej wersji.

### Krok 11. Ocena i wybór wersji głównej

Dla każdej niewyeliminowanej wersji:

- `P` - pokrycie kotwic (krok 5), 0-5;
- `S` - spójność i doświadczenie życiowe (krok 7), 1-5;
- `F` - odporność na falsyfikację (krok 9), 1-5;
- `L` - zgodność z linią (krok 8), 1-5;
- `M` - mnożnik założeń: 1,0 gdy `A` > 0 (obrona zakłada mniej niż oskarżenie); 0,8 gdy `A` = 0; 0,6 gdy `A` < 0; 0,4 gdy w ogniwie znamiennym jest `Z-ryz`.

**Ocena = P × S × F × L × M / 25** (maks. 25).

| Ocena | Kategoria | Postępowanie |
|---|---|---|
| ≥ 15 | Wersja główna | Oś linii obrony; tryb zgodny z krokiem 10; plan dowodowy z kroku 12 |
| 8-14,9 | Wersja zapasowa | Utrzymywana w trybie `N-HIP`; używana, jeśli wersja główna osłabnie, lub jako argument w apelacji |
| 3-7,9 | Wersja pomocnicza | Wyłącznie jako argument, że oskarżenie nie wykluczyło innych wyjaśnień |
| < 3 | Odrzucona | Nie zgłaszać; zapisać w raporcie z powodem odrzucenia |

**Reguła wyboru:** wersją główną może być tylko jedna wersja w trybie `N-POZ`. Kilka wersji w trybie `N-HIP` może być przedstawianych równolegle, ale tylko wtedy, gdy nie są wzajemnie sprzeczne w sposób, który sąd odbierze jako brak wiarygodności obrony.

### Krok 12. Plan dowodowy i taktyka czasu

- **Czynność:** dla wersji głównej i zapasowej ustal czynności, które:
  - zamieniają założenia `Z-pot` w relacje `Direct` (wniosek dowodowy, pytania do świadka, dokument);
  - zabezpieczają dowody zagrożone utratą (nagrania z retencją, dane telekomunikacyjne, świadkowie o niepewnej dostępności);
  - utrwalają w protokole kotwice korzystne dla wersji obrony.
- **Reguła ryzyka wniosku:** wniosek dowodowy, który może potwierdzić `Z-pot`, może też je obalić. Przed rekomendacją wniosku oceń, co się stanie z wersją, jeśli wynik będzie negatywny. Jeżeli negatywny wynik eliminuje wersję główną, a obrona nie zna wyniku z dużym prawdopodobieństwem - rozważ pozostanie przy trybie `N-HIP` bez wniosku.

| Element | Typowa czynność | Kierunek podstawy prawnej do weryfikacji (proces karny) |
|---|---|---|
| Wersja niewykluczona przez oskarżenie | Argumentacja w głosie końcowym i apelacji: niewyjaśnione wątpliwości, ocena dowodów | art. 4, art. 5 § 2, art. 7, art. 410 k.p.k. |
| Założenie `Z-pot` | Wniosek dowodowy | art. 167, 169, 170 k.p.k. |
| Wersja w wyjaśnieniach klienta | Przygotowanie wyjaśnień zgodnych z kotwicami; decyzja o odpowiadaniu na pytania | art. 74, art. 175, art. 386, art. 389 k.p.k. |
| Szew przeciwnika w ogniwie znamiennym | Argument o niewykazaniu znamienia; wniosek o zmianę kwalifikacji | art. 5 § 2, art. 399, art. 413 § 2 k.p.k. |
| Kotwica niewyjaśniona przez oskarżenie | Wskazanie w głosie końcowym; zarzut apelacyjny błędu w ustaleniach i pominięcia okoliczności | art. 424, art. 438 pkt 2 i 3 k.p.k. |
| Wersja G10 (inny zakres) | Argument co do zakresu ustaleń i kwalifikacji, wymiaru kary | art. 413 § 2 pkt 1 k.p.k.; przepisy k.k. o wymiarze kary (do weryfikacji); w sprawach karnoskarbowych odpowiednie przepisy k.k.s. |

**Reguła czasu - kiedy ujawnić wersję:**

| Sytuacja | Rekomendacja |
|---|---|
| Wersja w trybie `N-POZ`, oparta na kotwicach już utrwalonych | Ujawnij wcześnie (wyjaśnienia, pismo) - wcześniejsza wersja jest wiarygodniejsza niż wersja zgłoszona na końcu |
| Wersja zależy od `Z-pot`, które przeciwnik może obalić | Najpierw zabezpiecz i uzyskaj dowód; ujawnij wersję po jego uzyskaniu |
| Wersja w trybie `N-HIP` | Ujawnij w głosie końcowym lub apelacji; w toku rozprawy buduj kotwice pytaniami zamkniętymi, bez ujawniania pełnej historii |
| Klient jeszcze nie składał wyjaśnień | Decyzję o wersji podejmij przed pierwszymi wyjaśnieniami - każda późniejsza zmiana obniża ocenę `L` i `S` |

### Krok 13. Narracja z adnotacją

- **Czynność:** zapisz wersję główną (i zapasową) jako tekst ciągły w porządku chronologicznym, w którym **każde zdanie** ma w nawiasie kwadratowym: typ (`Direct` / `Inferred` / `Założenie`), identyfikator kotwicy lub dowodu i lokalizację.
- **Reguła:** tekst bez adnotacji (do wykorzystania w piśmie lub głosie końcowym) powstaje dopiero w skillach piszących. Ten skill oddaje wersję roboczą z adnotacją, aby prawnik widział, które zdania opowiada na podstawie dowodu, a które na podstawie wniosku.

### Krok 14. Bramka jakości

Wynik nie zostaje wydany, dopóki każda odpowiedź nie brzmi „tak":

- [ ] Każda kotwica ma cytat, lokalizację i typ (`K-twarda` / `K-miękka`); żadna kotwica nie jest `Inferred`, `Unverified` ani `Contradictory`.
- [ ] Żadna wersja przedstawiona w wyniku nie przeczy `K-twardej`.
- [ ] Każdy wariant powstał w szwie; generator nie został zastosowany do ogniwa `Direct`.
- [ ] Założenia obrony i wnioskowania przeciwnika rozliczono według tej samej tabeli.
- [ ] Zachowanie poprzedzające i następcze zbadano dla każdej wersji.
- [ ] Każda wersja ma steelman i wskazane dowody obalające z ich statusem.
- [ ] Tryb `N-POZ` przypisano tylko wersjom spełniającym wszystkie warunki z kroku 10.
- [ ] Konflikty z wyjaśnieniami klienta i z `evidence-attack` są wymienione w polu `weakness`.
- [ ] Narracja z adnotacją oznacza typ każdego zdania.
- [ ] Podstawy prawne oznaczono jako do weryfikacji; brak wymyślonych sygnatur.

## 8. Kontrakt wyjściowy

Jedno ustalenie = jedna wersja alternatywna. Dodatkowo, jako odrębne ustalenia, wydaje się kotwice niewyjaśnione przez wersję przeciwnika (krok 5, reguła porównania). Ustalenia sortowane malejąco według oceny.

### 8.1. Pola obowiązkowe

| Pole | Wymaganie w tym skillu |
|---|---|
| `maneuver` | `alternative-narrative/<tryb>/<generatory>`, np. `alternative-narrative/N-CZ/G3` |
| `target` | Twierdzenie lub ustalenie przeciwnika, które wersja zastępuje (z ogniwami `P`), oraz znamię, którego dotyczy |
| `thesis` | Jedno-dwa zdania: jak przebiegały zdarzenia według tej wersji i dlaczego materiał jej nie wyklucza |
| `evidence_for` | Kotwice i dowody wspierające wersję - każde z typem relacji |
| `evidence_against` | Kotwice ocenione `Z` lub `S` (`K-miękka`), dowody obalające (krok 9) i dowody wspierające wersję przeciwnika w zmienionych szwach |
| `sources` | Dokumenty, lokalizacje, cytaty dosłowne |
| `inferences` | Ogniwa `Inferred` i `Założenia` wersji - każde oddzielnie, z klasą (`Z-wsp`, `Z-pot`, `Z-neu`, `Z-ryz`) i wskazaniem, z czego wyprowadzone |
| `counterattack` | Steelman przeciwnika (krok 10) |
| `weakness` | Założenia ryzykowne, zachowania wymagające wyjaśnienia, konflikty z wyjaśnieniami klienta i linią obrony, ryzyko pułapki |
| `legal_basis` | Kierunek podstawy prawnej z adnotacją „do weryfikacji" |
| `action` | Plan dowodowy, tryb, moment ujawnienia i forma (krok 12) |
| `confidence` | `wysoka` / `średnia` / `niska` - według pkt 8.3 |

### 8.2. Pola dodatkowe tego skilla

| Pole | Opis |
|---|---|
| `anchors` | Rejestr kotwic z oceną wersji wobec każdej (`W` / `N` / `Z` / `S`) |
| `opponent_chain` | Łańcuch ogniw `P1...Pn` z typami relacji i `Ip` |
| `seams` | Szwy `S1...Sn`: ogniwo, typ, znamię, zastosowany generator |
| `narrative_chain` | Łańcuch ogniw `A1...An` wersji, z oznaczeniem: przejęte / zmienione (generator) |
| `assumption_ledger` | Założenia z klasami, `Id`, `Ip`, indeks asymetrii `A` |
| `plausibility` | Wynik testu z kroku 7, w tym zachowanie poprzedzające i następcze |
| `falsifiers` | Dowody obalające ze statusem dostępności |
| `mode` | `N-POZ` / `N-HIP` / `N-CZ` z uzasadnieniem |
| `scores` | `P`, `S`, `F`, `L`, `M`, ocena, kategoria |
| `annotated_narrative` | Tekst ciągły z adnotacją typu każdego zdania (krok 13) |
| `handoff` | Skill, do którego warto przekazać ustalenie, lub `brak` |

### 8.3. Poziom pewności

| Poziom | Warunek |
|---|---|
| `wysoka` | `P` ≥ 4,5; brak `Z-ryz`; `A` > 0; `F` ≥ 4; szew znamienny jest `Missing` lub `Inferred` bez wsparcia po stronie przeciwnika |
| `średnia` | `P` ≥ 3,5; najwyżej jedno `Z-ryz` poza ogniwem znamiennym; `F` ≥ 3 |
| `niska` | Wersja opiera się na `Z-neu` lub `Z-ryz` w ogniwie znamiennym; `F` ≤ 2; lub kotwice wyznaczono na materiale częściowo `Unverified` |

**Uwaga:** poziom pewności dotyczy tego, czy materiał rzeczywiście dopuszcza wersję i czy da się ją obronić - nie tego, czy wersja jest prawdziwa.

### 8.4. Szablon (JSON)

```json
{
  "maneuver": "alternative-narrative/N-CZ/G3",
  "target": {
    "claim": "T4: A świadomie uczestniczył w transakcji",
    "opponent_links": ["P3", "P4"],
    "element": "strona podmiotowa - wiedza o celu transakcji"
  },
  "thesis": "",
  "evidence_for": [
    { "source": "", "location": "", "quote": "", "relation_type": "Direct", "anchor": "K1" }
  ],
  "evidence_against": [
    { "source": "", "location": "", "quote": "", "relation_type": "Direct", "role": "kotwica Z / dowód obalający" }
  ],
  "sources": [
    { "document": "", "location": "", "quote": "" }
  ],
  "inferences": [
    { "statement": "", "relation_type": "Inferred", "assumption_class": "Z-wsp", "derived_from": [""] }
  ],
  "counterattack": "",
  "weakness": "",
  "legal_basis": [
    { "provision": "", "status": "do weryfikacji" }
  ],
  "action": { "steps": [""], "mode": "N-CZ", "timing": "", "form": "" },
  "confidence": "średnia",
  "anchors": [
    { "id": "K1", "type": "K-twarda", "fact": "", "location": "", "rating": "W" }
  ],
  "opponent_chain": { "links": [{ "id": "P1", "event": "", "relation_type": "Direct" }], "Ip": 0 },
  "seams": [
    { "id": "S1", "link": "P3", "relation_type": "Inferred", "element": "", "generators": ["G3"] }
  ],
  "narrative_chain": [
    { "id": "A1", "event": "", "status": "przejęte", "generator": null }
  ],
  "assumption_ledger": { "items": [{ "statement": "", "class": "Z-pot" }], "Id": 0, "Ip": 0, "A": 0 },
  "plausibility": { "physical": "", "motivation": "", "prior_and_subsequent_conduct": "", "internal": "" },
  "falsifiers": [
    { "evidence": "", "status": "dostępny dla przeciwnika", "would_refute": "" }
  ],
  "mode": { "value": "N-CZ", "rationale": "" },
  "scores": { "P": 0, "S": 0, "F": 0, "L": 0, "M": 0, "score": 0, "category": "" },
  "annotated_narrative": "",
  "handoff": "brak"
}
```

### 8.5. Raport dla prawnika

Po liście ustaleń skill wydaje krótki raport:

1. **Rejestr kotwic** - tabela: kotwica, typ, źródło, czy wersja przeciwnika ją wyjaśnia.
2. **Wersja przeciwnika w ogniwach** - łańcuch `P1...Pn` z typami i zaznaczonymi szwami; `Ip`.
3. **Macierz pokrycia** - kotwice × wersje (przeciwnika i wszystkie `NA`).
4. **Porównanie założeń** - obok siebie: założenia przeciwnika i założenia wersji głównej; indeks asymetrii.
5. **Wersja główna** - narracja z adnotacją, tryb, ocena, steelman, dowody obalające, plan dowodowy, moment ujawnienia.
6. **Wersja zapasowa** - w skrócie, z warunkiem, kiedy przejść na nią z wersji głównej.
7. **Wersje odrzucone** - z powodem odrzucenia (np. sprzeczność z `K3`).
8. **Kotwice niewyjaśnione przez przeciwnika** - samodzielne argumenty obrony.
9. **Decyzje dla prawnika** - kwestie, których skill nie rozstrzyga: czy klient składa wyjaśnienia, czy zgłaszać wniosek dowodowy o niepewnym wyniku, czy wersja przerzuca odpowiedzialność na współoskarżonego.
10. **Przekazania** - co trafia do innych skilli.

## 9. Przykład (ilustracyjny, dane fikcyjne)

**Wersja przeciwnika (T4):** A świadomie uczestniczył w transakcji przeprowadzonej przez D w dniu 14.03.

**Krok 1 - kotwice:**
- `K1` (K-twarda): spotkanie A, B i C w lokalu przy ul. X w dniu 12.03 - protokół oględzin nagrania monitoringu, t. I, k. 40.
- `K2` (K-twarda): przelew z rachunku spółki S na rachunek D w dniu 14.03 - wyciąg bankowy, t. III, k. 12.
- `K3` (K-twarda): A jest prokurentem spółki S od 2021 r. - odpis KRS, t. I, k. 5.
- `K4` (K-miękka): A wyszedł ze spotkania przed rozmową o pieniądzach - zeznanie C, t. II, k. 215 (przejęte z `evidence-reversal`).
- `K5` (K-twarda): brak połączeń i wiadomości między A a D w okresie 01.03-31.03 - billing, t. III, k. 60-75 (zakres wykazany).
- `K6` (K-twarda): zlecenie przelewu złożyła księgowa E w systemie bankowym, autoryzacja drugim podpisem B - logi bankowe, t. III, k. 20.

**Krok 2 - wersja przeciwnika:**
- `P1` A, B i C spotkali się 12.03 - `Direct` (`K1`).
- `P2` Na spotkaniu uzgodniono transakcję - `Direct` (zeznanie C co do części spotkania).
- `P3` A uczestniczył w uzgodnieniu - `Inferred` (z obecności na spotkaniu).
- `P4` A wiedział o celu przelewu z 14.03 - `Inferred` (z `P3` i z funkcji prokurenta).
- `P5` Przelew wykonano 14.03 - `Direct` (`K2`).
- `Ip` = 2 ogniwa `Inferred`, oba znamienne. Ważenie według tabeli z kroku 6: `P3` przeczy `K4`, więc wymaga założenia, że C się myli (`Z-neu`, 1,5); `P4` wymaga drogi przekazania wiedzy, której materiał nie zawiera (`Z-neu`, 1,5). `Ip` ważony = 3,0.

**Krok 3 - szwy:** `S1` = `P3` (Inferred, znamię: współudział), `S2` = `P4` (Inferred, znamię: wiedza). Generatory: G3 (brak wiedzy), G5 (rola rutynowa prokurenta), G2 (inny cel obecności na spotkaniu).

**Krok 4 - wersje:**
- `NA1` (minimalna, G3): wszystko jak w wersji przeciwnika, ale A opuścił spotkanie przed częścią finansową i nie dowiedział się o transakcji.
- `NA2` (pełna, G2 + G3 + G5): A był na spotkaniu w sprawie remontu lokalu (zeznanie C, `E3.P5`), wyszedł wcześniej, przelew zlecono i autoryzowano bez jego udziału (`K6`).
- `NA3` (G9): B przekazał A fałszywą informację o celu przelewu - **wymaga założenia, że A wiedział o przelewie**, co przeczy logice `NA1` i nie ma oparcia w materiale.

**Krok 5 - macierz (skrót):**

| Kotwica | Przeciwnik | NA1 | NA2 | NA3 |
|---|---|---|---|---|
| K1 | W | W | W | W |
| K2 | W | W | W | W |
| K3 | W | N | W | W |
| K4 | S (K-miękka) | W | W | Z |
| K5 | Z | W | W | Z |
| K6 | Z | W | W | Z |

Wersja przeciwnika nie wyjaśnia `K5` i `K6` bez dodatkowych założeń, a `K4` jej przeczy - trzy samodzielne ustalenia dla `argument-reversal` i głosu końcowego.

`P`: NA1 = 5,0; NA2 = 5,0; NA3 = 5 × 4,5 / 6 ≈ 3,5.

**Krok 6 - założenia:**
- NA1: „A nie dowiedział się o transakcji później" - `Z-neu` (1,5). `Id` = 1,5.
- NA2: jak NA1 + „spotkanie dotyczyło remontu" - `Z-wsp` (0,5, oparte na `E3.P5`). `Id` = 2,0.
- NA3: „A wiedział o przelewie" `Z-ryz` (3,0) + „B wprowadził A w błąd" `Z-neu` (1,5). `Id` = 4,5.
- Asymetria: NA1 `A` = 3,0 − 1,5 = +1,5; NA2 `A` = +1,0; NA3 `A` = −1,5.

**Krok 7:** zachowanie następcze - A po 14.03 kontynuował zwykłą pracę, w korespondencji z 20.03 pyta księgową o „nieznany przelew do D" (t. IV, k. 8). Przy wersji przeciwnika takie pytanie jest nienaturalne; przy NA1 i NA2 - oczekiwane. `S`: NA1 = 5, NA2 = 5, NA3 = 2.

**Krok 8:** A złożył wyjaśnienia ogólne („nie wiedziałem o tym przelewie"). NA1 i NA2 zgodne, NA2 wymaga uzupełnienia o temat spotkania. `L`: NA1 = 5, NA2 = 4, NA3 = 1 (sprzeczna z wyjaśnieniami).

**Krok 9:** dowód obalający NA1/NA2 - ewentualna wiadomość B do A po spotkaniu. B jest współoskarżonym; dane z telefonu B zabezpieczone, ale nieanalizowane (t. V, k. 3) - status: dostępny dla przeciwnika. `F`: NA1 = 3, NA2 = 3. Wersja NA3 - `F` = 1.

**Krok 10:** steelman: „prokurent spółki musiał wiedzieć o przelewie tej wysokości". Odpowiedź z materiału: `K6` - obieg przelewu bez udziału A; procedura spółki (t. IV, k. 30) nie wymaga akceptacji prokurenta. Tryb: NA1 - `N-CZ`; NA2 - nie spełnia `N-POZ` (`F` = 3) - `N-HIP`.

**Krok 11:**
- NA1: 5 × 5 × 3 × 5 × 1,0 / 25 = **15,0 - wersja główna** (tryb `N-CZ`).
- NA2: 5 × 5 × 3 × 4 × 1,0 / 25 = **12,0 - wersja zapasowa** (`N-HIP`).
- NA3: 3,5 × 2 × 1 × 1 × 0,4 / 25 ≈ **0,1 - odrzucona** (wymaga wiedzy A o przelewie, przeczy wyjaśnieniom).

**Krok 12 - plan:** przed ujawnieniem pełnej NA2 - wniosek o ujawnienie wyników analizy telefonu B lub zapoznanie się z nimi w trybie dostępu do akt; jeżeli brak wiadomości do A - wersja przechodzi `F` z 3 na 4-5. Do tego czasu NA1 jako `N-CZ`: obrona przyjmuje spotkanie i przelew, kwestionuje wyłącznie wiedzę A.

**Ustalenie (skrót):**
- `thesis`: A był obecny na części spotkania z 12.03, ale opuścił je przed rozmową o pieniądzach; przelew z 14.03 zlecono i autoryzowano bez jego udziału, a jego późniejsze pytanie o „nieznany przelew" jest zgodne z brakiem wiedzy. Oskarżenie nie wykazało drogi, którą informacja o transakcji miałaby dotrzeć do A.
- `weakness`: niezbadane dane z telefonu B (dowód obalający dostępny dla przeciwnika); argument z funkcji prokurenta.
- `handoff`: `mens-rea-attack` (wiedza A oparta wyłącznie na `Inferred`), `argument-reversal` (kotwice `K4`-`K6` niewyjaśnione przez oskarżenie).
- `confidence`: średnia.

## 10. Błędy zakazane

- Budowanie wersji, która przeczy `K-twardej`, albo przemilczanie kotwicy niewygodnej dla wersji.
- Uznawanie za kotwicę relacji `Inferred`, `Unverified` lub `Contradictory`.
- Wytykanie przeciwnikowi ogniw `Inferred` bez równoległego rozliczenia założeń własnej wersji.
- Przedstawianie narracji bez adnotacji typu zdań, tak że wniosek wygląda jak treść dowodu.
- Rekomendowanie trybu `N-POZ` przy `F` ≤ 2 lub przy `Z-ryz` w ogniwie znamiennym.
- Generowanie wielu wzajemnie sprzecznych wersji i przedstawianie ich sądowi jako twierdzeń obrony.
- Pominięcie zachowania poprzedzającego i następczego osób.
- Wersja wymagająca od klienta zmiany wyjaśnień bez wskazania tego kosztu w polu `weakness`.
- Przerzucanie odpowiedzialności na współoskarżonego lub osobę trzecią (G1, G9) bez oznaczenia skutków procesowych i decyzji do podjęcia przez prawnika.
- Proponowanie wpływania na świadków, tworzenia dokumentów lub przedstawiania okoliczności, o których obrona wie, że są nieprawdziwe.
- Podawanie przepisów jako pewnych i tworzenie sygnatur orzeczeń z pamięci.

## 11. Współpraca z innymi skillami

| Skill | Co przekazuje alternative-narrative | Co otrzymuje |
|---|---|---|
| `evidence-attack` | Listę dowodów, na których opiera się wersja główna (do testu spójności linii) | Dowody podważone - nie mogą tworzyć `K-twardych` |
| `evidence-reversal` | Zdania, które wersja główna potrzebuje utrwalić w protokole | Odwrócenia i neutralizacje - materiał na kotwice i ogniwa wersji |
| `contradiction-hunt` | Kotwice, których wersja przeciwnika nie wyjaśnia | Relacje `Contradictory` - punkty rozwidlenia (krok 3) |
| `missing-evidence` | Założenia `Z-pot` wymagające dowodu | Relacje `Missing` - szwy w wersji przeciwnika |
| `source-reliability` | Źródła osobowe, na których opierają się `K-miękkie` | Ocena wiarygodności - decyduje o statusie kotwicy |
| `evidence-contamination` | Kotwice oparte na dowodach, których integralność jest kluczowa | Informacja o skażeniu - może zdegradować kotwicę |
| `mens-rea-attack` | Szwy w ogniwach dotyczących wiedzy i zamiaru | Ocenę udokumentowania strony podmiotowej |
| `argument-reversal` | Kotwice niewyjaśnione przez przeciwnika; indeks asymetrii | Odwrócenie tez przeciwnika na poziomie całej argumentacji |
| Skille piszące (`glos-koncowy-obroncy`, apelacja, pisma) | Wersja główna i zapasowa z trybem, narracją z adnotacją i regułą czasu | Tekst procesowy |

<!-- lexai-skill: wersja=1.0.0; kontrakt=lex-skill-contract-v1 -->
