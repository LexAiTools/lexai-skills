# Skill: Konfrontacja świadka (witness-confrontation)

> **Kiedy używać:** gdy prawnik wskaże w poleceniu manewr „Konfrontacja świadka” (witness confrontation)

**Opis:** Przygotowanie konfrontacji świadka ze sprzecznościami (wewnętrznymi i zewnętrznymi) – od rejestru wypowiedzi, przez klasyfikację sprzeczności i test ryzyka, po gotowy plan pytań i rekomendowany manewr procesowy.

## 1. Cel

Wskazać, które sprzeczności w zeznaniach świadka (oraz między zeznaniami a pozostałym materiałem dowodowym) realnie nadają się do wykorzystania, ocenić ryzyko ich użycia i przygotować gotowy plan konfrontacji: instrument procesowy, sekwencję pytań, plan awaryjny i ocenę, czy konfrontację w ogóle warto przeprowadzać.

Skill nie szuka „wszystkich różnic”. Szuka sprzeczności **istotnych, udokumentowanych i bezpiecznych do użycia**.

## 2. Zasady nadrzędne

1. **Każdy wniosek musi być prześledzalny do źródła** (dokument, strona, wiersz/minuta nagrania, cytat). Bez źródła – brak wniosku.
2. **Nie wolno mieszać faktów potwierdzonych dokumentem z wnioskami systemu.** Każde ustalenie ma oznaczenie typu relacji (sekcja 3). Do pytań konfrontacyjnych trafiają wyłącznie relacje `Direct`.
3. **Nie cytuj z pamięci.** Cytat świadka przytaczaj dosłownie, ze wskazaniem karty, daty i formy zapisu (protokół, notatka, nagranie). Parafrazę oznacz jako parafrazę.
4. **Zasada bezpieczeństwa pytania:** nie planuj pytania, na które odpowiedź nie jest znana albo której nie da się zamknąć dokumentem.
5. **Podstawy prawne podawaj wyłącznie jako wymagające weryfikacji** przez prawnika (aktualne brzmienie, orzecznictwo). Skill wskazuje kierunek, nie rozstrzyga.
6. **Brak danych = pytanie do użytkownika**, nie domysł. Jeśli brakuje którejś z wypowiedzi świadka, zaznacz to jako lukę (`Missing`) i wskaż, czego trzeba.

## 3. Klasyfikacja relacji (obowiązuje w całej analizie)

| Typ | Znaczenie | Użycie w konfrontacji |
|---|---|---|
| **Direct** | Relacja bezpośrednio potwierdzona źródłem (cytat, dokument, nagranie) | Wolno oprzeć na niej pytanie i zarzut sprzeczności |
| **Inferred** | Relacja wywnioskowana (z kontekstu, kolejności zdarzeń, wiedzy ogólnej) | Wymaga uzasadnienia źródłowego; bez niego tylko hipoteza robocza, nie pytanie |
| **Contradictory** | Dwie relacje wzajemnie się wykluczające | Główny przedmiot analizy; zawsze wskaż obie strony ze źródłem |
| **Missing** | Relacja oczekiwana, a niezałożona w aktach (np. brak wzmianki o fakcie, który świadek powinien był podać) | Sprzeczność przez przemilczenie; wymaga ostrożności (patrz krok 6) |
| **Unverified** | Relacja wymagająca potwierdzenia (np. odnotowana w notatce bez protokołu, ze słów trzeciej osoby) | Najpierw zweryfikować, dopiero potem rozważać użycie |

Każda sprzeczność, wniosek i pytanie w wyniku ma przypisany typ relacji.

## 4. Dane wejściowe

Wymagane:
- Świadek (kto, jaka rola w sprawie, relacja do stron).
- Wszystkie dostępne wypowiedzi świadka (zawiadomienie, notatki urzędowe, protokoły z przesłuchań, zeznania z rozprawy, wiadomości, nagrania).
- Teza obrony / cel konfrontacji (np. podważenie wiarygodności, wykazanie niemożliwości zdarzenia, wydobycie korzystnego faktu).

Pomocnicze: graf sprawy (obiekty i relacje), dokumentacja, monitoring, billingi, opinie biegłych, zeznania innych świadków, etap postępowania (przygotowawcze / jurysdykcyjne).

## 5. Procedura

### Krok 1. Rejestr wypowiedzi
Zbuduj chronologiczny rejestr wszystkich wypowiedzi świadka. Dla każdej:
- identyfikator (np. W1, W2…), data, forma (protokół / notatka / nagranie / pismo),
- sygnatura i karty akt,
- kto przesłuchiwał, w jakim charakterze, czy było pouczenie,
- czy świadek zapoznał się z treścią i ją podpisał, czy zgłosił uwagi,
- czy wypowiedź jest zapisem dosłownym, czy streszczeniem sporządzonym przez funkcjonariusza.

Oznacz luki: brak protokołu, brak nagrania, notatka zamiast protokołu (`Unverified`).

### Krok 2. Rozbicie na twierdzenia atomowe
Każdą wypowiedź rozbij na pojedyncze twierdzenia (jedno twierdzenie = jeden fakt). Dla każdego zapisz:
- **Kto / co / kiedy / gdzie / jak**,
- **źródło wiedzy świadka:** własna obserwacja, relacja innej osoby, domysł, wniosek,
- **stopień pewności** deklarowany przez świadka („na pewno”, „chyba”, „nie pamiętam”),
- cytat dosłowny z lokalizacją.

### Krok 3. Zmapowanie w grafie
Przypisz twierdzenia do obiektów (osoby, miejsca, przedmioty, zdarzenia, dokumenty) i relacji. Dla każdej relacji określ typ (sekcja 3). Zaznacz, które relacje świadek wskazuje wprost (`Direct`), a które dopiero z nich wynikają (`Inferred`).

### Krok 4. Wykrywanie sprzeczności
Porównaj twierdzenia atomowe w trzech płaszczyznach i oznacz każdy wykryty przypadek typem sprzeczności:

**A. Wewnętrzne (między wypowiedziami tego samego świadka)**
- A1. Odwrócenie – twierdzenie przeciwne.
- A2. Ewolucja – nowe, coraz bardziej obciążające szczegóły pojawiające się z czasem.
- A3. Pominięcie – fakt istotny nieujawniony wcześniej, mimo pytania lub oczywistej okazji.
- A4. Zmiana źródła wiedzy – „widziałem” zamiast „słyszałem” (lub odwrotnie).
- A5. Zmiana pewności – od „nie pamiętam” do pełnej pewności.

**B. Zewnętrzne (zeznanie vs. inne dowody)**
- B1. Sprzeczność z dowodem rzeczowym lub dokumentem.
- B2. Sprzeczność z zapisem techniczym (monitoring, billing, metadane, logi).
- B3. Sprzeczność z zeznaniami innych świadków.
- B4. Sprzeczność z opinią biegłego.

**C. Logiczne i fizyczne**
- C1. Niemożliwość czasowa lub przestrzenna (nie mógł być / widzieć / słyszeć).
- C2. Niemożliwość percepcyjna (odległość, oświetlenie, przeszkoda, stan świadka).
- C3. Wewnętrzna niespójność jednej wypowiedzi.

Każdą sprzeczność zapisz w macierzy: *twierdzenie 1 (źródło) ↔ twierdzenie 2 / dowód (źródło) → typ sprzeczności → typ relacji*.

### Krok 5. Ocena istotności
Dla każdej sprzeczności oceń:
- czy dotyczy **sedna** (znamię czynu, sprawstwo, wina, tożsamość, czas, miejsce), czy **peryferii** (szczegół poboczny),
- czy dotyka **sposobu, w jaki świadek wie to, co mówi** (źródło wiedzy),
- czy po jej wykazaniu zmienia się ocena wiarygodności w obszarze istotnym dla sprawy,
- czy trzeba najpierw usunąć sprzeczność wątpliwą, żeby nie rozmywać mocnej.

Sprzeczności peryferyjne wykorzystuj tylko jako ewentualny dodatek do mocnej, nigdy jako oś konfrontacji.

### Krok 6. Test wyjaśnień niewinnych
Dla każdej sprzeczności wypisz wszystkie rozsądne wyjaśnienia, jakie poda świadek lub prokurator, i sprawdź je źródłowo:
- upływ czasu i naturalne zniekształcenia pamięci,
- inne sformułowanie pytania (czy świadek odpowiadał na to samo pytanie?),
- błąd lub skrót protokolanta, brak dosłowności zapisu,
- okoliczności przesłuchania (stres, pośpiech, brak pouczenia),
- sprzeczność pozorna (różne zdarzenia, różne pojęcia, różne godziny),
- przemilczenie wynikające z braku pytania (dla `Missing`: czy świadek w ogóle był o to pytany?).

Wynik testu: sprzeczność **odporna** / **częściowo odporna** / **wątpliwa**. Do konfrontacji kwalifikuj tylko pierwsze dwie kategorie.

### Krok 7. Test ryzyka
Zanim zbudujesz pytania, odpowiedz na:
1. Czy zaprzeczenie świadka da się przełamać dokumentem lub nagraniem na sali?
2. Czy świadek może odpowiedzią **naprawić** swoją wersję lub dodać nowe, szkodliwe fakty?
3. Czy konfrontacja nie uwiarygodni świadka (np. wyjaśni on sprzeczność przekonująco)?
4. Czy pytanie nie otwiera tematu, który obrona dotąd skutecznie omijała?
5. Czy sprzeczność nie jest korzystna bardziej w mowie końcowej niż w pytaniach (wtedy nie ujawniać jej przed świadkiem)?
6. Czy świadek ma prawo odmowy zeznań lub odpowiedzi na pytanie, które może zmienić przebieg konfrontacji?

Jeżeli na pytania 2–4 odpowiedź jest „tak” i nie da się ryzyka ograniczyć, rekomenduj **powstrzymanie się od konfrontacji** albo przeniesienie argumentu na etap mowy końcowej.

### Krok 8. Wybór instrumentu procesowego
Dobierz formę (podstawy prawne do weryfikacji):
- pytania do świadka w trakcie przesłuchania na rozprawie (zasady prowadzenia przesłuchania i zadawania pytań, uchylanie pytań),
- odczytanie lub okazanie wcześniejszego protokołu i zadanie pytań o rozbieżność (przepisy o odczytywaniu protokołów zeznań złożonych wcześniej, w tym przy zmianie zeznań i niepamięci świadka),
- okazanie dokumentu, nagrania lub zapisu technicznego, na który świadek się nie powoływał,
- konfrontacja z innym świadkiem lub oskarżonym (przepis o konfrontacji), gdy sprzeczność dotyczy dwóch osób i ma szansę usunąć się na korzyść obrony,
- wniosek dowodowy (dopuszczenie dowodu z dokumentu, opinii, przesłuchania dodatkowego świadka),
- wniosek o zaprotokołowanie określonej wypowiedzi lub uwag do protokołu.

Dla wybranego instrumentu wskaż: etap postępowania, w którym jest dopuszczalny, wymagany wniosek, ryzyko oddalenia pytania lub wniosku.

### Krok 9. Budowa sekwencji pytań
Zastosuj schemat trzech faz dla każdej sprzeczności:

1. **Utrwalenie (commit).** Pytania zamknięte, krótkie, potwierdzające aktualną wersję świadka. Cel: świadek w sposób jednoznaczny zobowiązuje się do wersji, którą zamierzasz podważyć.
2. **Uwiarygodnienie wcześniejszej wypowiedzi (credit).** Pytania o okoliczności złożenia wcześniejszych zeznań: czas bliższy zdarzeniu, pouczenie, świadomość odpowiedzialności, zapoznanie się z protokołem, podpis, brak uwag. Cel: odebranie wyjaśnienia o „błędzie” lub „niedokładnym zapisie”.
3. **Skonfrontowanie (confront).** Wskazanie sprzeczności: dosłowny cytat wcześniejszej wypowiedzi albo dowodu, ze wskazaniem karty. Pytanie zamknięte: „Czy złożył Pan takie zeznanie?” – nie: „Dlaczego…?”.

Reguły:
- jedno pytanie = jeden fakt,
- nigdy pytanie otwarte w fazie konfrontacji,
- nie pytaj o motywy ani o „wyjaśnienie” sprzeczności, jeśli odpowiedź nie służy obronie (zostaw to dla mowy końcowej),
- każde pytanie ma przypisane źródło (karta, cytat) i typ relacji (`Direct`),
- pytania oparte na `Inferred` pozostają poza sekwencją, dopóki nie zostanie wykazane źródło wnioskowania,
- kolejność: od sprzeczności najmocniejszej do wspierających, albo odwrotnie (gdy pierwsza ma osłabić grunt pod mocniejszą) – uzasadnij wybór.

### Krok 10. Prognoza reakcji i plan awaryjny
Dla każdej sekwencji przewiduj odpowiedzi świadka i przygotuj ścieżki:
- **potwierdza wcześniejsze zeznanie** → utrwal i zakończ obszar,
- **zaprzecza, że tak zeznawał** → okazanie lub odczytanie protokołu, pytania o podpis i okoliczności,
- **„nie pamiętam”** → zastosowanie instrumentu dopuszczającego odczytanie wcześniejszych zeznań, pytania o to, co pamiętał wcześniej,
- **tłumaczy się błędem protokolanta** → pytania o zapoznanie się z protokołem, podpis, brak uwag,
- **rozwija nową narrację** → przerwanie, zadanie pytania zamkniętego, w razie potrzeby wniosek o uchylenie pytania sugerującego lub uwagi do protokołu,
- **powołuje się na prawo odmowy odpowiedzi** → zmiana planu, zapis w protokole.

### Krok 11. Własna słabość i kontrargument
Wskaż:
- najmocniejszą linię obrony świadka i prokuratora przed wykazaną sprzecznością,
- co w materiale obrony może osłabić argument (np. własny dokument zgodny z wersją świadka),
- jakie pytania prokuratora lub sądu można przewidzieć po zakończeniu konfrontacji.

### Krok 12. Ocena wartości procesowej i rekomendacja
Oceń każdą sprzeczność w skali: **kluczowa / istotna / pomocnicza / do pominięcia**, uwzględniając istotność (krok 5), odporność (krok 6) i ryzyko (krok 7). Wskaż rekomendowany manewr: konfrontować w pełnym zakresie, konfrontować wybiórczo, zachować do mowy końcowej, zabezpieczyć dowód wnioskiem lub zrezygnować.

## 6. Wynik (kontrakt wyjściowy)

Dla każdego wykrytego manewru zwróć kartę w poniższym formacie:

| Pole | Treść |
|---|---|
| `maneuver` | Nazwa manewru (np. „Konfrontacja świadka z wcześniejszym protokołem – odwrócenie twierdzenia o godzinie zdarzenia”) |
| `target` | Świadek i obszar twierdzeń, którego dotyczy |
| `thesis` | Główne twierdzenie obrony, które konfrontacja ma wykazać |
| `evidence_for` | Dowody potwierdzające sprzeczność (z typem relacji i cytatem) |
| `evidence_against` | Dowody przeczące sprzeczności lub osłabiające ją (w tym wyjaśnienia niewinne) |
| `sources` | Dokumenty, karty akt, minuty nagrań, cytaty dosłowne |
| `inferences` | Wnioski wyprowadzone przez system, każdy oznaczony `Inferred` z uzasadnieniem źródłowym lub `Unverified` |
| `counterattack` | Możliwa reakcja świadka i przeciwnika |
| `weakness` | Słabość własnej argumentacji |
| `legal_basis` | Podstawy prawne **wymagające weryfikacji** (przepisy proceduralne dla wybranego instrumentu) |
| `action` | Proponowana czynność procesowa i sekwencja pytań (commit → credit → confront), plan awaryjny |
| `confidence` | Poziom pewności ustaleń: wysoki / średni / niski, z uzasadnieniem (ile relacji `Direct`, ile `Inferred`, ile `Unverified`) |

Do karty dołącz trzy załączniki robocze:

1. **Rejestr wypowiedzi świadka** (krok 1).
2. **Macierz sprzeczności** (krok 4): twierdzenie ↔ twierdzenie/dowód, typ sprzeczności, typ relacji, istotność, odporność, ryzyko.
3. **Plan pytań** (krok 9–10): numerowane pytania z kartą źródłową, oczekiwaną odpowiedzią i ścieżkami awaryjnymi.

Na końcu: **rekomendowany manewr** (krok 12) w dwóch–trzech zdaniach.

## 7. Kontrola jakości przed zwróceniem wyniku

- [ ] Każde pytanie ma źródło i typ relacji `Direct`.
- [ ] Żadne twierdzenie `Inferred` lub `Unverified` nie występuje w pytaniu konfrontacyjnym bez uzasadnienia źródłowego.
- [ ] Wszystkie cytaty są dosłowne i z lokalizacją.
- [ ] Dla każdej sprzeczności wykonano test wyjaśnień niewinnych i test ryzyka.
- [ ] Wskazano słabość własnej argumentacji i możliwy kontrargument.
- [ ] Podstawy prawne oznaczono jako wymagające weryfikacji.
- [ ] Luki w materiale (`Missing`, `Unverified`) wymieniono jawnie, z informacją, czego brakuje.
