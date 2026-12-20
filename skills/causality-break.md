# Skill: Przerwanie łańcucha przyczynowego (causality-break)

> **Kiedy używać:** gdy prawnik wskaże w poleceniu manewr „Przerwanie łańcucha przyczynowego” (causality break)

**Opis:** Wykrywa błędy w przypisywaniu przyczynowości - rozkłada twierdzenie „X spowodował Y" na łańcuch przyczynowy w grafie, testuje każde ogniwo (kolejność czasowa, warunek konieczny, mechanizm, przyczyny alternatywne, zdarzenia przerywające, adekwatność, zakres normy, zachowanie alternatywne zgodne z prawem) i wskazuje najsłabsze ogniwo jako cel manewru procesowego. Użyj, gdy użytkownik prosi o „związek przyczynowy", „causality break", „czy to on spowodował szkodę", „przerwanie łańcucha przyczynowego", „inne przyczyny skutku", „biegły przyjął związek przyczynowy", „post hoc", „korelacja a przyczynowość".

## 1. Cel

Znaleźć w argumentacji przeciwnika (lub w uzasadnieniu orzeczenia, opinii biegłego, akcie oskarżenia, pozwie) każde miejsce, w którym przypisanie skutku konkretnej osobie lub zdarzeniu nie wynika z materiału, i wskazać, jak to miejsce zaatakować procesowo.

Skill nie pyta ogólnie „czy jest związek przyczynowy". Działa w czterech ruchach:

1. **Rozkład** - twierdzenie „X spowodował Y" rozbija na łańcuch ogniw: działanie lub zaniechanie → stany pośrednie → skutek.
2. **Typowanie** - każde ogniwo dostaje typ relacji (`Direct`, `Inferred`, `Contradictory`, `Missing`, `Unverified`) i wskazanie źródła.
3. **Testowanie** - każde ogniwo przechodzi przez baterię testów przyczynowości (T1-T12).
4. **Wybór punktu przerwania** - łańcuch jest tak mocny jak najsłabsze ogniwo. Manewr celuje w ogniwo o najwyższym priorytecie przerwania, a nie w cały łańcuch naraz.

Zasada przewodnia: **następstwo w czasie, współwystępowanie i ogólna możliwość nie są przyczynowością**. Przeciwnik musi wykazać, że to konkretne działanie, tym konkretnym mechanizmem, wywołało ten konkretny skutek - i że skutek nie nastąpiłby (lub nastąpiłby inaczej) bez tego działania.

## 2. Kiedy używać, a kiedy nie

**Używaj, gdy:**
- odpowiedzialność zależy od skutku: przestępstwa materialne (np. szkoda, uszczerbek na zdrowiu, śmierć, narażenie), odpowiedzialność odszkodowawcza, kontraktowa, zarządcza, błąd medyczny, wypadek;
- przeciwnik lub biegły przyjmuje związek przyczynowy na podstawie kolejności zdarzeń, statystyki, porównania „przed i po" albo doświadczenia życiowego;
- skutek miał więcej niż jedną możliwą przyczynę (rynek, osoby trzecie, sam poszkodowany, stan wcześniejszy, siła wyższa);
- zarzut dotyczy zaniechania (nie zrobił czegoś, więc nastąpił skutek);
- chodzi o wysokość szkody - część szkody może nie pozostawać w związku z zarzucanym działaniem.

**Nie używaj samodzielnie, gdy:**
- problemem jest wiedza lub zamiar sprawcy, a nie przyczynowość - przekaż do `mens-rea-attack`;
- dwa źródła opisują ten sam fakt inaczej - przekaż do `contradiction-hunt`;
- dowód, na którym stoi ogniwo, jest wadliwy formalnie lub co do pochodzenia - przekaż do `evidence-attack` lub `source-reliability`;
- brakuje dowodu, który powinien istnieć - przekaż do `missing-evidence`;
- dowód przeciwnika po innej interpretacji wspiera obronę - przekaż do `evidence-reversal` / `argument-reversal`.

## 3. Wejście

| Wejście | Wymagane | Opis |
|---|---|---|
| Twierdzenie przyczynowe przeciwnika | Tak | Dosłowny fragment aktu oskarżenia, pozwu, uzasadnienia lub opinii, w którym przypisano skutek - z lokalizacją |
| Opis skutku | Tak | Co dokładnie się stało, kiedy, w jakim rozmiarze (kwota, uszczerbek, rodzaj szkody) |
| Materiał źródłowy | Tak | Dokumenty, zeznania, opinie biegłych, dane - z lokalizacją (tom, karta, strona, plik, znacznik czasu) |
| Graf sprawy | Zalecane | Obiekty i relacje z typem i źródłem |
| Oś czasu sprawy | Zalecane | Daty działań, decyzji, zdarzeń zewnętrznych, wystąpienia skutku |
| Norma, której naruszenie zarzucono | Zalecane | Przepis, regulamin, procedura, standard zawodowy, umowa |
| Strona, którą reprezentujemy | Tak | Bez tego nie da się ocenić kierunku |
| Rodzaj postępowania | Tak | Karne / karnoskarbowe / cywilne - wpływa na standard dowodu i podstawy prawne |

Jeżeli brakuje grafu, skill buduje graf przyczynowy roboczy (krok 2) i oznacza wszystkie relacje jako zbudowane przez skill.

## 4. Zasady nadrzędne

1. **Każde ogniwo osobno.** Nie wolno oceniać łańcucha jako całości. Twierdzenie „A spowodował szkodę" zawsze składa się z kilku ogniw, a przeciwnik zwykle udokumentował tylko część z nich.
2. **Najsłabsze ogniwo decyduje.** Siła łańcucha = siła najsłabszego ogniwa. Jedno ogniwo `Missing` lub niedowiedzione `Inferred` przerywa cały łańcuch, choćby pozostałe były `Direct`.
3. **Kolejność czasowa jest warunkiem koniecznym, nie wystarczającym.** Ustalenie, że przyczyna poprzedza skutek, otwiera analizę - nie zamyka jej.
4. **Ogólna przyczynowość ≠ przyczynowość jednostkowa.** To, że działanie danego typu może wywołać taki skutek (statystyka, literatura, doświadczenie), nie dowodzi, że wywołało go w tej sprawie.
5. **Wniosek biegłego to nie fakt.** Stwierdzenie biegłego o związku przyczynowym jest `Inferred`, dopóki nie wskaże on danych wyjściowych, metody i wykluczenia przyczyn alternatywnych. Skill śledzi każde ogniwo opinii do danych.
6. **Alternatywna przyczyna obrony też musi przejść testy.** Skill nie podstawia jednej nieudowodnionej przyczyny w miejsce drugiej. Wskazanie przyczyny alternatywnej wymaga takiej samej analizy ogniw jak teza przeciwnika (tryb obronny, krok 11).
7. **Faktyczne i normatywne osobno.** Skill rozdziela przyczynowość faktyczną (czy działanie było warunkiem skutku) od przypisania normatywnego (czy skutek można sprawcy przypisać: adekwatność, zakres normy, ryzyko). Przerwanie może nastąpić na każdym z tych poziomów i każde wymaga innej argumentacji.
8. **Podstawa prawna do weryfikacji.** Przepisy są kierunkiem, nie pewnikiem. Skill nie tworzy sygnatur orzeczeń z pamięci; pisze „wymaga wyszukania orzecznictwa w zakresie: ...".

## 5. Klasyfikacja relacji

| Typ | Znaczenie | Rola w analizie przyczynowości |
|---|---|---|
| `Direct` | Relacja bezpośrednio potwierdzona źródłem | Ogniwo udokumentowane: źródło wprost opisuje, że zdarzenie A wywołało stan B (np. protokół awarii, zapis systemowy, dokument transakcji) |
| `Inferred` | Relacja wywnioskowana przez przeciwnika, biegłego lub system | Ogniwo oparte na wnioskowaniu. Wymaga wskazania przesłanek i reguły wnioskowania; bez nich jest celem ataku typu „żądanie uzasadnienia" |
| `Contradictory` | Relacje wzajemnie sprzeczne | Ogniwo, któremu przeczy inny materiał (np. inna przyczyna udokumentowana w tym samym czasie) |
| `Missing` | Oczekiwana relacja nieznaleziona | Brak ogniwa między dwoma udokumentowanymi zdarzeniami - luka w łańcuchu („skok" od działania do skutku) |
| `Unverified` | Relacja wymagająca potwierdzenia | Ogniwo wskazane przez źródło, które samo wymaga weryfikacji (np. relacja pochodna, nieuwierzytelniony dokument) |

**Dodatkowe atrybuty każdego ogniwa (krawędzi przyczynowej):**

| Atrybut | Wartości |
|---|---|
| `level` | `faktyczny` (warunek) / `normatywny` (przypisanie) |
| `mechanism` | `udokumentowany` / `opisany bez dowodu` / `brak` |
| `temporal_order` | `potwierdzona` / `deklarowana` / `niepewna` / `odwrócona` |
| `counterfactual` | `zbadany` / `założony` / `nie badany` |
| `alternatives_excluded` | `tak, z uzasadnieniem` / `częściowo` / `nie` |

**Reguła siły łańcucha:** łańcuch ma typ najsłabszego ogniwa. Jeżeli choć jedno ogniwo jest `Inferred`, cały łańcuch jest co najwyżej `Inferred` i nie wolno go przedstawiać jako ustalenia faktycznego.

## 6. Taksonomia błędów przyczynowości

| Kod | Błąd | Test wykrywający | Przykład |
|---|---|---|---|
| B1 | Post hoc (następstwo uznane za przyczynowość) | Czy jedynym argumentem za związkiem jest to, że skutek nastąpił po działaniu? | „Po decyzji zarządu spółka poniosła stratę, więc decyzja spowodowała stratę" |
| B2 | Korelacja jako przyczynowość | Czy związek opiera się na współwystępowaniu lub statystyce bez mechanizmu? | „W okresach, gdy A był kierownikiem, liczba wypadków była wyższa" |
| B3 | Wspólna przyczyna (czynnik zakłócający) | Czy istnieje trzeci czynnik, który wywołał zarówno rzekomą przyczynę, jak i skutek? | Kryzys rynkowy wywołał i decyzję o sprzedaży, i stratę |
| B4 | Odwrócona przyczynowość | Czy to rzekomy skutek nie wywołał rzekomej przyczyny? | Pogarszający się stan pacjenta wywołał zmianę leczenia, a nie odwrotnie |
| B5 | Brak warunku koniecznego (test conditio sine qua non) | Czy po wyeliminowaniu działania skutek i tak by nastąpił, w tym samym czasie i rozmiarze? | Szkoda nastąpiłaby również przy decyzji alternatywnej |
| B6 | Przerwanie łańcucha (zdarzenie interweniujące) | Czy między działaniem a skutkiem wystąpiło samodzielne zdarzenie: działanie osoby trzeciej, samego poszkodowanego, siła wyższa? | Kontrahent zbankrutował z przyczyn niezwiązanych z umową |
| B7 | Luka w mechanizmie (brakujące ogniwo) | Czy między dwoma udokumentowanymi zdarzeniami brakuje opisu, jak jedno wywołało drugie? | Udokumentowano decyzję i szkodę, nie udokumentowano drogi od jednej do drugiej |
| B8 | Przyczyna jedyna z wielu (nadmierna atrybucja) | Czy przeciwnik przypisał cały skutek jednej przyczynie, choć współdziałało kilka? Jaki jest udział każdej? | Całą szkodę przypisano A, choć część wynikała z decyzji rady nadzorczej |
| B9 | Skutek nietypowy (brak adekwatności) | Czy skutek jest normalnym, typowym następstwem działania, czy wynikiem niezwykłego zbiegu okoliczności? | Drobne naruszenie procedury i skutek możliwy tylko przy splocie zdarzeń wyjątkowych |
| B10 | Skutek poza zakresem normy (brak realizacji ryzyka) | Czy naruszona norma miała chronić właśnie przed tym skutkiem? Czy skutek jest realizacją ryzyka, które norma ograniczała? | Naruszenie przepisu o dokumentacji uznane za przyczynę szkody majątkowej |
| B11 | Zachowanie alternatywne zgodne z prawem | Czy skutek nastąpiłby również wtedy, gdyby sprawca zachował się prawidłowo? Czy prawidłowe zachowanie istotnie zmniejszyłoby ryzyko? | Pełna procedura weryfikacji kontrahenta nie ujawniłaby zagrożenia |
| B12 | Przyczynowość zaniechania bez obowiązku lub bez wykonalności | Czy przy zaniechaniu wykazano: obowiązek działania, możliwość działania i to, że działanie z wysokim prawdopodobieństwem zapobiegłoby skutkowi? | „Nie zareagował", ale nie wiedział, nie miał kompetencji albo reakcja nic by nie zmieniła |
| B13 | Skok od ogólnego do jednostkowego | Czy z tego, że takie działanie *może* wywołać taki skutek, wywiedziono, że *wywołało* go w tej sprawie? | Opinia: „takie zaniedbanie typowo prowadzi do szkody" bez analizy tego zdarzenia |
| B14 | Błąd w rozmiarze skutku | Czy cały przypisany skutek (kwota, rozmiar uszczerbku) pozostaje w związku z działaniem, czy tylko część? | Szkoda liczona od całej transakcji zamiast od różnicy względem ceny rynkowej |

B1-B4 i B13 to błędy wnioskowania (atakują ogniwa `Inferred`). B5-B8 to błędy przyczynowości faktycznej. B9-B11 to błędy przypisania normatywnego. B12 dotyczy zaniechań. B14 dotyczy rozmiaru skutku i może współwystępować z każdym innym.

## 7. Procedura (algorytm)

Kroków nie wolno pomijać. Jeżeli krok jest niewykonalny, powód trafia do pola `weakness`.

### Krok 1. Wyodrębnienie twierdzeń przyczynowych

- **Czynność:** z pism przeciwnika, opinii biegłych i uzasadnień wypisz każde twierdzenie przypisujące skutek: `T1...Tn`. Szukaj sformułowań jawnych („spowodował", „doprowadził do", „w wyniku", „skutkiem czego", „wyrządził") i ukrytych („po czym", „wobec czego", „co przełożyło się na", „następnie").
- Dla każdego twierdzenia zapisz:

| Pole | Treść |
|---|---|
| `id` | np. `T2` |
| `cause` | działanie lub zaniechanie, z podmiotem i datą |
| `effect` | skutek, z rozmiarem i datą |
| `quote` | dosłowny fragment z lokalizacją |
| `author` | kto formułuje (prokurator, powód, biegły, sąd) |
| `relevance` | znamię czynu / przesłanka odpowiedzialności / rozmiar szkody / tło |

- **Reguła:** sformułowania ukryte („po czym", „następnie") są najczęstszym miejscem błędu B1, bo przenoszą kolejność czasową w miejsce przyczynowości bez wypowiedzenia tego wprost. Każde takie miejsce oznacz.

### Krok 2. Rozkład na łańcuch i mapowanie na graf

- **Czynność:** dla każdego `T` zbuduj łańcuch przyczynowy `L` z węzłów (zdarzenia, stany, decyzje) i krawędzi (ogniwa `E1...En`):
  `działanie/zaniechanie → stan pośredni 1 → stan pośredni 2 → ... → skutek`.
- Uzupełnij węzły pośrednie, które przeciwnik pominął, ale które logicznie muszą istnieć, aby łańcuch działał (np. między „podpisanie umowy" a „szkoda" muszą istnieć: wykonanie umowy, przepływ środków, brak zwrotu, utrata możliwości odzyskania).
- Każdemu ogniwu nadaj typ relacji (pkt 5) i atrybuty (`level`, `mechanism`, `temporal_order`, `counterfactual`, `alternatives_excluded`) oraz wskaż źródło.
- **Reguła:** ogniwo, które przeciwnik pominął, a które musi istnieć, dostaje typ `Missing`, chyba że materiał je potwierdza - wtedy dostaje typ zgodny ze źródłem i trafia do `inferences` jako uzupełnienie dokonane przez skill.
- **Wynik:** graf przyczynowy z oznaczonymi ogniwami.

### Krok 3. Weryfikacja osi czasu (T1)

- **Czynność:** dla każdego ogniwa sprawdź, czy przyczyna poprzedza skutek - na podstawie źródeł, nie deklaracji. Ujednolić strefy czasowe, daty księgowania i daty zdarzenia, daty decyzji i daty jej wykonania.
- Sprawdź, czy skutek (lub jego zalążek) nie istniał już przed działaniem: wcześniejsze straty, stan chorobowy, trend spadkowy, wcześniejsze naruszenia.
- **Wynik:** `temporal_order` dla każdego ogniwa. `odwrócona` → kandydat B4. Skutek istniejący przed działaniem → kandydat B5 lub B14.

### Krok 4. Test warunku koniecznego (T2) - kontrfakt

- **Czynność:** dla każdego ogniwa faktycznego sformułuj kontrfakt: „gdyby nie było przyczyny, czy skutek by nastąpił?". Ustal, czym zastąpić wyeliminowane działanie - **realistycznym zachowaniem alternatywnym**, a nie próżnią.
- Sprawdź, czy przeciwnik lub biegły w ogóle zbadał kontrfakt, czy go założył.
- **Wynik:** `counterfactual` = `zbadany` / `założony` / `nie badany`. Kontrfakt niezbadany przy ogniwie nośnym → kandydat B5.
- **Reguła:** w przyczynowości wielokrotnej (kilka przyczyn, z których każda wystarczyłaby samodzielnie) test eliminacji daje fałszywy wynik negatywny. Zapisz taką sytuację w `inferences` i przejdź do kroku 6 - nie ogłaszaj przerwania łańcucha na podstawie samego T2.

### Krok 5. Test mechanizmu (T3)

- **Czynność:** dla każdego ogniwa ustal, czy materiał opisuje, **jak** przyczyna wywołała skutek - konkretną drogę (przepływ pieniędzy, przebieg fizyczny, proces decyzyjny, przebieg chorobowy).
- Rozróżnij:
  - mechanizm udokumentowany (źródło opisuje go dla tego zdarzenia);
  - mechanizm ogólny (opis, jak to „zwykle" działa) - kandydat B13;
  - brak mechanizmu, jest tylko zestawienie dwóch zdarzeń - kandydat B1, B2 lub B7.
- **Wynik:** atrybut `mechanism` dla każdego ogniwa.

### Krok 6. Przegląd przyczyn alternatywnych i czynników zakłócających (T4, T5)

- **Czynność:** dla skutku i dla każdego stanu pośredniego sporządź listę wszystkich przyczyn, które mogły go wywołać. Korzystaj z listy kontrolnej:
  - osoby trzecie (kontrahenci, współpracownicy, organy, inni członkowie zarządu);
  - sam poszkodowany (jego decyzje, zaniechania, przyczynienie się);
  - otoczenie (rynek, kursy, ceny, regulacje, sytuacja branży, pandemia, pogoda);
  - stan wcześniejszy (choroba, zadłużenie, wady techniczne, zaległości);
  - przypadek i siła wyższa;
  - wspólna przyczyna (czynnik, który wywołał zarówno rzekomą przyczynę, jak i skutek) - kandydat B3.
- Dla każdej alternatywy ustal typ relacji w materiale (`Direct` / `Inferred` / `Unverified` / `Missing`) i sprawdź, czy przeciwnik ją rozważył i z jakim uzasadnieniem wykluczył.
- **Wynik:** atrybut `alternatives_excluded`; lista alternatyw z oceną. Alternatywa udokumentowana i nierozważona przez przeciwnika → kandydat B8 lub B3. Alternatywa samodzielna, zachodząca między działaniem a skutkiem → kandydat B6.

### Krok 7. Test zdarzenia interweniującego (T6)

- **Czynność:** dla każdego zdarzenia, które wystąpiło między działaniem a skutkiem, ustal:
  - czy było samodzielne (wywołane niezależnie od działania), czy zależne (samo było skutkiem działania);
  - czy było przewidywalne w chwili działania;
  - czy było świadomą, swobodną decyzją innej osoby;
  - czy samo wystarczało do wywołania skutku.
- **Wynik:** zdarzenie samodzielne, nieprzewidywalne lub będące swobodną decyzją innej osoby, wystarczające do wywołania skutku → B6 z wysoką siłą. Zdarzenie zależne lub przewidywalne → zapisz w `counterattack` jako argument przeciwnika przeciwko przerwaniu.

### Krok 8. Przypisanie normatywne (T7-T9)

Krok wykonuje się nawet wtedy, gdy przyczynowość faktyczna wydaje się wykazana.

- **T7 - adekwatność:** czy skutek jest normalnym, typowym następstwem takiego działania w danych okolicznościach, czy wynikiem nietypowego splotu zdarzeń? → kandydat B9.
- **T8 - zakres normy i realizacja ryzyka:** wskaż normę, której naruszenie zarzucono. Ustal jej cel ochronny. Sprawdź, czy skutek jest realizacją właśnie tego ryzyka, które norma miała ograniczać, czy innego. → kandydat B10.
- **T9 - zachowanie alternatywne zgodne z prawem:** opisz, jak wyglądałoby prawidłowe zachowanie (zgodne z naruszoną normą), i sprawdź, czy skutek by nie nastąpił albo czy ryzyko jego wystąpienia byłoby istotnie mniejsze. Jeżeli materiał nie pozwala tego ustalić, zapisz to jako lukę dowodową przeciwnika. → kandydat B11.
- **Reguła:** T7-T9 są kategoriami prawnymi. Każdy wniosek z tych testów trafia do `inferences` z oznaczeniem `Inferred` i do `legal_basis` jako kierunek do weryfikacji w orzecznictwie i doktrynie właściwej gałęzi prawa.

### Krok 9. Zaniechania (T10) - tylko gdy przyczyną jest zaniechanie

- **Czynność:** rozłóż twierdzenie na cztery przesłanki i każdą sprawdź osobno:
  1. **Obowiązek** - skąd wynikał obowiązek działania (przepis, umowa, funkcja, wcześniejsze działanie)? Źródło i typ relacji.
  2. **Wiedza o sytuacji** - czy podmiot wiedział lub mógł wiedzieć, że trzeba działać? (przekazanie do `mens-rea-attack`, jeżeli dotyczy umyślności)
  3. **Możliwość działania** - czy miał kompetencje, środki, czas?
  4. **Skuteczność hipotetyczna** - czy działanie, którego zaniechano, z wysokim prawdopodobieństwem zapobiegłoby skutkowi?
- **Wynik:** każda przesłanka `Missing` lub `Inferred` bez uzasadnienia → B12.

### Krok 10. Rozmiar skutku (T11)

- **Czynność:** rozłóż skutek na składniki (np. szkoda: strata rzeczywista, utracone korzyści, odsetki, koszty; uszczerbek: elementy obrażeń, następstwa długotrwałe). Dla każdego składnika ustal, czy łańcuch przyczynowy do niego prowadzi.
- Sprawdź metodę ustalenia rozmiaru: punkt odniesienia (cena rynkowa, wartość godziwa, stan sprzed zdarzenia), okres, uwzględnienie korzyści uzyskanych dzięki temu samemu zdarzeniu, uwzględnienie przyczyn alternatywnych z kroku 6.
- **Wynik:** składniki skutku bez związku z działaniem → B14. Jeżeli rozmiar skutku decyduje o kwalifikacji prawnej (np. próg kwotowy), oznacz ustalenie jako istotność 5.

### Krok 11. Tryb obronny - test własnej narracji przyczynowej

- **Czynność:** jeżeli obrona wskazuje przyczynę alternatywną albo własny przebieg zdarzeń, przepuść go przez kroki 2-10 dokładnie tak samo jak tezę przeciwnika.
- Dla każdej słabości własnej narracji przygotuj:
  - ocenę, czy przeciwnik może ją wykorzystać;
  - rekomendację: wzmocnić dowodem, ograniczyć tezę (np. z „przyczyną była X" do „nie wykluczono X"), zrezygnować.
- **Reguła taktyczna:** w procesie karnym obrona nie musi udowodnić alternatywnej przyczyny - wystarczy wykazać, że nie została wykluczona. Jeżeli własna alternatywa jest słaba, rekomenduj tezę słabszą („łańcuch oskarżenia ma lukę"), a nie mocniejszą („to X spowodował skutek"), bo przegrana teza mocna osłabia tezę słabą.
- **Wynik:** osobna sekcja raportu z kierunkiem P6.

### Krok 12. Wybór punktu przerwania i kierunku

- **Czynność:** dla każdego łańcucha wskaż ogniwa przerwane lub słabe i wybierz punkt przerwania - jedno ogniwo główne (może być jedno pomocnicze).
- Kierunek eksploatacji:

| Kod | Kierunek | Kiedy |
|---|---|---|
| P1 | Żądanie uzasadnienia wnioskowania | Ogniwo `Inferred` bez przesłanek lub reguły (B1, B2, B13); domagamy się wskazania danych i metody |
| P2 | Wykazanie luki w łańcuchu | Ogniwo `Missing` (B7, B12); przeciwnik nie udowodnił elementu, który musi udowodnić |
| P3 | Przyczyna alternatywna lub zakłócająca | B3, B6, B8 - z dowodem alternatywy albo z wykazaniem, że jej nie wykluczono |
| P4 | Przerwanie normatywne | B9, B10, B11 - skutek nie może być przypisany, nawet jeżeli istnieje związek faktyczny |
| P5 | Redukcja rozmiaru skutku | B14 - związek dotyczy tylko części skutku |
| P6 | Obrona własnej narracji | Tryb obronny (krok 11) |

- **Reguła spójności:** P3 i P5 wobec tego samego skutku muszą być zgodne (jeżeli twierdzimy, że całość wywołała alternatywna przyczyna, a jednocześnie spieramy się o wysokość, rozmiar musi być argumentem ewentualnym). Wskaż to w `action`.

### Krok 13. Ocena i priorytet

- `M` - istotność, 1-5: 5 = ogniwo dotyczy skutku będącego znamieniem czynu lub przesłanką odpowiedzialności i łańcuch jest jedynym wykazanym; 4 = znamię lub przesłanka, istnieje inny łańcuch; 3 = rozmiar skutku wpływający na kwalifikację lub wysokość roszczenia; 2 = rozmiar skutku bez wpływu na kwalifikację; 1 = tło.
- `S` - siła przerwania, 1-5: 5 = ogniwo `Missing` lub `Contradictory` przy ogniwie nośnym, albo B6 z udokumentowanym samodzielnym zdarzeniem; 4 = ogniwo `Inferred` bez przesłanek (B1, B2, B13) lub udokumentowana, nierozważona alternatywa (B3, B8); 3 = przerwanie normatywne (B9-B11) z oparciem w materiale; 2 = kontrfakt niezbadany, ale wynik niepewny; 1 = wątpliwość ogólna.
- `E` - odporność na naprawę, 1-5: czy przeciwnik może łatwo uzupełnić ogniwo (dodatkowa opinia, dokument, świadek)? 5 = naprawa niemożliwa (zdarzenie się nie powtórzy, dane nie istnieją); 4 = naprawa wymaga dowodu, którego istnienie jest wątpliwe; 3 = naprawa możliwa, ale kosztowna lub ryzykowna dla przeciwnika; 2 = naprawa prawdopodobna (np. uzupełniająca opinia); 1 = naprawa trywialna.
- `K` - współczynnik źródła ataku: atak oparty na `Direct` = 1,0; na braku (`Missing`) przy ciężarze dowodu po stronie przeciwnika = 1,0; na `Unverified` = 0,5; atak oparty wyłącznie na naszym wnioskowaniu (`Inferred`) = 0,3.

**Priorytet = M × S × E × K** (maks. 125).

| Priorytet | Kategoria | Postępowanie |
|---|---|---|
| ≥ 60 | Krytyczna | Główna oś obrony w zakresie skutku; wniosek dowodowy lub zarzut |
| 30-59 | Istotna | Element przesłuchania biegłego, pisma, głosu końcowego |
| 10-29 | Pomocnicza | Argument wspierający przy ocenie całokształtu |
| < 10 | Odrzucona | Nie zgłaszać; zostaje w notatce roboczej |

### Krok 14. Dobór manewru

Podstawy prawne to kierunek do weryfikacji w aktualnym stanie prawnym i dla właściwej procedury.

| Sytuacja | Typowy manewr | Kierunek podstawy prawnej do weryfikacji (proces karny) |
|---|---|---|
| Opinia biegłego przyjmuje związek bez metody, bez kontrfaktu, bez wykluczenia alternatyw | Pytania do biegłego; wniosek o opinię uzupełniającą lub nowego biegłego (opinia niepełna, niejasna) | art. 193, 200, 201 k.p.k. |
| Udokumentowana przyczyna alternatywna nierozważona | Wniosek dowodowy o dokumenty, dane rynkowe, przesłuchanie osób trzecich | art. 167, 170 k.p.k. |
| Luka w łańcuchu przy ciężarze dowodu po stronie oskarżenia | Argument z niedających się usunąć wątpliwości | art. 5 § 2 k.p.k. |
| Przyjęcie związku przez sąd na podstawie doświadczenia życiowego bez materiału | Zarzut apelacyjny błędu w ustaleniach faktycznych lub obrazy przepisów o ocenie dowodów | art. 7, 410, 424 § 1 pkt 1, 438 pkt 2 i 3 k.p.k. |
| Przerwanie normatywne (zakres normy, zachowanie alternatywne) | Argumentacja o braku obiektywnego przypisania skutku | art. 9 § 2 k.k. (nieumyślność), przepis typizujący skutek - wymaga wyszukania orzecznictwa w zakresie obiektywnego przypisania skutku |
| Zaniechanie bez obowiązku lub skuteczności | Argument o braku podstaw odpowiedzialności za skutek z zaniechania | art. 2 k.k. |
| Rozmiar skutku zawyżony | Kwestionowanie metody wyliczenia; biegły z zakresu wyceny lub rachunkowości | art. 193, 201 k.p.k.; przepis z progiem kwotowym (np. art. 115 § 5-7 k.k.) |

W procesie cywilnym analogiczne kierunki: art. 361 § 1 k.c. (normalne następstwa działania lub zaniechania), art. 362 k.c. (przyczynienie się poszkodowanego), art. 6 k.c. i art. 232 k.p.c. (ciężar dowodu), art. 231 k.p.c. (domniemanie faktyczne - atak na zbyt szerokie wnioskowanie), art. 233 § 1 k.p.c. (ocena dowodów), art. 278 i 286 k.p.c. (opinia biegłego, opinia uzupełniająca) - do weryfikacji.

W sprawach karnoskarbowych: sprawdź, czy skutek (uszczuplenie należności) jest elementem typu, i zastosuj kroki 10 i 14 do wyliczenia uszczuplenia - do weryfikacji w k.k.s.

**Reguły taktyczne:**
- Jeżeli ogniwo jest naprawialne (`E` ≤ 2), nie ujawniaj luki w piśmie na wczesnym etapie - przeciwnik ją uzupełni. Rozważ zachowanie jej na przesłuchanie biegłego na rozprawie, głos końcowy lub apelację i zapisz to w `action`.
- Pytania do biegłego buduj od ogółu do szczegółu: najpierw metoda i dane wyjściowe, potem czy rozważył konkretną alternatywę, na końcu - jaki byłby wynik przy jej uwzględnieniu. Biegły, który nie rozważył alternatywy, nie powinien jej poznać przed pytaniem o metodę.
- Wniosek o nowego biegłego składaj dopiero po utrwaleniu w protokole braków dotychczasowej opinii.

### Krok 15. Bramka jakości

Wynik nie zostaje wydany, dopóki każda odpowiedź nie brzmi „tak":

- [ ] Każde twierdzenie przyczynowe ma dosłowny cytat i lokalizację.
- [ ] Każdy łańcuch rozłożono na ogniwa; każde ogniwo ma typ relacji i źródło.
- [ ] Siłę łańcucha określono według najsłabszego ogniwa.
- [ ] Ogniwa `Inferred` nie zostały przedstawione jako ustalenia faktyczne.
- [ ] Dla każdego ogniwa nośnego wykonano T1-T6; dla skutku wykonano T7-T9.
- [ ] Przy przyczynowości wielokrotnej nie ogłoszono przerwania wyłącznie na podstawie testu eliminacji.
- [ ] Własną przyczynę alternatywną przetestowano tak samo jak tezę przeciwnika (krok 11) albo zapisano w `weakness`, dlaczego nie.
- [ ] Każde ustalenie ma w `counterattack` najmocniejszy sposób naprawy ogniwa przez przeciwnika.
- [ ] Sprawdzono spójność kierunków P3 i P5.
- [ ] Podstawy prawne oznaczono „do weryfikacji"; brak wymyślonych sygnatur.

## 8. Kontrakt wyjściowy

Jedno ustalenie = jeden punkt przerwania (jedno ogniwo lub jedna grupa ogniw wskazująca ten sam błąd) w jednym łańcuchu. Ustalenia sortowane malejąco według priorytetu.

### 8.1. Pola obowiązkowe

| Pole | Wymaganie w tym skillu |
|---|---|
| `maneuver` | `causality-break/<kod błędu>-<kierunek>`, np. `causality-break/B3-P3` |
| `target` | Twierdzenie przyczynowe, łańcuch, ogniwo, autor twierdzenia (prokurator, biegły, sąd) |
| `thesis` | Jedno zdanie: które ogniwo jest przerwane lub niewykazane i co z tego wynika dla przypisania skutku |
| `evidence_for` | Materiał wskazujący na przerwanie: brak źródła ogniwa, przyczyna alternatywna, zdarzenie interweniujące - z typem relacji |
| `evidence_against` | Materiał wspierający ogniwo przeciwnika |
| `sources` | Dokumenty, lokalizacje, dosłowne cytaty |
| `inferences` | Każdy wniosek skilla osobno (uzupełnione węzły, kontrfakty, oceny adekwatności i zakresu normy), z oznaczeniem `Inferred` i wskazaniem, z czego wyprowadzony |
| `counterattack` | Najmocniejszy sposób naprawy ogniwa przez przeciwnika lub argument, że przerwanie nie zachodzi |
| `weakness` | Słabość naszego ataku (np. alternatywa `Unverified`, przyczynowość wielokrotna, ryzyko uzupełniającej opinii) |
| `legal_basis` | Kierunek podstawy prawnej z adnotacją „do weryfikacji" |
| `action` | Konkretna czynność, moment jej podjęcia i forma |
| `confidence` | `wysoka` / `średnia` / `niska` według pkt 8.3 |

### 8.2. Pola dodatkowe tego skilla

| Pole | Opis |
|---|---|
| `causal_claim` | Identyfikator i treść twierdzenia `T` |
| `chain` | Lista węzłów i ogniw łańcucha z typami relacji i atrybutami |
| `break_point` | Identyfikator przerwanego lub najsłabszego ogniwa |
| `error_type` | Kod B1-B14 (może być kilka) |
| `level` | `faktyczny` / `normatywny` |
| `tests` | Wyniki T1-T11 dla ogniwa: `spełniony` / `niespełniony` / `nie badany przez przeciwnika` / `nie dotyczy` |
| `alternatives` | Lista przyczyn alternatywnych z typem relacji i informacją, czy przeciwnik je rozważył |
| `counterfactual` | Opis zachowania alternatywnego i wynik kontrfaktu |
| `effect_split` | Dla B14: składniki skutku z oceną związku |
| `exploitation` | Kierunek P1-P6 |
| `scores` | `M`, `S`, `E`, `K`, priorytet, kategoria |
| `handoff` | `mens-rea-attack`, `contradiction-hunt`, `evidence-attack`, `missing-evidence`, `source-reliability`, `evidence-reversal` lub `brak` |

### 8.3. Poziom pewności

| Poziom | Warunek |
|---|---|
| `wysoka` | Przerwanie oparte na `Direct` lub na udokumentowanym braku (`Missing`) przy ciężarze dowodu po stronie przeciwnika; `E` ≥ 4 |
| `średnia` | Przerwanie oparte na `Direct`, ale `E` = 3, albo przerwanie normatywne z oparciem w materiale |
| `niska` | Przerwanie oparte na `Unverified` lub na wnioskowaniu skilla, `E` ≤ 2, albo przyczynowość wielokrotna |

### 8.4. Szablon (JSON)

```json
{
  "maneuver": "causality-break/B3-P3",
  "target": {
    "causal_claim": "T1: decyzja A o zawarciu umowy spowodowała szkodę spółki",
    "author": "prokurator / biegły",
    "break_point": "E3"
  },
  "thesis": "",
  "evidence_for": [
    { "source": "", "location": "", "quote": "", "relation_type": "Direct" }
  ],
  "evidence_against": [
    { "source": "", "location": "", "quote": "", "relation_type": "Inferred" }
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
  "chain": [
    { "id": "E1", "from": "", "to": "", "relation_type": "Direct", "level": "faktyczny", "mechanism": "udokumentowany", "temporal_order": "potwierdzona", "counterfactual": "nie badany", "alternatives_excluded": "nie", "source": "" }
  ],
  "error_type": ["B3"],
  "level": "faktyczny",
  "tests": { "T1": "", "T2": "", "T3": "", "T4": "", "T5": "", "T6": "", "T7": "", "T8": "", "T9": "", "T10": "nie dotyczy", "T11": "" },
  "alternatives": [
    { "cause": "", "relation_type": "Direct", "considered_by_opponent": false, "source": "" }
  ],
  "counterfactual": { "alternative_conduct": "", "result": "" },
  "effect_split": [
    { "component": "", "amount": "", "linked_to_cause": "tak / nie / częściowo" }
  ],
  "exploitation": "P3",
  "scores": { "M": 0, "S": 0, "E": 0, "K": 0, "priority": 0, "category": "" },
  "handoff": "brak"
}
```

### 8.5. Raport dla prawnika

Po liście ustaleń w formacie kontraktu skill wydaje raport:

1. **Mapa łańcuchów** - każde twierdzenie przyczynowe jako łańcuch ogniw z typami relacji; najsłabsze ogniwo wyróżnione.
2. **Punkty przerwania krytyczne i istotne** - po jednym akapicie: ogniwo, błąd, dowód, możliwa naprawa przez przeciwnika, manewr, moment.
3. **Przyczyny alternatywne** - lista z oceną udokumentowania i informacją, czy przeciwnik je rozważył.
4. **Przypisanie normatywne** - wyniki T7-T9 (adekwatność, zakres normy, zachowanie alternatywne).
5. **Rozmiar skutku** - składniki skutku i część, która nie pozostaje w związku z działaniem.
6. **Pytania do biegłego** - lista w kolejności taktycznej (metoda → dane → alternatywy → wynik przy uwzględnieniu alternatyw).
7. **Tryb obronny** - słabości własnej narracji przyczynowej i plan ich neutralizacji.
8. **Przekazania** - co trafia do innych skilli.

## 9. Przykład (ilustracyjny, dane fikcyjne)

**Sprawa:** zarzut z art. 296 k.k. wobec A, prezesa spółki X. Akt oskarżenia (t. V, k. 4): „Oskarżony, zawierając w dniu 10.02 umowę dostawy z kontrahentem Y bez należytej weryfikacji jego sytuacji finansowej, wyrządził spółce X szkodę majątkową w wielkich rozmiarach w kwocie 2 400 000 zł."

**Źródła:**
- `S1` - umowa z Y z 10.02, przedpłata 2 400 000 zł (t. I, k. 30).
- `S2` - opinia biegłego z zakresu rachunkowości (t. IV, k. 112): „Po zawarciu umowy wynik spółki pogorszył się o 2,4 mln zł. Szkoda jest następstwem decyzji oskarżonego."
- `S3` - raporty finansowe Y za poprzedni rok (t. II, k. 77): dodatnie kapitały własne, brak zaległości w KRZ.
- `S4` - komunikat o upadłości Y z 30.06 (t. II, k. 90): przyczyną utrata głównego odbiorcy po nałożeniu sankcji w maju.
- `S5` - uchwała rady nadzorczej X z 05.02 (t. I, k. 25): zgoda na umowę z Y w kwocie do 2,5 mln zł.
- `S6` - zeznanie syndyka Y (t. III, k. 140): masa upadłości pozwoli na zaspokojenie wierzycieli w ok. 30%.

**Przebieg:**
- Krok 1: `T1` - „wyrządził szkodę"; autor - prokurator, oparcie na `S2`. Biegły używa sformułowania „po zawarciu umowy" - oznaczone jako potencjalny B1.
- Krok 2: łańcuch `L1`: `E1` decyzja A → umowa i przedpłata (`Direct`, S1); `E2` przedpłata → niewykonanie dostawy przez Y (`Direct`, S4); `E3` brak weryfikacji przez A → niewykonanie przez Y (`Inferred`, S2 - bez mechanizmu); `E4` niewykonanie → szkoda 2,4 mln (`Inferred`, S2); węzeł uzupełniony przez skill: „utrata możliwości odzyskania przedpłaty" - `Missing`.
- Krok 3: weryfikacja Y (S3) dotyczy stanu sprzed umowy; przyczyna upadłości (sankcje, maj) nastąpiła po umowie - `temporal_order` dla `E3` niepewna co do znaczenia przyczynowego.
- Krok 4: kontrfakt dla `E3` - gdyby A przeprowadził pełną weryfikację w lutym, uzyskałby dane z S3 (wynik pozytywny). Biegły kontrfaktu nie badał → `counterfactual`: `nie badany`.
- Krok 5: mechanizm `E3` - brak opisu, jak brak weryfikacji wywołał niewykonanie umowy → B7.
- Krok 6: alternatywa - sankcje wobec odbiorcy Y (`Direct`, S4), nierozważona przez biegłego → B3/B8.
- Krok 7: upadłość Y - zdarzenie samodzielne, wywołane czynnikiem zewnętrznym po zawarciu umowy, nieprzewidywalne w lutym → B6.
- Krok 8: T9 - zachowanie alternatywne zgodne z prawem (pełna weryfikacja) nie ujawniłoby zagrożenia (S3) → B11. Dodatkowo zgoda rady nadzorczej (S5) - przekazanie do `mens-rea-attack` (świadomość naruszenia obowiązków).
- Krok 10: szkoda liczona jako cała przedpłata, bez uwzględnienia ok. 30% zaspokojenia z masy upadłości (S6) → B14; po korekcie ok. 1 680 000 zł - wymaga weryfikacji, czy wpływa to na kwalifikację z uwagi na próg „wielkich rozmiarów".
- Krok 12: punkt przerwania główny - `E3` (P3: przyczyna alternatywna i zdarzenie interweniujące, wsparte P4: zachowanie alternatywne); pomocniczy - `E4` (P5: rozmiar skutku, jako argument ewentualny).
- Krok 13 dla `E3`: `M` = 5, `S` = 5 (B6 udokumentowane), `E` = 5 (przyczyny upadłości Y nie da się zmienić), `K` = 1,0 → priorytet 125 → **Krytyczna**.

**Ustalenie (skrót):**
- `thesis`: Biegły przypisał szkodę decyzji A wyłącznie na podstawie następstwa w czasie, nie badając, czy pełna weryfikacja ujawniłaby zagrożenie, i pomijając udokumentowaną przyczynę upadłości Y - sankcje nałożone na jej odbiorcę cztery miesiące po zawarciu umowy.
- `counterattack`: prokurator może twierdzić, że należyta weryfikacja obejmowałaby zabezpieczenie przedpłaty (gwarancję, akredytywę), które ochroniłoby spółkę niezależnie od przyczyny upadłości - czyli że naruszeniem był brak zabezpieczenia, a nie brak weryfikacji. Może też wnioskować o opinię uzupełniającą.
- `weakness`: kontrargument z zabezpieczenia jest poważny - jeżeli standard branżowy wymagał zabezpieczenia przedpłaty, przerwanie normatywne (B11) słabnie, a zostaje tylko spór o mechanizm i rozmiar. Wymaga ustalenia praktyki branżowej (przekazanie do `missing-evidence`).
- `action`: na rozprawie przesłuchanie biegłego w kolejności: (1) jakie dane i jaką metodą ustalił związek; (2) czy analizował sytuację Y na dzień 10.02; (3) czy znał przyczynę upadłości Y; (4) czy szkoda wystąpiłaby przy pełnej weryfikacji; (5) czy uwzględnił zaspokojenie z masy. Po utrwaleniu odpowiedzi - wniosek o opinię uzupełniającą lub nowego biegłego. Komunikat o upadłości (S4) wskazać dopiero przy pytaniu 3.
- `legal_basis`: art. 296 k.k., art. 115 § 7 k.k., art. 193, 201 k.p.k., art. 5 § 2 k.p.k. - do weryfikacji; wymaga wyszukania orzecznictwa w zakresie obiektywnego przypisania skutku i ustalania szkody przy art. 296 k.k.
- `handoff`: `mens-rea-attack` (zgoda rady nadzorczej a świadomość naruszenia), `missing-evidence` (standard zabezpieczania przedpłat w branży).
- `confidence`: wysoka (dla `E3`); średnia (dla `E4`).

## 10. Błędy zakazane

- Ocenianie związku przyczynowego „jako całości" bez rozłożenia na ogniwa.
- Przedstawianie łańcucha z choćby jednym ogniwem `Inferred` jako ustalenia faktycznego.
- Uznawanie kolejności czasowej, współwystępowania lub statystyki za dowód przyczynowości jednostkowej.
- Ogłaszanie przerwania łańcucha wyłącznie na podstawie testu eliminacji przy przyczynowości wielokrotnej.
- Wskazywanie przyczyny alternatywnej bez sprawdzenia jej tymi samymi testami.
- Mieszanie przyczynowości faktycznej z przypisaniem normatywnym w jednym argumencie.
- Pomijanie analizy rozmiaru skutku, gdy decyduje on o kwalifikacji lub wysokości roszczenia.
- Ujawnianie luk naprawialnych na etapie, na którym przeciwnik może je łatwo uzupełnić, bez rozważenia momentu.
- Podawanie przepisów jako pewnych i tworzenie sygnatur orzeczeń z pamięci.

## 11. Współpraca z innymi skillami

| Skill | Co przekazuje causality-break | Co otrzymuje |
|---|---|---|
| `mens-rea-attack` | Przesłanki zaniechania dotyczące wiedzy (krok 9), okoliczności wskazujące na brak świadomości ryzyka | Ocena, czy podmiot wiedział o ryzyku, którego realizację mu przypisano |
| `contradiction-hunt` | Ogniwa `Contradictory` do szczegółowej analizy sprzeczności | Sprzeczności dotyczące kolejności zdarzeń i przyczyn (C2, C5) jako wejście do kroku 3 |
| `evidence-attack` | Ogniwa oparte na dowodach o wątpliwej wartości | Ocena dowodu, na którym stoi ogniwo |
| `source-reliability` | Opinie biegłych i źródła ogniw `Unverified` | Ocena wiarygodności źródła ogniwa |
| `missing-evidence` | Ogniwa `Missing` i niezbadane kontrfakty jako lista dowodów, których brak | Potwierdzenie, czy dowód powinien istnieć i czy go poszukiwano |
| `evidence-reversal` | Dowody przeciwnika wspierające przyczynę alternatywną | Alternatywna interpretacja dowodu |
| `evidence-contamination` | Ogniwa, w których wniosek biegłego mógł być ukształtowany przez tezę oskarżenia | Ocena wpływu kontaminacji na wnioskowanie przyczynowe |
| Skille piszące (głos końcowy, apelacja, pisma) | Ustalenia Krytyczne i Istotne, pytania do biegłego, argument z rozmiaru skutku | Tekst procesowy |

<!-- lexai-skill: wersja=1.0.0; kontrakt=lex-skill-contract-v1 -->
