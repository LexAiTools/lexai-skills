# Skill: Rozbicie narracji (narrative-fracture)

> **Kiedy używać:** gdy prawnik wskaże w poleceniu manewr „Rozbicie narracji” (narrative fracture)

**Opis:** Rozbija spójną narrację oskarżenia (lub pozwu, uzasadnienia wyroku) na pojedyncze ogniwa, sprawdza, które z nich mają oparcie w dowodach, a które trzyma tylko spoiwo narracyjne, wskazuje ogniwa nośne bez pokrycia i buduje narrację alternatywną zgodną z tym samym szkieletem dowodowym. Użyj, gdy użytkownik prosi o "rozbicie narracji", "narrative fracture", "rozłóż akt oskarżenia na elementy", "co w tej historii jest udowodnione, a co dopowiedziane", "gdzie prokurator łata luki", "proces poszlakowy", "czy łańcuch poszlak się trzyma".

## 1. Cel

Pokazać, że spójna i przekonująca opowieść przeciwnika nie jest tym samym co udowodniony ciąg faktów. Skill rozkłada narrację na ogniwa, odkleja od nich spoiwa językowe i logiczne, sprawdza, co zostaje po usunięciu wszystkiego, co nie ma bezpośredniego oparcia w źródle, i wskazuje miejsca, w których narracja pęka.

Skill działa w pięciu ruchach:

1. **Rozbiór** - narracja zostaje rozłożona na ogniwa (tezy elementarne) i spoiwa (to, co łączy ogniwa w opowieść).
2. **Kotwiczenie w dowodach** - każde ogniwo i każde spoiwo dostaje typ relacji i źródło albo status braku.
3. **Szkielet** - z narracji usuwa się wszystko, co nie jest `Direct`; to, co zostaje, to szkielet dowodowy.
4. **Test nośności** - dla każdego ogniwa sprawdza się, czy jego usunięcie lub zastąpienie wersją alternatywną pozbawia oparcia znamię czynu lub przesłankę roszczenia.
5. **Narracja konkurencyjna** - na tym samym szkielecie buduje się co najmniej jedną opowieść alternatywną i porównuje, która potrzebuje mniej spoiw.

Podstawowa teza skilla: **spójność opowieści nie jest dowodem żadnego z jej elementów**. Sąd ocenia dowody, nie płynność narracji. Każde „w związku z tym", „wiedząc, że", „następnie", „w celu" musi mieć własne źródło albo zostać nazwane po imieniu: jako wniosek.

## 2. Kiedy używać, a kiedy nie

**Używaj, gdy:**
- akt oskarżenia, pozew lub uzasadnienie przedstawia zdarzenia jako jedną płynną historię, a dowody są rozproszone;
- sprawa jest poszlakowa lub opiera się na łańcuchu zdarzeń z udziałem kilku osób;
- przeciwnik przypisuje stan wiedzy lub zamiar na podstawie kontekstu, funkcji, relacji lub kolejności zdarzeń;
- przygotowujesz odpowiedź na akt oskarżenia, wniosek dowodowy, głos końcowy, apelację z zarzutem błędu w ustaleniach faktycznych;
- chcesz sprawdzić, czy opis czynu w akcie oskarżenia odpowiada temu, co da się udowodnić;
- chcesz przetestować własną narrację obrony przed rozprawą (tryb obronny, krok 11).

**Nie używaj samodzielnie, gdy:**
- chodzi o słabość pojedynczego dowodu (legalność, łańcuch przechowania, autentyczność) - użyj `evidence-attack`;
- chodzi o porównanie dwóch relacji tego samego zdarzenia - użyj `contradiction-hunt`;
- pęknięcie dotyczy wyłącznie wiedzy lub zamiaru jednej osoby - przekaż ogniwo do `mens-rea-attack`;
- chodzi o dowód, którego w aktach brakuje, a którego istnienia należy się spodziewać - przekaż do `missing-evidence`;
- dowód przeciwnika zawiera też informację korzystną dla nas - przekaż do `argument-reversal` lub `evidence-reversal`.

## 3. Wejście

| Wejście | Wymagane | Opis |
|---|---|---|
| Tekst narracji | Tak | Akt oskarżenia (opis czynu i uzasadnienie), pozew, uzasadnienie wyroku, pismo przeciwnika - z lokalizacją |
| Materiał dowodowy | Tak | Dowody powołane przez przeciwnika oraz pozostały materiał akt, każdy z lokalizacją (tom, karta, strona, plik, znacznik czasu) |
| Kwalifikacja prawna / podstawa roszczenia | Tak | Bez listy znamion lub przesłanek nie da się ocenić nośności ogniw |
| Graf sprawy | Zalecane | Obiekty i relacje z typem i źródłem |
| Oś czasu sprawy | Zalecane | Daty zdarzeń, czynności procesowych, ujawnień dowodów |
| Strona, którą reprezentujemy | Tak | Określa, czyją narrację rozbijamy i którą testujemy w trybie obronnym |
| Etap postępowania | Zalecane | Wpływa na dostępne manewry (np. etap przed rozprawą, apelacja) |

Jeżeli brakuje grafu, skill buduje graf roboczy z ogniw (krok 2) i oznacza każdą relację jako zbudowaną przez skill.

## 4. Zasady nadrzędne

1. **Opowieść ≠ dowód.** Płynność, prawdopodobieństwo i „życiowa logika" narracji nie podnoszą typu relacji żadnego ogniwa. Ogniwo `Inferred` pozostaje `Inferred` bez względu na to, jak dobrze pasuje do reszty.
2. **Każde spoiwo jest twierdzeniem.** Słowa łączące („w wyniku", „w związku z", „wiedząc", „w celu", „wspólnie i w porozumieniu", „następnie") są osobnymi tezami i dostają własny typ relacji.
3. **Nie mieszamy `Inferred` z `Direct`.** Wniosek przeciwnika, wniosek systemu i wniosek skilla są zawsze oznaczone i prześledzone do ogniw, z których je wyprowadzono.
4. **Narracja alternatywna nie musi być udowodniona, ale nie może być wymyślona.** Musi obejmować cały szkielet `Direct`, nie może przeczyć żadnej relacji `Direct` i musi jawnie oznaczyć własne spoiwa. Jej celem jest wykazanie, że szkielet nie wyklucza innej wersji, a nie zastąpienie jednej fikcji drugą.
5. **Liczy się ogniwo nośne, nie każde ogniwo.** Pęknięcie w tle opowieści jest bez znaczenia, jeżeli żadne znamię od niego nie zależy. Skill priorytetyzuje według nośności.
6. **Symetria.** Ta sama metoda działa wobec narracji obrony. Skill zawsze raportuje spoiwa we własnej opowieści.
7. **Podstawa prawna do weryfikacji.** Przepisy są kierunkiem, nie pewnikiem. Skill nie tworzy sygnatur orzeczeń z pamięci; pisze „wymaga wyszukania orzecznictwa w zakresie: ...".

## 5. Klasyfikacja relacji

| Typ | Znaczenie | Rola w rozbiciu narracji |
|---|---|---|
| `Direct` | Relacja bezpośrednio potwierdzona źródłem | Wchodzi do szkieletu dowodowego |
| `Inferred` | Relacja wywnioskowana przez przeciwnika lub system | Spoiwo; wymaga wskazania przesłanek wnioskowania i reguły, na której się opiera |
| `Contradictory` | Relacje wzajemnie sprzeczne | Ogniwo pęknięte; nie wchodzi do szkieletu, dopóki sprzeczność nie zostanie rozstrzygnięta (przekazanie do `contradiction-hunt`) |
| `Missing` | Oczekiwana relacja nieznaleziona | Luka w narracji; najsilniejszy typ pęknięcia, gdy dotyczy ogniwa nośnego |
| `Unverified` | Relacja wymagająca potwierdzenia | Wchodzi do szkieletu warunkowo, z oznaczeniem; ogniwo nośne `Unverified` to ryzyko po obu stronach |

**Reguła łańcucha:** narracja jest tak mocna jak jej najsłabsze ogniwo nośne. Ciąg `Direct → Inferred → Direct` nie jest ciągiem udowodnionym; jest ciągiem z jednym wnioskiem w środku, który trzeba wykazać osobno.

## 6. Typologia ogniw i punktów pęknięcia

### 6.1. Typy ogniw

| Kod | Typ ogniwa | Czego dotyczy |
|---|---|---|
| O-ZD | Zdarzenie | Co się stało (czynność, transakcja, spotkanie, przekazanie) |
| O-ID | Identyfikacja | Kto to zrobił, kto był obecny, kto jest autorem |
| O-CM | Czas i miejsce | Kiedy i gdzie |
| O-PR | Przyczynowość | Że jedno zdarzenie wywołało drugie lub z nim się wiązało |
| O-WI | Wiedza | Że osoba wiedziała o okoliczności |
| O-ZA | Zamiar i cel | Że osoba chciała lub godziła się, działała w określonym celu |
| O-WS | Współdziałanie | Porozumienie, podział ról, wspólny plan |
| O-SK | Skutek i rozmiar | Szkoda, kwota, korzyść, liczba czynów |
| O-MO | Motyw | Dlaczego osoba miała to zrobić |

### 6.2. Punkty pęknięcia (typowe spoiwa narracyjne)

| Kod | Punkt pęknięcia | Rozpoznanie w tekście | Test |
|---|---|---|---|
| N1 | Spoiwo przyczynowe (post hoc) | „w wyniku", „w związku z tym", „co doprowadziło do" | Czy istnieje źródło na związek, a nie tylko na kolejność? |
| N2 | Przypisanie wiedzy | „wiedząc", „mając świadomość", „zdając sobie sprawę" | Czy jest dokument lub relacja, z której wynika, że ta osoba otrzymała tę informację? |
| N3 | Przypisanie zamiaru lub celu | „w celu", „działając z zamiarem", „chcąc" | Czy zamiar wynika ze źródła, czy wyłącznie ze skutku? |
| N4 | Luka czasowa | Narracja przeskakuje przedział czasu, o którym nic nie wiadomo | Co materiał mówi o tym przedziale? Kto mógł w nim działać? |
| N5 | Kolektywizacja | „oskarżeni", „grupa", „wspólnie i w porozumieniu" bez rozdzielenia ról | Czy każde zachowanie jest przypisane konkretnej osobie ze źródłem? |
| N6 | Identyfikacja przez funkcję | „jako prezes", „jako księgowa musiała wiedzieć" | Czy funkcja jest jedynym ogniwem łączącym osobę ze zdarzeniem? |
| N7 | Wzorzec zamiast zdarzenia | „regularnie", „zwykle", „w ramach procederu" | Czy konkretne zdarzenie objęte zarzutem ma własne źródło, czy tylko wzorzec? |
| N8 | Motyw jako dowód | Opis korzyści, długów, konfliktu jako wyjaśnienie czynu | Czy motyw jest użyty w miejsce dowodu czynu? |
| N9 | Spójność wsteczna | Wcześniejsze neutralne zdarzenia opisane w świetle późniejszego wyniku | Jak to zdarzenie wyglądało w chwili, gdy nastąpiło, bez wiedzy o finale? |
| N10 | Przemilczenie niepasującego faktu | Fakt z akt, który nie pasuje do opowieści, nie występuje w narracji | Czy w materiale są relacje `Direct` nieobjęte narracją? |
| N11 | Kwalifikator przesądzający | „fikcyjna", „pozorna", „rzekomo", „tzw." | Czy etykieta zakłada wniosek, który ma być dopiero udowodniony? |
| N12 | Pojedynczy węzeł | Wiele ogniw opiera się na jednym źródle | Co zostaje z narracji po wyłączeniu tego źródła? |
| N13 | Cyrkularność | Ogniwo A uzasadnione ogniwem B, a B ogniwem A | Czy któreś z ogniw ma źródło spoza tego koła? |

## 7. Procedura (algorytm)

Kroków nie wolno pomijać. Jeżeli krok jest niewykonalny, powód trafia do pola `weakness`.

### Krok 1. Ustalenie wersji narracji

- **Czynność:** wskaż dokładny tekst, który rozbijasz (np. opis czynu z aktu oskarżenia, t. V, k. 1-3, oraz uzasadnienie, k. 4-31). Jeżeli narracja przeciwnika zmieniała się w toku postępowania (postanowienie o przedstawieniu zarzutów, zmiana zarzutów, akt oskarżenia, mowa prokuratora), zapisz każdą wersję z datą.
- **Reguła:** zmiany narracji w czasie same są materiałem - ogniwo, które pojawia się, znika albo zmienia treść między wersjami, dostaje adnotację w polu `narrative_versions`.

### Krok 2. Rozbiór na ogniwa i spoiwa

- **Czynność:** rozłóż narrację na ogniwa `L1...Ln` według struktury:

| Pole | Treść |
|---|---|
| `id` | np. `L07` |
| `quote` | dosłowny fragment narracji |
| `location` | miejsce w piśmie przeciwnika |
| `link_type` | O-ZD, O-ID, O-CM, O-PR, O-WI, O-ZA, O-WS, O-SK, O-MO |
| `subject` / `predicate` / `object` | kto, co, wobec kogo lub czego |
| `depends_on` | ogniwa, z których przeciwnik to ogniwo wyprowadza |
| `connector` | słowo lub konstrukcja łącząca z poprzednim ogniwem |

- **Reguła rozbioru:** każde zdanie zawierające spoiwo daje co najmniej dwa ogniwa i jedno spoiwo. Przykład: „A, wiedząc o fikcyjności faktur, zlecił przelew" = `L1` A zlecił przelew (O-ZD), `L2` faktury były fikcyjne (O-ZD z kwalifikatorem N11), `L3` A wiedział o tym w chwili zlecenia (O-WI, spoiwo N2).
- **Wynik:** lista ogniw i graf zależności (kto z czego wynika).

### Krok 3. Mapowanie na znamiona lub przesłanki

- **Czynność:** rozpisz kwalifikację prawną (lub podstawę roszczenia) na znamiona `Z1...Zn` (strona przedmiotowa, podmiotowa, skutek, rozmiar). Dla każdego znamienia wskaż ogniwa, które przeciwnik przedstawia jako jego dowód.
- **Wynik:** macierz znamiona × ogniwa.
- **Reguła:** znamię, któremu nie przypisano żadnego ogniwa, jest pęknięciem samym w sobie (brak narracji co do znamienia) - zapisz je od razu jako ustalenie typu `Missing`.

### Krok 4. Kotwiczenie ogniw w dowodach

- **Czynność:** dla każdego ogniwa i każdego spoiwa wyszukaj źródło. Zapisz:
  - dowód, lokalizację i dosłowny cytat;
  - typ relacji (`Direct`, `Inferred`, `Contradictory`, `Missing`, `Unverified`);
  - dla `Inferred`: przesłanki wnioskowania (identyfikatory ogniw) i regułę wnioskowania wyrażoną wprost (np. „kto zleca przelew, zna treść faktury");
  - czy przeciwnik w ogóle wskazał dowód na to ogniwo (powołał / nie powołał).
- **Reguła:** dowód wskazany przez przeciwnika sprawdza się w treści, nie w nagłówku. Powołanie „zeznań świadka B, k. 120-135" na ogniwo O-WI nie daje relacji `Direct`, jeżeli na tych kartach nie ma zdania o wiedzy A.
- **Reguła:** reguła wnioskowania zapisana wprost jest często słabsza, niż brzmi w narracji. Jeżeli przeciwnik jej nie podał, skill ją rekonstruuje i oznacza jako rekonstrukcję.

### Krok 5. Wykrycie punktów pęknięcia

- **Czynność:** przejdź każde ogniwo i spoiwo przez testy N1-N13 (pkt 6.2). Każde trafienie zapisz jako kandydata `F1...Fn` z kodem pęknięcia.
- **Dla N10 (przemilczenie):** przejrzyj materiał akt pod kątem relacji `Direct`, które dotyczą tych samych osób, zdarzeń lub okresu, a nie zostały ujęte w narracji. Każdą taką relację zapisz i sprawdź, czy jest z narracją niezgodna, obojętna, czy ją osłabia.
- **Dla N12 (pojedynczy węzeł):** policz, ile ogniw nośnych zależy od każdego źródła. Źródło, od którego zależy więcej niż połowa ogniw nośnych, oznacz jako węzeł krytyczny i przekaż do `source-reliability`.
- **Dla N13 (cyrkularność):** sprawdź graf zależności z kroku 2 pod kątem cykli.

### Krok 6. Szkielet dowodowy

- **Czynność:** przepisz narrację przeciwnika, zostawiając wyłącznie ogniwa `Direct` (oraz `Unverified` z wyraźnym oznaczeniem), w porządku chronologicznym, bez żadnych spoiw. Puste miejsca oznacz jako `[LUKA: Lx - typ, dlaczego]`.
- **Wynik:** dwa teksty obok siebie: narracja przeciwnika i szkielet. To jest centralny produkt skilla - pokazuje sądowi, ile z opowieści jest dowodem, a ile dopowiedzeniem.
- **Wskaźnik pokrycia:** dla każdego znamienia policz, czy w szkielecie zostało dla niego co najmniej jedno ogniwo `Direct`. Znamię bez pokrycia w szkielecie = pęknięcie nośne.

### Krok 7. Test nośności

Dla każdego ogniwa wykonaj dwa testy:

- **Test usunięcia:** usuń ogniwo z narracji. Czy którekolwiek znamię traci jedyne oparcie? Czy rozpadają się ogniwa, które od niego zależą (`depends_on`)?
- **Test zastąpienia:** zastąp ogniwo najbardziej prawdopodobną wersją alternatywną zgodną ze szkieletem (np. „A wiedział" → „A nie wiedział, bo informację otrzymał B"). Czy wniosek przeciwnika nadal wynika?

- **Wynik:** nośność `L` (1-5):
  - 5 - usunięcie lub zastąpienie ogniwa pozbawia oparcia znamię, a ogniwo nie ma zastępstwa w innych dowodach;
  - 4 - ogniwo nośne dla znamienia, ale istnieje inne ogniwo, które mogłoby je częściowo zastąpić;
  - 3 - ogniwo wpływa na rozmiar, skutek, wymiar kary lub wysokość roszczenia;
  - 2 - ogniwo wpływa na ocenę wiarygodności całej narracji, nie na konkretne znamię;
  - 1 - ogniwo tła.

### Krok 8. Ocena luki

- **Wynik:** waga luki `G` (1-5) według typu relacji ogniwa:
  - 5 - `Missing` (brak jakiegokolwiek źródła) albo `Contradictory` nierozstrzygnięte;
  - 4 - `Inferred` bez wskazanej przez przeciwnika reguły wnioskowania albo z regułą, którą materiał podważa;
  - 3 - `Inferred` z jawną regułą, ale przy dostępnej alternatywie zgodnej ze szkieletem;
  - 2 - `Unverified` - źródło istnieje, ale wymaga potwierdzenia;
  - 1 - `Direct` z drobnym zastrzeżeniem (np. precyzja czasu).

### Krok 9. Odporność na naprawę

- **Czynność:** dla każdego pęknięcia ustal, jak przeciwnik może je zakleić:
  - wnioskiem dowodowym o nowy dowód (jaki, czy realnie dostępny);
  - innym dowodem już znajdującym się w aktach, którego dotąd nie powołał;
  - argumentem z łańcucha poszlak (kumulacja wielu słabych ogniw);
  - przeformułowaniem narracji (np. zmiana opisu czynu, zmiana postaci zamiaru);
  - domniemaniem faktycznym lub doświadczeniem życiowym.
- **Wynik:** odporność `R` (1-5):
  - 5 - nie widać dowodu, który mógłby lukę zakleić; naprawa wymagałaby zmiany narracji co do znamienia;
  - 4 - naprawa możliwa tylko nowym dowodem o niepewnym wyniku;
  - 3 - naprawa możliwa dowodem dostępnym, ale niepowołanym;
  - 2 - naprawa możliwa argumentem z kumulacji poszlak, który sąd prawdopodobnie przyjmie;
  - 1 - naprawa oczywista (dowód jest w aktach i wprost potwierdza ogniwo).

### Krok 10. Narracja konkurencyjna

- **Czynność:** zbuduj co najmniej jedną narrację alternatywną `A1` (najlepiej dwie: `A1` najbardziej prawdopodobną i `A2` najkorzystniejszą dla nas). Każda musi:
  - obejmować wszystkie ogniwa szkieletu `Direct`;
  - nie przeczyć żadnej relacji `Direct`;
  - mieć jawnie oznaczone własne spoiwa (z typem `Inferred` lub `Unverified`);
  - wyjaśniać fakty przemilczane przez przeciwnika (N10), jeżeli to możliwe.
- **Test równowagi:** dla narracji przeciwnika i każdej alternatywy policz:
  - liczbę ogniw szkieletu, które wyjaśnia;
  - liczbę spoiw `Inferred`, których potrzebuje;
  - liczbę faktów `Direct`, które musi pominąć lub zbagatelizować;
  - liczbę ogniw nośnych typu `Missing`.
- **Wynik:** wiarygodność alternatywy `A` (1-5):
  - 5 - alternatywa wyjaśnia cały szkielet przy mniejszej liczbie spoiw niż narracja przeciwnika;
  - 4 - wyjaśnia cały szkielet przy podobnej liczbie spoiw;
  - 3 - wyjaśnia szkielet, ale potrzebuje więcej spoiw lub jednego słabego `Unverified`;
  - 2 - wyjaśnia większość szkieletu, z pominięciem faktu, który trzeba będzie objaśnić;
  - 1 - alternatywa nie da się pogodzić ze szkieletem bez zaprzeczenia relacji `Direct` (taka alternatywa nie może być rekomendowana).
- **Reguła:** w sprawie poszlakowej to, że szkielet dopuszcza alternatywę o `A` ≥ 3, jest samodzielnym argumentem: łańcuch poszlak, który nie wyklucza innej wersji, nie prowadzi do pewnego ustalenia. Kierunek orzecznictwa: wymaga wyszukania orzecznictwa w zakresie procesu poszlakowego i wymogu wykluczenia wersji alternatywnych.

### Krok 11. Tryb obronny - rozbicie własnej narracji

- **Czynność:** powtórz kroki 2-9 dla narracji obrony (wyjaśnienia oskarżonego, stanowisko procesowe, planowana mowa). Dla każdego spoiwa we własnej opowieści ustal:
  - czy przeciwnik może je zakwestionować tą samą metodą;
  - czy można je zastąpić ogniwem `Direct` (wniosek dowodowy);
  - czy lepiej je usunąć z narracji i oprzeć się wyłącznie na pęknięciach przeciwnika (strategia „nie udowodniono" zamiast „było inaczej").
- **Reguła:** obrona nie ma obowiązku przedstawiać własnej wersji. Jeżeli własna narracja ma więcej spoiw niż narracja przeciwnika, rekomendacja domyślna to strategia „nie udowodniono".
- **Wynik:** osobna sekcja raportu z kierunkiem D7.

### Krok 12. Ocena i priorytet

**Priorytet = L × G × R** (maks. 125).

| Priorytet | Kategoria | Postępowanie |
|---|---|---|
| ≥ 60 | Krytyczne | Oś argumentacji: odpowiedź na akt oskarżenia, głos końcowy, zarzut apelacyjny |
| 30-59 | Istotne | Element pisma, przesłuchania, wniosku dowodowego |
| 10-29 | Pomocnicze | Wykorzystać w ocenie całości narracji (np. jako przykład N9, N11) |
| < 10 | Odrzucone | Nie zgłaszać; zostaje w notatce roboczej |

Wiarygodność alternatywy `A` nie wchodzi do priorytetu, ale decyduje o kierunku (krok 13): pęknięcie krytyczne z `A` ≥ 3 idzie w kierunku D3, z `A` ≤ 2 - w kierunku D1 lub D2.

### Krok 13. Kierunek eksploatacji

Wybierz jeden kierunek główny (może być jeden pomocniczy):

| Kod | Kierunek | Kiedy |
|---|---|---|
| D1 | Żądanie źródła spoiwa | Ogniwo nośne `Inferred` - wymagać wskazania dowodu i reguły wnioskowania |
| D2 | Wykazanie luki | Ogniwo nośne `Missing` lub znamię bez pokrycia w szkielecie - argument z braku dowodu |
| D3 | Konkurencyjna narracja | Szkielet dopuszcza alternatywę o `A` ≥ 3 - argument z niedających się usunąć wątpliwości |
| D4 | Indywidualizacja | Pęknięcie N5 lub N6 - żądanie przypisania każdemu zachowania i wiedzy osobno |
| D5 | Przywrócenie przemilczanego faktu | Pęknięcie N10 - wprowadzenie pominiętego dowodu do oceny |
| D6 | Zarzut wobec opisu czynu | Opis czynu zawiera ogniwa niepokryte szkieletem lub kwalifikatory przesądzające (N11) |
| D7 | Ochrona własnej narracji | Spoiwa w narracji obrony (tryb obronny) |

- **Reguła spójności:** D3 nie może opierać się na alternatywie, która przeczy faktom, na które sami powołujemy się w D5. Sprawdź to przed wydaniem wyniku.
- **Reguła taktyczna:** nie przedstawiaj narracji alternatywnej jako twierdzenia obrony, jeżeli kierunek D2 wystarcza. Alternatywa zgłoszona jako „nasza wersja" przenosi ciężar sporu na jej spoiwa; alternatywa pokazana jako „wersja, której materiał nie wyklucza" - nie.

### Krok 14. Dobór manewru

Podstawy prawne to kierunek do weryfikacji w aktualnym stanie prawnym i dla właściwej procedury.

| Sytuacja | Typowy manewr | Kierunek podstawy prawnej do weryfikacji (proces karny) |
|---|---|---|
| D1 - spoiwo bez źródła | Pytania do świadków o źródło wiedzy osoby; wniosek dowodowy na ogniwo; argumentacja w piśmie | art. 7, 167, 170 k.p.k. |
| D2 - luka nośna | Argument z braku dowodu w głosie końcowym; zarzut apelacyjny | art. 5 § 2, 7, 410 k.p.k.; art. 438 pkt 3 k.p.k. |
| D3 - konkurencyjna narracja | Wykazanie, że łańcuch poszlak nie wyklucza innej wersji | art. 5 § 2, 7 k.p.k.; orzecznictwo w zakresie procesu poszlakowego - do wyszukania |
| D4 - kolektywizacja | Żądanie indywidualizacji odpowiedzialności w ocenie dowodów i w opisie czynu | art. 7, 410, 413 § 2 pkt 1 k.p.k.; art. 18 § 1 i art. 20 k.k. (współsprawstwo, indywidualizacja odpowiedzialności) |
| D5 - przemilczany fakt | Wniosek o ujawnienie lub przeprowadzenie dowodu; zarzut pominięcia części materiału | art. 410, 424 § 1 pkt 1 k.p.k.; art. 4 k.p.k. |
| D6 - wadliwy opis czynu | Wniosek o zwrot sprawy do uzupełnienia postępowania przygotowawczego; zarzut w apelacji co do opisu czynu | art. 332 § 1 pkt 2, art. 345 k.p.k. (sprawdzić aktualne brzmienie), art. 413 § 2 pkt 1 k.p.k. |
| Rozbieżne wersje narracji przeciwnika w czasie | Wykazanie zmiany opowieści bez nowego dowodu | art. 7 k.p.k. (ocena całokształtu) |

W procesie cywilnym analogiczne kierunki: art. 6 k.c. i art. 232 k.p.c. (ciężar dowodu), art. 231 k.p.c. (domniemanie faktyczne - spoiwo `Inferred` musi wynikać z ustalonych faktów), art. 233 § 1 k.p.c. (ocena dowodów), art. 227 i 236 k.p.c. (wnioski dowodowe) - do weryfikacji.

**Reguła taktyczna (moment ujawnienia):**
- Szkielet dowodowy (krok 6) najmocniej działa w głosie końcowym lub apelacji, gdy przeciwnik nie może już uzupełnić materiału. Jeżeli pęknięcie ma `R` ≤ 3, rozważ, czy ujawnienie go przed zamknięciem przewodu nie podpowie przeciwnikowi, jaki wniosek dowodowy złożyć. Zapisz tę decyzję w `action`.
- Pęknięcia D6 (opis czynu) należy zgłaszać wcześnie - na późnym etapie ich skutek procesowy może być ograniczony.

### Krok 15. Bramka jakości

Wynik nie zostaje wydany, dopóki każda odpowiedź nie brzmi „tak":

- [ ] Każde ogniwo ma dosłowny cytat z narracji przeciwnika i lokalizację.
- [ ] Każde spoiwo zostało zapisane jako osobna teza z typem relacji.
- [ ] Każde ogniwo `Direct` ma dowód, lokalizację i cytat; sprawdzono treść dowodu, nie tylko jego powołanie.
- [ ] Każde ogniwo `Inferred` ma wskazane przesłanki i regułę wnioskowania (podaną lub zrekonstruowaną, z oznaczeniem).
- [ ] Szkielet dowodowy zawiera wyłącznie `Direct` i oznaczone `Unverified`.
- [ ] Każde znamię ma wynik pokrycia w szkielecie.
- [ ] Narracja alternatywna nie przeczy żadnej relacji `Direct` i ma oznaczone własne spoiwa.
- [ ] Sprawdzono spójność D3 z D5.
- [ ] Wykonano tryb obronny (krok 11) albo zapisano w `weakness`, dlaczego nie.
- [ ] Podstawy prawne oznaczono „do weryfikacji"; brak wymyślonych sygnatur.

## 8. Kontrakt wyjściowy

Jedno ustalenie = jedno pęknięcie (jedno ogniwo lub spoiwo albo jedno znamię bez pokrycia). Ustalenia sortowane malejąco według priorytetu.

### 8.1. Pola obowiązkowe

| Pole | Wymaganie w tym skillu |
|---|---|
| `maneuver` | `narrative-fracture/<kod pęknięcia>-<kierunek>`, np. `narrative-fracture/N2-D1` |
| `target` | Ogniwo (id, cytat), znamię, którego dotyczy, i osoba, której dotyczy |
| `thesis` | Jedno zdanie: co narracja twierdzi, czego materiał nie pokrywa i co z tego wynika dla znamienia |
| `evidence_for` | Dowody potwierdzające pęknięcie (brak źródła, źródło o innej treści, fakt przemilczany) - z typem relacji |
| `evidence_against` | Dowody, które przeciwnik może wskazać na ogniwo, w tym niepowołane, ale obecne w aktach |
| `sources` | Dokumenty, lokalizacje, dosłowne cytaty - z narracji i z materiału |
| `inferences` | Każde spoiwo przeciwnika i każdy wniosek skilla osobno, z oznaczeniem `Inferred`, przesłankami i regułą wnioskowania |
| `counterattack` | Najmocniejszy sposób naprawy (krok 9) i argument z kumulacji poszlak |
| `weakness` | Słabość naszego wykorzystania (np. spoiwa w narracji alternatywnej, ryzyko podpowiedzenia wniosku dowodowego) |
| `legal_basis` | Kierunek podstawy prawnej z adnotacją „do weryfikacji" |
| `action` | Konkretna czynność, moment jej podjęcia i forma |
| `confidence` | `wysoka` / `średnia` / `niska` według pkt 8.3 |

### 8.2. Pola dodatkowe tego skilla

| Pole | Opis |
|---|---|
| `link` | Id ogniwa, typ ogniwa (O-..), cytat, `depends_on` |
| `connector` | Spoiwo łączące ogniwo z resztą narracji i jego typ relacji |
| `fracture_type` | Kod N1-N13 |
| `element` | Znamię lub przesłanka, której ogniwo dotyczy |
| `skeleton_coverage` | Czy znamię ma pokrycie w szkielecie (`tak` / `nie` / `tylko Unverified`) |
| `load_tests` | Wynik testu usunięcia i testu zastąpienia |
| `alternative` | Id narracji alternatywnej, ogniwo zastępcze, jego typ relacji |
| `balance_test` | Liczby z testu równowagi dla narracji przeciwnika i alternatywy |
| `narrative_versions` | Zmiany ogniwa między wersjami narracji przeciwnika, jeżeli wystąpiły |
| `exploitation` | Kierunek D1-D7 |
| `scores` | `L`, `G`, `R`, priorytet, kategoria, oraz `A` |
| `handoff` | `mens-rea-attack`, `contradiction-hunt`, `missing-evidence`, `source-reliability`, `evidence-attack`, `argument-reversal` lub `brak` |

### 8.3. Poziom pewności

| Poziom | Warunek |
|---|---|
| `wysoka` | Pęknięcie typu `Missing` lub `Inferred` bez reguły, potwierdzone przeglądem całego materiału (nie tylko dowodów powołanych), `R` ≥ 4 |
| `średnia` | Pęknięcie `Inferred` z jawną regułą przy `A` ≥ 3 albo `R` = 3 |
| `niska` | Pęknięcie zależne od `Unverified`, przegląd materiału niepełny lub `R` ≤ 2 |

### 8.4. Szablon (JSON)

```json
{
  "maneuver": "narrative-fracture/N2-D1",
  "target": {
    "link": "L05",
    "element": "Z3: umyślność - wiedza o przestępczym charakterze transakcji",
    "person": "A"
  },
  "thesis": "",
  "evidence_for": [
    { "source": "", "location": "", "quote": "", "relation_type": "Missing" }
  ],
  "evidence_against": [
    { "source": "", "location": "", "quote": "", "relation_type": "Inferred", "cited_by_opponent": true }
  ],
  "sources": [
    { "document": "", "location": "", "quote": "" }
  ],
  "inferences": [
    { "statement": "", "relation_type": "Inferred", "derived_from": ["L03", "L04"], "rule": "", "rule_status": "podana przez przeciwnika / zrekonstruowana" }
  ],
  "counterattack": "",
  "weakness": "",
  "legal_basis": [
    { "provision": "", "status": "do weryfikacji" }
  ],
  "action": { "step": "", "timing": "", "form": "" },
  "confidence": "wysoka",
  "link": { "id": "L05", "type": "O-WI", "quote": "", "depends_on": ["L03", "L04"] },
  "connector": { "text": "wiedząc o", "relation_type": "Inferred" },
  "fracture_type": "N2",
  "element": "Z3",
  "skeleton_coverage": "nie",
  "load_tests": { "removal": "Z3 traci jedyne oparcie", "substitution": "wniosek przeciwnika nie wynika" },
  "alternative": { "id": "A1", "replacement": "", "relation_type": "Inferred" },
  "balance_test": {
    "opponent": { "skeleton_explained": 0, "inferred_glue": 0, "direct_ignored": 0, "missing_load_bearing": 0 },
    "A1": { "skeleton_explained": 0, "inferred_glue": 0, "direct_ignored": 0, "missing_load_bearing": 0 }
  },
  "narrative_versions": [],
  "exploitation": "D1",
  "scores": { "L": 0, "G": 0, "R": 0, "priority": 0, "category": "", "A": 0 },
  "handoff": "mens-rea-attack"
}
```

### 8.5. Raport dla prawnika

Po liście ustaleń w formacie kontraktu skill wydaje raport:

1. **Narracja i szkielet obok siebie** - tekst przeciwnika i szkielet dowodowy z oznaczonymi lukami (krok 6).
2. **Mapa pokrycia znamion** - każde znamię z wynikiem `tak` / `nie` / `tylko Unverified` i ogniwami, które je niosą.
3. **Graf zależności ogniw** - z zaznaczeniem ogniw nośnych, węzłów krytycznych (N12) i cykli (N13).
4. **Pęknięcia krytyczne i istotne** - po jednym akapicie: ogniwo, spoiwo, brak, sposób naprawy, kierunek, manewr, moment.
5. **Narracje konkurencyjne** - `A1` i `A2` z testem równowagi.
6. **Fakty przemilczane** - relacje `Direct` z akt, których narracja nie obejmuje.
7. **Ewolucja narracji przeciwnika** - zmiany ogniw między wersjami.
8. **Tryb obronny** - spoiwa we własnej narracji i rekomendacja: wzmacniać czy strategia „nie udowodniono".
9. **Przekazania** - co trafia do innych skilli.

## 9. Przykład (ilustracyjny, dane fikcyjne)

**Narracja przeciwnika (akt oskarżenia, t. V, k. 2):** „A, działając wspólnie i w porozumieniu z B i C, wiedząc o fikcyjnym charakterze faktur wystawionych przez spółkę X, podczas spotkania w dniu 12.03 uzgodnił z B sposób przeprowadzenia transakcji, w wyniku czego C w dniu 15.03 dokonał przelewu kwoty 480 000 zł, czym działał na szkodę spółki Y."

**Krok 2 - rozbiór (wybór):**
- `L1` A uczestniczył w spotkaniu z B 12.03 (O-ZD/O-ID).
- `L2` na spotkaniu A uzgodnił z B sposób przeprowadzenia transakcji (O-WS).
- `L3` B przekazał C informację o transakcji (O-ZD) - ogniwo nieobecne w opisie czynu, występuje w uzasadnieniu, k. 14.
- `L4` C dokonał przelewu 480 000 zł 15.03 (O-ZD/O-SK).
- `L5` A wiedział o fikcyjności faktur (O-WI) - spoiwo „wiedząc o".
- `L6` przelew był skutkiem uzgodnień ze spotkania (O-PR) - spoiwo „w wyniku czego".
- `L7` A, B i C działali w porozumieniu (O-WS) - spoiwo „wspólnie i w porozumieniu".
- `L8` faktury były fikcyjne (O-ZD z kwalifikatorem N11).

**Krok 4 - kotwiczenie:**
- `L1` - `Direct`: kalendarz B (t. II, k. 44) i zeznanie D (t. II, k. 230).
- `L2` - `Inferred`: jedynym źródłem jest zeznanie B, który mówi o „rozmowie o współpracy z X" (t. I, k. 120), bez wzmianki o fakturach ani transakcji; reguła przeciwnika (zrekonstruowana): „kto spotkał się z B przed transakcją, uzgodnił transakcję".
- `L3` - `Direct`: wiadomość e-mail B do C z 13.03 (t. III, k. 18). A nie jest adresatem ani w kopii.
- `L4` - `Direct`: wyciąg bankowy (t. III, k. 61).
- `L5` - `Missing`: brak dokumentu, wiadomości lub relacji, z której wynikałoby, że A widział faktury lub otrzymał informację o ich treści.
- `L6` - `Inferred`: wyprowadzone z kolejności `L1` → `L4`.
- `L8` - `Direct` co do braku dostawy (protokół kontroli KAS, t. IV, k. 5) - poza zakresem tego skilla.

**Krok 5 - pęknięcia:** `L5` - N2 (przypisanie wiedzy); `L6` - N1 (post hoc); `L7` - N5 (kolektywizacja: brak przypisanych A czynności poza obecnością na spotkaniu); `L3` - N10 częściowo: w uzasadnieniu, ale opis czynu przemilcza, że informacja szła od B do C z pominięciem A.

**Krok 6 - szkielet:** „12.03 A i B spotkali się [LUKA: L2 - treść rozmowy, `Inferred`]. 13.03 B przesłał C wiadomość dotyczącą transakcji; A nie był jej adresatem. 15.03 C dokonał przelewu 480 000 zł. [LUKA: L5 - wiedza A o fakturach, `Missing`]." Znamię umyślności (`Z3`) wobec A - pokrycie w szkielecie: **nie**.

**Krok 7 - nośność `L5`:** test usunięcia - `Z3` wobec A traci jedyne oparcie; test zastąpienia (A nie wiedział o fakturach, rozmawiał z B o współpracy ogólnie) - wniosek o umyślności A nie wynika. `L` = 5.

**Krok 9 - naprawa:** przeciwnik może wnioskować o ponowne przesłuchanie B co do treści rozmowy lub o analizę skrzynki A. Analiza skrzynki A znajduje się w aktach (t. IV, k. 90-140) i nie zawiera korespondencji z X. `R` = 4.

**Krok 10 - alternatywa `A1`:** A spotkał się z B w sprawie ogólnej współpracy z X; B samodzielnie uzgodnił transakcję z C (e-mail z 13.03 bez udziału A). Test równowagi: `A1` wyjaśnia cały szkielet, wymaga jednego spoiwa `Inferred` (treść rozmowy 12.03 była ogólna - częściowo wspiera to zeznanie B, k. 120), nie pomija żadnego faktu `Direct`. Narracja przeciwnika wymaga trzech spoiw (`L2`, `L5`, `L6`) i ma jedno ogniwo nośne `Missing`. `A` = 5.

**Ustalenie (skrót):**
- `maneuver`: `narrative-fracture/N2-D1` (pomocniczo D3).
- `thesis`: Akt oskarżenia przypisuje A wiedzę o fikcyjności faktur, choć żaden dowód nie łączy A z fakturami ani z informacją o transakcji; informacja przeszła od B do C z pominięciem A, a szkielet dowodowy w równym stopniu wyjaśnia wersję, w której A nie znał celu transakcji.
- `evidence_for`: e-mail B do C bez udziału A (k. 18) - `Direct`; skrzynka A bez korespondencji z X (k. 90-140) - `Direct`; brak źródła na `L5` - `Missing`.
- `evidence_against`: obecność A na spotkaniu 12.03 (k. 44, 230) - `Direct`, ale dotyczy `L1`, nie `L5`.
- `inferences`: `L2`, `L5`, `L6` z regułami zrekonstruowanymi.
- `counterattack`: argument z kumulacji poszlak (spotkanie + bliskość czasowa + pozycja A w spółce); możliwy wniosek o ponowne przesłuchanie B.
- `weakness`: brak nagrania przesłuchania B - sformułowanie „rozmowa o współpracy" pochodzi z protokołu (`Unverified` co do dokładnego brzmienia); `A1` ma jedno spoiwo `Inferred`, dlatego lepiej przedstawiać ją jako wersję, której materiał nie wyklucza, a nie jako twierdzenie obrony.
- `action`: w toku przesłuchania B na rozprawie - pytania o to, czy przy A mówiono o fakturach, kwocie, C lub dacie przelewu; po zamknięciu przewodu - szkielet i test równowagi w głosie końcowym. Nie ujawniać wcześniej analizy skrzynki A jako argumentu, aby nie podpowiadać wniosku dowodowego.
- `legal_basis`: art. 5 § 2, 7, 410 k.p.k.; art. 18 § 1 k.k. w zakresie współsprawstwa; orzecznictwo w zakresie procesu poszlakowego - do weryfikacji i wyszukania.
- `scores`: `L` = 5, `G` = 5, `R` = 4 → priorytet 100 (maks. 125) → **Krytyczne**; `A` = 5.
- `handoff`: `mens-rea-attack` (`L5`), `contradiction-hunt` (relacje B o treści spotkania), `argument-reversal` (e-mail B do C jako dowód niekorzystny dla tezy o udziale A).
- `confidence`: wysoka.

## 10. Błędy zakazane

- Ocenianie narracji jako całości („jest nieprzekonująca") bez rozbioru na ogniwa i spoiwa.
- Traktowanie spoiwa („wiedząc", „w wyniku") jako części ogniwa `Direct`, zamiast jako osobnej tezy.
- Uznawanie ogniwa za `Direct`, bo przeciwnik powołał na nie dowód, bez sprawdzenia treści tego dowodu.
- Budowanie narracji alternatywnej, która przeczy relacji `Direct` lub wprowadza fakty bez oznaczenia ich typu.
- Przedstawianie narracji alternatywnej jako udowodnionej.
- Zgłaszanie pęknięć w tle z tą samą siłą co pęknięć nośnych.
- Pomijanie faktów przemilczanych przez przeciwnika, które są dla nas niekorzystne.
- Pomijanie spoiw we własnej narracji.
- Ujawnianie pęknięć o niskiej odporności na naprawę bez rozważenia, czy nie podpowiada to przeciwnikowi wniosku dowodowego.
- Podawanie przepisów jako pewnych i tworzenie sygnatur orzeczeń z pamięci.

## 11. Współpraca z innymi skillami

| Skill | Co przekazuje narrative-fracture | Co otrzymuje |
|---|---|---|
| `mens-rea-attack` | Ogniwa O-WI i O-ZA z pęknięciami N2, N3, N6 | Ocena udokumentowania strony podmiotowej |
| `contradiction-hunt` | Ogniwa `Contradictory` i ogniwa oparte na relacjach, które zmieniały się w czasie | Rozstrzygnięcie sprzeczności (W-A / W-B / W-0 / W-X) - zmienia typ ogniwa |
| `missing-evidence` | Ogniwa nośne `Missing` i luki czasowe N4 | Lista dowodów, których należałoby się spodziewać, i ocena ich braku |
| `source-reliability` | Węzły krytyczne N12 | Ocena wiarygodności źródła, od którego zależy narracja |
| `evidence-attack` | Ogniwa `Direct` oparte na pojedynczym dowodzie nośnym | Ocena dopuszczalności i wartości tego dowodu |
| `evidence-contamination` | Ogniwa, które pojawiły się w relacjach po ujawnieniu narracji przeciwnika | Ocena, czy źródło przejęło opowieść zamiast relacjonować spostrzeżenia |
| `argument-reversal` / `evidence-reversal` | Fakty przemilczane (N10) i dowody przeciwnika wspierające narrację alternatywną | Alternatywna interpretacja dowodu |
| Skille piszące (głos końcowy, apelacja, pisma) | Szkielet dowodowy, mapa pokrycia znamion, test równowagi, pęknięcia Krytyczne i Istotne | Tekst procesowy |

<!-- lexai-skill: wersja=1.0.0; kontrakt=lex-skill-contract-v1 -->
