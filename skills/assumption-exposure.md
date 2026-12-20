# Skill: Ujawnianie założeń (assumption-exposure)

> **Kiedy używać:** gdy prawnik wskaże w poleceniu manewr „Ujawnianie założeń” (assumption exposure)

**Opis:** Ujawnia założenia przedstawiane jako fakty w twierdzeniach przeciwnika, opiniach biegłych, notatkach i uzasadnieniach - rekonstruuje łańcuch wnioskowania, odsłania przesłanki ukryte, śledzi ich pochodzenie i „awans" w kolejnych dokumentach, ocenia, które założenia są nośne, i przekłada je na żądanie dowodu albo zarzut. Użyj, gdy użytkownik prosi o „ujawnienie założeń", „assumption exposure", „co tu jest przyjęte bez dowodu", „na czym opiera się ten wniosek", „musiał wiedzieć - skąd to wiadomo", „rozbierz akt oskarżenia na przesłanki", „sprawdź uzasadnienie pod kątem domniemań".

## 1. Cel

Znaleźć w materiale przeciwnika (oraz w uzasadnieniu sądu lub organu) wszystkie miejsca, w których **założenie zostało podane jako ustalony fakt**, przywrócić mu właściwy status i wskazać, jak wykorzystać to procesowo.

Skill nie szuka fałszywych faktów. Szuka **twierdzeń, które brzmią jak fakt, a w rzeczywistości są wnioskiem, uogólnieniem, domniemaniem lub przesłanką ukrytą** - i sprawdza, czy rozstrzygnięcie na nich stoi.

Skill działa w czterech ruchach:

1. **Rozbiór** - każde twierdzenie przeciwnika rozkłada na łańcuch: fakt źródłowy → przesłanki → wniosek, z uzupełnieniem przesłanek przemilczanych.
2. **Śledzenie** - każdą przesłankę prowadzi do źródła i nadaje jej typ relacji; ustala, gdzie założenie pojawiło się po raz pierwszy i jak zyskiwało pewność w kolejnych dokumentach.
3. **Obciążenie** - sprawdza, co się stanie z wnioskiem, jeżeli założenie odpadnie, oraz jakie alternatywne wyjaśnienia są zgodne z tymi samymi faktami `Direct`.
4. **Ekspozycja** - formułuje pytanie, wniosek lub zarzut, który zmusza przeciwnika do udowodnienia założenia albo do przyznania, że jest tylko założeniem.

Założenie samo w sobie nie jest błędem - każde wnioskowanie ich wymaga. Błędem procesowym jest **założenie nieujawnione, nieuzasadnione i nośne**: takie, od którego zależy rozstrzygnięcie, a które nie zostało wykazane ani nawet nazwane.

## 2. Kiedy używać, a kiedy nie

**Używaj, gdy:**
- akt oskarżenia, pozew, uzasadnienie lub opinia zawiera sformułowania typu „musiał wiedzieć", „niewątpliwie", „oczywistym jest", „zgodnie z doświadczeniem życiowym", „nie ulega wątpliwości", „w sposób typowy dla", „działając w porozumieniu";
- wniosek o wiedzy, zamiarze, porozumieniu, tożsamości lub przyczynowości nie wskazuje dowodu bezpośredniego;
- opis faktów zawiera określenia prawne („wyłudził", „przywłaszczył", „ukrył", „pozorna umowa") zamiast opisu zachowania;
- opinia biegłego zawiera wnioski kategoryczne bez opisu metody, próbki, warunków badania lub danych wejściowych;
- notatka policyjna, raport analityczny lub postanowienie o zarzutach podaje ustalenia bez źródła, a późniejsze dokumenty je powtarzają;
- przygotowujesz apelację z zarzutem błędu w ustaleniach faktycznych lub obrazy art. 7 k.p.k. / art. 233 § 1 k.p.c.;
- chcesz sprawdzić, na jakich założeniach stoi własna linia obrony (tryb obronny, krok 11).

**Nie używaj samodzielnie, gdy:**
- dwa źródła mówią co innego o tym samym zdarzeniu - użyj `contradiction-hunt`;
- problem dotyczy legalności, autentyczności lub łańcucha przechowania dowodu - użyj `evidence-attack`;
- problem dotyczy wiarygodności konkretnego źródła - użyj `source-reliability`;
- oczekiwanego dowodu po prostu brak w aktach - użyj `missing-evidence` (assumption-exposure przekazuje tam ustalenia typu „założenie bez dowodu");
- założenie dotyczy wyłącznie wiedzy lub zamiaru i jest już zidentyfikowane - przekaż do `mens-rea-attack`.

## 3. Wejście

| Wejście | Wymagane | Opis |
|---|---|---|
| Twierdzenia przeciwnika | Tak | Akt oskarżenia, pozew, pisma, wnioski - z lokalizacją (tom, karta, strona, akapit) |
| Dokumenty pośrednie | Zalecane | Notatki urzędowe, raporty analityczne, postanowienia o przedstawieniu zarzutów, wnioski o areszt, opinie - z datą sporządzenia (potrzebne do drabiny certyfikacji, krok 6) |
| Uzasadnienie rozstrzygnięcia | Jeżeli istnieje | Wyrok, postanowienie, decyzja - dla trybu apelacyjnego |
| Materiał dowodowy | Tak | Źródła, na które powołuje się przeciwnik, i te, na które się nie powołuje |
| Graf sprawy | Zalecane | Obiekty i relacje z typem (`Direct`, `Inferred`, `Unverified`, `Missing`, `Contradictory`) i źródłem |
| Strona, którą reprezentujemy | Tak | Decyduje o tym, czyje założenia są atakowane, a czyje bronione |
| Rodzaj postępowania i etap | Tak | Rozkład ciężaru dowodu i standard dowodu zależą od procedury |

Jeżeli brakuje grafu, skill buduje graf roboczy z łańcuchów wnioskowania (krok 3) i oznacza wszystkie relacje jako zbudowane przez skill.

## 4. Zasady nadrzędne

1. **Fakt to tylko to, co ma źródło `Direct`.** Wszystko inne jest wnioskiem - nawet jeśli jest prawdopodobne, logiczne i powtórzone w pięciu dokumentach.
2. **Powtórzenie nie jest potwierdzeniem.** Twierdzenie przepisane z notatki do postanowienia, z postanowienia do aktu oskarżenia i z aktu oskarżenia do wyroku ma wartość pierwszego źródła, nie czterech.
3. **Pewność językowa nie jest pewnością dowodową.** „Niewątpliwie", „oczywiście", „bez wątpienia" to sygnał do sprawdzenia, nie argument.
4. **Ukryta przesłanka musi zostać wypowiedziana.** Skill zawsze rekonstruuje przesłankę przemilczaną (np. „kto ma dostęp do konta, zna wszystkie operacje") i podaje ją w brzmieniu dosłownym - bo w brzmieniu dosłownym zwykle widać, że jest fałszywa lub zbyt szeroka.
5. **Nie każde założenie warto atakować.** Atakuje się założenia nośne (krok 7). Kwestionowanie założeń oczywistych i nieistotnych osłabia wiarygodność obrony.
6. **Doświadczenie życiowe to też założenie.** Sąd może z niego korzystać, ale reguła musi być nazwana, prawdziwa w ogólności i pasować do konkretnego przypadku. Skill sprawdza wszystkie trzy elementy.
7. **Symetria.** Ta sama metoda działa przeciwko nam. Skill zawsze raportuje założenia, na których stoi własna argumentacja.
8. **Podstawa prawna do weryfikacji.** Przepisy są kierunkiem, nie pewnikiem. Skill nie tworzy sygnatur orzeczeń z pamięci; pisze „wymaga wyszukania orzecznictwa w zakresie: ...".

## 5. Klasyfikacja relacji

| Typ | Znaczenie | Rola w ujawnianiu założeń |
|---|---|---|
| `Direct` | Relacja bezpośrednio potwierdzona źródłem | Jedyny typ, który może być nazwany faktem. Punkt wyjścia każdego łańcucha |
| `Inferred` | Relacja wywnioskowana przez przeciwnika, organ, sąd lub system | Główny przedmiot analizy. Każda taka relacja musi mieć wskazane przesłanki i regułę wnioskowania |
| `Contradictory` | Relacje wzajemnie sprzeczne | Jeżeli przeciwnik rozstrzygnął sprzeczność bez uzasadnienia, wybór wersji jest założeniem (typ A12) |
| `Missing` | Oczekiwana relacja nieznaleziona | Przesłanka, która powinna mieć dowód, a go nie ma - założenie bez oparcia |
| `Unverified` | Relacja wymagająca potwierdzenia | Przesłanka podana jako fakt, a w rzeczywistości oparta na źródle niesprawdzonym |

**Reguła najsłabszego ogniwa:** wniosek ma status nie wyższy niż najsłabsza nośna przesłanka w jego łańcuchu. Jeżeli w łańcuchu jest choć jedna nośna przesłanka `Missing` lub `Unverified`, cały wniosek - niezależnie od tego, jak przeciwnik go nazywa - jest założeniem.

**Reguła przepisania (laundering):** jeżeli relacja `Inferred` lub `Unverified` w późniejszym dokumencie występuje jako stwierdzenie faktu bez nowego źródła, skill oznacza ją jako `Inferred (podniesione)` i rejestruje moment podniesienia (krok 6).

## 6. Taksonomia założeń

| Kod | Typ | Test | Przykład |
|---|---|---|---|
| A1 | Przesłanka ukryta | Czy między faktem a wnioskiem brakuje ogniwa, którego przeciwnik nie wypowiedział? | „A był prezesem, więc wiedział o przelewie" - przemilczane: „prezes zna każdy przelew spółki" |
| A2 | Maksyma doświadczenia | Czy wniosek opiera się na regule ogólnej („zwykle", „typowo", „zgodnie z doświadczeniem życiowym")? Czy reguła jest nazwana, prawdziwa i pasuje do przypadku? | „Osoba niewinna nie ucieka z miejsca zdarzenia" |
| A3 | Ciągłość lub zwyczaj | Czy z zachowania stałego lub wcześniejszego wywnioskowano konkretne zdarzenie? | „A zawsze zatwierdzał faktury, więc zatwierdził i tę" |
| A4 | Tożsamość | Czy osobę, rzecz lub konto utożsamiono z innym obiektem bez dowodu bezpośredniego? | „Telefon zarejestrowany na A = A rozmawiał"; „login A = A zalogował się" |
| A5 | Wiedza z dostępu | Czy z możliwości poznania informacji wywnioskowano jej poznanie? | „Dokument był w skrzynce A, więc go przeczytał" |
| A6 | Zamiar lub motyw | Czy zamiar, cel lub motyw przypisano z samego skutku lub korzyści? | „Skoro zyskał, to działał w tym celu" |
| A7 | Przyczynowość | Czy z następstwa czasowego lub współwystępowania wywnioskowano związek przyczynowy? | „Po spotkaniu nastąpił przelew, więc spotkanie dotyczyło przelewu" |
| A8 | Kompletność i wykluczenie | Czy przyjęto, że nie ma innego wyjaśnienia, innego sprawcy, innego źródła - bez sprawdzenia? | „Nikt inny nie miał dostępu" bez analizy uprawnień |
| A9 | Założenie metodologiczne | Czy wniosek biegłego lub analityka zależy od nieopisanej metody, próbki, kalibracji, danych wejściowych lub progu? | „Podpis nakreślony przez A" bez liczby wzorów porównawczych |
| A10 | Kwalifikacja w opisie faktu | Czy opis zachowania zawiera ocenę prawną, która przesądza o znamieniu? | „Wyłudził", „ukrył", „pozorna umowa", „wprowadził w błąd" zamiast opisu czynności |
| A11 | Założenie z autorytetu lub z przepisania | Czy twierdzenie pochodzi z notatki, mediów, innego postępowania, informacji „operacyjnej" - i zostało przejęte bez weryfikacji? | „Z ustaleń operacyjnych wynika..." bez wskazania źródła w aktach |
| A12 | Rozstrzygnięcie domyślne | Czy przy dwóch wersjach przyjęto jedną bez wyjaśnienia, dlaczego odrzucono drugą? | Przyjęcie zeznań świadka X bez odniesienia się do sprzecznych zeznań Y |
| A13 | Cyrkularność | Czy wniosek jest użyty jako przesłanka samego siebie? | „Spotkanie było zmową, bo uczestnicy byli w zmowie" |
| A14 | Skala i ekstrapolacja | Czy z próby, jednego okresu lub jednego przypadku wywnioskowano całość? | Szkoda za 3 lata wyliczona z 2 miesięcy |

Jedno twierdzenie może zawierać kilka założeń różnych typów. Każde rejestruje się osobno.

## 7. Procedura (algorytm)

Kroków nie wolno pomijać. Jeżeli krok jest niewykonalny, powód trafia do pola `weakness`.

### Krok 1. Ekstrakcja twierdzeń przeciwnika

- **Czynność:** z dokumentów przeciwnika (i uzasadnienia, jeżeli istnieje) wypisz twierdzenia `T1...Tn` - każde zdanie, które stwierdza coś o świecie i od którego coś w sprawie zależy.
- **Struktura:** `id`, `document`, `location`, `quote` (dosłownie), `function` (znamię / przesłanka roszczenia / okoliczność wymiaru kary lub wysokości / tło).
- **Reguła:** nie parafrazuj. Założenia często siedzą w pojedynczym słowie („świadomie", „wspólnie", „w celu", „wiedząc") i znikają przy streszczaniu.

### Krok 2. Skan markerów asercji

- **Czynność:** w każdym twierdzeniu oznacz markery, które sygnalizują możliwe założenie:

| Grupa | Markery (przykłady) | Co sygnalizuje |
|---|---|---|
| M1 - Pewność bez źródła | „niewątpliwie", „bez wątpienia", „oczywistym jest", „nie ulega wątpliwości", „jednoznacznie" | Twierdzenie może zastępować dowód siłą języka |
| M2 - Konieczność | „musiał", „nie mógł nie wiedzieć", „z konieczności", „siłą rzeczy" | Wniosek z możliwości przedstawiony jako konieczność (A1, A5) |
| M3 - Reguła ogólna | „zgodnie z doświadczeniem życiowym", „typowo", „zwykle", „jak wiadomo", „logicznym jest" | Maksyma doświadczenia (A2) |
| M4 - Strona podmiotowa | „świadomie", „celowo", „w celu", „wiedząc", „godząc się", „w porozumieniu" | Przypisanie wiedzy lub zamiaru (A5, A6) |
| M5 - Ocena prawna w opisie | „wyłudził", „przywłaszczył", „pozorny", „fikcyjny", „ukrył", „wprowadził w błąd" | Kwalifikacja w miejscu faktu (A10) |
| M6 - Źródło niejawne | „ustalono", „wiadomo", „z informacji wynika", „z ustaleń operacyjnych", strona bierna bez podmiotu | Brak wskazanego źródła (A11) |
| M7 - Całość i wykluczenie | „wszystkie", „nikt inny", „jedynie", „wyłącznie", „zawsze", „nigdy" | Założenie kompletności (A8, A14) |
| M8 - Przyczyna | „w wyniku", „wskutek", „doprowadził do", „w związku z", „po czym" | Przyczynowość (A7) |

- **Reguła:** brak markera nie oznacza braku założenia (najgroźniejsze założenia są wypowiedziane zwykłym trybem oznajmującym). Marker jest wskazówką priorytetu, nie warunkiem analizy - krok 3 wykonuje się dla każdego twierdzenia o funkcji innej niż tło.

### Krok 3. Rekonstrukcja łańcucha wnioskowania

- **Czynność:** każde twierdzenie `T` rozłóż na łańcuch:

```
F (fakty źródłowe) → P1, P2 ... Pn (przesłanki, w tym ukryte) → R (reguła wnioskowania) → W (wniosek = T)
```

- Dla każdego ogniwa zapisz:

| Pole | Treść |
|---|---|
| `id` | np. `T4-P2` |
| `statement` | przesłanka w brzmieniu dosłownym, zdaniem oznajmującym |
| `stated` | `wypowiedziana` (jest w tekście przeciwnika) / `ukryta` (zrekonstruowana przez skill) |
| `relation_type` | `Direct` / `Inferred` / `Unverified` / `Missing` / `Contradictory` |
| `source` | dokument, lokalizacja, cytat - albo „brak" |
| `assumption_type` | kod A1-A14, jeżeli ogniwo jest założeniem |

- **Reguła wypowiedzenia:** przesłankę ukrytą zapisz w najsłabszej postaci, która wystarcza do wniosku, i w postaci uniwersalnej, którą przeciwnik musiałby przyjąć, aby wniosek był konieczny. Przykład: wersja słaba „prezes zwykle wie o dużych przelewach"; wersja uniwersalna „prezes wie o każdym przelewie spółki". Jeżeli wniosek wymaga wersji uniwersalnej, a ta jest oczywiście fałszywa - to jest główny punkt ataku.
- **Reguła reguły:** jeżeli `R` jest maksymą doświadczenia (A2), zapisz ją dosłownie i sprawdź trzy warunki: (a) czy przeciwnik ją nazwał, (b) czy jest prawdziwa w ogólności, (c) czy w tej sprawie nie ma okoliczności, które wyłączają jej zastosowanie.

### Krok 4. Test nagiej postaci

- **Czynność:** przepisz każde twierdzenie `T` w postaci nagiej - bez markerów pewności, ocen prawnych i strony biernej, z jawnie wskazanym źródłem każdego elementu. Przykład:
  - **Jak stwierdzono:** „Oskarżony, działając świadomie i w porozumieniu z B, doprowadził do niekorzystnego rozporządzenia mieniem."
  - **Postać naga:** „A był obecny na spotkaniu z B [S5, `Direct`]. Po spotkaniu C wykonał przelew [S9, `Direct`]. Przyjęto, że A wiedział o celu przelewu [brak źródła, `Missing`]. Przyjęto, że A i B uzgodnili przelew [brak źródła, `Inferred` z obecności na spotkaniu]."
- **Wynik:** różnica między postacią stwierdzoną a nagą = lista założeń do dalszych kroków.
- **Reguła:** postać naga trafia do raportu. Jest to najskuteczniejsze narzędzie perswazyjne tego skilla - sąd widzi, ile z twierdzenia zostaje po usunięciu przymiotników.

### Krok 5. Śledzenie źródła każdej przesłanki

- **Czynność:** dla każdego ogniwa oznaczonego jako założenie ustal:
  - czy w materiale istnieje dowód, który mógłby je potwierdzić, ale przeciwnik go nie powołał (wtedy: założenie potwierdzalne - mniejsza wartość ataku);
  - czy istnieje dowód, który mu przeczy (wtedy: założenie sprzeczne z materiałem - przekazanie do `contradiction-hunt` lub `evidence-reversal`);
  - czy dowód tego rodzaju w ogóle mógłby istnieć i powinien zostać przeprowadzony (wtedy: przekazanie do `missing-evidence`).
- **Wynik:** status oparcia: `potwierdzone` / `potwierdzalne` / `nieoparte` / `sprzeczne z materiałem`.

### Krok 6. Drabina certyfikacji (śledzenie awansu założenia)

- **Czynność:** dla każdego założenia nośnego ułóż chronologicznie dokumenty, w których się pojawia (notatka → raport → postanowienie o zarzutach → wniosek o areszt → akt oskarżenia → uzasadnienie wyroku). Dla każdego szczebla zapisz:

| Pole | Treść |
|---|---|
| `document` | dokument i data |
| `location` | tom, karta, akapit |
| `wording` | dosłowne brzmienie |
| `certainty` | `hipoteza` („prawdopodobnie", „mogło") / `ustalenie` („ustalono") / `fakt` (tryb oznajmujący) / `oczywistość` („niewątpliwie") |
| `new_source` | czy na tym szczeblu pojawił się nowy dowód - tak (jaki) / nie |

- **Reguła:** wzrost `certainty` bez `new_source` = **awans bezpodstawny**. Rejestruj go z dokładnym wskazaniem szczebla, na którym nastąpił. Jest to samodzielne ustalenie i często najmocniejszy argument skilla: „Twierdzenie, które w notatce z 12.05 było hipotezą, w akcie oskarżenia jest faktem, choć między tymi dokumentami nie przeprowadzono żadnego dowodu w tym zakresie".
- **Reguła pierwszego źródła:** wartość dowodowa założenia równa się wartości szczebla, na którym pojawiło się po raz pierwszy. Jeżeli pierwszym szczeblem jest informacja operacyjna, anonimowe źródło lub publikacja medialna - zaznacz to w `sources`.

### Krok 7. Test nośności (usunięcia)

- **Czynność:** dla każdego założenia przeprowadź test usunięcia: załóż, że założenie jest fałszywe lub nieudowodnione, i sprawdź, co zostaje z twierdzenia `T` i z twierdzeń od niego zależnych.
- **Wynik:** nośność `L` (1-5):
  - 5 - bez założenia upada znamię czynu lub przesłanka roszczenia i nie ma innego łańcucha prowadzącego do tego samego wniosku;
  - 4 - upada znamię lub przesłanka, ale przeciwnik ma inny, słabszy łańcuch;
  - 3 - zmienia się kwalifikacja, wymiar kary, wysokość szkody lub roszczenia;
  - 2 - osłabia się wiarygodność narracji przeciwnika, ale rozstrzygnięcie się nie zmienia;
  - 1 - tło, bez wpływu.
- **Reguła łańcuchów równoległych:** jeżeli wniosek ma kilka niezależnych łańcuchów, nośność liczy się dla każdego osobno, a atak ma sens dopiero wtedy, gdy obejmuje wszystkie łańcuchy albo ten, na którym przeciwnik faktycznie się opiera.

### Krok 8. Generowanie alternatyw

- **Czynność:** dla każdego założenia o `L` ≥ 3 sformułuj hipotezy alternatywne `H1...Hn`, które są zgodne z tymi samymi faktami `Direct`, ale nie prowadzą do wniosku przeciwnika. Dla każdej hipotezy:
  - wskaż, czy ma oparcie w materiale (`Direct`, `Unverified`) czy jest tylko możliwa (`Inferred`);
  - sprawdź, czy materiał ją wyklucza.
- **Wynik:** liczba alternatyw niewykluczonych przez materiał oraz ocena `A` (1-5):
  - 5 - istnieje alternatywa z oparciem `Direct`, której materiał nie wyklucza;
  - 4 - istnieje alternatywa z oparciem `Unverified`;
  - 3 - istnieją alternatywy realistyczne, bez oparcia, ale niewykluczone;
  - 2 - alternatywy istnieją tylko teoretycznie;
  - 1 - materiał wyklucza alternatywy.
- **Reguła:** nie twórz alternatyw sprzecznych z własną linią obrony. Alternatywa, której nie zamierzamy bronić, może być użyta wyłącznie jako argument z wątpliwości (kierunek E3), nie jako wersja zdarzeń.

### Krok 9. Ciężar dowodu i standard

- **Czynność:** dla każdego założenia nośnego ustal:
  - kto ponosi ciężar wykazania tej okoliczności w danej procedurze;
  - jaki standard dowodu obowiązuje (w procesie karnym - pewność wykluczająca uzasadnione wątpliwości dla okoliczności obciążających; w cywilnym - zgodnie z rozkładem ciężaru dowodu);
  - czy przeciwnik może się powołać na domniemanie prawne lub faktyczne, i czy spełnił jego przesłanki (domniemanie faktyczne też wymaga wykazania faktu bazowego i reguły).
- **Wynik:** `burden` - `przeciwnik` / `my` / `sporne`; jeżeli `my` - założenie przeciwnika może być procesowo dopuszczalne i atak należy przeformułować na przeciwdowód.

### Krok 10. Kierunek ekspozycji

Wybierz dokładnie jeden kierunek główny (może być jeden pomocniczy):

| Kod | Kierunek | Kiedy |
|---|---|---|
| E1 | Żądanie dowodu | Założenie nieoparte, ciężar po stronie przeciwnika - zmusić do wskazania źródła |
| E2 | Ujawnienie przesłanki ukrytej | Przesłanka w wersji uniwersalnej jest fałszywa lub zbyt szeroka - wypowiedzieć ją na głos |
| E3 | Argument z wątpliwości | Istnieją alternatywy niewykluczone (`A` ≥ 3), standard dowodu nie został osiągnięty |
| E4 | Awans bezpodstawny | Drabina certyfikacji wykazuje wzrost pewności bez nowego źródła |
| E5 | Wadliwa maksyma | Reguła doświadczenia nienazwana, fałszywa w ogólności albo niepasująca do sprawy |
| E6 | Rozdzielenie faktu i kwalifikacji | Opis faktu zawiera ocenę prawną (A10) - żądać opisu zachowania |
| E7 | Atak metodologiczny | Założenie w opinii biegłego lub analizie (A9) - pytania, opinia uzupełniająca, inny biegły |
| E8 | Obrona własnego założenia | Założenie w naszej argumentacji (tryb obronny) |

- **Reguła spójności:** nie wolno atakować założenia przeciwnika tego samego typu, na którym opiera się nasza linia obrony (np. kwestionować maksymy „kto ma dostęp, ten wie" i jednocześnie twierdzić, że świadek oskarżenia „musiał wiedzieć" o czymś, bo miał dostęp do dokumentu). Sprawdź to przed wydaniem wyniku.

### Krok 11. Tryb obronny - własne założenia

- **Czynność:** powtórz kroki 3-8 dla naszej linii obrony (wyjaśnienia, pisma, teza dowodowa naszych wniosków). Dla każdego założenia nośnego przygotuj:
  - źródło, które je potwierdza, albo plan jego pozyskania;
  - ocenę, czy przeciwnik może zastosować wobec nas ten sam manewr;
  - rekomendację: przeprowadzić dowód wyprzedzająco, przeformułować tezę na słabszą (bez założenia), albo zrezygnować z elementu argumentacji.
- **Wynik:** osobna sekcja raportu z kierunkiem E8.

### Krok 12. Ocena i priorytet

- `L` - nośność (krok 7), 1-5;
- `G` - luka dowodowa, 1-5: 5 = przesłanka `Missing` i dowodu nie da się już przeprowadzić; 4 = `Missing`, dowód możliwy, ale nie przeprowadzony; 3 = `Inferred` z jawnie wskazaną, ale wątpliwą regułą; 2 = `Unverified`, potwierdzalne; 1 = `Inferred`, ale silnie wsparte innymi `Direct`;
- `A` - alternatywy (krok 8), 1-5;
- `K` - współczynnik ciężaru dowodu: `przeciwnik` = 1,0; `sporne` = 0,6; `my` = 0,3. Dodatkowo × 1,2, jeżeli stwierdzono awans bezpodstawny (krok 6), maksymalnie 1,2.

**Priorytet = L × G × A × K** (maks. 150).

| Priorytet | Kategoria | Postępowanie |
|---|---|---|
| ≥ 60 | Krytyczne | Główna oś pisma, przesłuchania, głosu końcowego lub zarzutu apelacyjnego |
| 30-59 | Istotne | Element argumentacji i pytań do świadków lub biegłych |
| 10-29 | Pomocnicze | Wykorzystać w ocenie całokształtu, zbiorczo |
| < 10 | Odrzucone | Nie zgłaszać; zostaje w notatce roboczej |

### Krok 13. Pytanie ekspozycyjne i dobór manewru

- **Czynność:** dla każdego założenia o priorytecie ≥ 30 sformułuj **pytanie ekspozycyjne** - jedno pytanie, na które przeciwnik (świadek, biegły, oskarżyciel) może odpowiedzieć tylko na dwa sposoby: wskazując źródło albo przyznając, że go nie ma. Przykłady:
  - „Z jakiego dokumentu lub zeznania wynika, że A zapoznał się z treścią tej wiadomości?"
  - „Ile wzorów porównawczych pisma A biegły miał do dyspozycji i z jakiego okresu pochodziły?"
  - „Jaki dowód przeprowadzono między notatką z 12.05 a aktem oskarżenia w zakresie obecności A?"
- **Dobór manewru** - podstawy prawne to kierunek do weryfikacji w aktualnym stanie prawnym i dla właściwej procedury:

| Sytuacja | Typowy manewr | Kierunek podstawy prawnej do weryfikacji (proces karny) |
|---|---|---|
| E1 - założenie nieoparte w akcie oskarżenia | Wskazanie braku dowodu w piśmie i głosie końcowym; argument z ciężaru dowodu | art. 5 § 1 i 2, art. 7, art. 74 § 1 k.p.k. |
| E2, E5 - przesłanka ukryta, wadliwa maksyma | Wypowiedzenie przesłanki w piśmie; zarzut dowolnej oceny dowodów | art. 7, art. 410 k.p.k. |
| E3 - alternatywy niewykluczone | Argument z niedających się usunąć wątpliwości | art. 5 § 2 k.p.k. |
| E4 - awans bezpodstawny | Zestawienie drabiny certyfikacji w piśmie, głosie końcowym, apelacji | art. 7, art. 410, art. 424 § 1 pkt 1 k.p.k. |
| E6 - kwalifikacja w opisie faktu | Wniosek o sprecyzowanie opisu czynu; zarzut co do opisu czynu | art. 332 § 1 pkt 2, art. 413 § 2 pkt 1 k.p.k. |
| E7 - założenie metodologiczne biegłego | Pytania do biegłego, wniosek o opinię uzupełniającą lub innego biegłego | art. 193, art. 201 k.p.k. |
| Założenie przejęte z czynności operacyjnych (A11) | Żądanie wskazania dowodu procesowego; zarzut oparcia ustaleń na materiale pozaprocesowym | art. 7, art. 410, art. 393 k.p.k. |
| Apelacja - założenie nośne w uzasadnieniu | Zarzut błędu w ustaleniach faktycznych lub obrazy przepisów o ocenie dowodów | art. 438 pkt 2 i 3, art. 424 § 1 pkt 1 k.p.k. |

W procesie cywilnym analogiczne kierunki: art. 6 k.c. (ciężar dowodu), art. 231 k.p.c. (domniemanie faktyczne - wymaga wykazania faktu bazowego), art. 233 § 1 k.p.c. (ocena dowodów), art. 278 i 286 k.p.c. (biegły, opinia uzupełniająca) - do weryfikacji.

**Reguły taktyczne:**
- Jeżeli przeciwnik może łatwo uzupełnić dowód (`G` = 2), ujawnienie założenia przed sądem pierwszej instancji może go do tego skłonić. Rozważ, czy nie lepiej zachować argument na głos końcowy lub apelację, i zapisz to w `action`.
- Jeżeli `G` ≥ 4 i dowodu nie da się już przeprowadzić - ujawniaj wcześnie: im dłużej założenie funkcjonuje w aktach jako fakt, tym trudniej je potem zakwestionować.
- Pytanie ekspozycyjne zadawaj świadkowi lub biegłemu dopiero po utrwaleniu odpowiedzi, które zamykają drogę do improwizowanego źródła (np. najpierw: „czy rozmawiał pan z A o tym przelewie?", potem: „skąd więc wiadomo, że A o nim wiedział?").

### Krok 14. Bramka jakości

Wynik nie zostaje wydany, dopóki każda odpowiedź nie brzmi „tak":

- [ ] Każde twierdzenie przeciwnika ma dosłowny cytat i lokalizację.
- [ ] Każda przesłanka ukryta jest zapisana dosłownie, w wersji słabej i uniwersalnej.
- [ ] Żaden element oznaczony jako fakt nie ma typu innego niż `Direct`.
- [ ] Każde założenie nośne ma wykonaną drabinę certyfikacji albo zapis w `weakness`, dlaczego nie.
- [ ] Wykonano test usunięcia i oceniono nośność dla każdego założenia.
- [ ] Alternatywy nie są sprzeczne z własną linią obrony albo oznaczono je jako wyłącznie argument z wątpliwości.
- [ ] Sprawdzono rozkład ciężaru dowodu.
- [ ] Sprawdzono regułę spójności (krok 10).
- [ ] Wykonano tryb obronny albo zapisano w `weakness`, dlaczego nie.
- [ ] Podstawy prawne oznaczono „do weryfikacji"; brak wymyślonych sygnatur.

## 8. Kontrakt wyjściowy

Jedno ustalenie = jedno założenie nośne (albo jedna drabina certyfikacji z awansem bezpodstawnym). Ustalenia sortowane malejąco według priorytetu.

### 8.1. Pola obowiązkowe

| Pole | Wymaganie w tym skillu |
|---|---|
| `maneuver` | `assumption-exposure/<kod typu>-<kierunek>`, np. `assumption-exposure/A5-E2` |
| `target` | Twierdzenie przeciwnika (z lokalizacją), którego dotyczy założenie, oraz znamię lub przesłanka, od której zależy |
| `thesis` | Jedno zdanie: jakie założenie podano jako fakt i co upada bez niego |
| `evidence_for` | Materiał wskazujący, że twierdzenie jest założeniem: brak źródła, alternatywy z oparciem, awans bez nowego dowodu - z typem relacji |
| `evidence_against` | Materiał, który wspiera założenie przeciwnika lub pozwala je potwierdzić |
| `sources` | Dokumenty, lokalizacje i dosłowne cytaty - twierdzenia przeciwnika i każdego szczebla drabiny |
| `inferences` | Każdy wniosek skilla osobno - w szczególności zrekonstruowane przesłanki ukryte - z oznaczeniem `Inferred` i wskazaniem, z czego wyprowadzony |
| `counterattack` | Jak przeciwnik może wykazać założenie lub obronić je jako dopuszczalne domniemanie faktyczne albo maksymę doświadczenia |
| `weakness` | Słabość naszego ataku (np. dowód łatwy do uzupełnienia, kolizja z własnym założeniem, alternatywa bez oparcia) |
| `legal_basis` | Kierunek podstawy prawnej z adnotacją „do weryfikacji" |
| `action` | Konkretna czynność, moment jej podjęcia, forma i pytanie ekspozycyjne |
| `confidence` | `wysoka` / `średnia` / `niska` według pkt 8.3 |

### 8.2. Pola dodatkowe tego skilla

| Pole | Opis |
|---|---|
| `assumption_type` | Kod A1-A14 (może być kilka) |
| `claim_as_stated` | Twierdzenie przeciwnika w brzmieniu oryginalnym |
| `naked_form` | Postać naga z kroku 4 |
| `markers` | Wykryte markery asercji M1-M8 |
| `premise_chain` | Łańcuch F → P → R → W z typem relacji i źródłem każdego ogniwa |
| `hidden_premise` | Przesłanka ukryta: `weak_form`, `universal_form`, która jest wymagana do wniosku |
| `support_status` | `potwierdzone` / `potwierdzalne` / `nieoparte` / `sprzeczne z materiałem` |
| `certification_ladder` | Szczeble z dokumentem, datą, brzmieniem, poziomem pewności i nowym źródłem; wskazanie awansu bezpodstawnego |
| `load_bearing` | Wynik testu usunięcia: co upada, czy istnieją łańcuchy równoległe |
| `alternatives` | Hipotezy alternatywne z oparciem i statusem wykluczenia |
| `burden` | `przeciwnik` / `my` / `sporne`, ze standardem dowodu |
| `exposure_question` | Pytanie ekspozycyjne z kroku 13 |
| `exposure` | Kierunek E1-E8 |
| `scores` | `L`, `G`, `A`, `K`, priorytet, kategoria |
| `handoff` | `contradiction-hunt`, `missing-evidence`, `evidence-attack`, `evidence-reversal`, `source-reliability`, `mens-rea-attack`, `argument-reversal` lub `brak` |

### 8.3. Poziom pewności

Poziom pewności dotyczy ustalenia skilla („to jest założenie, a nie fakt"), nie tego, czy założenie jest fałszywe.

| Poziom | Warunek |
|---|---|
| `wysoka` | Przesłanka nośna jest `Missing` po pełnym przeszukaniu materiału, albo drabina certyfikacji wykazuje awans bez nowego źródła na udokumentowanym szczeblu |
| `średnia` | Przesłanka nośna jest `Inferred` z regułą wątpliwą lub nienazwaną, albo `Unverified`; materiał przeszukano |
| `niska` | Materiał niekompletny (brak części akt, brak dokumentów pośrednich), przesłankę ukrytą zrekonstruowano bez pewności co do rozumowania przeciwnika |

### 8.4. Szablon (JSON)

```json
{
  "maneuver": "assumption-exposure/A5-E2",
  "target": {
    "claim": "T4: A działał świadomie, wiedząc o przeznaczeniu przelewu",
    "location": "akt oskarżenia, s. 3, akapit 2",
    "element": "strona podmiotowa - wiedza"
  },
  "thesis": "",
  "evidence_for": [
    { "source": "", "location": "", "quote": "", "relation_type": "Missing" }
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
  "action": { "step": "", "timing": "", "form": "", "exposure_question": "" },
  "confidence": "wysoka",
  "assumption_type": ["A5", "A1"],
  "claim_as_stated": "",
  "naked_form": "",
  "markers": ["M2", "M4"],
  "premise_chain": [
    { "id": "T4-F1", "statement": "", "stated": "wypowiedziana", "relation_type": "Direct", "source": "" },
    { "id": "T4-P1", "statement": "", "stated": "ukryta", "relation_type": "Missing", "source": "brak", "assumption_type": "A5" },
    { "id": "T4-R", "statement": "", "stated": "ukryta", "relation_type": "Inferred", "source": "brak", "assumption_type": "A2" }
  ],
  "hidden_premise": { "weak_form": "", "universal_form": "", "required": "universal_form" },
  "support_status": "nieoparte",
  "certification_ladder": [
    { "document": "notatka urzędowa", "date": "", "location": "", "wording": "", "certainty": "hipoteza", "new_source": "nie" },
    { "document": "akt oskarżenia", "date": "", "location": "", "wording": "", "certainty": "oczywistość", "new_source": "nie", "unjustified_promotion": true }
  ],
  "load_bearing": { "falls_without": "", "parallel_chains": [] },
  "alternatives": [
    { "id": "H1", "statement": "", "support": "Direct", "excluded_by_record": false }
  ],
  "burden": { "party": "przeciwnik", "standard": "" },
  "exposure_question": "",
  "exposure": "E2",
  "scores": { "L": 0, "G": 0, "A": 0, "K": 0, "priority": 0, "category": "" },
  "handoff": "mens-rea-attack"
}
```

### 8.5. Raport dla prawnika

Po liście ustaleń w formacie kontraktu skill wydaje raport:

1. **Mapa założeń** - twierdzenia przeciwnika × założenia, z nośnością i statusem oparcia.
2. **Postaci nagie** - dla twierdzeń krytycznych: brzmienie oryginalne i postać naga, jedno pod drugim.
3. **Przesłanki ukryte** - wypowiedziane dosłownie, w wersji słabej i uniwersalnej.
4. **Drabiny certyfikacji** - dla każdego awansu bezpodstawnego: szczeble, daty, cytaty, moment awansu.
5. **Założenia krytyczne i istotne** - po jednym akapicie: założenie, co bez niego upada, alternatywy, pytanie ekspozycyjne, manewr, moment.
6. **Tryb obronny** - założenia w naszej argumentacji i plan ich zabezpieczenia.
7. **Odrzucone** - założenia nienośne lub dopuszczalne, krótko, żeby ich nie zgłaszać ponownie.
8. **Przekazania** - co trafia do innych skilli i dlaczego.

## 9. Przykład (ilustracyjny, dane fikcyjne)

**Twierdzenie przeciwnika:**
- `T4` - akt oskarżenia (s. 3, akap. 2): „Oskarżony A, jako prezes zarządu spółki X, niewątpliwie wiedział o przelewie z 14.03 na rzecz spółki Y, albowiem jego treść została mu przesłana na służbową skrzynkę pocztową, a zgodnie z doświadczeniem życiowym prezes zarządu kontroluje istotne operacje finansowe spółki."

**Materiał:**
- `S3` - wydruk wiadomości e-mail (t. II, k. 140): wiadomość z 13.03, 22:47, od C do A i do skrzynki ogólnej księgowości, w temacie „rozliczenia - marzec", treść przelewu w załączniku. `Direct` co do wysłania.
- `S4` - brak w aktach logów serwera pocztowego dotyczących otwarcia wiadomości lub załącznika. `Missing`.
- `S6` - zeznanie księgowej D (t. II, k. 201): „Przelewy do 50 000 zł zatwierdzałam sama, prezes zatwierdzał tylko powyżej." Przelew z 14.03: 38 000 zł (`S9`, `Direct`).
- `S10` - wydruk z systemu kadrowego (t. III, k. 12): urlop A w dniach 10-17.03. `Direct`.
- Notatka urzędowa z 02.05 (t. I, k. 15): „Prawdopodobnie prezes A mógł mieć wiedzę o przelewie, gdyż był adresatem korespondencji."
- Postanowienie o przedstawieniu zarzutów z 20.06 (t. I, k. 60): „A wiedział o przelewie, gdyż był adresatem korespondencji."

**Przebieg:**
- Krok 2: markery M1 („niewątpliwie"), M3 („zgodnie z doświadczeniem życiowym"), M4 („wiedział").
- Krok 3: łańcuch:
  - `F1` - e-mail wysłano na skrzynkę A [S3, `Direct`];
  - `P1` (ukryta, A5) - A otworzył wiadomość i załącznik [`Missing`];
  - `P2` (ukryta, A5) - A zrozumiał, że załącznik dotyczy przelewu na rzecz Y [`Missing`];
  - `R` (A2) - prezes kontroluje istotne operacje finansowe [`Inferred`, reguła nazwana, ale niezbadana];
  - przesłanka ukryta w wersji uniwersalnej: „prezes zna treść każdej wiadomości, której jest adresatem, i każdego przelewu spółki".
- Krok 4: postać naga: „Na skrzynkę A wysłano 13.03 o 22:47 wiadomość z załącznikiem dotyczącym przelewu [S3]. Przyjęto, że A ją otworzył i zapoznał się z załącznikiem [brak źródła]. Przyjęto, że prezes kontroluje istotne operacje spółki [reguła ogólna, niewykazana w tej spółce]."
- Krok 5: `P1` - nieoparte, potwierdzalne tylko logami, których nie zabezpieczono. `R` - sprzeczne z materiałem: S6 wskazuje, że przelewy poniżej 50 000 zł nie trafiały do prezesa.
- Krok 6: drabina certyfikacji: notatka 02.05 - „prawdopodobnie mógł mieć wiedzę" (hipoteza) → postanowienie 20.06 - „wiedział" (fakt) → akt oskarżenia - „niewątpliwie wiedział" (oczywistość). Między szczeblami nie przeprowadzono żadnego dowodu dotyczącego wiedzy A. **Awans bezpodstawny** na szczeblu postanowienia z 20.06.
- Krok 7: bez `P1` i `R` upada strona podmiotowa; przeciwnik nie ma innego łańcucha dotyczącego wiedzy A. `L` = 5.
- Krok 8: `H1` - A był na urlopie i nie czytał poczty służbowej [S10, `Direct` co do urlopu; nieczytanie - `Inferred`]; `H2` - przelew mieścił się w samodzielnych uprawnieniach księgowej i nie wymagał wiedzy prezesa [S6, S9, `Direct`]. Żadna nie jest wykluczona. `A` = 5.
- Krok 9: ciężar dowodu - oskarżyciel; standard - pewność wykluczająca uzasadnione wątpliwości.
- Krok 10: główny kierunek E2 (wypowiedzenie przesłanki uniwersalnej), pomocniczy E4 (awans bezpodstawny). Kontrola spójności: obrona nie twierdzi nigdzie, że ktoś „musiał wiedzieć" z samego dostępu do informacji - zgodne.
- Krok 12: `L` = 5, `G` = 5 (logi nie zostały zabezpieczone - jeżeli upłynął okres retencji, dowodu nie da się przeprowadzić; do weryfikacji), `A` = 5, `K` = 1,0 × 1,2 = 1,2 → priorytet 150 → **Krytyczne**.

**Ustalenie (skrót):**
- `thesis`: Wiedza A o przelewie nie wynika z żadnego dowodu - opiera się na założeniu, że adresat wiadomości zna jej treść, i na regule ogólnej sprzecznej z zeznaniem księgowej o progu zatwierdzania; założenie to awansowało od hipotezy do „oczywistości" bez nowego dowodu.
- `counterattack`: prokurator może wnioskować o przesłuchanie C co do tego, czy rozmawiał z A o przelewie, oraz o pozyskanie logów serwera pocztowego, jeżeli jeszcze istnieją; może też twierdzić, że prezes mógł mieć dostęp do poczty zdalnie w czasie urlopu.
- `weakness`: `H1` (A nie czytał poczty) jest tylko `Inferred` - jeżeli logi istnieją i wykażą otwarcie wiadomości, ta alternatywa upadnie. Dlatego `H2` (próg uprawnień) jest bezpieczniejsza jako wersja główna, a `H1` - tylko jako argument z wątpliwości. Przed ujawnieniem ustalić, czy logi mogą jeszcze zostać pozyskane.
- `action`: (1) ustalić u administratora spółki, czy logi poczty z marca istnieją - przed jakimkolwiek ujawnieniem argumentu; (2) w toku przesłuchania D na rozprawie utrwalić próg 50 000 zł i praktykę zatwierdzania; (3) pytanie ekspozycyjne do świadka C: „Czy rozmawiał pan z A o tym przelewie przed 14.03 lub po nim?"; (4) w głosie końcowym zestawić postać stwierdzoną i nagą oraz drabinę certyfikacji (k. 15 → k. 60 → akt oskarżenia).
- `legal_basis`: art. 5 § 2, art. 7, art. 410 k.p.k. - do weryfikacji; wymaga wyszukania orzecznictwa w zakresie: przypisania wiedzy członkowi zarządu na podstawie samej funkcji.
- `handoff`: `mens-rea-attack` (wiedza A), `missing-evidence` (logi serwera pocztowego), `evidence-reversal` (S6 i S10 jako dowody korzystne).
- `confidence`: wysoka.

## 10. Błędy zakazane

- Nazywanie faktem czegokolwiek, co nie ma źródła `Direct`.
- Parafrazowanie twierdzenia przeciwnika zamiast cytowania - założenie znika razem z pominiętym słowem.
- Rekonstruowanie przesłanki ukrytej w wersji, której przeciwnik nie potrzebuje do swojego wniosku (atak na słomianą kukłę).
- Traktowanie powtórzenia twierdzenia w kolejnych dokumentach jako jego potwierdzenia.
- Kwestionowanie każdego założenia z równą siłą, w tym oczywistych i nienośnych - lista bez priorytetów osłabia wiarygodność zarzutów istotnych.
- Atakowanie maksymy doświadczenia jako takiej, bez wykazania, że jest fałszywa albo nie pasuje do sprawy.
- Przedstawianie alternatywy bez oparcia jako wersji zdarzeń zamiast jako argumentu z wątpliwości.
- Formułowanie alternatyw sprzecznych z własną linią obrony.
- Atakowanie u przeciwnika założenia tego samego typu, na którym opiera się nasza argumentacja.
- Ujawnianie założenia, które przeciwnik może łatwo uzupełnić dowodem, bez oceny momentu taktycznego.
- Pomijanie założeń we własnej argumentacji.
- Podawanie przepisów jako pewnych i tworzenie sygnatur orzeczeń z pamięci.

## 11. Współpraca z innymi skillami

| Skill | Co przekazuje assumption-exposure | Co otrzymuje |
|---|---|---|
| `contradiction-hunt` | Założenia sprzeczne z materiałem; rozstrzygnięcia domyślne (A12) do analizy pary | Sprzeczności rozstrzygnięte przez przeciwnika bez uzasadnienia jako kandydaci A12 |
| `missing-evidence` | Przesłanki `Missing`, dla których dowód mógł lub powinien zostać przeprowadzony | Lista dowodów nieprzeprowadzonych - wejście do kroku 5 |
| `evidence-attack` | Założenia metodologiczne (A9) w opiniach i analizach | Karty dowodów z opisem metody i sposobu pozyskania |
| `source-reliability` | Założenia pochodzące z jednego źródła o nieustalonej wiarygodności (A11) | Ocena wiarygodności źródła, z którego pochodzi pierwszy szczebel drabiny certyfikacji |
| `evidence-reversal` | Fakty `Direct`, na których opierają się alternatywy (krok 8) | Interpretacja dowodów przeciwnika na naszą korzyść |
| `evidence-contamination` | Założenia, które mogły wpłynąć na późniejsze relacje świadków (świadek poznał tezę przed przesłuchaniem) | Informacja o skażeniu źródła - wpływa na ocenę `G` |
| `mens-rea-attack` | Założenia typu A5 i A6 dotyczące wiedzy i zamiaru | Ocena udokumentowania strony podmiotowej |
| Skille piszące (głos końcowy, apelacja, pisma) | Postaci nagie, drabiny certyfikacji, pytania ekspozycyjne, ustalenia Krytyczne i Istotne | Tekst procesowy |

<!-- lexai-skill: wersja=1.0.0; kontrakt=lex-skill-contract-v1 -->
