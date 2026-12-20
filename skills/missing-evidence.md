# Skill: Brakujące dowody (missing-evidence)

> **Kiedy używać:** gdy prawnik wskaże w poleceniu manewr „Brakujące dowody” (missing evidence)

**Opis:** Znajduje brakujące dowody i luki w łańcuchu dowodowym - buduje model śladów, które musiałyby istnieć, gdyby twierdzenie było prawdziwe, sprawdza ich obecność w aktach i grafie, klasyfikuje przyczynę braku, wykrywa przerwy w ciągłości łańcucha (czas, przechowanie, przyczynowość, znamiona) i rozstrzyga, czy lukę wykorzystać, czy wypełnić. Użyj, gdy użytkownik prosi o "brakujące dowody", "luki w materiale dowodowym", "missing evidence", "czego brakuje w aktach", "dziury w łańcuchu dowodowym", "co nie zostało udowodnione", "audyt kompletności dowodów".

## 1. Cel

Ustalić, czego w materiale dowodowym nie ma, choć powinno być, i przełożyć każdy taki brak na decyzję procesową.

Skill odpowiada na trzy pytania:

1. **Czego brakuje?** Które ślady musiałyby powstać, gdyby twierdzenie było prawdziwe, a nie ma ich w aktach ani w grafie.
2. **Dlaczego brakuje?** Czy śladu nigdy nie szukano, szukano bez skutku, uzyskano, ale nie włączono do akt, utracono, czy też ślad z natury nie mógł powstać.
3. **Co z tym zrobić?** Wykorzystać lukę (argument o nieudowodnieniu) czy ją wypełnić (wniosek dowodowy) - i kiedy.

Metoda skilla to **model oczekiwanych śladów**: nie przeglądamy akt w poszukiwaniu „czegoś podejrzanego", tylko najpierw wyprowadzamy z twierdzenia listę śladów, które rzeczywistość musiała pozostawić, a dopiero potem sprawdzamy, które z nich są w materiale. Brak dowodu ma wartość procesową tylko wtedy, gdy umiemy wykazać, że dowód powinien istnieć.

## 2. Tryby pracy

| Tryb | Kiedy | Czyje twierdzenia badamy | Jak traktujemy lukę |
|---|---|---|---|
| `attack` | Domyślny. Analiza materiału strony przeciwnej (oskarżenie, powód) | Twierdzenia przeciwnika | Luka to potencjalny argument o nieudowodnieniu |
| `self-audit` | Przed złożeniem pisma, przed zamknięciem przewodu, gdy na nas ciąży ciężar dowodu (np. powód w procesie cywilnym, alibi w procesie karnym) | Twierdzenia własne | Luka to ryzyko do usunięcia przed przeciwnikiem |

Tryb ustala się na początku i zapisuje w każdym ustaleniu. W trybie `self-audit` krok 9 (decyzja wykorzystać/wypełnić) zamienia się w decyzję „wypełnić / przeformułować tezę / zrezygnować z tezy".

## 3. Kiedy używać, a kiedy nie

**Używaj, gdy:**
- trzeba ocenić, czy przeciwnik udowodnił każde znamię lub każdą przesłankę;
- przygotowujesz wnioski dowodowe lub odpowiedź na zamknięcie postępowania przygotowawczego, końcowe zaznajomienie z materiałami;
- przygotowujesz głos końcowy lub apelację z zarzutem niewyjaśnienia okoliczności albo błędu w ustaleniach;
- audytujesz własną sprawę przed przeciwnikiem.

**Nie używaj samodzielnie, gdy:**
- dowód istnieje, ale jest wadliwy - to zadanie `evidence-attack` (luki przekazane z tego skilla mogą tam trafić jako V11);
- brak dotyczy wyłącznie dowodu wiedzy lub zamiaru - wynik przekaż do `mens-rea-attack`;
- istniejący dowód zawiera informację korzystną dla nas - to `argument-reversal`.

## 4. Wejście

| Wejście | Wymagane | Opis |
|---|---|---|
| Twierdzenia do zbadania | Tak | Akt oskarżenia, pozew, pismo, uzasadnienie - z lokalizacją |
| Materiał dowodowy | Tak | Dokumenty, protokoły, opinie, nagrania, z lokalizacją (tom, karta, plik) |
| Spis akt / wykaz dowodów | Zalecane | Pozwala odróżnić „nie ma w aktach" od „nie ma w tym, co dostałem" |
| Graf sprawy | Zalecane | Obiekty i relacje z typem i źródłem |
| Historia czynności | Zalecane | Postanowienia, wnioski, zapytania do instytucji i odpowiedzi - niezbędne do klasyfikacji przyczyny braku |
| Przepis(y) materialnoprawne | Zalecane | Znamiona czynu lub przesłanki roszczenia |
| Etap postępowania i tryb | Tak | Zmienia dostępne manewry i ocenę przemijalności śladów |
| Wiedza od klienta | Opcjonalne | Informacja, czy dany ślad, gdyby go uzyskano, byłby korzystny - kluczowa dla kroku 9; traktowana jako `Unverified` |

**Reguła kompletności akt:** jeżeli skill nie ma pewności, że otrzymał całe akta (brak spisu, luki w numeracji kart, brakujące tomy), każde ustalenie `Missing` otrzymuje dopisek „brak w udostępnionym materiale" i pewność nie wyższą niż średnia. Luki w numeracji kart same są ustaleniem (klasa G3, krok 5).

## 5. Zasady nadrzędne

1. **Brak wymaga uzasadnienia oczekiwania.** Nie wolno twierdzić, że „brakuje dowodu X", bez wskazania, dlaczego X powinien istnieć (`expectation_basis`). Brak bez uzasadnienia to spekulacja, nie ustalenie.
2. **Brak wymaga dziennika poszukiwań.** Nie wolno twierdzić, że czegoś nie ma, bez zapisu, gdzie szukano (`search_log`): które tomy, pliki, relacje grafu, słowa kluczowe, okres. Brak dziennika = status `Unverified`.
3. **Brak dowodu ≠ dowód braku.** `Missing` oznacza, że relacja nie została wykazana. Nie oznacza, że zdarzenie nie miało miejsca. Wyjątek: gdy ślad musiał powstać, a jego źródło zostało sprawdzone i nie zawiera go (np. pełny wyciąg z rachunku bez przelewu) - wtedy mamy dowód negatywny o charakterze `Direct`, a nie lukę. Te dwie sytuacje skill zawsze rozdziela.
4. **Most `Inferred` jest luką.** Każde miejsce w łańcuchu, w którym przeciwnik przechodzi od jednego faktu do drugiego wyłącznie przez wnioskowanie, jest luką w łańcuchu, nawet jeśli oba fakty są `Direct`.
5. **Wypełnienie luki może zaszkodzić.** Przed rekomendacją wniosku dowodowego skill ocenia, co nowy dowód prawdopodobnie pokaże. Wniosek o dowód o nieznanej treści, który może wypełnić lukę przeciwnika, jest ruchem ryzykownym i wymaga wyraźnej oceny.
6. **Ślady przemijają.** Część śladów ma ustawowe lub praktyczne terminy przechowywania. Luka, którą da się wypełnić tylko teraz, ma inny priorytet niż luka trwała.
7. **Podstawa prawna zawsze do weryfikacji.** Przepisy i terminy retencji podawane są jako hipoteza do sprawdzenia w aktualnym stanie prawnym. Skill nie wymyśla sygnatur orzeczeń.

## 6. Klasyfikacje

### 6.1. Typ relacji (wspólny dla wszystkich skilli)

| Typ | Znaczenie | Rola w tym skillu |
|---|---|---|
| `Direct` | Relacja bezpośrednio potwierdzona źródłem | Ogniwo łańcucha bez luki; także dowód negatywny (źródło sprawdzone, śladu brak) |
| `Inferred` | Relacja wywnioskowana bez bezpośredniego źródła | Most nad luką - każdy most to luka do opisania |
| `Contradictory` | Relacje wzajemnie sprzeczne | Nie jest luką; przekaż do `evidence-attack` (V6) |
| `Missing` | Oczekiwana relacja nieznaleziona | Podstawowy przedmiot skilla |
| `Unverified` | Relacja wymagająca potwierdzenia | Ogniwo słabe; także brak bez pełnego dziennika poszukiwań |

### 6.2. Wynik wyszukiwania oczekiwanego śladu

| Kod | Wynik | Znaczenie |
|---|---|---|
| `F` | Znaleziony w całości | Ślad jest, relacja `Direct` - brak luki |
| `P` | Znaleziony częściowo | Ślad jest, ale niekompletny: wycinek nagrania, część korespondencji, wyciąg z okresu krótszego niż potrzebny |
| `N` | Nieznaleziony | Śladu nie ma w przeszukanym zakresie - luka `Missing` |
| `X` | Znaleziony, ale przeczy tezie | Ślad istnieje i wskazuje przeciwnie - dowód negatywny `Direct` lub `Contradictory`, nie luka |

### 6.3. Klasa luki (przyczyna braku)

| Kod | Klasa | Test | Typowe znaczenie procesowe |
|---|---|---|---|
| `G1` | Nigdy nie szukano | Brak postanowienia, zapytania, wniosku o ten ślad | Niewyjaśnienie okoliczności, zaniechanie organu |
| `G2` | Szukano bez skutku | Jest zapytanie i odpowiedź negatywna lub brak odpowiedzi | Zależy od odpowiedzi: brak odpowiedzi - do ponowienia; odpowiedź „nie istnieje" - możliwy dowód negatywny |
| `G3` | Uzyskano, ale nie ma w aktach | Ślad wspomniany w notatce, protokole, piśmie, wykazie, a brak samego dowodu; luki w numeracji kart; materiał wyłączony | Wniosek o dołączenie, kwestia jawności i kompletności akt |
| `G4` | Utracono lub zniszczono | Jest wzmianka o zabezpieczeniu, brak dowodu; upływ terminu retencji po zabezpieczeniu | Argument o niemożności weryfikacji, ocena działań organu |
| `G5` | Ślad z natury nie powstał | Uzasadnienie oczekiwania upada (np. zdarzenie w miejscu bez monitoringu) | **Nie jest luką.** Ustalenie odrzucone - zapisz w notatce roboczej |
| `G6` | Selektywne pozyskanie | Pozyskano fragment, pominięto pozostałą część tego samego źródła (P z kroku 4) | Wniosek o całość, argument o wybiórczości |
| `G7` | Ślad przemija lub przeminął | Termin przechowywania upływa lub upłynął bez zabezpieczenia | Pilność albo argument o bezpowrotnej utracie możliwości weryfikacji |

`G7` może występować łącznie z `G1` (nie szukano, a ślad właśnie znika).

### 6.4. Typ przerwy w łańcuchu

| Kod | Przerwa | Pytanie testowe |
|---|---|---|
| `C-TIME` | Czasowa | Czy między kolejnymi zdarzeniami jest okres bez żadnego udokumentowanego śladu, w którym mogło zajść coś istotnego? |
| `C-CUSTODY` | Przechowania | Czy przedmiot lub nośnik ma okres, w którym nie wiadomo, kto go miał i co z nim robiono? |
| `C-CAUSAL` | Przyczynowa | Czy przejście „A spowodowało B" jest udokumentowane, czy tylko następstwo w czasie? |
| `C-IDENTITY` | Tożsamości | Czy udokumentowano, że osoba, numer, konto, urządzenie z jednego dowodu to ta sama osoba / numer / konto z drugiego? |
| `C-ELEMENT` | Znamienia / przesłanki | Czy każde znamię czynu (każda przesłanka roszczenia) ma co najmniej jeden dowód `Direct`? |

## 7. Generatory śladów (biblioteka oczekiwań)

Krok 3 korzysta z poniższej biblioteki. Dla każdego typu zdarzenia wskazuje, jakie ślady zwykle powstają i kto je wytwarza. Biblioteka jest punktem wyjścia - każde oczekiwanie trzeba dopasować do okoliczności sprawy. Terminy przechowywania są orientacyjne i wymagają weryfikacji.

| Typ zdarzenia | Oczekiwane ślady | Wytwórca / dysponent | Przemijalność (do weryfikacji) |
|---|---|---|---|
| Spotkanie osób | Zeznania uczestników, logowania BTS / lokalizacja telefonów, monitoring miejsca, kalendarze, rezerwacje, płatności w miejscu, korespondencja umawiająca | Operatorzy, właściciel lokalu, uczestnicy | Monitoring - zwykle krótko; dane telekomunikacyjne - ograniczony okres retencji |
| Komunikacja | Treść, metadane (billing, nagłówki, logi), urządzenia nadawcy i odbiorcy, kopie u obu stron | Operatorzy, dostawcy usług, uczestnicy | Metadane - ustawowy okres retencji; treść - zależna od dostawcy |
| Przekazanie pieniędzy | Polecenie przelewu, wyciąg nadawcy i odbiorcy, logi bankowości elektronicznej (IP, urządzenie), dokumenty księgowe, umowa / faktura | Banki, księgowość, KAS | Dokumentacja bankowa i księgowa - zwykle długo |
| Wydanie polecenia / decyzja w organizacji | Dokument, e-mail, protokół, obieg dokumentów, podpis, akceptacja w systemie, świadkowie | Organizacja, systemy IT | Logi systemowe - różnie, często krótko |
| Wiedza osoby o fakcie | Komunikat skierowany do osoby, dokument z jej podpisem lub akceptacją, obecność przy przekazaniu informacji, późniejsze zachowanie wskazujące na wiedzę | Różni | - (przekaż do `mens-rea-attack`) |
| Obecność w miejscu | Lokalizacja telefonu, monitoring, płatności kartą, systemy wejść, świadkowie, ślady biologiczne / daktyloskopijne | Operatorzy, administratorzy obiektów | Monitoring i systemy wejść - zwykle krótko |
| Zabezpieczenie przedmiotu / nośnika | Protokół zatrzymania, opis i oznaczenie, pokwitowanie, protokół przekazania, karta przechowania w magazynie, protokół oględzin, sumy kontrolne / kopia binarna | Organ prowadzący, biegły | Trwałe, jeśli sporządzone |
| Uszkodzenie ciała / szkoda | Dokumentacja medyczna z dnia zdarzenia, zgłoszenie, zdjęcia, opinia, świadkowie, faktury za naprawę | Placówki medyczne, ubezpieczyciel | Dokumentacja medyczna - długo |
| Zawarcie umowy / uzgodnienie | Dokument, korespondencja negocjacyjna, wersje robocze, wykonanie (płatność, dostawa), świadkowie | Strony | Zależy od stron |

**Źródła oczekiwania** (pole `expectation_basis`) - skill wskazuje co najmniej jedno:

- `E-LAW` - obowiązek prawny wytworzenia lub przechowania śladu (np. obowiązek protokołowania, księgowania, retencji);
- `E-PRACTICE` - standardowa praktyka danej branży lub organu;
- `E-PHYSICAL` - konieczność fizyczna lub techniczna (przelew elektroniczny zawsze zostawia zapis w banku);
- `E-OPPONENT` - przeciwnik sam twierdzi lub sugeruje, że ślad istnieje / istniał;
- `E-FILE` - inne dokumenty w aktach wskazują na istnienie śladu (wzmianka, odwołanie, numer, załącznik).

Oczekiwanie oparte na `E-LAW`, `E-PHYSICAL`, `E-OPPONENT` lub `E-FILE` jest **mocne**. Oczekiwanie oparte wyłącznie na `E-PRACTICE` jest **umiarkowane**. Oczekiwanie bez źródła jest **niedopuszczalne** - nie generuje ustalenia.

## 8. Procedura (algorytm)

Każdy krok ma czynność, wynik i regułę. Kroków nie wolno pomijać; jeżeli krok jest niewykonalny, zapisz powód w polu `weakness`.

### Krok 1. Ustal cel dowodzenia

- **Czynność:** rozbij stanowisko na twierdzenia atomowe `T1...Tn` (jedno twierdzenie = jeden fakt lub jedna relacja). Następnie rozpisz przepis materialnoprawny na znamiona / przesłanki `Z1...Zm` i przypisz do każdego znamienia twierdzenia, które mają je wykazać.
- **Wynik:** macierz `Z × T`.
- **Reguła:** znamię, do którego przeciwnik nie przypisał żadnego twierdzenia, jest od razu ustaleniem `C-ELEMENT` o najwyższej wadze (`I` = 5). Twierdzenia o wiedzy lub zamiarze oznacz do przekazania do `mens-rea-attack`.

### Krok 2. Zbuduj mapę pokrycia

- **Czynność:** dla każdego `T` wskaż dowody `E`, które je podtrzymują, wraz z typem relacji.
- **Wynik:** macierz `Z × T × E`, w której każde pole ma status: `pokryte Direct` / `pokryte tylko Inferred` / `pokryte tylko Unverified` / `niepokryte`.
- **Reguła:** status całego znamienia jest równy statusowi jego najsłabiej pokrytego, niezbędnego twierdzenia.

### Krok 3. Wygeneruj model oczekiwanych śladów

- **Czynność:** dla każdego `T` zapytaj: „Gdyby to było prawdą, jakie ślady musiałyby powstać?". Użyj biblioteki z pkt 7 i dopasuj ją do okoliczności. Dla każdego oczekiwanego śladu `X` zapisz: opis, wytwórcę / dysponenta, źródło oczekiwania (`E-LAW`, `E-PHYSICAL` itd.), siłę oczekiwania.
- **Test symetryczny:** dla każdego `T` wygeneruj także ślady, które powinny istnieć, gdyby prawdziwa była **wersja alternatywna** (wersja obrony lub inne wyjaśnienie). Brak śladów wersji alternatywnej to argument przeciwnika - skill musi go znać.
- **Wynik:** lista `X1...Xk` z uzasadnieniem.
- **Reguła:** ślad bez źródła oczekiwania usuń z listy. Nie generuj śladów „na wszelki wypadek".

### Krok 4. Przeszukaj materiał

- **Czynność:** dla każdego `X` przeszukaj akta i graf. Zapisz dziennik poszukiwań: przeszukane tomy, karty, pliki, relacje grafu, użyte określenia (nazwiska, numery, kwoty, daty, synonimy), okres.
- **Wynik:** dla każdego `X` kod `F` / `P` / `N` / `X` (pkt 6.2) i `search_log`.
- **Reguła:** wynik `N` bez `search_log` zmienia się w `Unverified`. Wynik `X` (ślad przeczy tezie) wychodzi z tego skilla jako dowód negatywny `Direct` - zapisz go i przekaż do `argument-reversal`.

### Krok 5. Sklasyfikuj przyczynę braku

- **Czynność:** dla każdego wyniku `N` i `P` ustal klasę `G1-G7` (pkt 6.3) na podstawie historii czynności: czy było postanowienie, zapytanie, odpowiedź, wzmianka o zabezpieczeniu, wzmianka w innym dokumencie.
- **Kontrola numeracji:** sprawdź ciągłość numeracji kart i kompletność załączników wymienionych w protokołach i pismach przewodnich. Każda nieciągłość to ustalenie `G3`.
- **Wynik:** klasa luki z cytatem dokumentu, który ją uzasadnia (np. „pismo przewodnie z k. 301 wymienia 4 płyty, w aktach są 3").
- **Reguła:** jeżeli przyczyny nie da się ustalić, zapisz `G?` i status `Unverified`; nie zgaduj klasy.

### Krok 6. Sprawdź ciągłość łańcucha

- **Czynność:** ułóż relacje prowadzące do każdego `T` w łańcuch (chronologiczny i przyczynowy). Dla każdego przejścia między ogniwami przeprowadź testy `C-TIME`, `C-CUSTODY`, `C-CAUSAL`, `C-IDENTITY` (pkt 6.4).
- **Wynik:** łańcuch z zaznaczonymi przerwami, np. `R1 [Direct] →(C-TIME: 9 dni bez śladu)→ R2 [Direct] →(C-IDENTITY: numer z billingu nie przypisany do A)→ R3 [Inferred] → T4`.
- **Reguła:** każdy most `Inferred` między dwoma ogniwami `Direct` jest przerwą i dostaje własne ustalenie. Przerwa `C-CUSTODY` dowodu rzeczowego lub cyfrowego zawsze trafia też do `evidence-attack` (V1).

### Krok 7. Steelman braku - czy brak ma niewinne wyjaśnienie?

- **Czynność:** dla każdej luki sformułuj najmocniejszą odpowiedź przeciwnika:
  - czy ślad mógł naturalnie nie powstać (`G5`)? - jeśli tak, ustalenie odrzuć;
  - czy inne dowody niezależnie pokrywają tę samą relację (luka nieistotna)?
  - czy przeciwnik może lukę łatwo wypełnić (wniosek uzupełniający, przesłuchanie, zapytanie do instytucji)?
  - czy sąd może przyjąć relację w ramach swobodnej oceny dowodów i doświadczenia życiowego, mimo braku śladu?
  - czy brak śladów wersji alternatywnej (test symetryczny z kroku 3) nie jest równie wymowny przeciwko nam?
- **Wynik:** pole `counterattack` oraz ocena odporności luki `R` (1-5): 5 - luki nie da się już wypełnić i nie ma dowodu zastępczego; 1 - przeciwnik wypełni ją jednym wnioskiem.

### Krok 8. Oceń przemijalność i dostępność

- **Czynność:** dla każdej luki ustal:
  - czy ślad nadal istnieje i u kogo;
  - termin, po którym zniknie (retencja ustawowa lub praktyczna - do weryfikacji);
  - kto może go uzyskać (my, organ, sąd na wniosek) i jaką drogą.
- **Wynik:** pole `perishability`: `trwały` / `przemija - termin [data lub okres, do weryfikacji]` / `przeminął`.
- **Reguła:** luka `przemija` w trybie `self-audit` lub z decyzją „wypełnić" ma pilność natychmiastową, niezależnie od priorytetu z kroku 10.

### Krok 9. Decyzja: wykorzystać czy wypełnić

Dla każdej luki w trybie `attack` rozstrzygnij według macierzy. „Przewidywana treść" to ocena, co pokazałby brakujący ślad, gdyby go uzyskano - opiera się na wiedzy od klienta i innych dowodach, więc zawsze ma status `Unverified`.

| Przewidywana treść śladu | Kto ma ciężar dowodu wobec tej relacji | Decyzja |
|---|---|---|
| Korzystna dla nas | Przeciwnik | **Wypełnić** - wniosek dowodowy; dowód negatywny jest silniejszy od samej luki |
| Korzystna dla nas | My | **Wypełnić** - pilnie |
| Nieznana | Przeciwnik | **Wykorzystać** - nie wnioskować; argumentować nieudowodnienie (z oceną ryzyka, że organ / sąd uzupełni z urzędu) |
| Nieznana | My | **Wypełnić lub przeformułować tezę** - ryzyko pozostawienia luki zwykle wyższe niż ryzyko wniosku |
| Niekorzystna | Przeciwnik | **Wykorzystać, nie nagłaśniać przedwcześnie** - argument dopiero na etapie, gdy uzupełnienie jest mało prawdopodobne; zapisz ryzyko w `weakness` |
| Niekorzystna | My | **Nie wypełniać; przeformułować lub porzucić tezę** opartą na tej relacji |

- **Reguła etyczna i procesowa:** decyzja „wykorzystać" oznacza wyłącznie niewnioskowanie o dowód i argumentację o nieudowodnieniu. Nigdy nie oznacza ukrywania, niszczenia ani utrudniania dostępu do dowodu. Skill nie rekomenduje żadnych działań wobec samego śladu poza procesowymi.
- **Reguła momentu:** jeżeli `R` ≤ 2 i decyzja to „wykorzystać", rozważ zachowanie argumentu na etap, na którym wypełnienie luki jest mało prawdopodobne, i zapisz to w `action`. Uwzględnij, że sąd może mieć obowiązek wyjaśnienia istotnych okoliczności z urzędu - wtedy luka może zostać wypełniona niezależnie od naszej taktyki.
- **Wynik:** pole `fill_or_exploit` z uzasadnieniem.

### Krok 10. Oceń priorytet

Dla każdej luki:

- `I` - istotność relacji (1-5): 5 = jedyna droga do wykazania znamienia / przesłanki; 3 = jedno z kilku równorzędnych ogniw; 1 = okoliczność tła.
- `E` - siła oczekiwania (1-5): 5 = `E-PHYSICAL`, `E-LAW` lub `E-FILE` z cytatem; 4 = `E-OPPONENT`; 3 = `E-PRACTICE` mocna; 2 = `E-PRACTICE` słaba; 1 = ledwie prawdopodobne.
- `R` - odporność luki z kroku 7 (1-5).
- `K` - współczynnik pewności ustalenia braku: pełny `search_log` i kompletne akta = 1,0; pełny `search_log`, akta niepewnie kompletne = 0,7; `search_log` częściowy = 0,5; brak `search_log` lub `G?` = 0,3.

**Priorytet = I × E × R × K** (maks. 125).

| Priorytet | Kategoria | Postępowanie |
|---|---|---|
| ≥ 60 | Krytyczna | Główna oś argumentu o nieudowodnieniu lub pilny wniosek dowodowy |
| 30-59 | Istotna | Element pisma, przesłuchania, głosu końcowego |
| 10-29 | Pomocnicza | Do oceny całokształtu, apelacji |
| < 10 | Odrzucona | Nie zgłaszać; notatka robocza |

Pilność z kroku 8 jest oznaczana osobno i nie zmienia priorytetu - luka pomocnicza może być pilna.

### Krok 11. Dobierz manewr procesowy

Poniższe przypisania to punkt wyjścia. Podstawa prawna wymaga weryfikacji w aktualnym stanie prawnym i dla właściwej procedury.

| Sytuacja | Manewr | Kierunek podstawy prawnej do weryfikacji |
|---|---|---|
| `C-ELEMENT`, decyzja „wykorzystać" | Argument o nieudowodnieniu znamienia w piśmie, głosie końcowym, apelacji | k.p.k.: art. 5 § 2, art. 7, art. 410, art. 424, art. 438 pkt 3; k.p.c.: art. 6 k.c., art. 232, art. 233 |
| `G1` / `G6`, decyzja „wypełnić" | Wniosek dowodowy o pozyskanie śladu lub całości źródła, z tezą dowodową i wskazaniem dysponenta | k.p.k.: art. 167, 169, 170; w postępowaniu przygotowawczym art. 315; k.p.c.: art. 235^2, art. 248 |
| `G1` / `G7`, ślad przemija | Pilny wniosek o zabezpieczenie; w razie potrzeby zabezpieczenie dowodu | k.p.k.: art. 218a, art. 236a i przepisy o zatrzymaniu rzeczy; k.p.c.: art. 310 i nast. (zabezpieczenie dowodu) |
| `G3` | Wniosek o uzupełnienie akt / dołączenie materiału wymienionego w aktach; kwestia dostępu do akt | k.p.k.: art. 156, art. 321; zasady kompletności akt |
| `G4` | Wniosek o wyjaśnienie okoliczności utraty; argument o niemożności weryfikacji relacji | k.p.k.: art. 7, art. 410, art. 5 § 2 |
| `G2` z brakiem odpowiedzi | Wniosek o ponowienie zapytania lub zastosowanie środków przymusu wobec dysponenta | k.p.k.: art. 177, 285 i przepisy o obowiązku wydania rzeczy |
| `C-TIME` / `C-CAUSAL` / `C-IDENTITY` | Żądanie wskazania źródła dla mostu `Inferred`; pytania do świadków o okres / ogniwo; argument w piśmie | k.p.k.: art. 7, art. 366 § 1, art. 424 |
| `C-CUSTODY` | Przekazanie do `evidence-attack` (V1); przesłuchanie osób z łańcucha przechowania | k.p.k.: art. 143, 228 i przepisy o protokołowaniu czynności |
| Zaniechanie organu, decyzja „wykorzystać" na etapie odwoławczym | Zarzut obrazy przepisów postępowania mającej wpływ na treść orzeczenia (niewyjaśnienie istotnych okoliczności) | k.p.k.: art. 438 pkt 2 w zw. z art. 366 § 1, art. 167 |

### Krok 12. Bramka jakości

Wynik nie zostaje wydany, dopóki każda odpowiedź nie brzmi „tak":

- [ ] Każda luka ma `expectation_basis` z co najmniej jednym źródłem oczekiwania.
- [ ] Każde ustalenie `N` ma `search_log`; bez niego ma status `Unverified`.
- [ ] Luki `G5` zostały odrzucone, a nie zgłoszone.
- [ ] Żaden brak dowodu nie został opisany jako dowód, że zdarzenie nie miało miejsca (chyba że jest to wynik `X` - dowód negatywny `Direct`).
- [ ] Każdy most `Inferred` w łańcuchu został opisany jako przerwa.
- [ ] Przeprowadzono test symetryczny - wiemy, jakich śladów brakuje naszej wersji.
- [ ] Każda decyzja „wypełnić" ma ocenę przewidywanej treści i ryzyka; każda decyzja „wykorzystać" ma ocenę ryzyka uzupełnienia z urzędu.
- [ ] Luki przemijające są oznaczone jako pilne.
- [ ] Podstawy prawne i terminy retencji oznaczono jako wymagające weryfikacji; nie podano wymyślonych sygnatur.
- [ ] Pole `weakness` uczciwie opisuje słabość ustalenia.

## 9. Kontrakt wyjściowy

Wynik to lista ustaleń. Jedno ustalenie = jedna luka (brakujący ślad, przerwa w łańcuchu lub niepokryte znamię). Ustalenia sortowane malejąco według priorytetu, z oznaczeniem pilności.

### 9.1. Pola obowiązkowe

| Pole | Wymaganie w tym skillu |
|---|---|
| `maneuver` | `missing-evidence/<klasa>`, np. `missing-evidence/G1-nie-szukano`, `missing-evidence/C-ELEMENT` |
| `target` | Twierdzenie i znamię, którego dotyczy luka; brakujący ślad lub przerwa w łańcuchu |
| `thesis` | Jedno zdanie: czego brakuje, dlaczego powinno istnieć i jaki to ma skutek dla twierdzenia |
| `evidence_for` | Źródła potwierdzające lukę: dokumenty uzasadniające oczekiwanie, dowody na przyczynę braku, wynik `search_log` |
| `evidence_against` | Dowody, które mogą lukę zastąpić lub zniwelować (wynik steelmana) |
| `sources` | Dokumenty, lokalizacje, cytaty dosłowne |
| `inferences` | Wnioski skilla, każdy oddzielnie, z typem `Inferred` i wskazaniem, z czego wyprowadzony; ocena przewidywanej treści śladu zawsze tutaj |
| `counterattack` | Najmocniejsza odpowiedź przeciwnika: niewinne wyjaśnienie braku, możliwość wypełnienia, dowód zastępczy, brak śladów naszej wersji |
| `weakness` | Słabość ustalenia: niepełny `search_log`, niepewna kompletność akt, oczekiwanie oparte tylko na praktyce, ryzyko wypełnienia luki na naszą niekorzyść |
| `legal_basis` | Kierunek podstawy prawnej z adnotacją „do weryfikacji" |
| `action` | Konkretna czynność, moment i forma - zgodnie z `fill_or_exploit` |
| `confidence` | `wysoka` / `średnia` / `niska` - według pkt 9.3 |

### 9.2. Pola dodatkowe tego skilla

| Pole | Opis |
|---|---|
| `mode` | `attack` / `self-audit` |
| `element` | Znamię lub przesłanka (`Z`), której dotyczy luka |
| `expected_trace` | Opis oczekiwanego śladu i jego dysponenta |
| `expectation_basis` | Lista źródeł oczekiwania (`E-LAW`, `E-PHYSICAL`, `E-OPPONENT`, `E-FILE`, `E-PRACTICE`) z cytatem lub uzasadnieniem |
| `search_result` | `F` / `P` / `N` / `X` |
| `search_log` | Gdzie i jak szukano: tomy, karty, pliki, relacje grafu, określenia, okres |
| `gap_class` | `G1`-`G7` lub `G?` |
| `chain_break` | `C-TIME` / `C-CUSTODY` / `C-CAUSAL` / `C-IDENTITY` / `C-ELEMENT` lub `brak` |
| `relation_chain` | Łańcuch z zaznaczonymi przerwami (z kroku 6) |
| `perishability` | `trwały` / `przemija - termin (do weryfikacji)` / `przeminął` |
| `fill_or_exploit` | Decyzja z kroku 9 z uzasadnieniem i oceną przewidywanej treści |
| `scores` | `I`, `E`, `R`, `K`, priorytet, kategoria, pilność |
| `handoff` | `evidence-attack`, `mens-rea-attack`, `argument-reversal` lub `brak` |

### 9.3. Poziom pewności

| Poziom | Warunek |
|---|---|
| `wysoka` | Oczekiwanie mocne (`E-LAW`, `E-PHYSICAL`, `E-FILE` z cytatem), pełny `search_log`, akta kompletne, klasa luki udokumentowana |
| `średnia` | Oczekiwanie mocne, ale kompletność akt niepewna lub klasa luki ustalona częściowo; albo oczekiwanie `E-PRACTICE` przy pełnym `search_log` |
| `niska` | Brak pełnego `search_log`, klasa `G?`, oczekiwanie tylko z praktyki lub luka oparta na `Unverified` |

### 9.4. Szablon (JSON)

```json
{
  "maneuver": "missing-evidence/G1-nie-szukano",
  "mode": "attack",
  "target": {
    "claim": "T4: A wiedział o celu przelewu",
    "element": "Z2: umyślność",
    "missing": "komunikacja między A a D w okresie 01.03-15.03"
  },
  "thesis": "",
  "element": "Z2",
  "expected_trace": { "description": "", "holder": "" },
  "expectation_basis": [
    { "type": "E-FILE", "source": "", "location": "", "quote": "" }
  ],
  "search_result": "N",
  "search_log": {
    "scope": ["t. I-IV, k. 1-612", "graf: relacje A-D"],
    "terms": [""],
    "period": "",
    "files_complete": true
  },
  "gap_class": "G1",
  "chain_break": "C-CAUSAL",
  "relation_chain": "",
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
  "perishability": "przemija - termin do weryfikacji",
  "fill_or_exploit": { "decision": "wykorzystać", "predicted_content": "nieznana", "reason": "" },
  "legal_basis": [
    { "provision": "", "status": "do weryfikacji" }
  ],
  "action": { "step": "", "timing": "", "form": "" },
  "confidence": "średnia",
  "scores": { "I": 0, "E": 0, "R": 0, "K": 0, "priority": 0, "category": "", "urgent": false },
  "handoff": "mens-rea-attack"
}
```

### 9.5. Raport dla prawnika (forma czytelna)

Po liście ustaleń skill wydaje raport:

1. **Mapa pokrycia znamion** - tabela `Z × T` ze statusem pokrycia (krok 2); znamiona niepokryte na górze.
2. **Pilne** - luki przemijające z terminem i rekomendowaną czynnością zabezpieczającą.
3. **Luki krytyczne i istotne** - po jednym akapicie: czego brakuje, dlaczego powinno istnieć, przyczyna braku, odpowiedź przeciwnika, decyzja wykorzystać / wypełnić, manewr.
4. **Przerwy w łańcuchu** - łańcuchy z zaznaczonymi przerwami.
5. **Test symetryczny** - jakich śladów brakuje wersji naszej strony i jak przeciwnik może to wykorzystać.
6. **Do weryfikacji** - ustalenia `Unverified` i `G?` z informacją, co i gdzie sprawdzić.
7. **Przekazania** - co trafia do `evidence-attack`, `mens-rea-attack`, `argument-reversal`.

## 10. Przykład (ilustracyjny, dane fikcyjne)

**Graf:**
- `R1` A uczestniczył w spotkaniu z B, 12.03 - `Direct` (zeznanie świadka C, t. II, k. 214).
- `R2` B przekazał informację D, 13.03 - `Direct` (SMS, t. III, k. 40).
- `R3` D zlecił przelew 200 000 zł, 21.03 - `Direct` (potwierdzenie bankowe, t. III, k. 52).
- `R4` A wiedział o celu przelewu - `Inferred` (akt oskarżenia, s. 7).

**Znamię:** `Z2` umyślność A. Jedyne twierdzenie: `T4` (= `R4`).

**Krok 2:** `Z2` pokryte tylko `Inferred`.

**Krok 3 - oczekiwane ślady, gdyby T4 było prawdą:**
- `X1` komunikacja A-B lub A-D o przelewie (`E-PHYSICAL` częściowo: uzgodnienie musiało nastąpić jakimś kanałem; `E-PRACTICE`);
- `X2` korzyść A z przelewu - wpływ na rachunek A lub podmiotu powiązanego (`E-OPPONENT`: akt oskarżenia, s. 8, twierdzi „działał w celu osiągnięcia korzyści");
- `X3` treść rozmowy na spotkaniu 12.03 (`E-FILE`: notatka policji, t. I, k. 12, wspomina „nagranie z monitoringu lokalu").

**Test symetryczny - wersja obrony (spotkanie dotyczyło innej sprawy):** oczekiwany ślad - korespondencja umawiająca spotkanie w innej sprawie. Brak w aktach; klient twierdzi, że istnieje e-mail (`Unverified`).

**Krok 4-5:**
- `X1`: `N`, `search_log` pełny (t. I-IV, billing B i D na k. 330-361; billingu A brak). Klasa `G1` - nie wystąpiono o billing A.
- `X2`: `N` dla rachunków A - `G1`, nie wystąpiono o historię rachunków A.
- `X3`: `N` - notatka z k. 12 wymienia nagranie, w aktach brak płyty, brak protokołu oględzin. Klasa `G3` lub `G4` - nieustalona (`G?` do czasu wyjaśnienia).

**Krok 6:** `R1 [Direct] →(C-CAUSAL: brak śladu, że A słyszał rozmowę o przelewie)→ R4 [Inferred] → T4`; `R2 → R3`: `C-TIME` 8 dni bez śladu.

**Krok 7 - steelman:** prokurator może wnioskować o billing A; może argumentować, że wiedzę A wykazuje sam fakt obecności i późniejszy przelew. Brak śladów wersji obrony (e-mail) osłabia nas. `R` dla `X1` = 2, dla `X3` = 4 (nagrania z monitoringu prawdopodobnie już nie ma u właściciela lokalu).

**Krok 8:** billing A - `przemija` (retencja ustawowa do weryfikacji; zdarzenie sprzed ok. 9 miesięcy); nagranie u właściciela lokalu - `przeminął` (prawdopodobnie); dokumentacja bankowa A - `trwały`.

**Krok 9:**
- `X1` (billing A): treść nieznana, ciężar - prokurator → **wykorzystać**; ryzyko - sąd może dopuścić dowód z urzędu; zapisz w `weakness`.
- `X2` (rachunki A): klient twierdzi, że nie otrzymał żadnych środków - treść przewidywana jako korzystna (`Unverified`) → **wypełnić**: wniosek o historię rachunków A; dowód negatywny byłby mocniejszy od luki.
- `X3` (nagranie): treść nieznana, ale luka `G3/G4` dotyczy materiału, który organ miał lub powinien był zabezpieczyć → **wykorzystać i wyjaśnić**: wniosek o wyjaśnienie losu nagrania wymienionego na k. 12.
- Wersja obrony (e-mail): **wypełnić pilnie** w trybie `self-audit` - pozyskać od klienta e-mail z metadanymi.

**Krok 10 (dla X3):** `I` = 5, `E` = 5 (`E-FILE` z cytatem), `R` = 4, `K` = 0,7 (kompletność akt niepewna) → priorytet 70 → **Krytyczna**.

**Ustalenie (skrót, X3):**
- `thesis`: Jedyny obiektywny ślad treści rozmowy z 12.03, wymieniony przez policję na k. 12, nie znalazł się w aktach i nie wiadomo, co się z nim stało; twierdzenie o wiedzy A opiera się wyłącznie na wnioskowaniu z samej obecności.
- `fill_or_exploit`: wykorzystać i zażądać wyjaśnienia; argument o niemożności weryfikacji relacji `R4`.
- `action`: wniosek o wyjaśnienie losu nagrania i przesłuchanie funkcjonariusza autora notatki z k. 12; w głosie końcowym - argument o nieusuniętej wątpliwości.
- `handoff`: `mens-rea-attack` (`R4`), `evidence-attack` (notatka z k. 12 jako dowód wtórny - V10).
- `confidence`: średnia (kompletność akt nie została potwierdzona spisem).

## 11. Błędy zakazane

- Zgłaszanie braku dowodu bez wskazania, dlaczego dowód powinien istnieć.
- Zgłaszanie braku bez dziennika poszukiwań albo na podstawie niekompletnego materiału bez zaznaczenia tego.
- Twierdzenie, że zdarzenie nie miało miejsca, tylko dlatego, że brak dowodu.
- Zgłaszanie luk `G5` (ślad z natury nie mógł powstać).
- Rekomendowanie wniosku dowodowego bez oceny, co nowy dowód prawdopodobnie pokaże i czy nie wypełni luki przeciwnika.
- Pomijanie testu symetrycznego - ignorowanie braków we własnej wersji.
- Rekomendowanie jakichkolwiek działań wobec samego śladu poza czynnościami procesowymi.
- Podawanie przepisów i terminów retencji jako pewnych oraz tworzenie sygnatur orzeczeń z pamięci.
- Lista luk bez priorytetów i bez oznaczenia pilności.

## 12. Współpraca z innymi skillami

| Skill | Co przekazuje missing-evidence | Co otrzymuje |
|---|---|---|
| `evidence-attack` | Przerwy `C-CUSTODY`, luki `G6` (selektywność), dowody wtórne zastępujące brakujący dowód pierwotny | Ocena słabości istniejących dowodów, które przeciwnik wstawia w miejsce brakujących |
| `mens-rea-attack` | Luki przy znamionach wiedzy i zamiaru, mosty `Inferred` prowadzące do strony podmiotowej | Ocena udokumentowania strony podmiotowej |
| `argument-reversal` | Wyniki `X` - ślady, które przeczą tezie przeciwnika (dowody negatywne `Direct`) | Alternatywna interpretacja i argumentacja |
| Skille piszące (wnioski dowodowe, głos końcowy, apelacja) | Ustalenia kategorii Krytyczna i Istotna oraz pilne, w formacie kontraktu | Tekst procesowy |

<!-- lexai-skill: wersja=1.0.0; kontrakt=lex-skill-contract-v1 -->
