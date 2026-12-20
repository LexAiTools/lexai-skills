# Skill: Odwrócenie dowodów (evidence-reversal)

> **Kiedy używać:** gdy prawnik wskaże w poleceniu manewr „Odwrócenie dowodów” (evidence reversal)

**Opis:** Wykorzystuje dowody oskarżenia (lub strony przeciwnej) na korzyść obrony - czyta każdy dowód w całości, rozbija go na zdania atomowe, wykrywa fragmenty pominięte przez przeciwnika, testuje ten sam fakt wobec hipotezy oskarżenia i hipotezy obrony, liczy koszt przyjęcia dowodu i dobiera manewr procesowy. Użyj, gdy użytkownik prosi o "odwrócenie dowodów", "evidence reversal", "co w dowodach oskarżenia działa na naszą korzyść", "jak wykorzystać dowód X dla obrony", "co pominęła prokuratura".

## 1. Cel

Znaleźć w materiale dowodowym przedstawionym przez stronę przeciwną informacje, relacje i ograniczenia, które działają na korzyść obrony, i przekształcić je w konkretne manewry procesowe - przy pełnej świadomości, co obrona akceptuje, opierając się na dowodzie przeciwnika.

Skill odpowiada na trzy pytania:

1. **Co ten dowód naprawdę zawiera** - w całości, a nie we fragmencie zacytowanym przez przeciwnika.
2. **Której hipotezie ten dowód lepiej odpowiada** - oskarżenia czy obrony - i jak silna jest ta różnica.
3. **Ile kosztuje użycie tego dowodu** - jakie niekorzystne treści i jaką wiarygodność źródła obrona przyjmuje razem z korzystnym fragmentem.

Różnica wobec pokrewnych skilli:

| Skill | Punkt wyjścia | Pytanie główne |
|---|---|---|
| `evidence-attack` | Dowód przeciwnika | Dlaczego ten dowód jest słaby? |
| `argument-reversal` | Twierdzenie przeciwnika | Jak odwrócić tę tezę? |
| `evidence-reversal` | Dowód przeciwnika | Co w tym dowodzie pracuje dla nas i ile kosztuje jego użycie? |

Zasada przewodnia: **dowód przedstawiony przez oskarżenie ma dla sądu szczególny ciężar, gdy zawiera okoliczność korzystną dla oskarżonego** - przeciwnik nie może łatwo zakwestionować wiarygodności własnego dowodu. To jest przewaga, którą skill ma wydobyć.

## 2. Kiedy używać, a kiedy nie

**Używaj, gdy:**
- obrona zna już akt oskarżenia, pozew lub pismo przeciwnika wraz z powołanymi dowodami;
- przygotowujesz przesłuchanie świadka lub biegłego przeciwnika i chcesz wiedzieć, co z niego wydobyć, a nie tylko co podważyć;
- przygotowujesz głos końcowy, apelację lub odpowiedź na apelację i szukasz okoliczności korzystnych pominiętych przez sąd lub oskarżyciela;
- `evidence-attack` przekazał dowody oznaczone jako obosieczne (V12).

**Nie używaj samodzielnie, gdy:**
- celem jest podważenie dowodu - użyj `evidence-attack` (ten skill zakłada, że dowód zostaje w sprawie);
- spór dotyczy wyłącznie wiedzy lub zamiaru - przekaż relacje do `mens-rea-attack`, a wynik tego skilla potraktuj jako materiał wejściowy;
- potrzebny jest gotowy tekst procesowy - wynik jest wejściem dla skilli piszących.

## 3. Wejście

| Wejście | Wymagane | Opis |
|---|---|---|
| Dowody strony przeciwnej | Tak | Pełne treści (nie streszczenia): protokoły, dokumenty, opinie, nagrania, billingi, wydruki - z lokalizacją (tom, karta, strona, znacznik czasu) |
| Twierdzenia przeciwnika | Tak | Akt oskarżenia, pozew, uzasadnienie - z oznaczeniem, który dowód podtrzymuje które twierdzenie |
| Graf sprawy | Zalecane | Obiekty i relacje z typami (`Direct`, `Inferred`, `Contradictory`, `Missing`, `Unverified`) i źródłem |
| Hipoteza obrony | Zalecane | Wersja zdarzeń obrony lub kilka wariantów; jeśli brak - skill buduje hipotezy robocze w kroku 5 |
| Wyniki `evidence-attack` | Opcjonalne | Lista dowodów, które obrona zamierza podważać - niezbędna do testu spójności linii (krok 7) |
| Etap postępowania | Zalecane | Wpływa na dostępne manewry i taktykę czasu |

**Warunek startu:** jeżeli dostępne jest tylko streszczenie dowodu (np. w uzasadnieniu aktu oskarżenia), skill odnotowuje to jako ograniczenie `Unverified` i formułuje żądanie dostępu do pełnej treści jako pierwszą czynność w polu `action`.

## 4. Zasady nadrzędne

1. **Pełna lektura przed oceną.** Nie wolno oceniać dowodu na podstawie fragmentu zacytowanego przez przeciwnika. Każdy dowód czyta się w całości, łącznie z pytaniami przesłuchującego, adnotacjami, załącznikami i metadanymi.
2. **Separacja faktów i wniosków.** Zdanie zawarte w dowodzie (`Direct`) i interpretacja obrony tego zdania (`Inferred`) są zawsze zapisywane osobno.
3. **Brak ≠ zaprzeczenie.** To, że dowód nie zawiera czegoś (`Missing`), nie jest tym samym co dowód przeciwny (`Contradictory`). Odwrócenie oparte na braku musi wskazać, dlaczego dany element powinien się w dowodzie znaleźć, gdyby teza przeciwnika była prawdziwa.
4. **Uczciwość pakietu.** Korzystając z dowodu, obrona zawsze sprawdza, co przyjmuje razem z nim. Skill nie może rekomendować użycia fragmentu dowodu, ukrywając, że ten sam dowód zawiera treści niekorzystne.
5. **Spójność linii.** Obrona nie może jednocześnie twierdzić, że źródło jest niewiarygodne, i opierać się na nim - chyba że skill wskaże uzasadnienie częściowej wiarygodności (np. fragment korzystny potwierdzony niezależnie, fragment niekorzystny sprzeczny z innymi dowodami).
6. **Podstawa prawna zawsze do weryfikacji.** Przepisy podawane są jako kierunek do sprawdzenia w aktualnym stanie prawnym. Skill nie tworzy sygnatur orzeczeń z pamięci; jeśli potrzebne jest orzecznictwo, pisze: „wymaga wyszukania orzecznictwa w zakresie: ...".

## 5. Klasyfikacja relacji

| Typ | Znaczenie | Rola w odwróceniu |
|---|---|---|
| `Direct` | Relacja bezpośrednio potwierdzona źródłem | Najsilniejsza podstawa odwrócenia - korzystna treść zapisana w dowodzie przeciwnika |
| `Inferred` | Relacja wywnioskowana (przez przeciwnika, system lub obronę) | Interpretacja obrony; zawsze oznaczona, zawsze z wskazaniem, z jakich relacji `Direct` wyprowadzona |
| `Contradictory` | Relacje wzajemnie sprzeczne | Dowód przeciwnika przeczy innemu dowodowi przeciwnika lub jego tezie - podstawa mechanizmu O7 |
| `Missing` | Oczekiwana relacja nieznaleziona | Dowód nie zawiera tego, co musiałby zawierać przy tezie przeciwnika - podstawa mechanizmu O4 |
| `Unverified` | Relacja wymagająca potwierdzenia | Nie może być podstawą odwrócenia o pewności wyższej niż niska; wskazuje czynność do wykonania |

**Reguła łańcucha:** siła odwrócenia jest równa sile najsłabszej relacji w łańcuchu od zdania w dowodzie do tezy obrony.

## 6. Mechanizmy odwrócenia (taksonomia)

Każde znalezione odwrócenie przypisuje się do jednego mechanizmu (głównego) i ewentualnie mechanizmów pomocniczych.

| Kod | Mechanizm | Pytanie testowe | Typowe źródła |
|---|---|---|---|
| O1 | Fragment pominięty | Czy dowód zawiera zdanie korzystne, którego przeciwnik nie zacytował ani nie omówił? | zeznania, wyjaśnienia, korespondencja, protokoły |
| O2 | Ten sam fakt - inna hipoteza | Czy fakt, na który powołuje się przeciwnik, równie dobrze lub lepiej wyjaśnia hipoteza obrony? | poszlaki, zachowania, spotkania, przepływy pieniędzy |
| O3 | Wiarygodność wiążąca przeciwnika | Czy źródło, które przeciwnik sam uznał za wiarygodne, stwierdza coś korzystnego dla obrony? | świadkowie oskarżenia, biegli powołani przez organ, dokumenty organu |
| O4 | Milczenie dowodu | Czy dowód, który przy tezie przeciwnika musiałby coś zawierać (połączenie, wzmiankę, ślad, podpis), tego nie zawiera? | billingi, zapisy monitoringu, korespondencja, logi, dokumentacja księgowa |
| O5 | Chronologia i metadane | Czy daty, godziny, kolejność, lokalizacje, metadane wykluczają lub osłabiają tezę przeciwnika? | logi, billingi, BTS, metadane plików, znaczniki czasu |
| O6 | Granica dowodu | Czy dowód wyznacza górną granicę (kwoty, okresu, liczby czynów, roli), niższą niż przyjął przeciwnik? | zestawienia, opinie biegłych, dokumenty finansowe |
| O7 | Konflikt wewnątrz materiału przeciwnika | Czy dowód przeciwnika przeczy innemu dowodowi przeciwnika lub jego tezie? | wszystkie |
| O8 | Przyznana niepewność | Czy biegły lub organ sam wskazał margines błędu, ograniczenia metody, alternatywę, której nie wykluczył? | opinie, ekspertyzy, notatki analityczne |
| O9 | Okoliczności wymiaru kary lub odpowiedzialności | Nawet jeśli teza przeciwnika się utrzyma - czy dowód zawiera okoliczności łagodzące, rolę podrzędną, naprawienie szkody, działanie pod presją? | wszystkie, zwłaszcza zeznania pokrzywdzonych i współoskarżonych |
| O10 | Dowód pochodny korzystny | Czy czynność przeprowadzona na podstawie tego dowodu (przeszukanie, analiza, przesłuchanie) dała wynik negatywny, który przeciwnik pomija? | protokoły przeszukań, wyniki analiz, notatki z czynności |

## 7. Procedura (algorytm)

Kroków nie wolno pomijać. Jeżeli krok jest niewykonalny, powód trafia do pola `weakness`.

### Krok 1. Inwentaryzacja dowodów przeciwnika

- **Czynność:** sporządź listę dowodów `E1...En`, na które powołuje się przeciwnik, oraz dowodów zgromadzonych przez organ, ale niepowołanych w piśmie przeciwnika (te są szczególnie cenne - to materiał, który przeciwnik zna, a pominął).
- **Wynik:** lista dowodów z lokalizacją, typem, autorem i statusem: `powołany` / `zgromadzony, niepowołany`.
- **Reguła:** dowód `zgromadzony, niepowołany` automatycznie przechodzi do pełnej analizy, niezależnie od tego, jak wydaje się nieistotny.

### Krok 2. Rozbiór dowodu na zdania atomowe

- **Czynność:** dla każdego dowodu przeczytaj pełną treść i rozbij ją na zdania atomowe `E3.P1...E3.Pn`. Jedno zdanie = jedna informacja o fakcie, osobie, czasie, miejscu, stanie wiedzy, wartości lub braku.
- **Dla zeznań i wyjaśnień** uwzględnij też: pytanie, na które padła odpowiedź; odpowiedzi „nie wiem", „nie pamiętam", „nie widziałem" (to są zdania atomowe, często najcenniejsze); sprostowania i uzupełnienia na końcu protokołu.
- **Dla dokumentów cyfrowych** uwzględnij metadane (daty utworzenia i modyfikacji, autor, nadawca, odbiorca, lokalizacja) jako odrębne zdania.
- **Dla opinii biegłych** uwzględnij zastrzeżenia, zakres materiału badawczego, przyjęte założenia i ocenę stopnia pewności jako odrębne zdania.
- **Wynik:** mapa zdań z dosłownym cytatem i lokalizacją każdego zdania.

### Krok 3. Klasyfikacja zdań

Każde zdanie otrzymuje dwie etykiety: **kierunek** i **typ relacji**.

| Kierunek | Znaczenie |
|---|---|
| `I` | Inkryminujące - wspiera tezę przeciwnika |
| `E` | Ekskulpujące - wspiera hipotezę obrony |
| `A` | Ambiwalentne - może wspierać obie hipotezy, zależnie od interpretacji |
| `N` | Neutralne - nie wpływa na żadną z hipotez |

- **Reguła:** zdanie oznaczone przez przeciwnika jako `I` może być w rzeczywistości `A` - jeśli istnieje rozsądna interpretacja korzystna dla obrony, oznacz je jako `A` i przekaż do kroku 5.
- **Reguła:** zdanie `N` zachowaj w mapie - może stać się istotne w kroku 6 (milczenie dowodu) lub przy zmianie hipotezy obrony.

### Krok 4. Analiza selekcji przeciwnika

- **Czynność:** porównaj zdania zacytowane lub omówione przez przeciwnika ze wszystkimi zdaniami dowodu.
- **Wynik:** wskaźnik selekcji dla każdego dowodu:
  - liczba zdań `E` i `A` pominiętych przez przeciwnika;
  - czy pominięte zdania występują w bezpośrednim sąsiedztwie zdania zacytowanego (ten sam akapit, ta sama odpowiedź) - jeśli tak, selekcja jest szczególnie wyraźna i nadaje się do wykazania przed sądem;
  - czy przeciwnik zacytował zdanie w sposób zmieniający jego sens (ucięcie zastrzeżenia, pominięcie pytania, na które było odpowiedzią).
- **Reguła:** każde pominięte zdanie `E` jest kandydatem do mechanizmu O1; każde przeformułowanie zmieniające sens jest dodatkowo materiałem dla `evidence-attack` (V7).

### Krok 5. Test dwóch hipotez

To jest rdzeń skilla. Dla każdego zdania `E` i `A` oraz dla każdego zdania `I`, na którym opiera się istotna teza przeciwnika:

- **Czynność:**
  1. Sformułuj hipotezę przeciwnika `Hp` (z aktu oskarżenia lub pisma) i hipotezę obrony `Hd` (z wejścia lub roboczą). Jeżeli hipotez obrony jest kilka, test przeprowadź dla każdej.
  2. Dla zdania zapytaj: **jak bardzo oczekiwalibyśmy tego zdania, gdyby prawdziwa była `Hp`?** oraz **jak bardzo, gdyby prawdziwa była `Hd`?**
  3. Przypisz wartość diagnostyczną `D`:

| `D` | Znaczenie |
|---|---|
| 5 | Zdanie jest praktycznie nie do pogodzenia z `Hp`, a naturalne przy `Hd` |
| 4 | Zdanie jest znacznie bardziej oczekiwane przy `Hd` niż przy `Hp` |
| 3 | Zdanie jest wyraźnie bardziej oczekiwane przy `Hd` |
| 2 | Zdanie jest równie oczekiwane przy obu hipotezach - przeciwnik nie może go używać jako dowodu swojej tezy |
| 1 | Zdanie jest nieco bardziej oczekiwane przy `Hp` - odwrócenie słabe |
| 0 | Zdanie jest znacznie bardziej oczekiwane przy `Hp` - brak odwrócenia, ewentualnie materiał dla `evidence-attack` |

- **Reguła neutralizacji:** zdanie `I`, które otrzymuje `D` = 2, jest ważnym wynikiem, choć nie dowodzi `Hd` - pokazuje, że przeciwnik przypisuje temu zdaniu moc dowodową, której ono nie ma. Takie ustalenie oznacz mechanizmem O2 i opisz jako neutralizację, nie jako dowód obrony.
- **Reguła uczciwości:** każdą ocenę `D` uzasadnij jednym zdaniem; uzasadnienie jest zawsze `Inferred` i trafia do pola `inferences`.

### Krok 6. Konfrontacja z grafem

- **Czynność:** dla każdego dowodu sprawdź w grafie:
  - **O4 - milczenie dowodu:** jakie relacje musiałyby wynikać z tego dowodu, gdyby `Hp` była prawdziwa? Przykład: billing obejmujący okres zdarzenia - przy `Hp` oczekiwane połączenia między A i D; brak takich połączeń = relacja `Missing` w dowodzie, który z natury powinien ją zawierać.
  - **O5 - chronologia:** czy znaczniki czasu z tego dowodu, zestawione z innymi relacjami `Direct`, nie tworzą niemożliwości lub nieprawdopodobieństwa po stronie `Hp`.
  - **O7 - konflikt:** czy relacje `Direct` z tego dowodu są `Contradictory` wobec innych relacji, na których opiera się przeciwnik.
  - **O10 - dowód pochodny:** czy w grafie są czynności wykonane na podstawie tego dowodu i jaki był ich wynik.
- **Reguła:** milczenie dowodu (O4) wymaga wykazania, że dowód **obejmuje** zakres, w którym oczekiwana relacja powinna się znaleźć (okres, osoby, nośnik, kompletność). Bez tego O4 ma status `Unverified`.
- **Wynik:** lista odwróceń opartych na grafie z łańcuchami relacji.

### Krok 7. Test kosztu pakietu

Korzystając z dowodu przeciwnika, obrona przyjmuje go w całości jako materiał sprawy, a w praktyce wzmacnia wiarygodność jego źródła. Ten krok mierzy cenę.

- **Czynność:** dla każdego kandydata na odwrócenie ustal:
  1. **Treści towarzyszące:** jakie zdania `I` zawiera ten sam dowód i jak silne są (z kroku 3 i 5).
  2. **Wiarygodność źródła:** czy obrona, powołując się na ten dowód, uznaje źródło za wiarygodne - i czy to samo źródło obciąża klienta w innym miejscu.
  3. **Spójność linii:** czy ten sam dowód lub to samo źródło jest celem `evidence-attack`. Jeśli tak - czy istnieje uzasadnienie częściowej wiarygodności:
     - fragment korzystny jest potwierdzony niezależnym dowodem `Direct`,
     - fragment niekorzystny jest sprzeczny z innym dowodem (`Contradictory`),
     - fragment korzystny pochodzi z wcześniejszej, spontanicznej relacji, a niekorzystny z późniejszej,
     - fragment korzystny jest sprzeczny z interesem źródła (świadek oskarżenia mówi coś wbrew tezie oskarżenia).
  4. **Ryzyko otwarcia:** czy wydobycie korzystnego fragmentu (np. w przesłuchaniu) nie da przeciwnikowi okazji do wzmocnienia fragmentu niekorzystnego lub ujawnienia nowej okoliczności.
- **Wynik:** koszt pakietu `C` w skali 1-5:
  - 1 - dowód nie zawiera istotnych treści niekorzystnych; źródło nie jest atakowane;
  - 2 - treści niekorzystne poboczne; brak konfliktu z linią obrony;
  - 3 - treści niekorzystne istotne, ale osłabione innymi dowodami albo istnieje uzasadnienie częściowej wiarygodności;
  - 4 - dowód zawiera silne treści niekorzystne lub źródło jest atakowane bez dobrego uzasadnienia częściowej wiarygodności;
  - 5 - użycie dowodu realnie wzmacnia tezę przeciwnika lub niszczy spójność linii obrony.
- **Reguła:** przy `C` = 5 odwrócenie nie trafia do rekomendacji jako manewr ofensywny. Może zostać zachowane wyłącznie jako argument warunkowy („nawet przyjmując wiarygodność tego świadka...") z wyraźnym oznaczeniem w polu `weakness`.

### Krok 8. Budowa interpretacji obrony

- **Czynność:** dla każdego odwrócenia z `D` ≥ 2 i `C` ≤ 4 zapisz:
  - **zdanie źródłowe** - dosłowny cytat (`Direct`);
  - **interpretację obrony** - jedno-dwa zdania (`Inferred`), z wyraźnym wskazaniem, z których relacji `Direct` wyprowadzona;
  - **skutek dla tezy przeciwnika** - czy teza upada, jest osłabiona, zneutralizowana w tym punkcie, czy dotyczy tylko wymiaru kary (O9);
  - **wsparcie zewnętrzne** - inne dowody (także własne obrony) potwierdzające interpretację.
- **Reguła:** interpretacja nie może wychodzić poza to, co zdanie źródłowe obiektywnie uzasadnia. Jeśli wymaga więcej niż jednego kroku `Inferred`, zapisz cały łańcuch i obniż `K` (krok 10).

### Krok 9. Steelman - odpowiedź przeciwnika

- **Czynność:** dla każdej interpretacji obrony sformułuj najmocniejszą odpowiedź przeciwnika. Sprawdź w szczególności:
  - czy zdanie korzystne da się wyjaśnić w ramach `Hp` (np. świadek nie widział A, bo A był w innym pomieszczeniu, co nie wyklucza udziału);
  - czy przeciwnik może uzupełnić dowód (przesłuchanie uzupełniające, nowy dokument), zmieniając sens zdania;
  - czy przeciwnik może odwołać się do pozostałej części tego samego dowodu (koszt pakietu z kroku 7);
  - czy sąd może uznać zdanie za nieistotne w ramach swobodnej oceny dowodów.
- **Wynik:** pole `counterattack` oraz odporność `R` w skali 1-5 (5 - przeciwnik nie ma dobrej odpowiedzi ani możliwości naprawy; 1 - odwrócenie łatwo neutralizowane).

### Krok 10. Ocena i priorytet

Dla każdego odwrócenia:

- `D` - wartość diagnostyczna (krok 5), 0-5;
- `W` - waga dowodu w sprawie przeciwnika, 1-5 (5 - jedyny lub główny dowód istotnej tezy; 1 - dowód tła);
- `C` - koszt pakietu (krok 7), 1-5;
- `R` - odporność (krok 9), 1-5;
- `K` - współczynnik źródła: zdanie `Direct` = 1,0; `Contradictory` udokumentowane po obu stronach = 1,0; `Missing` z wykazanym zakresem dowodu = 0,8; łańcuch z jednym krokiem `Inferred` = 0,7; `Unverified` = 0,5; łańcuch z dwoma i więcej krokami `Inferred` = 0,3.

**Priorytet = D × W × R × (6 − C) × K / 5** (maks. 125).

Wagę `W` uwzględnia się, bo odwrócenie najcenniejszego dowodu przeciwnika ma największy efekt: przeciwnik nie może go porzucić bez utraty własnej tezy.

| Priorytet | Kategoria | Postępowanie |
|---|---|---|
| ≥ 50 | Krytyczny | Oś linii obrony; przygotować manewr i miejsce w głosie końcowym |
| 25-49 | Istotny | Element przesłuchania, pisma lub głosu końcowego |
| 8-24 | Pomocniczy | Argument w ocenie całokształtu, wymiarze kary lub apelacji |
| < 8 | Odrzucony | Nie zgłaszać; zachować w notatce roboczej |

### Krok 11. Dobór manewru i taktyka czasu

Dobierz czynność do mechanizmu i etapu postępowania. Podstawa prawna to kierunek do weryfikacji w aktualnym stanie prawnym i dla właściwej procedury.

| Mechanizm | Typowy manewr | Kierunek podstawy prawnej do weryfikacji (proces karny) |
|---|---|---|
| O1 fragment pominięty | Wniosek o odczytanie lub ujawnienie pełnej treści protokołu lub dokumentu; pytania do świadka utrwalające korzystną odpowiedź; wskazanie w głosie końcowym | art. 389, 391, 393, 394, 405 k.p.k. |
| O2 ta sama okoliczność - inna hipoteza | Argumentacja w piśmie i głosie końcowym; żądanie wykluczenia hipotezy alternatywnej przez oskarżenie | art. 4, art. 5 § 2, art. 7 k.p.k. |
| O3 wiarygodność wiążąca | Wskazanie, że oskarżyciel sam uznał źródło za wiarygodne; pytania do świadka oskarżenia | art. 7, 410 k.p.k. |
| O4 milczenie dowodu | Wniosek dowodowy o uzupełnienie (pełny billing, pełne nagranie, oryginał); argument o niewykazaniu okoliczności | art. 167, 170, art. 5 § 2 k.p.k. |
| O5 chronologia i metadane | Wniosek o opinię biegłego (informatyk, telekomunikacja); zestawienie chronologiczne jako załącznik do pisma | art. 193, 167 k.p.k. |
| O6 granica dowodu | Wniosek o ograniczenie ustaleń (kwota, okres, rola); argument w zakresie kwalifikacji prawnej | art. 7, 413 § 2 pkt 1, 424 k.p.k. |
| O7 konflikt wewnętrzny | Wskazanie sprzeczności; wniosek o konfrontację; zarzut apelacyjny dotyczący pominięcia sprzeczności | art. 7, 172, 410, 424, 438 pkt 3 k.p.k. |
| O8 przyznana niepewność | Pytania do biegłego utrwalające margines błędu; wniosek o opinię uzupełniającą | art. 201, art. 5 § 2 k.p.k. |
| O9 wymiar kary | Argumentacja w głosie końcowym co do kary i środków; wnioski o nadzwyczajne złagodzenie lub warunkowe umorzenie - jeśli przesłanki występują | art. 53, 60, 66 k.k. (do weryfikacji); w sprawach karnoskarbowych odpowiednie przepisy k.k.s. |
| O10 dowód pochodny negatywny | Wniosek o ujawnienie protokołu czynności; argument o braku potwierdzenia tezy | art. 393, 410 k.p.k. |

**Reguła czasu - kiedy ujawnić:**

| Sytuacja | Rekomendacja |
|---|---|
| Odporność `R` ≤ 2 (przeciwnik może łatwo naprawić lub wyjaśnić) | Rozważ zachowanie do głosu końcowego lub apelacji; nie sygnalizuj przedwcześnie w przesłuchaniu |
| Dowód może zostać utracony lub zmieniony (nagranie z okresem retencji, świadek o niepewnej dostępności) | Zabezpiecz natychmiast - wniosek dowodowy lub utrwalenie w protokole, nawet kosztem ujawnienia kierunku |
| Korzystne zdanie wymaga utrwalenia w protokole rozprawy | Wydobądź w przesłuchaniu pytaniami zamkniętymi; nie zadawaj pytania „dlaczego" ani pytania, na które nie znasz odpowiedzi |
| Odwrócenie typu O9 (wymiar kary) przy linii zaprzeczającej sprawstwu | Formułuj warunkowo i zastanów się nad kolejnością w głosie końcowym, aby nie osłabić głównej linii |

### Krok 12. Bramka jakości

Wynik nie zostaje wydany, dopóki każda odpowiedź nie brzmi „tak":

- [ ] Każdy dowód został przeczytany w całości; streszczenia oznaczono jako `Unverified`.
- [ ] Każde odwrócenie ma zdanie źródłowe z dosłownym cytatem i lokalizacją.
- [ ] Interpretacja obrony jest oznaczona jako `Inferred` i oddzielona od zdania źródłowego.
- [ ] Odwrócenia typu O4 wykazują zakres dowodu; w przeciwnym razie mają status `Unverified`.
- [ ] Dla każdego odwrócenia przeprowadzono test kosztu pakietu; treści niekorzystne z tego samego dowodu są wymienione w polu `weakness`.
- [ ] Nie ma konfliktu z `evidence-attack` bez uzasadnienia częściowej wiarygodności.
- [ ] Każda rekomendacja ma steelman w polu `counterattack`.
- [ ] Podstawy prawne oznaczono jako do weryfikacji; brak wymyślonych sygnatur.

## 8. Kontrakt wyjściowy

Jedno ustalenie = jedno odwrócenie (jedno zdanie lub jeden łańcuch relacji z jednego dowodu). Ustalenia sortowane malejąco według priorytetu.

### 8.1. Pola obowiązkowe

| Pole | Wymaganie w tym skillu |
|---|---|
| `maneuver` | `evidence-reversal/<kod mechanizmu>`, np. `evidence-reversal/O1-fragment-pominiety` |
| `target` | Dowód (id, typ, lokalizacja, status: powołany / niepowołany) oraz twierdzenie przeciwnika, którego odwrócenie dotyczy |
| `thesis` | Jedno zdanie: co dowód przeciwnika wykazuje na korzyść obrony i jaki ma to skutek dla tezy przeciwnika |
| `evidence_for` | Zdanie źródłowe i dowody wspierające interpretację obrony - każde z typem relacji |
| `evidence_against` | Treści niekorzystne z tego samego dowodu (koszt pakietu) oraz dowody wspierające interpretację przeciwnika |
| `sources` | Dokumenty, lokalizacje, cytaty dosłowne |
| `inferences` | Interpretacja obrony i uzasadnienie oceny `D` - każde oddzielnie, oznaczone `Inferred`, ze wskazaniem, z czego wyprowadzone |
| `counterattack` | Najmocniejsza odpowiedź przeciwnika i możliwość uzupełnienia dowodu |
| `weakness` | Słabość odwrócenia: koszt pakietu, konflikt z linią obrony, zależność od `Unverified` lub `Inferred`, ryzyko otwarcia |
| `legal_basis` | Kierunek podstawy prawnej z adnotacją „do weryfikacji" |
| `action` | Konkretna czynność, moment (zgodnie z regułą czasu) i forma |
| `confidence` | `wysoka` / `średnia` / `niska` - według pkt 8.3 |

### 8.2. Pola dodatkowe tego skilla

| Pole | Opis |
|---|---|
| `reversal_mechanism` | Kod mechanizmu O1-O10 (główny i pomocnicze) |
| `proposition` | Id zdania atomowego (np. `E3.P7`), kierunek (`I`/`E`/`A`/`N`), cytat |
| `selection_gap` | Czy przeciwnik pominął lub przeformułował to zdanie; opis |
| `hypothesis_test` | `Hp`, `Hd`, ocena `D` i jednozdaniowe uzasadnienie |
| `package_cost` | `C` oraz lista treści niekorzystnych i ocena spójności linii |
| `scores` | `D`, `W`, `C`, `R`, `K`, priorytet, kategoria |
| `effect` | `obalenie` / `osłabienie` / `neutralizacja` / `wymiar kary` |
| `handoff` | Skill, do którego warto przekazać ustalenie, lub `brak` |

### 8.3. Poziom pewności

| Poziom | Warunek |
|---|---|
| `wysoka` | Zdanie źródłowe `Direct` lub udokumentowane `Contradictory`; `D` ≥ 4; `C` ≤ 2; steelman nie daje łatwej odpowiedzi |
| `średnia` | Zdanie `Direct` z interpretacją jednostopniową albo `Missing` z wykazanym zakresem; lub `C` = 3; lub przeciwnik ma realną drogę uzupełnienia |
| `niska` | Odwrócenie oparte na `Unverified`, łańcuchu wielostopniowym `Inferred`, albo `C` ≥ 4 |

### 8.4. Szablon (JSON)

```json
{
  "maneuver": "evidence-reversal/O1-fragment-pominiety",
  "target": {
    "evidence_id": "E3",
    "evidence_type": "protokół przesłuchania świadka",
    "location": "t. II, k. 214-216",
    "status": "powołany",
    "claim_affected": "T4: A świadomie uczestniczył w transakcji"
  },
  "thesis": "",
  "evidence_for": [
    { "source": "", "location": "", "quote": "", "relation_type": "Direct" }
  ],
  "evidence_against": [
    { "source": "", "location": "", "quote": "", "relation_type": "Direct", "role": "koszt pakietu" }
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
  "reversal_mechanism": { "primary": "O1", "secondary": ["O3"] },
  "proposition": { "id": "E3.P7", "direction": "E", "quote": "" },
  "selection_gap": "",
  "hypothesis_test": { "Hp": "", "Hd": "", "D": 0, "rationale": "" },
  "package_cost": { "C": 0, "adverse_content": [""], "line_consistency": "" },
  "scores": { "D": 0, "W": 0, "C": 0, "R": 0, "K": 0, "priority": 0, "category": "" },
  "effect": "osłabienie",
  "handoff": "brak"
}
```

### 8.5. Raport dla prawnika

Po liście ustaleń skill wydaje krótki raport:

1. **Mapa dowodów przeciwnika** - tabela: dowód, waga `W`, liczba zdań `E`/`A`, liczba zdań pominiętych przez przeciwnika, koszt pakietu `C`.
2. **Dowody zgromadzone, a niepowołane** - lista z krótką oceną przydatności dla obrony.
3. **Odwrócenia krytyczne i istotne** - po jednym akapicie: zdanie źródłowe, interpretacja obrony, odpowiedź przeciwnika, koszt, manewr i moment.
4. **Neutralizacje** - zdania, którym przeciwnik przypisuje moc dowodową, a które są równie zgodne z hipotezą obrony (`D` = 2).
5. **Mapa ryzyka pakietu** - dowody, których obrona nie powinna powoływać ofensywnie, i dlaczego.
6. **Do weryfikacji** - ustalenia `Unverified` z informacją, który dokument lub czynność je potwierdzi.
7. **Przekazania** - co trafia do `evidence-attack`, `mens-rea-attack`, `argument-reversal`.

## 9. Przykład (ilustracyjny, dane fikcyjne)

**Teza przeciwnika `T4`:** A świadomie uczestniczył w transakcji przeprowadzonej przez D w dniu 14.03.

**Hipotezy:**
- `Hp`: A wiedział o celu transakcji, bo uczestniczył w spotkaniu z B (12.03), na którym ją uzgodniono.
- `Hd`: A był na spotkaniu w innej sprawie i nie miał wiedzy o transakcji.

**Dowody przeciwnika:**
- `E3` - zeznanie świadka C (t. II, k. 214-216), powołany.
- `E7` - billing telefonu A za 01.03-31.03 (t. III, k. 60-75), zgromadzony, niepowołany.
- `E9` - protokół przeszukania mieszkania A (t. I, k. 30), zgromadzony, niepowołany.

**Przebieg:**

- **Krok 2-3, `E3`:**
  - `E3.P2`: „A był na spotkaniu" - `I`, `Direct` (zacytowane w akcie oskarżenia).
  - `E3.P5`: „Rozmawiali głównie o remoncie lokalu" - `E`, `Direct` (pominięte).
  - `E3.P7`: „A wyszedł wcześniej, zanim B zaczął mówić o pieniądzach" - `E`, `Direct` (pominięte).
  - `E3.P9`: „Nie wiem, czy A znał D" - `A`, `Direct` (pominięte).
- **Krok 4:** przeciwnik zacytował `E3.P2`; zdania `P5` i `P7` znajdują się w tej samej odpowiedzi na k. 215. Selekcja wyraźna.
- **Krok 5:** `E3.P7` - przy `Hp` oczekiwalibyśmy, że A był obecny przy części finansowej; przy `Hd` wyjście przed tą częścią jest naturalne. `D` = 4. `E3.P2` - obecność na spotkaniu jest równie zgodna z obiema hipotezami: `D` = 2 (neutralizacja).
- **Krok 6, `E7`:** billing obejmuje cały okres; brak jakichkolwiek połączeń i SMS między A a D. Przy `Hp` oczekiwany byłby co najmniej jeden kontakt przed 14.03. `Missing` w dowodzie o wykazanym zakresie - mechanizm O4, `K` = 0,8.
- **Krok 6, `E9`:** przeszukanie przeprowadzone w celu znalezienia dokumentów transakcji - wynik negatywny. Mechanizm O10.
- **Krok 7, `E3`:** ten sam świadek C podaje w `E3.P11`, że A „znał B od lat". Treść niekorzystna, ale poboczna. Obrona nie atakuje wiarygodności C w `evidence-attack`, a `P7` jest sprzeczne z interesem świadka oskarżenia. `C` = 2.
- **Krok 9:** przeciwnik może twierdzić, że A dowiedział się o transakcji później od B. Brak na to dowodu w grafie (`Missing` po stronie przeciwnika). `R` = 4.
- **Krok 10, `E3.P7`:** `D` = 4, `W` = 5, `R` = 4, `C` = 2, `K` = 1,0 → 4 × 5 × 4 × 4 × 1,0 / 5 = **64 - Krytyczny**.

**Ustalenie (skrót):**
- `thesis`: Jedyny świadek obecności A na spotkaniu, powołany przez oskarżyciela, zeznał, że A wyszedł przed rozmową o pieniądzach - akt oskarżenia pomija to zdanie, choć znajduje się ono w tej samej odpowiedzi co fragment zacytowany.
- `action`: na rozprawie - pytania zamknięte do C utrwalające moment wyjścia A; w razie rozbieżności wniosek o odczytanie k. 215; w głosie końcowym zestawienie z `E7` (brak kontaktu A-D) i `E9` (negatywny wynik przeszukania).
- `weakness`: C potwierdza wieloletnią znajomość A i B (`E3.P11`); przeciwnik może sugerować przekazanie informacji poza spotkaniem.
- `handoff`: `mens-rea-attack` (wiedza A oparta wyłącznie na `Inferred`).
- `confidence`: wysoka.

## 10. Błędy zakazane

- Ocena dowodu na podstawie fragmentu zacytowanego przez przeciwnika lub streszczenia bez oznaczenia `Unverified`.
- Przedstawianie interpretacji obrony jako treści dowodu („świadek potwierdził, że A nie wiedział", gdy świadek powiedział tylko, że A wyszedł wcześniej).
- Traktowanie braku w dowodzie (`Missing`) jako dowodu przeciwnego bez wykazania, że dowód obejmuje zakres, w którym brakująca relacja powinna się znaleźć.
- Rekomendowanie fragmentu dowodu bez ujawnienia w polu `weakness` treści niekorzystnych z tego samego dowodu.
- Jednoczesne atakowanie wiarygodności źródła i opieranie się na nim bez uzasadnienia częściowej wiarygodności.
- Selektywne cytowanie dowodu przeciwnika w taki sam sposób, jaki zarzucamy przeciwnikowi.
- Podawanie przepisów jako pewnych i tworzenie sygnatur orzeczeń z pamięci.
- Lista odwróceń bez priorytetów i bez rekomendacji co do momentu ujawnienia.

## 11. Współpraca z innymi skillami

| Skill | Co przekazuje evidence-reversal | Co otrzymuje |
|---|---|---|
| `evidence-attack` | Przeformułowania zmieniające sens dowodu (krok 4); listę źródeł, na których obrona się opiera (do testu spójności) | Dowody obosieczne (V12); listę źródeł atakowanych - wejście do kroku 7 |
| `mens-rea-attack` | Zdania `E` i odwrócenia O4 dotyczące wiedzy lub zamiaru | Ocenę udokumentowania strony podmiotowej |
| `argument-reversal` | Odwrócenia na poziomie pojedynczych dowodów | Odwrócenie na poziomie twierdzeń i całej narracji przeciwnika |
| Skille piszące (głos końcowy, apelacja, pisma) | Ustalenia Krytyczne i Istotne w formacie kontraktu, z regułą czasu | Tekst procesowy |

<!-- lexai-skill: wersja=1.0.0; kontrakt=lex-skill-contract-v1 -->
