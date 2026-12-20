# Skill: Profil świadka (witness-profile)

> **Kiedy używać:** gdy prawnik wskaże w poleceniu manewr „Profil świadka” (witness profile)

**Opis:** Buduje profil świadka (także pokrzywdzonego, współoskarżonego, funkcjonariusza) na trzech filarach - WIEDZA (skąd i w jakich warunkach wie to, co twierdzi), INTERES (co zyskuje lub traci zależnie od treści zeznań i kiedy ten interes powstał), STAŁOŚĆ (jak zmieniały się jego relacje i co wydarzyło się między wersjami). Ocenia każde twierdzenie osobno, nie świadka "w całości", konfrontuje je z grafem sprawy i dowodami zewnętrznymi, wyłapuje część korzystną dla obrony i przygotowuje plan przesłuchania. Działa w trybach ATAK (świadek przeciwnika), AUDYT (własny świadek przed powołaniem) i PRZESŁUCHANIE (przygotowanie do konkretnej czynności). Użyj, gdy użytkownik prosi o "profil świadka", "witness profile", "co wie ten świadek", "jaki ma interes", "czy zmieniał zeznania", "przygotuj przesłuchanie świadka", "ocena zeznań świadka", "analiza świadka z art. 60 kk".

## 1. Cel

Dla wskazanego świadka ustalić, **co naprawdę wie, co mógł zyskać lub stracić mówiąc to, co mówi, i na ile jego relacja jest stała w czasie** - a następnie przełożyć to na gotowe do użycia ustalenia i plan przesłuchania.

Skill odpowiada na cztery pytania:

1. **Skąd on to wie?** - własna percepcja, relacja cudza, wniosek, domniemanie? W jakich warunkach? Czy graf sprawy w ogóle pozwala, żeby był tam, gdzie twierdzi?
2. **Co z tego ma?** - jaki interes (procesowy, osobisty, majątkowy, relacyjny) łączy go z treścią zeznań i **kiedy ten interes powstał względem zmian w relacji**?
3. **Czy mówi to samo?** - jak zmieniała się każda istotna wypowiedź i **co wydarzyło się między wersjami** (okazanie, zatrzymanie, wgląd w akta, porozumienie, kontakt z innymi świadkami)?
4. **Co z tego jest użyteczne?** - co w jego relacji można podważyć, co obrócić na korzyść obrony, a jaką część lepiej zostawić w spokoju.

Kluczowa metoda skilla to **profil per twierdzenie, a nie per osoba**. Ten sam świadek bywa bardzo wiarygodny co do jednego faktu (zdarzenie, które widział) i bezwartościowy co do drugiego (to, co „słyszał" lub „domyśla się"). Ocena „świadek wiarygodny / niewiarygodny" bez rozbicia na twierdzenia jest błędem warsztatowym i nie jest wynikiem tego skilla.

## 2. Kiedy używać, a kiedy nie

**Używaj, gdy:**
- świadek (lub pokrzywdzony, współoskarżony, funkcjonariusz) jest ważnym źródłem tezy oskarżenia lub tezy własnej;
- świadek składał kilka wypowiedzi (przesłuchania, notatki, wyjaśnienia, pisma, rozmowy utrwalone) i trzeba sprawdzić, czy się zmieniały;
- w sprawie występują świadkowie z korzyścią procesową (np. współpracujący, ubiegający się o nadzwyczajne złagodzenie kary), pokrzywdzeni w konflikcie z oskarżonym, osoby zależne służbowo lub finansowo;
- przygotowujesz przesłuchanie lub kontrprzesłuchanie i potrzebujesz mapy: co utrwalić, co podważyć, czego nie ruszać;
- rozważasz powołanie własnego świadka (tryb AUDYT).

**Nie używaj samodzielnie, gdy:**
- chodzi o wiarygodność dokumentów, notatek, danych lub o łańcuch pochodzenia informacji między wieloma źródłami - użyj `source-reliability` (ten skill odsyła do niego test niezależności);
- szukasz sprzeczności między wieloma dowodami w całej sprawie, a nie profilu jednej osoby - użyj `contradiction-hunt`;
- potrzebny jest atak na legalność lub autentyczność dowodu jako przedmiotu - `evidence-attack`;
- teza dotyczy wiedzy lub zamiaru oskarżonego - `mens-rea-attack`.

**Relacja do `source-reliability`:** tamten skill ocenia źródła osobowe i nieosobowe w jednej siatce D1-D6 i bada niezależność potwierdzeń. Ten skill schodzi głębiej w jedną osobę: buduje rejestr jej wypowiedzi, mapę wiedzy, mapę interesów z osią czasu i macierz zmian. Wynik tego skilla (filary `Sw`, `Si`, `Ss`) może zasilić oceny D1-D4 w `source-reliability`, a wynik `source-reliability` (niezależność potwierdzeń) zasila krok 8 tutaj.

## 3. Wejście

| Wejście | Wymagane | Opis |
|---|---|---|
| Tryb pracy | Tak | `ATAK` (świadek przeciwnika), `AUDYT` (własny świadek) albo `PRZESŁUCHANIE` (przygotowanie do czynności - wymaga wskazania terminu lub etapu) |
| Wskazanie świadka | Tak | Osoba (lub pseudonim nadany przez LexAi) oraz zakres: cała sprawa, wybrany wątek albo zarzut |
| Wszystkie wypowiedzi świadka | Tak | Protokoły przesłuchań, notatki, wyjaśnienia, pisma, wypowiedzi utrwalone - z lokalizacją (tom, karta, strona, plik, znacznik czasu) |
| Twierdzenia, które świadek ma podtrzymywać | Tak | Teza oskarżenia lub teza własna, do której świadek jest powołany |
| Graf sprawy | Zalecane | Obiekty i relacje z oznaczeniem źródła: kontakty, lokalizacje, role, powiązania świadka z innymi osobami |
| Chronologia czynności | Zalecane | Daty zatrzymań, okazań, przesłuchań innych osób, porozumień procesowych, zmian statusu, dostępu do akt, publikacji medialnych |
| Dowody zewnętrzne | Zalecane | Dane, nagrania, dokumenty i ślady, z którymi można skonfrontować twierdzenia |
| Etap postępowania | Zalecane | Zmienia dostępne manewry |

Jeżeli brakuje chronologii czynności, skill odtwarza ją z dat w protokołach, a każdą lukę oznacza `Missing`. Jeżeli brakuje któregokolwiek protokołu, o którym wiadomo z innych dokumentów (np. wzmianka o wcześniejszej rozmowie), skill zapisuje go jako `Missing` i nie zgaduje jego treści.

Materiał dociera do skilla w postaci przygotowanej przez LexAi (w tym ze stosowaniem pseudonimów). Skill posługuje się pseudonimami tak, jak je dostał, i nie próbuje ustalać prawdziwej tożsamości osób.

## 4. Zasady nadrzędne

1. **Profil per twierdzenie.** Każda ocena dotyczy konkretnego twierdzenia świadka (`T-01`, `T-02`...), nie świadka jako całości. Ocena globalna (klasa użyteczności, pkt 8.3) jest wyłącznie podsumowaniem ocen cząstkowych.
2. **Trzy filary oceniane osobno.** `Sw` (wiedza), `Si` (interes), `Ss` (stałość) nigdy nie są uśredniane w jedną liczbę. Słaby filar nie unieważnia pozostałych, a mocny nie leczy słabego.
3. **Wiedza przed wiarygodnością.** Najpierw pytanie, czy świadek mógł wiedzieć, a dopiero potem, czy mówi prawdę. Świadek, który nie mógł wiedzieć, nie wymaga dowodu kłamstwa.
4. **Interes liczy się tylko z datą.** Interes bez ustalonego momentu powstania jest wskazówką, nie argumentem. Siłę ma ustalenie: „interes powstał **przed** zmianą relacji w stronę obciążającą".
5. **Zmiana relacji nie jest dowodem fałszu.** Zmiana jest faktem (`Direct`). Jej przyczyna (kłamstwo, przypomnienie sobie, presja, błąd protokolanta) jest wnioskiem (`Inferred`), dopóki nie wynika ze źródła.
6. **Separacja faktów i wniosków.** `R_akt` (świadek powiedział X) i `R_treść` (X jest prawdą) to dwie różne relacje. Przeskok z pierwszej na drugą jest podstawowym błędem, który skill ma wykrywać u przeciwnika i u siebie.
7. **Ocena osoby ≠ ocena moralna.** Karalność, styl życia, wygląd czy pochodzenie nie wchodzą do profilu, chyba że łączą się z udokumentowanym interesem lub udokumentowaną nieprawdomównością w podobnej sytuacji.
8. **Symetria.** W trybie AUDYT własny świadek przechodzi dokładnie ten sam test co świadek przeciwnika. Słabość własnego świadka ujawniona prawnikowi przed powołaniem jest wartościowa; ukryta - groźna.
9. **Śledzalność i podstawa prawna.** Każde ustalenie ma źródło (dokument + lokalizacja + cytat dosłowny). Przepisy są wskazaniem do weryfikacji. Skill nie tworzy sygnatur orzeczeń - pisze „wymaga wyszukania orzecznictwa w zakresie: ...".
10. **Niczego nie dopowiadaj.** Brak informacji w aktach to `Missing`, nie „prawdopodobnie". Skill nie uzupełnia motywów, zdarzeń ani treści przepisów z pamięci.

## 5. Klasyfikacja relacji

Każde ustalenie skilla (wiedza, interes, zmiana, konfrontacja) ma jeden z typów:

| Typ | Znaczenie | Zastosowanie w tym skillu |
|---|---|---|
| `Direct` | Relacja bezpośrednio potwierdzona źródłem | Fakt złożenia wypowiedzi, jej dosłowna treść, data, status procesowy w dniu wypowiedzi, udokumentowane porozumienie procesowe, wynik okazania |
| `Inferred` | Relacja wywnioskowana przez przeciwnika lub system | Motyw, przyczyna zmiany zeznań, „musiał wiedzieć", „uzgodnili wersję" - zawsze z podaniem przesłanek |
| `Contradictory` | Relacje wzajemnie sprzeczne | Dwie wypowiedzi świadka co do tego samego faktu; wypowiedź świadka a dowód obiektywny; wypowiedzi dwóch świadków |
| `Missing` | Oczekiwana relacja nieznaleziona | Brak źródła wiedzy świadka, brak protokołu pierwszej rozmowy, brak dokumentu o statusie lub porozumieniu, brak wyjaśnienia zmiany |
| `Unverified` | Relacja wymagająca potwierdzenia | Zeznania bez możliwości sprawdzenia, informacja o interesie świadka z drugiej ręki, relacja ze słyszenia bez ustalonego źródła |

**Dla każdej wypowiedzi świadka rozdzielaj:**
- `R_akt` - świadek *powiedział / napisał* X (zwykle `Direct`);
- `R_treść` - X *jest prawdą* (typ wynika z potwierdzeń, nigdy z samego faktu wypowiedzi).

## 6. Narzędzia oceny

### 6.1. Rola i status świadka w dniu wypowiedzi

Status procesowy wpływa na pouczenia, prawo odmowy, odpowiedzialność za fałsz i interes. Dla **każdej wypowiedzi** zapisz status w jej dniu, bo zmienia się w czasie.

| Kod | Rola | Uwagi analityczne |
|---|---|---|
| `RS1` | Świadek postronny (naoczny) | Najsilniejszy, jeśli `Sw` niski |
| `RS2` | Pokrzywdzony | Interes w wyniku sprawy jest z natury możliwy; ocenia się go z datą i treścią, nie z założenia |
| `RS3` | Świadek ze słyszenia | Wartość tylko tak duża jak źródło pierwotne; jeśli nieustalone - `Missing` |
| `RS4` | Współoskarżony / współpodejrzany składający relację o innych | Interes własny w treści (odpowiedzialność, wymiar kary); rozdziel wyjaśnienia od zeznań |
| `RS5` | Osoba współpracująca z organami (korzyść zależna od treści zeznań) | Wymaga osobnej osi czasu: kiedy złożono wniosek / zawarto porozumienie, kiedy zmieniła się relacja |
| `RS6` | Funkcjonariusz / osoba urzędowa | Rozdziel to, co spostrzegł osobiście, od tego, co relacjonuje z czynności innych |
| `RS7` | Osoba najbliższa lub zależna od oskarżonego | Interes może działać w obie strony (ochrona albo konflikt) |
| `RS8` | Świadek z ograniczoną jawnością (anonimowy, o zmienionych danych) | Ograniczona możliwość konfrontacji; ocena `Si` i `Ss` często niemożliwa (`Missing`) |
| `RS9` | Świadek incognito / informator | Zwykle brak protokołu pierwotnego; większość ustaleń `Unverified` |

### 6.2. Filar WIEDZA (`Sw`) - kanały wiedzy

Dla każdego twierdzenia ustal **kanał wiedzy**:

| Kod | Kanał | Opis |
|---|---|---|
| `KW1` | Percepcja własna bezpośrednia | Widział, słyszał, uczestniczył |
| `KW2` | Percepcja własna ograniczona | Widział część, z odległości, w złych warunkach, w stresie, po długim czasie |
| `KW3` | Relacja cudza, źródło pierwotne ustalone | „Powiedział mi X, że..." - wskazana osoba |
| `KW4` | Relacja cudza, źródło pierwotne nieustalone | „Mówiło się", „wszyscy wiedzieli" |
| `KW5` | Wniosek, ocena, domniemanie | „Musiał to zrobić", „to było oczywiste" - nie fakt, lecz rozumowanie świadka |
| `KW6` | Wiedza nabyta po zdarzeniu | Z akt, z mediów, od organów, od innych świadków, z okazania - nie z własnej percepcji |

**Skala słabości wiedzy `Sw` (0-5):**

| `Sw` | Warunek |
|---|---|
| 0 | `KW1`, dobre warunki percepcji, graf potwierdza obecność świadka w miejscu i czasie |
| 1 | `KW1`, drobne ograniczenia (czas, uwaga) bez wpływu na istotę twierdzenia |
| 2 | `KW2`: złe warunki, stres, odległość, długi upływ czasu - twierdzenie wymaga ostrożnej oceny |
| 3 | `KW3` (źródło ustalone, ale nieprzesłuchane) albo `KW5` oparte na ustalonych przesłankach |
| 4 | `KW4`, `KW5` bez wskazanych przesłanek, albo szczegóły, które świadek mógł znać tylko z `KW6` |
| 5 | Wiedza niemożliwa według grafu lub dowodu `Direct` (świadek nieobecny, brak widoczności), albo czyste domniemanie przedstawiane jako fakt |

**Test „skąd wiesz":** dla każdego twierdzenia sprawdź, czy w aktach istnieje odpowiedź świadka na pytanie o źródło wiedzy. Jeżeli nikt go o to nie zapytał - to ogniwo `Missing` i gotowy punkt do przesłuchania.

**Test wiedzy nabytej (`KW6`):** czy w relacji pojawiają się szczegóły, które świadek mógł poznać dopiero z akt, z okazania, z przesłuchania innej osoby lub z mediów? Wskazówka: szczegół pojawia się w kolejnej wypowiedzi, a jego dawny brak w pierwszej nie jest wyjaśniony.

### 6.3. Filar INTERES (`Si`) - kategorie interesu

Dla każdego interesu zapisz: kategorię, **kierunek** (czy sprzyja treści obciążającej, odciążającej, czy neutralnie), **siłę** (0-3), **moment powstania** i **typ relacji** (`Direct` - interes udokumentowany; `Inferred` - wywnioskowany).

| Kod | Kategoria | Przykłady wskaźników (fikcyjne) |
|---|---|---|
| `IN1` | Korzyść procesowa zależna od treści zeznań | Wniosek o nadzwyczajne złagodzenie kary, porozumienie, zmiana statusu z podejrzanego na świadka |
| `IN2` | Uniknięcie lub zmniejszenie własnej odpowiedzialności | Przerzucenie winy, zmiana własnej roli w opisie zdarzenia |
| `IN3` | Konflikt lub wrogość wobec osoby, której dotyczy zeznanie | Wcześniejszy spór, zawiadomienie, rozstanie, konkurencja |
| `IN4` | Zależność od strony (służbowa, finansowa, rodzinna) | Pracownik oskarżonego, wierzyciel, współmałżonek |
| `IN5` | Korzyść majątkowa lub roszczenie | Powództwo cywilne, odszkodowanie, spór o umowę |
| `IN6` | Lojalność i ochrona osoby bliskiej | Zeznanie łagodzące lub zaostrzające w zależności od relacji |
| `IN7` | Reputacja, zatrudnienie, konsekwencje służbowe | Funkcjonariusz broniący prawidłowości czynności, pracownik bojący się utraty pracy |
| `IN8` | Presja lub oczekiwanie organu | Wielokrotne przesłuchania aż do „właściwej" wersji, groźba zmiany statusu |

**Interes przeciwny (test odwrotny):** czy świadek mówi coś **wbrew własnemu interesowi** (obciąża siebie lub bliskiego, rezygnuje z korzyści)? To zwiększa wiarygodność tej części i trzeba to odnotować - skill nie ma prawa pomijać takich ustaleń, nawet jeśli osłabiają tezę ataku.

**Skala słabości interesu `Si` (0-5):**

| `Si` | Warunek |
|---|---|
| 0 | Brak interesu lub interes przeciwny (twierdzenie działa wbrew interesowi świadka) |
| 1 | Interes możliwy, ale tylko `Inferred` i bez związku z treścią twierdzenia |
| 2 | Interes `Direct`, ale niezwiązany z treścią twierdzenia |
| 3 | Interes `Direct`, związany z treścią twierdzenia |
| 4 | Korzyść procesowa lub osobista **zależna od treści** twierdzenia (`IN1`, `IN2`) i `Direct` |
| 5 | Jak 4, a interes powstał **przed** zmianą relacji w stronę obciążającą (ustalone na osi czasu) |

### 6.4. Filar STAŁOŚĆ (`Ss`) - typy zmian

Porównaj każde twierdzenie we wszystkich wypowiedziach (macierz twierdzenie × wypowiedź - krok 7). Zmiany klasyfikuj:

| Kod | Typ zmiany | Opis |
|---|---|---|
| `ZM1` | Dopełnienie | Nowy szczegół niesprzeczny z poprzednimi wersjami |
| `ZM2` | Pominięcie | Szczegół podany wcześniej znika |
| `ZM3` | Przeinaczenie | Ten sam szczegół w innej treści (osoba, czas, miejsce, kolejność, kwota) |
| `ZM4` | Zaostrzenie | Relacja staje się bardziej obciążająca dla osoby, której dotyczy |
| `ZM5` | Złagodzenie | Relacja staje się mniej obciążająca |
| `ZM6` | Nagłe przypomnienie | Istotny szczegół pojawia się po długim czasie, bez wyjaśnienia |
| `ZM7` | Odwołanie | Świadek wycofuje wcześniejsze twierdzenie |

**Zdarzenia-wyzwalacze** (co działo się między wypowiedziami): okazanie, zatrzymanie świadka lub innej osoby, zmiana statusu, wniosek lub porozumienie procesowe, zapoznanie z aktami, kontakt z innym świadkiem, publikacja medialna, wyrok lub decyzja w sprawie powiązanej, groźba lub obietnica udokumentowana. Każde z nich zapisz z datą i typem relacji.

**Skala słabości stałości `Ss` (0-5):**

| `Ss` | Warunek |
|---|---|
| 0 | Jedna wypowiedź albo wszystkie spójne co do istotnych elementów |
| 1 | Tylko `ZM1` (dopełnienia) bez sprzeczności |
| 2 | Zmiany szczegółów (`ZM2`, `ZM3`) z wiarygodnym wyjaśnieniem w aktach |
| 3 | Zmiany szczegółów bez wyjaśnienia |
| 4 | Zmiana istotnego elementu (`ZM3`, `ZM4`, `ZM5`, `ZM7`) bez wiarygodnego wyjaśnienia |
| 5 | Zmiana istotnego elementu **po zdarzeniu-wyzwalaczu** (np. po okazaniu, po wniosku, po wglądzie w akta) albo sprzeczność z dowodem `Direct` o wysokiej wartości |

## 7. Procedura (algorytm)

### Krok 1. Ustal tryb, zakres i tezy

- **Czynność:** potwierdź tryb (`ATAK`, `AUDYT`, `PRZESŁUCHANIE`), wskazanego świadka, zakres i tezy, które świadek ma podtrzymywać. Dla `PRZESŁUCHANIE` zapisz termin i etap.
- **Wynik:** karta zadania. Jeżeli nie wiadomo, jakiej tezy dotyczy świadek, wypisz tezy, które z jego wypowiedzi wynikają, i oznacz je do potwierdzenia przez prawnika.

### Krok 2. Zbuduj rejestr wypowiedzi

- **Czynność:** zbierz **wszystkie** wypowiedzi świadka w kolejności chronologicznej. Dla każdej zapisz:
  - identyfikator (`WYP-1`, `WYP-2`...), datę, organ, formę (zeznanie, wyjaśnienie, notatka, pismo, rozmowa utrwalona);
  - status w dniu wypowiedzi (`RS1`-`RS9`) i pouczenia (o prawie odmowy, o odpowiedzialności za fałsz);
  - tryb przesłuchania: swobodna wypowiedź czy pytania, czy pytania były sugerujące, kto pytał, czy był obrońca;
  - lokalizację w aktach.
- **Reguła:** jeżeli z akt wynika, że wypowiedź była (rozmowa, wcześniejsze przesłuchanie), a nie ma jej protokołu - zapisz `Missing` i wskaż, skąd o niej wiadomo.
- **Wynik:** rejestr wypowiedzi.

### Krok 3. Rozbij wypowiedzi na twierdzenia

- **Czynność:** wypisz twierdzenia atomowe (`T-01`...). Jedno twierdzenie = jeden fakt, jedna ocena lub jeden wniosek. Dla każdego zaznacz, w których wypowiedziach występuje.
- **Rozdziel:** fakty spostrzeżone; to, co świadek relacjonuje od innych; oceny i wnioski; opinie. Wnioski i opinie świadka nie są jego wiedzą o faktach.
- **Wynik:** lista twierdzeń z oznaczeniem rodzaju i znaczenia dla tezy.

### Krok 4. Zbuduj mapę wiedzy (filar `Sw`)

- **Czynność:** dla każdego istotnego twierdzenia określ kanał wiedzy (`KW1`-`KW6`), warunki percepcji (czas, odległość, oświetlenie, stan świadka, uwaga, upływ czasu do pierwszej wypowiedzi, zapis na bieżąco czy z pamięci) i wykonaj test „skąd wiesz" oraz test wiedzy nabytej (pkt 6.2).
- **Konfrontacja z grafem:** czy relacje lokalizacyjne i czasowe grafu pozwalają, aby świadek był tam, gdzie twierdzi, i widział to, co twierdzi?
- **Wynik:** mapa wiedzy z oceną `Sw` (0-5) i typem relacji dla każdego ustalenia.

### Krok 5. Zbuduj mapę interesów z osią czasu (filar `Si`)

- **Czynność:**
  1. Z grafu i akt wypisz wszystkie relacje świadka z osobami istotnymi dla sprawy (oskarżony, pokrzywdzony, inni świadkowie, organ).
  2. Dla każdej relacji zidentyfikuj interesy (`IN1`-`IN8`) z kierunkiem, siłą (0-3) i typem relacji.
  3. Ustal datę powstania każdego interesu (data wniosku, porozumienia, sporu, zmiany statusu).
  4. **Test chronologii:** nałóż daty interesów na daty wypowiedzi z rejestru. Czy interes powstał przed zmianą relacji? Czy zmiana nastąpiła w kierunku zgodnym z interesem?
  5. **Test odwrotny:** wskaż twierdzenia, które działają wbrew interesowi świadka.
- **Wynik:** mapa interesów, oś czasu interes-wypowiedź i ocena `Si` (0-5) dla każdego twierdzenia.

### Krok 6. Zbuduj macierz stałości (filar `Ss`)

- **Czynność:** zbuduj macierz: wiersze = twierdzenia, kolumny = wypowiedzi. W każdej komórce wpisz treść (dosłowny cytat lub „brak"), a w kolumnie końcowej typ zmiany (`ZM1`-`ZM7`).
- **Dla każdej zmiany:** zapisz zdarzenie-wyzwalacz między wypowiedziami (jeśli jest), wyjaśnienie podane przez świadka (jeśli jest) i jego typ relacji. Przyczynę zmiany zawsze oznacz `Inferred`, chyba że wynika ze źródła.
- **Wynik:** macierz stałości z oceną `Ss` (0-5).

### Krok 7. Konfrontacja z dowodami zewnętrznymi

- **Czynność:** dla każdego istotnego twierdzenia ustal, czy w grafie i aktach istnieje:
  - **potwierdzenie niezależne** (dowód nieosobowy lub inne źródło o innym pochodzeniu);
  - **potwierdzenie zależne** (inne źródło oparte na tym samym świadku lub skażone wspólnym czynnikiem) - przekaż do `source-reliability`;
  - **sprzeczność z dowodem `Direct`** (np. dane, nagranie, dokument);
  - **brak możliwości weryfikacji** (`Unverified`).
- **Reguła:** potwierdzenie zależne liczy się jako jedno potwierdzenie, nie dwa.
- **Wynik:** tabela twierdzenie → status weryfikacji z typem relacji i źródłami.

### Krok 8. Wykryj przeskoki i selektywną wiarygodność

- **Czynność:** porównaj to, jak świadka wykorzystuje przeciwnik (tryb `ATAK`) lub my sami (tryb `AUDYT`), z wynikiem kroków 4-7. Szukaj w szczególności:
  - **przeskoku akt → treść:** z tego, że świadek coś powiedział, wyprowadzono, że to prawda;
  - **uogólnienia wiarygodności:** wiarygodność jednej części relacji przenoszona na całość;
  - **selektywnej wiarygodności:** temu samemu świadkowi wierzy się w części obciążającej, a odmawia w części odciążającej bez uzasadnienia;
  - **interesu pomijanego:** dowód interesu `Direct` nie został omówiony w ocenie zeznań;
  - **zmiany bez wyjaśnienia:** zmiana istotnego elementu uznana za „doprecyzowanie".
- **Wynik:** lista przeskoków z typem relacji i źródłami.

### Krok 9. Test obosieczności

- **Czynność:** przeczytaj pełne wypowiedzi świadka i wypisz każdą informację korzystną dla obrony (okoliczność odciążająca, potwierdzenie naszej wersji, przyznanie ograniczeń własnej wiedzy, szczegół niezgodny z tezą oskarżenia).
- **Reguła:** jeżeli oskarżenie opiera się na świadku w części obciążającej, a ten sam świadek podaje okoliczność odciążającą, mamy argument niezależnie od oceny świadka: albo świadek jest wiarygodny (i wiarygodna jest część odciążająca), albo nie (i upada część obciążająca). Oznacz do przekazania `argument-reversal`.
- **Uwaga taktyczna:** rozstrzygnij, czy atak na wiarygodność świadka nie pozbawi nas własnej części korzystnej. Zapisz tę decyzję w polu `action`.
- **Wynik:** lista okoliczności korzystnych z lokalizacją.

### Krok 10. Steelman i odporność

- **Czynność:** dla każdego ustalenia sformułuj najmocniejszą obronę świadka przez przeciwnika:
  - czy zmianę relacji da się wyjaśnić (krótkie pierwsze przesłuchanie, lęk, stres, nieprecyzyjne pytania, błąd protokołu);
  - czy brak źródła wiedzy da się uzupełnić (przesłuchanie źródła pierwotnego, dokument);
  - czy interes naprawdę wpływa na treść, a nie tylko współistnieje z nią;
  - czy świadek mówi także wbrew własnemu interesowi;
  - czy sąd, oceniając całokształt, może uznać relację za wiarygodną mimo wskazanych słabości.
- **Wynik:** pole `counterattack` i odporność `R` (1-5; 5 = przeciwnik nie ma jak naprawić słabości; 1 = łatwa naprawa przy kolejnym przesłuchaniu).

### Krok 11. Oceń wagę i priorytet

- `W` - znaczenie twierdzenia dla tezy (1-5): 5 = jedyne źródło tezy istotnej; 4 = główne źródło; 3 = jedno z kilku równorzędnych; 2 = teza poboczna; 1 = tło.
- `G` - głębokość słabości (1-5): `G = max(Sw, Si, Ss)`, minimum 1. **Premia za konwergencję:** jeżeli co najmniej dwa filary mają ocenę ≥ 3, `G` + 1 (maks. 5).
- `K` - współczynnik źródła ustalenia: `Direct` = 1,0; `Contradictory` udokumentowane po obu stronach = 1,0; `Missing` z uzasadnieniem, dlaczego ogniwo powinno istnieć = 0,8; `Unverified` = 0,5; ustalenie oparte wyłącznie na `Inferred` = 0,3.

**Priorytet = W × G × R × K** (maks. 125).

| Priorytet | Kategoria | Tryb ATAK / PRZESŁUCHANIE | Tryb AUDYT |
|---|---|---|---|
| ≥ 60 | Krytyczny | Główna oś podważenia świadka; punkt obowiązkowy planu | Nie powoływać bez wzmocnienia; przygotować odpowiedź na atak |
| 30-59 | Istotny | Element przesłuchania, pisma, głosu końcowego | Powołać tylko z niezależnym potwierdzeniem |
| 10-29 | Pomocniczy | Do oceny całokształtu | Ryzyko akceptowalne, odnotować |
| < 10 | Odrzucony | Nie zgłaszać | Świadek bezpieczny w tym zakresie |

### Krok 12. Dobierz manewr procesowy i zbuduj plan przesłuchania

**12a. Manewr.** Poniższe przypisania są punktem wyjścia. Podstawa prawna zawsze wymaga weryfikacji w aktualnym stanie prawnym i dla właściwej procedury.

| Ustalenie | Typowy manewr | Kierunek podstawy prawnej do weryfikacji |
|---|---|---|
| Wiedza nabyta po zdarzeniu (`KW6`), brak źródła wiedzy (`KW4`) | Pytania o źródło wiedzy; wniosek o przesłuchanie źródła pierwotnego; argument o ograniczonej mocy relacji | k.p.k.: art. 7, 5 § 2, 167, 170 |
| Wiedza niemożliwa według grafu (`Sw` = 5) | Konfrontacja z dowodem obiektywnym; argument o niewiarygodności tej części | k.p.k.: art. 7, 410, 424 |
| Interes procesowy (`IN1`) powstały przed zmianą | Wniosek o dokumenty dotyczące statusu i porozumienia; pytania o chronologię; wskazanie w głosie końcowym | k.k.: art. 60 § 3-4; ustawa o świadku koronnym; wymaga wyszukania orzecznictwa w zakresie: ocena zeznań osoby z korzyścią procesową |
| Zmiana istotnego elementu relacji (`Ss` ≥ 4) | Ujawnienie wcześniejszych wypowiedzi, konfrontacja z nimi, żądanie wyjaśnienia | k.p.k.: art. 391, 389, 172 |
| Okazanie, pytania sugerujące, nacisk (`IN8`) | Zastrzeżenie do protokołu; wniosek o ocenę wyników z ostrożnością lub pominięcie | k.p.k.: art. 171 § 4 i 6, 173, 174 |
| Wątpliwości co do zdolności percepcji lub pamięci (`Sw` = 2) | Wniosek o badanie psychologiczne lub biegłego | k.p.k.: art. 192 § 2 |
| Pytanie zagrażające odpowiedzialnością samego świadka | Zwrócenie uwagi na możliwość odmowy odpowiedzi; ocena skutków dla relacji | k.p.k.: art. 183 |
| Fałszywe zeznania (tylko gdy `Direct` sprzeczność z dowodem obiektywnym i uzasadniony zamiar) | Rozważenie zawiadomienia dopiero po konsultacji z prawnikiem prowadzącym; skill nie rekomenduje bez dowodu `Direct` | k.k.: art. 233 |
| Świadek anonimowy lub o ograniczonej jawności jako źródło decydujące (`RS8`) | Argument o ograniczeniu konfrontacji; zastrzeżenie co do oparcia rozstrzygnięcia w decydującym stopniu | k.p.k.: art. 184; art. 6 ust. 3 lit. d EKPC; wymaga wyszukania orzecznictwa ETPC w zakresie: dowód decydujący od świadka nieobecnego |
| Funkcjonariusz relacjonujący czynności innych (`RS6`, `KW3`) | Żądanie przesłuchania osoby, która czynność wykonała | k.p.k.: art. 167, 174 |

**12b. Plan przesłuchania (tryby `ATAK` i `PRZESŁUCHANIE`).** Zapisz plan etapami:

1. **Utrwalenie.** Pytania otwarte i zamykające utrwalające to, co korzystne dla obrony (krok 9), **zanim** zaczniesz podważać świadka. Pytania krótkie, jedna okoliczność na pytanie.
2. **Warunki i źródło wiedzy.** Pytania o miejsce, odległość, oświetlenie, czas, kto był obok, skąd świadek wie, od kogo, kiedy (krok 4).
3. **Chronologia interesu.** Pytania o daty i okoliczności wniosku, porozumienia, sporu, kontaktów z organami (krok 5). Pytania o fakty, nie o motywy.
4. **Zmiany.** Konfrontacja z wcześniejszymi wypowiedziami, **po** utrwaleniu aktualnej wersji, z dosłownym cytatem i lokalizacją (krok 6).
5. **Zakończenie.** Jedno pytanie podsumowujące korzystne ustalenie. Nie kończ na pytaniu, na które odpowiedź może naprawić wcześniejsze osiągnięcie.

**Zasady taktyczne planu:**
- Przy ustaleniach o odporności `R` ≤ 2 (łatwa naprawa) rozważ ujawnienie ich dopiero na etapie, na którym przeciwnik nie może już uzupełnić materiału; zapisz to w `action`.
- **Nie zadawaj pytania „dlaczego"** w miejscu, w którym świadek może wyjaśnić sprzeczność w sposób wiarygodny. Zamiast tego zapisz sprzeczność (zdanie po zdaniu) i zostaw ocenę sądowi, np. w głosie końcowym.
- Dla każdego pytania podaj **cel** (co ma ustalić) i **ryzyko** (co świadek może odpowiedzieć na naszą niekorzyść).
- Dla trybu `AUDYT` plan ma formę **przygotowania własnego świadka**: lista pytań, które padną ze strony przeciwnika, i luk, które trzeba uzupełnić dokumentem przed powołaniem.

### Krok 13. Bramka jakości

Wynik nie zostaje wydany, dopóki każda odpowiedź nie brzmi „tak":

- [ ] Wszystkie wypowiedzi świadka są w rejestrze albo oznaczone jako `Missing` z podaniem, skąd wiadomo o ich istnieniu.
- [ ] Każda ocena dotyczy konkretnego twierdzenia (`T-xx`), nie świadka globalnie.
- [ ] Filary `Sw`, `Si`, `Ss` są podane osobno, każdy z uzasadnieniem i źródłem.
- [ ] Każdy interes ma datę powstania albo oznaczenie `Missing`; test chronologii został wykonany.
- [ ] Wykonano test odwrotny interesu (twierdzenia wbrew interesowi zostały wypisane).
- [ ] Przyczyny zmian zeznań i motywy są oznaczone `Inferred`, chyba że wynikają ze źródła.
- [ ] Żadne `R_akt` nie zostało opisane jako `R_treść`.
- [ ] Potwierdzenia zależne nie zostały policzone jako niezależne.
- [ ] Krok 9 (część korzystna dla obrony) został wykonany.
- [ ] Każde ustalenie ma steelman w polu `counterattack`.
- [ ] Podstawy prawne oznaczono „do weryfikacji"; nie podano wymyślonych sygnatur ani treści przepisów.
- [ ] W trybie `AUDYT` własny świadek oceniony tą samą miarą co świadek przeciwnika.

## 8. Kontrakt wyjściowy

Jedno ustalenie = jedna słabość (lub atut) jednego twierdzenia jednego świadka, albo jedna relacja między świadkami. Ustalenia sortowane malejąco według priorytetu. Dodatkowo skill wydaje **profil świadka** (pkt 8.5) jako wynik zbiorczy.

### 8.1. Pola obowiązkowe

| Pole | Wymaganie w tym skillu |
|---|---|
| `maneuver` | `witness-profile/<rodzaj>`, np. `witness-profile/interes-przed-zmiana`, `witness-profile/wiedza-nabyta`, `witness-profile/zmiana-po-okazaniu`, `witness-profile/czesc-korzystna` |
| `target` | Świadek (id lub pseudonim, rola `RS1`-`RS9`), twierdzenie `T-xx` i teza, którą podtrzymuje |
| `thesis` | Jedno zdanie: na czym polega słabość (lub atut) i jaki ma skutek dla tezy |
| `evidence_for` | Źródła potwierdzające ustalenie, każde z typem relacji |
| `evidence_against` | Źródła przemawiające za wiarygodnością świadka lub przeciw ustaleniu (wynik steelmana i testu odwrotnego) |
| `sources` | Dokumenty, strony, cytaty dosłowne |
| `inferences` | Wnioski skilla, każdy osobno, `Inferred`, ze wskazaniem, z czego wyprowadzone |
| `counterattack` | Najmocniejsza obrona świadka i możliwość naprawy słabości |
| `weakness` | Słabość własnego ustalenia (np. interes tylko `Inferred`, brak chronologii, jedna wypowiedź) |
| `legal_basis` | Kierunek podstawy prawnej z adnotacją „do weryfikacji" |
| `action` | Konkretna czynność, moment i forma (pytanie, wniosek, zastrzeżenie, fragment pisma) |
| `confidence` | `wysoka` / `średnia` / `niska` wg pkt 8.3 |

### 8.2. Pola dodatkowe tego skilla

| Pole | Opis |
|---|---|
| `mode` | `ATAK` / `AUDYT` / `PRZESŁUCHANIE` |
| `witness_role` | `RS1`-`RS9`, z ewentualnymi zmianami w czasie |
| `statement_register` | Rejestr wypowiedzi: id, data, organ, forma, status, pouczenia, lokalizacja, `Missing` |
| `claim_id` | `T-xx` |
| `knowledge` | Kanał `KW1`-`KW6`, warunki percepcji, wynik testów „skąd wiesz" i wiedzy nabytej, `Sw` |
| `interests` | Lista: kategoria `IN1`-`IN8`, kierunek, siła, data powstania, typ relacji, `Si` |
| `stability` | Macierz zmian: typ `ZM1`-`ZM7`, zdarzenie-wyzwalacz, wyjaśnienie świadka, `Ss` |
| `external_check` | Status weryfikacji: niezależne / zależne / sprzeczne z `Direct` / `Unverified` |
| `leaps` | Wykryte przeskoki z kroku 8 |
| `favorable_parts` | Okoliczności korzystne dla obrony z kroku 9 |
| `scores` | `W`, `G`, `R`, `K`, priorytet, kategoria |
| `cross_exam_plan` | Plan przesłuchania z kroku 12b (etapy, pytania, cel, ryzyko) |
| `handoff` | `source-reliability`, `contradiction-hunt`, `argument-reversal`, `evidence-attack`, `mens-rea-attack` albo `brak` |

### 8.3. Poziom pewności i klasa użyteczności

**Pewność ustalenia:**

| Poziom | Warunek |
|---|---|
| `wysoka` | Ustalenie oparte na `Direct` lub udokumentowanej `Contradictory`; chronologia kompletna; steelman nie wskazuje łatwej naprawy |
| `średnia` | Ustalenie oparte na `Missing` z uzasadnieniem albo na `Direct`, ale przeciwnik ma realną drogę naprawy |
| `niska` | Ustalenie oparte na `Unverified` lub `Inferred` (np. interes tylko prawdopodobny, brak dat) |

**Klasa użyteczności świadka** (podsumowanie profilu, wynika z ocen cząstkowych, nigdy odwrotnie):

| Klasa | Znaczenie |
|---|---|
| `U1` Obciążający odporny | Kluczowe twierdzenia mają niskie `Sw`, `Si`, `Ss`; atak niewskazany lub wymaga innego dowodu |
| `U2` Obciążający podatny | Co najmniej jedno kluczowe twierdzenie ma priorytet Krytyczny lub Istotny |
| `U3` Kontekstowy | Świadek nie podtrzymuje tez kluczowych; atak nieopłacalny |
| `U4` Częściowo korzystny | Istotna część relacji służy obronie (krok 9); ostrożnie z atakiem na wiarygodność |
| `U5` Własny, bezpieczny | Tryb `AUDYT`: brak ustaleń Krytycznych i Istotnych |
| `U6` Własny, ryzykowny | Tryb `AUDYT`: istnieją ustalenia Krytyczne lub Istotne; wymagana naprawa przed powołaniem |
| `U0` Nieocenialny | Zbyt wiele `Missing` (brak protokołów, brak chronologii) - najpierw uzupełnić materiał |

### 8.4. Szablon (JSON)

```json
{
  "maneuver": "witness-profile/interes-przed-zmiana",
  "mode": "ATAK",
  "target": {
    "witness_id": "SW-2",
    "witness_role": "RS5",
    "claim_id": "T-04",
    "supports_claim": "Teza oskarżenia: A przekazał B pieniądze 5.05"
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
  "statement_register": [
    { "id": "WYP-1", "date": "", "organ": "", "form": "", "status": "RS4", "warnings": "", "questioning": "swobodna wypowiedź", "location": "" }
  ],
  "knowledge": {
    "channel": "KW4",
    "perception_conditions": "",
    "source_of_knowledge_asked": false,
    "acquired_later_suspected": false,
    "Sw": 0,
    "relation_type": "Missing"
  },
  "interests": [
    { "code": "IN1", "direction": "obciążający", "strength": 3, "arose": "", "relation_type": "Direct", "source": "" }
  ],
  "Si": 0,
  "stability": {
    "changes": [
      { "claim": "T-04", "from": "WYP-1", "to": "WYP-3", "type": "ZM4", "trigger": "", "explanation_given": "", "relation_type": "Direct" }
    ],
    "Ss": 0
  },
  "external_check": { "status": "Unverified", "independent_confirmations": 0, "dependent_confirmations": 0 },
  "leaps": [""],
  "favorable_parts": [{ "statement": "", "location": "" }],
  "scores": { "W": 0, "G": 0, "R": 0, "K": 0, "priority": 0, "category": "" },
  "cross_exam_plan": [
    { "stage": "utrwalenie", "question": "", "goal": "", "risk": "" }
  ],
  "witness_class": "U2",
  "handoff": "source-reliability"
}
```

### 8.5. Raport dla prawnika (forma czytelna)

1. **Karta świadka** - rola, status w czasie, tezy, które podtrzymuje, klasa użyteczności `U0`-`U6`.
2. **Rejestr wypowiedzi** - oś czasu z zaznaczonymi zdarzeniami-wyzwalaczami i interesami.
3. **Tabela twierdzeń** - dla każdego `T-xx`: kanał wiedzy, `Sw`, `Si`, `Ss`, status weryfikacji, priorytet.
4. **Macierz stałości** - twierdzenie × wypowiedź ze zmianami `ZM1`-`ZM7`.
5. **Ustalenia krytyczne i istotne** - po jednym akapicie: twierdzenie, słabość, cytat, odpowiedź przeciwnika, manewr.
6. **Część korzystna dla obrony** - lista z lokalizacją i uwagą taktyczną.
7. **Plan przesłuchania** - etapy, pytania, cel, ryzyko.
8. **Do weryfikacji i przekazania** - ogniwa `Missing`, ustalenia `Inferred`, co trafia do `source-reliability`, `contradiction-hunt`, `argument-reversal`, `mens-rea-attack`.

## 9. Przykład (ilustracyjny, dane fikcyjne)

**Teza oskarżenia `T2`:** A przekazał B 50 000 zł 5.05. Podstawą jest relacja świadka K (pseudonim; rola `RS5`).

**Rejestr wypowiedzi K:**
- `WYP-1` (12.03, notatka urzędowa): K mówi, że „słyszał, że coś się działo" na spotkaniu. Brak nazwisk i kwoty.
- `WYP-2` (20.03, wniosek K o nadzwyczajne złagodzenie kary w innej sprawie): fakt wniosku - `Direct`.
- `WYP-3` (02.04, protokół): K wskazuje A jako osobę, która „wręczyła pieniądze B", podaje kwotę 50 000 zł.

**Mapa wiedzy:**
- `T-04` („A wręczył B pieniądze") - w `WYP-3` K nie podaje, skąd to wie; nikt nie zadał pytania o źródło. Kanał nieustalony (`KW4` albo `KW6`); test „skąd wiesz" - `Missing`; `Sw` = 4.
- Graf: brak relacji obecności K na spotkaniu 5.05 (lokalizacja K: `Missing`).

**Mapa interesów i oś czasu:** `IN1` (wniosek o złagodzenie kary) - `Direct`, data 20.03; siła 3. Zmiana relacji w stronę obciążającą nastąpiła 02.04, **po** powstaniu interesu. `Si` = 5.

**Stałość:** `WYP-1` → `WYP-3`: pojawia się kwota i nazwisko A (`ZM4`/`ZM6`). Trigger: wniosek z 20.03 (`Direct`). Wyjaśnienie świadka: brak. `Ss` = 5.

**Weryfikacja zewnętrzna:** kwota 50 000 zł nie wynika z żadnego dokumentu ani danych w aktach (`Unverified`). Dwa inne dowody „potwierdzające" opierają się na tym samym świadku K (zależne, `P` = 3, `N` = 0 - przekazanie do `source-reliability`).

**Test obosieczności:** w `WYP-3` K przyznaje, że B „sam proponował mu kontakt z A" - okoliczność wskazująca, że inicjatywa wyszła od B. Do przekazania `argument-reversal`.

**Scoring:** `W` = 5, `G` = max(4, 5, 5) = 5 + 1 (konwergencja) = 5 (maks.), `R` = 4 (przeciwnik nie ma jak zmienić chronologii, może tylko uzupełnić źródło wiedzy), `K` = 1,0. Priorytet = 5 × 5 × 4 × 1,0 = **100 - Krytyczny**. Klasa użyteczności: `U2`.

**Wynik w kontrakcie (skrót):**
- `maneuver`: `witness-profile/interes-przed-zmiana`
- `thesis`: relacja K co do przekazania pieniędzy nie ma ustalonego źródła wiedzy i pojawiła się po powstaniu jego interesu procesowego, bez wyjaśnienia zmiany.
- `counterattack`: oskarżenie może przesłuchać osobę, od której K miał uzyskać informację, albo uzasadnić zmianę późniejszym „przypomnieniem".
- `weakness`: zdarzenie-wyzwalacz (wniosek) oznacza korelację, nie dowód przyczyny - przyczyna pozostaje `Inferred`.
- `action`: przy przesłuchaniu K - najpierw utrwalić brak własnej obecności na spotkaniu, potem pytania o źródło wiedzy i daty; wniosek o dokumenty dotyczące wniosku z 20.03; w głosie końcowym - mapa chronologii.
- `confidence`: wysoka.

## 10. Błędy zakazane

- Ocena „świadek wiarygodny / niewiarygodny" bez rozbicia na twierdzenia i filary.
- Łączenie `Sw`, `Si`, `Ss` w jedną liczbę.
- Traktowanie faktu złożenia relacji (`R_akt`) jako dowodu jej prawdziwości (`R_treść`).
- Wyprowadzanie z samego interesu wniosku, że świadek kłamie. Interes jest czynnikiem oceny, nie dowodem fałszu.
- Przedstawianie przyczyny zmiany zeznań (presja, kłamstwo, uzgodnienie) jako faktu bez źródła.
- Pomijanie testu odwrotnego (interes przeciwny) i części korzystnej dla obrony.
- Liczenie potwierdzeń zależnych jako niezależnych.
- Ocena świadka na podstawie cech osoby niezwiązanych z wiedzą, interesem lub stałością (pochodzenie, styl życia, karalność bez związku).
- Domysły co do treści brakujących protokołów lub wypowiedzi.
- Podawanie przepisów jako pewnych, tworzenie sygnatur orzeczeń z pamięci.
- Stosowanie łagodniejszej miary do własnego świadka niż do świadka przeciwnika.
- Rekomendowanie zawiadomienia o fałszywych zeznaniach bez dowodu `Direct`.
- Próby ustalania tożsamości osób ukrytych pod pseudonimami.

## 11. Współpraca z innymi skillami

| Skill | Co przekazuje witness-profile | Co otrzymuje |
|---|---|---|
| `source-reliability` | Twierdzenia ze statusem „potwierdzenie zależne", oceny `Sw`, `Si`, `Ss` jako materiał do D1-D4 | Mapy pochodzenia i niezależności potwierdzeń |
| `contradiction-hunt` | Macierz zmian i sprzeczności z dowodami zewnętrznymi | Szersze sprzeczności między dowodami w sprawie |
| `argument-reversal` | Część korzystną dla obrony z kroku 9 | Alternatywna interpretacja i argumentacja |
| `evidence-attack` | Wątpliwości co do okazania, pytań sugerujących, trybu pozyskania wypowiedzi | Wyniki testów legalności i autentyczności, które zmieniają ocenę warunków wypowiedzi |
| `mens-rea-attack` | Relacje świadka co do wiedzy lub zamiaru oskarżonego z oceną filarów | Ocena udokumentowania strony podmiotowej |
| `missing-evidence` | Ogniwa `Missing`: protokoły, dokumenty o statusie i porozumieniach, brak odpowiedzi na pytanie o źródło wiedzy | Ocena kompletności materiału |
| Skille piszące (głos końcowy, apelacja, pisma) | Ustalenia Krytyczne i Istotne, mapę chronologii, plan przesłuchania | Tekst procesowy |

## 12. Ograniczenia

- Wynik jest materiałem roboczym dla prawnika, nie poradą prawną i nie rozstrzygnięciem co do wiarygodności świadka - ta ocena należy do sądu.
- Bez źródła (dokument i strona) nie ma ustalenia; skill pisze wprost, że czegoś nie udało się potwierdzić.
- Skill nie wymyśla sygnatur, dat, treści przepisów ani orzeczeń.
- Skill nie zmienia zasad LexAi dotyczących ochrony danych, folderu roboczego i pseudonimów.

<!-- lexai-skill: wersja=1.0.0; kontrakt=lex-skill-contract-v1 -->
