# Skill: Odwrócenie argumentacji (argument-reversal)

> **Kiedy używać:** gdy prawnik wskaże w poleceniu manewr „Odwrócenie argumentacji” (argument reversal)

**Opis:** Odwraca argumentację strony przeciwnej - rekonstruuje każde twierdzenie przeciwnika jako łańcuch przesłanek, reguł wnioskowania i dowodów, mapuje go na graf sprawy, znajduje najsłabsze ogniwo (relacje Inferred, ukryte przesłanki, brakujące ogniwa), buduje konkurencyjną interpretację tych samych faktów, testuje ją kontrargumentem i ocenia wartość procesową. Użyj, gdy użytkownik prosi o "odwrócenie argumentacji", "argument reversal", "jak odwrócić tezę oskarżenia", "co w rozumowaniu prokuratora działa na naszą korzyść", "rozbij argumentację przeciwnika", "alternatywna wersja zdarzeń".

## 1. Cel

Znaleźć w argumentacji strony przeciwnej punkty, w których jej własne rozumowanie, przesłanki lub fakty mogą zostać obrócone na korzyść obrony, i przełożyć je na konkretny manewr procesowy.

Skill nie atakuje dowodów (to robi `evidence-attack`) ani nie wydobywa korzystnych zdań z pojedynczego dowodu (to robi `evidence-reversal`). Atakuje **konstrukcję**: sposób, w jaki przeciwnik przechodzi od dowodów do tezy. Odpowiada na cztery pytania:

1. **Z czego zbudowana jest teza przeciwnika** - jakie przesłanki, jakie reguły wnioskowania, jakie dowody i które ogniwa są tylko wnioskami.
2. **Gdzie jest najsłabsze ogniwo** - relacja `Inferred` udająca fakt, ukryta przesłanka, brakujące ogniwo, reguła doświadczenia, którą można odwrócić.
3. **Czy te same fakty lepiej wyjaśnia wersja obrony** - i czy ta wersja wyjaśnia wszystkie fakty potwierdzone źródłowo, bez założeń doraźnych.
4. **Ile to jest warte procesowo** - jak wysoko w strukturze tezy sięga odwrócenie, jak łatwo przeciwnik je naprawi i czy jest spójne z linią obrony.

Różnica wobec pokrewnych skilli:

| Skill | Punkt wyjścia | Pytanie główne |
|---|---|---|
| `evidence-attack` | Dowód przeciwnika | Dlaczego ten dowód jest słaby? |
| `evidence-reversal` | Dowód przeciwnika | Co w tym dowodzie pracuje dla nas i ile kosztuje jego użycie? |
| `argument-reversal` | Twierdzenie przeciwnika | Na jakim rozumowaniu stoi ta teza i jak je odwrócić? |
| `mens-rea-attack` | Twierdzenie o wiedzy lub zamiarze | Czy strona podmiotowa ma udokumentowane połączenie ze źródłem? |

Zasada przewodnia: **teza jest tak mocna, jak najsłabsze ogniwo między dowodem a wnioskiem**. Przeciwnik zwykle prezentuje sądowi gotowy wniosek, a nie łańcuch, który do niego prowadzi. Skill ma ten łańcuch odtworzyć, oznaczyć typ każdego ogniwa i wskazać, gdzie wniosek został przedstawiony jako fakt.

## 2. Kiedy używać, a kiedy nie

**Używaj, gdy:**
- obrona zna akt oskarżenia, pozew, uzasadnienie wyroku, apelację lub pismo przeciwnika z argumentacją;
- przeciwnik buduje tezę na poszlakach, łańcuchu zdarzeń lub regułach doświadczenia życiowego;
- przygotowujesz głos końcowy, apelację, odpowiedź na apelację lub odpowiedź na pozew i potrzebujesz kontrnarracji;
- `contradiction-hunt` lub `evidence-reversal` przekazały ustalenia, które trzeba złożyć w odwrócenie całej tezy.

**Nie używaj samodzielnie, gdy:**
- spór dotyczy wyłącznie legalności lub wiarygodności konkretnego dowodu - użyj `evidence-attack`;
- celem jest wydobycie korzystnych fragmentów z jednego dowodu - użyj `evidence-reversal`;
- najsłabszym ogniwem okazuje się wiedza lub zamiar - wykonaj ten skill do kroku 5, a ogniwo przekaż do `mens-rea-attack`;
- potrzebny jest gotowy tekst procesowy - wynik jest wejściem dla skilli piszących.

## 3. Wejście

| Wejście | Wymagane | Opis |
|---|---|---|
| Pismo przeciwnika z argumentacją | Tak | Akt oskarżenia z uzasadnieniem, pozew, apelacja, uzasadnienie wyroku - z lokalizacją fragmentów |
| Materiał dowodowy | Tak | Pełne treści dowodów powołanych przez przeciwnika i zgromadzonych, a niepowołanych - z lokalizacją (tom, karta, strona, znacznik czasu) |
| Graf sprawy | Zalecane | Obiekty i relacje z typami (`Direct`, `Inferred`, `Contradictory`, `Missing`, `Unverified`) i źródłem |
| Linia obrony | Zalecane | Przyjęta wersja zdarzeń lub warianty; jeśli brak - skill buduje interpretacje robocze w kroku 7 |
| Wyniki innych skilli | Opcjonalne | `evidence-attack` (dowody atakowane), `evidence-reversal` (zdania korzystne), `contradiction-hunt` (sprzeczności) |
| Etap postępowania i procedura | Zalecane | Wpływa na dostępne manewry i moment ujawnienia |

**Warunek startu:** jeżeli przeciwnik nie wskazał, na jakich dowodach opiera dane twierdzenie, skill sam przypisuje dowody i oznacza każde takie przypisanie jako `Inferred`. Brak wskazania dowodu przez przeciwnika jest osobnym ustaleniem (mechanizm R8 lub R10).

## 4. Zasady nadrzędne

1. **Najpierw rekonstrukcja, potem atak.** Nie wolno odwracać tezy, której struktury się nie odtworzyło. Każde ustalenie wskazuje konkretne ogniwo łańcucha, a nie „całą argumentację".
2. **Każde ogniwo ma typ.** Relacja w łańcuchu przeciwnika jest `Direct`, `Inferred`, `Contradictory`, `Missing` albo `Unverified`. Ogniwo bez typu nie może być podstawą odwrócenia.
3. **Wniosek to nie fakt - po obu stronach.** Skill wykazuje, gdzie przeciwnik przedstawia `Inferred` jako fakt, i nie wolno mu robić tego samego z interpretacją obrony. Interpretacja obrony jest zawsze `Inferred`, ze wskazaniem, z których relacji `Direct` wyprowadzona.
4. **Alternatywa musi wyjaśniać wszystko, co udokumentowane.** Interpretacja obrony, która jest sprzeczna z choćby jedną relacją `Direct`, nie może zostać przedstawiona jako teza obrony. Może być jedynie argumentem pomocniczym z ujawnioną sprzecznością.
5. **Brak ≠ zaprzeczenie.** Brakujące ogniwo (`Missing`) osłabia tezę przeciwnika tylko wtedy, gdy wykazano, że przy prawdziwości tej tezy ogniwo powinno się w materiale znaleźć.
6. **Spójność linii.** Odwrócenie, które wymaga przyjęcia faktu kwestionowanego w innym miejscu przez obronę, jest oznaczane jako konfliktowe i nie trafia do rekomendacji bez rozwiązania konfliktu.
7. **Podstawa prawna zawsze do weryfikacji.** Przepisy podawane są jako kierunek do sprawdzenia w aktualnym stanie prawnym. Skill nie tworzy sygnatur orzeczeń z pamięci; pisze: „wymaga wyszukania orzecznictwa w zakresie: ...".

## 5. Klasyfikacja relacji

| Typ | Znaczenie | Rola w odwróceniu argumentacji |
|---|---|---|
| `Direct` | Relacja bezpośrednio potwierdzona źródłem | Punkt stały - obie strony muszą go wyjaśnić; najlepszy materiał do odwrócenia, gdy fakt przeciwnika lepiej pasuje do wersji obrony |
| `Inferred` | Relacja wywnioskowana (przez przeciwnika, system lub obronę) | Główny cel ataku: każde ogniwo `Inferred` w łańcuchu przeciwnika podlega audytowi wnioskowania (krok 5) |
| `Contradictory` | Relacje wzajemnie sprzeczne | Podstawa mechanizmu R7 (teza przeciw tezie) i testu pokrycia (krok 7) |
| `Missing` | Oczekiwana relacja nieznaleziona | Podstawa mechanizmu R8 (brakujące ogniwo) - tylko przy wykazanym oczekiwaniu |
| `Unverified` | Relacja wymagająca potwierdzenia | Nie może być podstawą odwrócenia o pewności wyższej niż niska; generuje czynność weryfikacyjną |

**Reguła łańcucha:** teza przeciwnika jest tak mocna, jak jej najsłabsze ogniwo nośne. Odwrócenie obrony jest tak mocne, jak jej własne najsłabsze ogniwo. Obie wartości są zawsze raportowane.

**Reguła kumulacji wnioskowania:** jeżeli między dowodem `Direct` a tezą przeciwnika leżą dwa lub więcej ogniw `Inferred` z rzędu, cały odcinek oznacza się jako **łańcuch wnioskowania** i automatycznie poddaje audytowi w kroku 5.

## 6. Mechanizmy odwrócenia (taksonomia)

Każde ustalenie przypisuje się do jednego mechanizmu głównego i ewentualnie mechanizmów pomocniczych.

| Kod | Mechanizm | Pytanie testowe | Typowy przykład |
|---|---|---|---|
| R1 | Wniosek udający fakt | Czy ogniwo nośne tezy jest `Inferred`, a przeciwnik przedstawia je jako ustalone? | „A wiedział o transakcji" - bez dowodu przekazania A tej wiedzy |
| R2 | Ukryta przesłanka | Czy argument działa tylko przy niewypowiedzianym założeniu, które jest nieudowodnione lub fałszywe? | „Był na spotkaniu, więc znał jego treść" - zakłada obecność przez całe spotkanie |
| R3 | Odwrócona reguła doświadczenia | Czy reguła doświadczenia życiowego użyta przez przeciwnika, zastosowana konsekwentnie, prowadzi do wniosku obrony - albo czy istnieje równie uprawniona reguła przeciwna? | „Sprawca unika kontaktu z policją" - A sam zgłosił się na przesłuchanie |
| R4 | Argument dowodzi za dużo | Czy przyjęcie rozumowania przeciwnika prowadzi do wniosków, których przeciwnik sam nie przyjmuje (odpowiedzialność osób nieoskarżonych, absurdalne konsekwencje)? | Ta sama przesłanka obciąża pięciu uczestników spotkania, oskarżono jednego |
| R5 | Konkurencyjne wyjaśnienie | Czy te same fakty `Direct` wyjaśnia wersja obrony co najmniej równie dobrze, bez założeń doraźnych? | Przelew jako zwrot pożyczki, a nie zapłata za udział |
| R6 | Fakt przeciwnika jako przesłanka obrony | Czy okoliczność, którą przeciwnik przedstawia jako obciążającą, w rzeczywistości wspiera wersję obrony? | Jawny przelew z rachunku firmowego z tytułem - przeczy ukrywaniu |
| R7 | Teza przeciw tezie | Czy dwa twierdzenia przeciwnika są wzajemnie sprzeczne lub wymagają sprzecznych założeń? | T2: A był organizatorem; T5: A działał na polecenie B |
| R8 | Brakujące ogniwo | Czy w łańcuchu brakuje relacji, która przy prawdziwości tezy musiałaby istnieć w materiale? | Brak jakiegokolwiek kontaktu A-D w kompletnym billingu |
| R9 | Odwrócenie skutku prawnego | Czy przyjęcie faktów w wersji przeciwnika prowadzi do łagodniejszej kwalifikacji, formy zjawiskowej, mniejszej kwoty lub braku znamienia? | Skoro A działał na polecenie B - to co najwyżej pomocnictwo, nie współsprawstwo |
| R10 | Przerzucenie ciężaru | Czy argument przeciwnika w praktyce wymaga od obrony udowodnienia faktu negatywnego lub wypełnia lukę dowodową domniemaniem niekorzystnym? | „Oskarżony nie wyjaśnił, skąd miał środki" jako dowód winy |

R9 stosuje się wyłącznie jako linię ewentualną, jeżeli linia główna obrony zaprzecza faktom - kolejność i sposób prezentacji ustala krok 10.

## 7. Procedura (algorytm)

Kroków nie wolno pomijać. Jeżeli krok jest niewykonalny, powód trafia do pola `weakness`.

### Krok 1. Ekstrakcja twierdzeń przeciwnika

- **Czynność:** z pisma przeciwnika wypisz twierdzenia `T1...Tn` z lokalizacją i dosłownym cytatem. Każde twierdzenie zaklasyfikuj:

| Rodzaj | Opis | Przykład |
|---|---|---|
| `faktyczne` | O zdarzeniu, czasie, miejscu, osobie, kwocie | „A był na spotkaniu 12.03" |
| `wnioskowe` | O wiedzy, zamiarze, roli, celu, związku przyczynowym | „A wiedział o celu transakcji" |
| `ocenne` | O wiarygodności, logice zachowania, typowości | „Wyjaśnienia A są niewiarygodne" |
| `prawne` | O kwalifikacji, formie zjawiskowej, znamionach | „A działał wspólnie i w porozumieniu" |

- **Hierarchia:** oznacz tezę końcową (np. zarzut, żądanie pozwu) i twierdzenia cząstkowe, które ją podtrzymują. Twierdzenie, od którego zależy więcej niż jedno znamię lub przesłanka, oznacz jako **nośne**.
- **Wynik:** lista twierdzeń z rodzajem, poziomem w hierarchii i lokalizacją.

### Krok 2. Rekonstrukcja łańcucha argumentu

- **Czynność:** dla każdego twierdzenia nośnego odtwórz łańcuch od dowodu do tezy w postaci: `dowód → relacja → [reguła wnioskowania] → relacja → ... → teza`.
- Każdą regułę wnioskowania zapisz wprost, także jeśli przeciwnik jej nie wypowiedział. Reguła to zdanie typu „jeżeli X, to zwykle Y" (reguła doświadczenia), „X oznacza Y" (definicja przyjęta przez przeciwnika) albo „X i Y razem dowodzą Z" (kumulacja poszlak).
- **Ukryte przesłanki:** sprawdź, jakie założenie musi być prawdziwe, by przejście między dwoma ogniwami było uprawnione. Każde takie założenie zapisz jako odrębne ogniwo z typem `Unverified` albo `Inferred` (chyba że ma źródło - wtedy `Direct`).
- **Wynik:** łańcuch argumentu `A-T4: [E3.P2 Direct] → [spotkanie = uzgodnienie transakcji: Inferred] → [obecność = wiedza o całej treści: ukryta przesłanka, Unverified] → T4`.
- **Reguła:** jeżeli dla twierdzenia nie da się odtworzyć łańcucha (przeciwnik nie wskazał dowodów i nie ma ich w grafie), samo to jest ustaleniem typu R8 lub R10.

### Krok 3. Mapowanie na graf

- **Czynność:** każde ogniwo łańcucha zlokalizuj w grafie sprawy jako obiekt lub relację. Dla każdego ogniwa zapisz typ relacji i źródło.
- Wykryj **węzły skoku** - miejsca, w których łańcuch przechodzi z relacji `Direct` na `Inferred` - oraz **łańcuchy wnioskowania** (dwa lub więcej `Inferred` z rzędu).
- Jeżeli graf nie zawiera ogniwa, którego wymaga łańcuch przeciwnika, oznacz je jako `Missing` w grafie i przejdź do testu oczekiwania w kroku 6.
- **Wynik:** łańcuch z naniesionymi typami relacji, węzłami skoku i najsłabszym ogniwem nośnym.

### Krok 4. Wyszukanie dowodów dla każdego twierdzenia

- **Czynność:** dla każdego ogniwa łańcucha zbierz:
  - dowody powołane przez przeciwnika;
  - dowody zgromadzone w sprawie, a niepowołane przez przeciwnika, które dotyczą tego ogniwa;
  - dowody przeczące ogniwu lub wspierające inne wyjaśnienie.
- **Reguła:** dowód zgromadzony, a niepowołany, który dotyczy ogniwa nośnego, zawsze trafia do analizy, niezależnie od tego, jak wygląda na pierwszy rzut oka.
- **Wynik:** tabela ogniwo × dowody (`za` / `przeciw` / `neutralne`) z typem relacji.

### Krok 5. Audyt wnioskowania

To jest rdzeń skilla. Dla każdego ogniwa `Inferred`, każdej ukrytej przesłanki i każdej reguły doświadczenia w łańcuchu nośnym zadaj pięć pytań:

| Pytanie | Co sprawdza | Mechanizm przy odpowiedzi negatywnej |
|---|---|---|
| A1. Źródło | Z jakich relacji `Direct` wyprowadzono ten wniosek? Czy przeciwnik je wskazał? | R1 |
| A2. Reguła | Jaka reguła łączy przesłankę z wnioskiem? Czy jest powszechna, czy dopasowana do tezy? | R2, R3 |
| A3. Alternatywy | Jakie inne wnioski wynikają z tych samych przesłanek? Czy przeciwnik je wykluczył i czym? | R5 |
| A4. Konsekwencja | Czy ta sama reguła, zastosowana do innych osób lub zdarzeń w sprawie, daje wnioski, których przeciwnik nie przyjmuje? | R4 |
| A5. Kierunek | Czy ta sama reguła, zastosowana do faktów `Direct` korzystnych dla obrony, prowadzi do wniosku przeciwnego? | R3, R6 |

- **Żądanie uzasadnienia:** jeżeli ogniwo nośne jest `Inferred` i A1 lub A3 daje odpowiedź negatywną, skill formułuje w polu `action` **żądanie źródłowego uzasadnienia wnioskowania** - wskazanie, jaki dowód łączy przesłankę z wnioskiem i dlaczego wykluczono alternatywy - w formie dostosowanej do etapu (pytanie do świadka, wniosek, argument w piśmie lub głosie końcowym, zarzut apelacyjny).
- **Wynik:** karta audytu dla każdego ogniwa: odpowiedzi A1-A5, wykryte mechanizmy, ocena, czy ogniwo jest **nośne i nieuzasadnione**.

### Krok 6. Test brakujących ogniw i relacji sprzecznych

- **Brakujące ogniwa (R8):** dla każdego ogniwa `Missing` ustal, czy przy prawdziwości tezy przeciwnika należałoby się go spodziewać w materiale. Wymagane jest wykazanie zakresu: materiał obejmuje okres, osoby i nośnik, w którym ogniwo powinno się znaleźć (np. kompletny billing za cały okres, pełny zapis korespondencji). Bez wykazanego zakresu ogniwo dostaje status `Unverified` i generuje wniosek dowodowy, a nie argument.
- **Relacje sprzeczne (R7):** zestaw twierdzenia przeciwnika między sobą. Dwa twierdzenia są sprzeczne, gdy wymagają wykluczających się faktów lub wykluczających się ról tej samej osoby. Zestaw też każde ogniwo łańcucha z relacjami `Contradictory` w grafie i z wynikami `contradiction-hunt`.
- **Wynik:** lista ogniw brakujących z oceną oczekiwania i lista sprzeczności wewnątrz argumentacji przeciwnika.

### Krok 7. Budowa alternatywnej interpretacji i test pokrycia

- **Czynność:** dla każdej tezy nośnej sformułuj interpretację obrony `Hd` (lub kilka). Następnie przeprowadź test pokrycia: zestaw wszystkie relacje `Direct` dotyczące tej tezy z hipotezą przeciwnika `Hp` i hipotezą obrony `Hd`.

| Ocena relacji wobec hipotezy | Znaczenie |
|---|---|
| `wyjaśnia` | Relacja jest naturalna przy tej hipotezie |
| `neutralna` | Relacja nie różnicuje hipotez |
| `wymaga założenia` | Relacja da się pogodzić z hipotezą tylko przy dodatkowym założeniu bez źródła (założenie doraźne) |
| `sprzeczna` | Relacja wyklucza hipotezę |

- **Reguły:**
  - `Hd` z choćby jedną oceną `sprzeczna` nie może być tezą obrony. Zostaje jako argument pomocniczy z ujawnieniem sprzeczności w polu `weakness` albo zostaje przebudowana.
  - Każde założenie doraźne po stronie `Hd` zapisz w `inferences` i obniż ocenę `M` o 1.
  - Każde założenie doraźne po stronie `Hp` to materiał dla R2 - zapisz je jako ukrytą przesłankę przeciwnika.
- **Sprawdzenie obosieczności:** dla każdego dowodu, na którym opiera się `Hp`, sprawdź, czy nie zawiera on także informacji korzystnej dla `Hd`. Szybki przegląd wykonuje się tutaj; dowody wymagające pełnego rozbioru na zdania przekaż do `evidence-reversal`.
- **Wynik:** macierz pokrycia, liczba założeń doraźnych po obu stronach, interpretacja obrony ze wskazaniem, z których relacji `Direct` jest wyprowadzona.

### Krok 8. Argumentacja obrony

- **Czynność:** dla każdego odwrócenia zapisz argumentację w czterech elementach:
  1. **Ogniwo** - które ogniwo łańcucha przeciwnika jest atakowane i jakiego jest typu.
  2. **Fakty** - relacje `Direct`, na których opiera się odwrócenie (dosłowne cytaty).
  3. **Rozumowanie** - jak z tych faktów wynika osłabienie lub odwrócenie ogniwa (`Inferred`, oznaczone).
  4. **Skutek dla tezy** - co dzieje się z tezą końcową, gdy ogniwo upada: teza upada, zostaje bez wsparcia w danym zakresie, przechodzi w łagodniejszą postać (R9) albo pozostaje, ale z ujawnioną luką.
- **Reguła:** skutek dla tezy ustala się na podstawie łańcucha z kroku 2, a nie intuicyjnie. Jeżeli teza ma inny, niezależny łańcuch wsparcia, odwrócenie jednego łańcucha jej nie obala - trzeba to napisać.

### Krok 9. Najmocniejszy kontrargument

- **Czynność:** dla każdego odwrócenia sformułuj najmocniejszą odpowiedź przeciwnika. Sprawdź w szczególności:
  - czy przeciwnik może zastąpić atakowane ogniwo innym łańcuchem (alternatywna droga do tej samej tezy);
  - czy może uzupełnić materiał tak, by ogniwo `Inferred` stało się `Direct` (nowe przesłuchanie, dokument, opinia);
  - czy może wskazać, że interpretacja obrony wymaga założeń doraźnych;
  - czy sąd może uznać kumulację poszlak za wystarczającą mimo słabości pojedynczego ogniwa;
  - czy odwrócenie nie otwiera tematu niekorzystnego dla obrony.
- **Wynik:** pole `counterattack` oraz odporność `O` w skali 1-5:
  - 5 - przeciwnik nie ma alternatywnego łańcucha ani realnej możliwości uzupełnienia materiału;
  - 4 - możliwa odpowiedź, ale sprzeczna z innym fragmentem materiału;
  - 3 - odpowiedź i odwrócenie równie przekonujące;
  - 2 - przeciwnik ma alternatywny łańcuch lub łatwą drogę uzupełnienia;
  - 1 - odwrócenie neutralizowane jednym zdaniem.

### Krok 10. Ocena wartości procesowej i priorytet

Dla każdego odwrócenia:

- `Z` - zasięg, 1-5: jak wysoko w hierarchii tezy sięga atakowane ogniwo (5 - ogniwo nośne tezy końcowej lub znamienia bez alternatywnego łańcucha; 4 - ogniwo nośne, istnieje słabszy łańcuch alternatywny; 3 - twierdzenie cząstkowe istotne dla kwalifikacji lub wymiaru kary; 2 - twierdzenie ocenne o wiarygodności; 1 - tło);
- `M` - siła mechanizmu, 0-5: na ile odwrócenie zmienia ocenę ogniwa (5 - ogniwo wykluczone przez `Direct`; 4 - ogniwo nośne bez źródła i z niewykluczoną alternatywą; 3 - `Hd` wyjaśnia fakty lepiej niż `Hp`; 2 - `Hd` i `Hp` równie dobre, czyli neutralizacja; 1 - odwrócenie słabe; 0 - brak odwrócenia), pomniejszona o liczbę założeń doraźnych `Hd` (krok 7);
- `O` - odporność (krok 9), 1-5;
- `P` - spójność z linią obrony, 1-5 (5 - pełna spójność; 3 - wymaga linii ewentualnej, np. R9; 1 - sprzeczne z innym stanowiskiem obrony);
- `K` - współczynnik źródła: odwrócenie oparte na `Direct` lub udokumentowanym `Contradictory` = 1,0; `Missing` z wykazanym zakresem = 0,8; jeden krok `Inferred` po stronie obrony = 0,7; `Unverified` = 0,5; dwa i więcej kroków `Inferred` po stronie obrony = 0,3.

**Priorytet = Z × M × O × P × K / 5** (maks. 125).

| Priorytet | Kategoria | Postępowanie |
|---|---|---|
| ≥ 60 | Krytyczny | Oś linii obrony; centralny punkt głosu końcowego lub zarzut apelacyjny |
| 30-59 | Istotny | Element przesłuchania, pisma, głosu końcowego |
| 10-29 | Pomocniczy | Argument w ocenie całokształtu, wymiarze kary lub linii ewentualnej |
| < 10 | Odrzucony | Nie zgłaszać; zachować w notatce roboczej |

**Reguła spójności:** odwrócenie z `P` = 1 nie trafia do rekomendacji, niezależnie od priorytetu, dopóki konflikt z linią obrony nie zostanie rozwiązany albo świadomie przyjęty przez prawnika.

### Krok 11. Rekomendowany manewr i taktyka czasu

Dobierz czynność do mechanizmu i etapu postępowania. Podstawa prawna to kierunek do weryfikacji w aktualnym stanie prawnym i dla właściwej procedury.

| Mechanizm | Typowy manewr | Kierunek podstawy prawnej do weryfikacji (proces karny) |
|---|---|---|
| R1 wniosek udający fakt | Żądanie wskazania dowodu dla ogniwa; pytania zamknięte utrwalające brak wiedzy świadka o ogniwie; argument o niewykazaniu | art. 4, art. 5 § 2, art. 7, art. 410 k.p.k. |
| R2 ukryta przesłanka | Wydobycie przesłanki wprost w piśmie lub głosie końcowym i wykazanie, że nie ma źródła | art. 7, art. 410 k.p.k. |
| R3 odwrócona reguła doświadczenia | Argument z zasad wiedzy i doświadczenia życiowego zastosowanych konsekwentnie | art. 7 k.p.k. |
| R4 argument dowodzi za dużo | Zestawienie konsekwencji rozumowania przeciwnika wobec osób lub zdarzeń, których nie obejmuje teza | art. 7, art. 410 k.p.k. |
| R5 konkurencyjne wyjaśnienie | Prezentacja wersji obrony z macierzą pokrycia; żądanie wykluczenia jej przez oskarżenie | art. 4, art. 5 § 2, art. 7 k.p.k. |
| R6 fakt przeciwnika jako przesłanka obrony | Wskazanie okoliczności korzystnej w tym samym fakcie; utrwalenie jej w przesłuchaniu | art. 4, art. 7 k.p.k. |
| R7 teza przeciw tezie | Wykazanie sprzeczności w piśmie przeciwnika; wniosek o sprecyzowanie; zarzut apelacyjny | art. 7, art. 410, art. 424 § 1, art. 438 pkt 3 k.p.k. |
| R8 brakujące ogniwo | Argument o niewykazaniu; wniosek dowodowy o uzupełnienie materiału, jeżeli brak może być luką w zbieraniu dowodów | art. 167, art. 170, art. 5 § 2 k.p.k. |
| R9 odwrócenie skutku prawnego | Linia ewentualna co do kwalifikacji, formy zjawiskowej, kwoty | przepisy części ogólnej i szczególnej k.k. lub k.k.s. właściwe dla sprawy - do weryfikacji |
| R10 przerzucenie ciężaru | Wskazanie, że ciężar dowodu spoczywa na oskarżycielu, a brak wyjaśnień nie może być dowodem winy | art. 5 § 1 i 2, art. 74 § 1, art. 175 § 1 k.p.k. |

W procesie cywilnym analogiczne kierunki: art. 6 k.c. (ciężar dowodu), art. 231 k.p.c. (domniemania faktyczne), art. 233 § 1 k.p.c. (ocena dowodów) - do weryfikacji.

**Reguła czasu - kiedy ujawnić:**

| Sytuacja | Rekomendacja |
|---|---|
| Odporność `O` ≤ 2 (przeciwnik może uzupełnić materiał) | Nie sygnalizuj odwrócenia przed zamknięciem przewodu; zachowaj na głos końcowy lub apelację |
| Ogniwo `Inferred` opiera się na zeznaniu świadka, który jeszcze nie był przesłuchany przed sądem | Najpierw utrwal w przesłuchaniu, czego świadek nie wie lub nie widział; argument ujawnij dopiero potem |
| Odwrócenie wymaga dowodu, który może zostać utracony | Zabezpiecz dowód natychmiast, nawet kosztem ujawnienia kierunku |
| R9 przy linii zaprzeczającej sprawstwu | Prezentuj jako linię ewentualną, po linii głównej, z wyraźnym zastrzeżeniem |
| R7 (sprzeczność tez przeciwnika) | Ujawnij, gdy przeciwnik nie może już zmienić opisu czynu bez konsekwencji procesowych - do weryfikacji na danym etapie |

### Krok 12. Bramka jakości

Wynik nie zostaje wydany, dopóki każda odpowiedź nie brzmi „tak":

- [ ] Każde twierdzenie nośne ma odtworzony łańcuch z typem każdego ogniwa.
- [ ] Ukryte przesłanki zapisano wprost i oznaczono typem.
- [ ] Każde ogniwo `Inferred` w łańcuchu nośnym przeszło audyt A1-A5.
- [ ] Interpretacja obrony nie jest sprzeczna z żadną relacją `Direct` albo sprzeczność ujawniono w `weakness`.
- [ ] Interpretacja obrony jest oznaczona jako `Inferred` i wskazuje swoje źródła `Direct`.
- [ ] Odwrócenia typu R8 wykazują zakres materiału; w przeciwnym razie mają status `Unverified`.
- [ ] Każde odwrócenie ma steelman w polu `counterattack` i ocenę alternatywnego łańcucha przeciwnika.
- [ ] Sprawdzono spójność z linią obrony i z wynikami `evidence-attack`.
- [ ] Podstawy prawne oznaczono jako do weryfikacji; brak wymyślonych sygnatur.

## 8. Kontrakt wyjściowy

Jedno ustalenie = jedno odwrócenie jednego ogniwa (lub jednej pary sprzecznych twierdzeń) w łańcuchu jednej tezy. Ustalenia sortowane malejąco według priorytetu.

### 8.1. Pola obowiązkowe

| Pole | Wymaganie w tym skillu |
|---|---|
| `maneuver` | `argument-reversal/<kod mechanizmu>`, np. `argument-reversal/R1-wniosek-udajacy-fakt` |
| `target` | Twierdzenie przeciwnika (id, cytat, lokalizacja, rodzaj, poziom w hierarchii) i atakowane ogniwo łańcucha |
| `thesis` | Jedno zdanie: dlaczego ogniwo nie wytrzymuje i co z tego wynika dla tezy przeciwnika |
| `evidence_for` | Relacje `Direct` i inne dowody wspierające odwrócenie - każde z typem relacji |
| `evidence_against` | Dowody wspierające ogniwo przeciwnika lub jego alternatywny łańcuch |
| `sources` | Dokumenty, lokalizacje, cytaty dosłowne - także fragment pisma przeciwnika z atakowanym twierdzeniem |
| `inferences` | Interpretacja obrony, rozumowanie z kroku 8, założenia doraźne - każde osobno, oznaczone `Inferred`, z wskazaniem, z czego wyprowadzone |
| `counterattack` | Najmocniejsza odpowiedź przeciwnika, alternatywny łańcuch, możliwość uzupełnienia materiału |
| `weakness` | Słabość odwrócenia: założenia doraźne `Hd`, konflikt z linią obrony, zależność od `Unverified`, ryzyko otwarcia tematu |
| `legal_basis` | Kierunek podstawy prawnej z adnotacją „do weryfikacji" |
| `action` | Konkretna czynność (w tym żądanie źródłowego uzasadnienia wnioskowania), moment i forma |
| `confidence` | `wysoka` / `średnia` / `niska` - według pkt 8.3 |

### 8.2. Pola dodatkowe tego skilla

| Pole | Opis |
|---|---|
| `claim` | Twierdzenie przeciwnika: id, cytat, rodzaj (`faktyczne` / `wnioskowe` / `ocenne` / `prawne`), czy nośne |
| `argument_chain` | Odtworzony łańcuch: ogniwa z typem relacji i źródłem, reguły wnioskowania, ukryte przesłanki |
| `weakest_link` | Id ogniwa, typ, powód |
| `inference_audit` | Odpowiedzi A1-A5 dla atakowanego ogniwa |
| `alternative_interpretation` | `Hd` z listą relacji `Direct`, z których jest wyprowadzona |
| `coverage_test` | Macierz pokrycia `Hp` / `Hd`, liczba założeń doraźnych po obu stronach |
| `reversal_mechanism` | Kod R1-R10 (główny i pomocnicze) |
| `effect` | `obalenie` / `brak wsparcia` / `neutralizacja` / `kwalifikacja łagodniejsza` / `luka ujawniona` |
| `scores` | `Z`, `M`, `O`, `P`, `K`, priorytet, kategoria |
| `handoff` | Skill, do którego warto przekazać ustalenie, lub `brak` |

### 8.3. Poziom pewności

| Poziom | Warunek |
|---|---|
| `wysoka` | Atakowane ogniwo jest nośne i `Inferred` bez źródła lub wykluczone przez `Direct`; `Hd` bez ocen `sprzeczna` i bez założeń doraźnych; `O` ≥ 4 |
| `średnia` | Odwrócenie oparte na `Direct` z jednostopniową interpretacją, albo `Missing` z wykazanym zakresem; lub `O` = 3; lub przeciwnik ma słabszy alternatywny łańcuch |
| `niska` | Odwrócenie oparte na `Unverified` lub wielostopniowym `Inferred` po stronie obrony; `Hd` wymaga założeń doraźnych; `O` ≤ 2 |

### 8.4. Szablon (JSON)

```json
{
  "maneuver": "argument-reversal/R1-wniosek-udajacy-fakt",
  "target": {
    "claim_id": "T4",
    "claim_quote": "",
    "location": "akt oskarżenia, s. 7",
    "claim_kind": "wnioskowe",
    "load_bearing": true,
    "attacked_link": "L3"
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
  "claim": { "id": "T4", "quote": "", "kind": "wnioskowe", "load_bearing": true },
  "argument_chain": [
    { "id": "L1", "content": "", "relation_type": "Direct", "source": "" },
    { "id": "L2", "content": "", "relation_type": "Inferred", "rule": "" },
    { "id": "L3", "content": "", "relation_type": "Unverified", "hidden_premise": true }
  ],
  "weakest_link": { "id": "L3", "type": "Unverified", "reason": "" },
  "inference_audit": { "A1": "", "A2": "", "A3": "", "A4": "", "A5": "" },
  "alternative_interpretation": { "Hd": "", "derived_from": [""] },
  "coverage_test": {
    "facts": [ { "fact": "", "Hp": "wyjaśnia", "Hd": "wyjaśnia" } ],
    "ad_hoc_Hp": 0,
    "ad_hoc_Hd": 0
  },
  "reversal_mechanism": { "primary": "R1", "secondary": ["R2"] },
  "effect": "brak wsparcia",
  "scores": { "Z": 0, "M": 0, "O": 0, "P": 0, "K": 0, "priority": 0, "category": "" },
  "handoff": "brak"
}
```

### 8.5. Raport dla prawnika

Po liście ustaleń w formacie kontraktu skill wydaje raport w układzie:

1. **Twierdzenie przeciwnika** - teza końcowa i twierdzenia nośne, z cytatami i lokalizacją.
2. **Dowody źródłowe** - dla każdego twierdzenia nośnego: łańcuch z typem ogniw, węzły skoku, najsłabsze ogniwo.
3. **Znaleziona alternatywna interpretacja** - `Hd` z macierzą pokrycia i listą założeń doraźnych po obu stronach.
4. **Argumentacja obrony** - po jednym akapicie na odwrócenie Krytyczne i Istotne: ogniwo, fakty, rozumowanie, skutek dla tezy.
5. **Możliwy kontrargument** - najmocniejsza odpowiedź przeciwnika i jego alternatywne łańcuchy.
6. **Ocena siły argumentu** - tabela odwróceń z `Z`, `M`, `O`, `P`, `K`, priorytetem i pewnością.
7. **Rekomendowany manewr** - czynność, moment, forma; osobno żądania źródłowego uzasadnienia wnioskowania.
8. **Linia ewentualna** - odwrócenia R9 z zaleceniem kolejności prezentacji.
9. **Do weryfikacji i przekazania** - ustalenia `Unverified`, co trafia do `evidence-attack`, `evidence-reversal`, `mens-rea-attack`, `contradiction-hunt`.

## 9. Przykład (ilustracyjny, dane fikcyjne)

**Graf sprawy (fragment):**
- `R1`: A uczestniczył w spotkaniu z B, 12.03 - `Direct` (zeznanie C, t. II, k. 214).
- `R2`: B przekazał informację o transakcji D, 13.03 - `Direct` (wiadomości B-D, t. III, k. 102).
- `R3`: D przeprowadził transakcję, 14.03 - `Direct` (wyciąg bankowy, t. III, k. 140).
- `R4`: A wiedział o transakcji - `Inferred` (wniosek oskarżenia).
- `R5`: A wyszedł ze spotkania przed rozmową o pieniądzach - `Direct` (zeznanie C, t. II, k. 215).
- `R6`: kontakt A-D w okresie 01.03-31.03 - `Missing` (kompletny billing A, t. III, k. 60-75).

**Twierdzenie przeciwnika `T4`** (akt oskarżenia, s. 7): „A, uczestnicząc w spotkaniu 12.03, uzgodnił z B przeprowadzenie transakcji i działał ze świadomością jej celu." Rodzaj: `wnioskowe`, nośne dla znamienia umyślności.

**Krok 2 - łańcuch:**
- `L1` [R1, `Direct`] A był na spotkaniu z B →
- `L2` [reguła: „na spotkaniu uzgodniono transakcję", `Inferred` - brak źródła treści rozmowy dotyczącej transakcji z udziałem A] →
- `L3` [ukryta przesłanka: „A był obecny przez całe spotkanie i słyszał uzgodnienia", `Unverified`] →
- `L4` [R4, `Inferred`] A wiedział o transakcji → `T4`.

**Krok 3:** węzeł skoku między `L1` a `L2`; `L2`-`L4` to łańcuch wnioskowania (trzy ogniwa bez źródła z rzędu). Najsłabsze ogniwo nośne: `L3`.

**Krok 5 - audyt `L3`:**
- A1: przeciwnik nie wskazał źródła; jedyny świadek spotkania zeznał coś przeciwnego (`R5`).
- A2: reguła „obecny na spotkaniu = zna całą jego treść" jest dopasowana do tezy.
- A3: alternatywa - A był obecny w części dotyczącej innej sprawy - niewykluczona.
- A4: ta sama reguła obciążałaby C, który był obecny przez całe spotkanie i nie jest oskarżony (R4).
- A5: reguła zastosowana do `R5` prowadzi do wniosku o braku wiedzy A.

**Krok 6:** `R6` - billing obejmuje cały okres; przy `Hp` oczekiwany przynajmniej jeden kontakt A z wykonawcą transakcji albo z B po 12.03 w sprawie transakcji. Brak - R8 z wykazanym zakresem.

**Krok 7 - pokrycie:**

| Fakt `Direct` | `Hp` (A wiedział) | `Hd` (A nie wiedział) |
|---|---|---|
| R1 obecność na spotkaniu | wyjaśnia | neutralna |
| R2 B informuje D | neutralna | neutralna |
| R3 transakcja D | neutralna | neutralna |
| R5 wyjście przed rozmową o pieniądzach | wymaga założenia (A dowiedział się inaczej) | wyjaśnia |
| R6 brak kontaktu A-D | wymaga założenia (kontakt innym kanałem) | wyjaśnia |

`Hp` wymaga dwóch założeń doraźnych, `Hd` żadnego.

**Krok 9:** przeciwnik może twierdzić, że B przekazał A wiedzę później, poza spotkaniem. W grafie brak takiej relacji; przeciwnik mógłby wnioskować o ponowne przesłuchanie B. `O` = 4.

**Krok 10:** `Z` = 5 (ogniwo nośne umyślności, brak alternatywnego łańcucha), `M` = 4, `O` = 4, `P` = 5, `K` = 1,0 → 5 × 4 × 4 × 5 × 1,0 / 5 = **80 - Krytyczny**.

**Ustalenie (skrót):**
- `maneuver`: `argument-reversal/R1-wniosek-udajacy-fakt` (pomocnicze: R2, R4, R8).
- `thesis`: Teza o świadomości A opiera się na niewypowiedzianym założeniu, że A był obecny przy uzgodnieniach finansowych, któremu przeczy jedyny świadek spotkania powołany przez oskarżyciela; reguła przyjęta przez oskarżenie, zastosowana konsekwentnie, obciążałaby nieoskarżonego C.
- `counterattack`: B mógł przekazać A informację po spotkaniu; oskarżyciel może wnioskować o ponowne przesłuchanie B.
- `weakness`: C potwierdza wieloletnią znajomość A i B (t. II, k. 216) - przeciwnik wykorzysta ją do uprawdopodobnienia kontaktu poza spotkaniem; brak dowodu, czego dotyczyła część spotkania z udziałem A (`Unverified`).
- `action`: na rozprawie - pytania zamknięte do C o moment wyjścia A i temat rozmowy do tego momentu; w głosie końcowym - żądanie wskazania przez oskarżyciela źródła wiedzy A o transakcji i wykazanie, że łańcuch `L2`-`L4` nie ma oparcia w dowodzie; zestawienie z kompletnym billingiem.
- `legal_basis`: art. 4, art. 5 § 2, art. 7, art. 410 k.p.k. - do weryfikacji; wymaga wyszukania orzecznictwa w zakresie: dowodzenia umyślności na podstawie poszlak i obecności na spotkaniu.
- `handoff`: `mens-rea-attack` (ogniwo `L4`), `evidence-reversal` (pełny rozbiór zeznania C).
- `confidence`: wysoka.

## 10. Błędy zakazane

- Atakowanie „całej argumentacji" bez wskazania konkretnego ogniwa łańcucha i jego typu.
- Odwracanie tezy bez odtworzenia jej łańcucha i bez zapisania ukrytych przesłanek.
- Przedstawianie interpretacji obrony jako faktu albo mieszanie jej z relacjami `Direct`.
- Budowanie alternatywnej interpretacji, która jest sprzeczna z relacją `Direct`, bez ujawnienia tej sprzeczności.
- Traktowanie braku ogniwa (`Missing`) jako dowodu przeciwnego bez wykazania, że materiał obejmuje zakres, w którym ogniwo powinno się znaleźć.
- Ogłaszanie obalenia tezy, gdy przeciwnik ma niezależny alternatywny łańcuch wsparcia.
- Rekomendowanie odwrócenia sprzecznego z linią obrony bez ujawnienia konfliktu.
- Prezentowanie linii ewentualnej (R9) w sposób osłabiający linię główną.
- Podawanie przepisów jako pewnych i tworzenie sygnatur orzeczeń z pamięci.
- Lista odwróceń bez priorytetów, bez kontrargumentu i bez rekomendacji co do momentu ujawnienia.

## 11. Współpraca z innymi skillami

| Skill | Co przekazuje argument-reversal | Co otrzymuje |
|---|---|---|
| `evidence-attack` | Dowody nośne dla ogniw, których odwrócić się nie da (kandydaci do podważenia) | Listę dowodów atakowanych - wejście do oceny spójności `P` |
| `evidence-reversal` | Dowody, na których opiera się `Hp`, do pełnego rozbioru na zdania | Zdania korzystne i odwrócenia na poziomie dowodu - materiał do kroków 4 i 7 |
| `contradiction-hunt` | Ogniwa, których ocena zależy od rozstrzygnięcia sprzeczności | Wersje potwierdzone niezależnie (W-A, W-B) i sprzeczności C11 - wejście do R6 i R7 |
| `mens-rea-attack` | Ogniwa `Inferred` dotyczące wiedzy, zamiaru, świadomości | Ocenę udokumentowania strony podmiotowej - aktualizacja `M` i `O` |
| `missing-evidence` | Ogniwa `Missing` bez wykazanego zakresu materiału | Ocenę kompletności materiału - zmiana statusu R8 z `Unverified` na pełny |
| Skille piszące (głos końcowy, apelacja, pisma) | Ustalenia Krytyczne i Istotne w formacie kontraktu, z regułą czasu i linią ewentualną | Tekst procesowy |

<!-- lexai-skill: wersja=1.0.0; kontrakt=lex-skill-contract-v1 -->
