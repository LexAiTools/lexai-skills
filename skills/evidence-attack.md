# Skill: Atak na dowody (evidence-attack)

> **Kiedy używać:** gdy prawnik wskaże w poleceniu manewr „Atak na dowody” (evidence attack)

**Opis:** Znajduje i ocenia słabości dowodów strony przeciwnej - pochodzenie, legalność, autentyczność, wiarygodność źródła, spójność, zakres dowodu wobec tezy oraz relacje w grafie sprawy, na których opiera się wnioskowanie przeciwnika. Użyj, gdy użytkownik prosi o "atak na dowody", "słabości dowodów", "evidence attack", "podważ dowód X", "co jest nie tak z dowodami oskarżenia/powoda".

## 1. Cel

Zidentyfikować, udokumentować i uszeregować słabości dowodów, na których strona przeciwna opiera swoje twierdzenia, a następnie przełożyć każdą słabość na konkretny manewr procesowy.

Skill atakuje trzy poziomy jednocześnie:

1. **Dowód jako przedmiot** - skąd pochodzi, jak go pozyskano, czy jest autentyczny i kompletny.
2. **Treść dowodu** - co dowód naprawdę stwierdza, czy jest wewnętrznie spójny, czy źródło osobowe jest wiarygodne.
3. **Relacje zbudowane na dowodzie** - jakie wnioski przeciwnik (lub system) wyprowadził z dowodu i czy każdy krok tego wnioskowania ma oparcie w źródle.

Poziom 3 jest kluczowy. Najczęstsza słabość nie leży w samym dowodzie, tylko w odległości między tym, co dowód stwierdza, a tym, co przeciwnik twierdzi, że dowód udowadnia.

## 2. Kiedy używać, a kiedy nie

**Używaj, gdy:**
- strona przeciwna przedstawiła akt oskarżenia, pozew, apelację, wniosek dowodowy lub pismo z tezami popartymi dowodami;
- przygotowujesz się do przesłuchania świadka lub biegłego przeciwnika;
- przygotowujesz wnioski dowodowe, zastrzeżenia do protokołu, wniosek o pominięcie dowodu, zarzuty apelacyjne dotyczące oceny dowodów.

**Nie używaj samodzielnie, gdy:**
- celem jest odwrócenie dowodu na korzyść własnej strony - po kroku 6 przekaż wynik do skilla `argument-reversal`;
- atak dotyczy wyłącznie strony podmiotowej (wiedza, zamiar) - przekaż relacje do skilla `mens-rea-attack`;
- potrzebny jest gotowy tekst wystąpienia - wynik tego skilla jest wejściem dla skilli piszących (np. głos końcowy).

## 3. Wejście

| Wejście | Wymagane | Opis |
|---|---|---|
| Twierdzenia przeciwnika | Tak | Akt oskarżenia, pozew, uzasadnienie, pismo - z oznaczeniem miejsca w aktach |
| Materiał dowodowy | Tak | Dokumenty, protokoły, opinie, nagrania, notatki, wraz z lokalizacją (tom, karta, strona) |
| Graf sprawy | Zalecane | Obiekty (osoby, zdarzenia, dokumenty, transakcje) i relacje z oznaczeniem źródła |
| Własna linia obrony | Opcjonalne | Pozwala ocenić, które słabości są dla nas użyteczne, a które neutralne |
| Etap postępowania | Zalecane | Postępowanie przygotowawcze, I instancja, odwoławcze - zmienia dostępne manewry |

Jeżeli brak grafu, skill buduje graf roboczy z materiału (krok 3) i oznacza wszystkie jego relacje jako zbudowane przez skill.

## 4. Zasady nadrzędne (obowiązują w każdym kroku)

1. **Separacja faktów i wniosków.** Relacja `Direct` i relacja `Inferred` nigdy nie są łączone w jednym zdaniu bez oznaczenia. Każde ustalenie ma typ relacji.
2. **Śledzalność.** Każde twierdzenie o słabości dowodu musi wskazywać źródło: dokument + lokalizacja + cytat. Słabość bez źródła ma status `Unverified` i nie może mieć pewności wyższej niż niska.
3. **Brak ≠ zaprzeczenie.** Relacja `Missing` (oczekiwany dowód nie istnieje w aktach) to inna kategoria niż `Contradictory` (istnieje dowód przeciwny). Nie wolno ich mieszać.
4. **Podstawa prawna zawsze do weryfikacji.** Przepisy i orzeczenia podawane są jako hipoteza do sprawdzenia w aktualnym stanie prawnym. Skill nie wymyśla sygnatur orzeczeń. Jeżeli nie zna konkretnego orzeczenia, pisze: „wymaga wyszukania orzecznictwa w zakresie: ...".
5. **Steelman przed rekomendacją.** Żaden atak nie trafia do rekomendacji bez sprawdzenia najmocniejszej obrony tego dowodu przez przeciwnika.
6. **Atak musi się opłacać.** Słabość dowodu, który nie podtrzymuje żadnej istotnej tezy przeciwnika, ma niski priorytet niezależnie od tego, jak jest wyraźna.

## 5. Klasyfikacja relacji

| Typ | Znaczenie | Jak traktować w ataku |
|---|---|---|
| `Direct` | Relacja bezpośrednio potwierdzona źródłem (cytat, zapis, dokument) | Atakuj samo źródło: pochodzenie, legalność, autentyczność, wiarygodność |
| `Inferred` | Relacja wywnioskowana przez przeciwnika lub system, bez bezpośredniego źródła | Żądaj wskazania źródła dla każdego kroku wnioskowania; licz kroki |
| `Contradictory` | Dwie lub więcej relacji wzajemnie sprzecznych | Wskaż obie strony sprzeczności ze źródłami; sprawdź, czy przeciwnik ją wyjaśnił |
| `Missing` | Relacja, która powinna istnieć, jeśli teza przeciwnika jest prawdziwa, a której nie ma | Sformułuj, dlaczego jej brak jest istotny i jaki dowód powinien ją potwierdzać |
| `Unverified` | Relacja wskazana, ale wymagająca potwierdzenia (np. źródło niedostępne, kopia bez oryginału) | Nie opieraj na niej własnej tezy; można ją wskazać jako lukę do wyjaśnienia |

**Reguła łańcucha:** siła relacji złożonej z kilku kroków jest równa sile najsłabszego kroku. Łańcuch `Direct → Inferred → Direct` jest łańcuchem `Inferred`.

## 6. Wektory ataku (taksonomia słabości)

Każdy dowód przechodzi przez wszystkie wektory odpowiednie dla jego typu. Kolumna „Typy dowodów" wskazuje, gdzie dany wektor stosować.

| Kod | Wektor | Pytanie testowe | Typy dowodów |
|---|---|---|---|
| V1 | Pochodzenie i łańcuch przechowania | Czy da się prześledzić dowód od zabezpieczenia do akt bez przerw? Kto, kiedy, jak go zabezpieczył i przekazał? | rzeczowe, cyfrowe, dokumenty |
| V2 | Legalność pozyskania | Czy dowód uzyskano z naruszeniem przepisów, zakazów dowodowych, bez wymaganej zgody lub poza zakresem zgody? | wszystkie |
| V3 | Autentyczność i integralność | Czy to oryginał? Czy kopia jest wierna? Czy metadane, sumy kontrolne, podpisy są zgodne? Czy materiał jest kompletny? | dokumenty, cyfrowe, nagrania |
| V4 | Wiarygodność źródła osobowego | Czy świadek mógł to spostrzec (warunki percepcji)? Czy pamięta (upływ czasu)? Czy ma interes? Czy zmieniał relację? Czy relacja jest z pierwszej ręki? | zeznania, wyjaśnienia |
| V5 | Spójność wewnętrzna | Czy dowód nie przeczy sam sobie (daty, kolejność, liczby, opisy)? | wszystkie |
| V6 | Spójność zewnętrzna | Czy dowód jest sprzeczny z innymi dowodami w grafie (`Contradictory`)? | wszystkie |
| V7 | Zakres dowodu wobec tezy | Co dowód literalnie stwierdza, a co przeciwnik twierdzi, że z niego wynika? Jaka jest różnica? | wszystkie |
| V8 | Długość i jakość łańcucha wnioskowań | Ile kroków `Inferred` dzieli dowód od tezy? Czy istnieją alternatywne wyjaśnienia każdego kroku? | poszlaki, analizy, zestawienia |
| V9 | Opinia biegłego | Kompetencje, metodologia, materiał porównawczy, pełność, jasność, sprzeczności wewnętrzne, przekroczenie zakresu (ocena prawna zamiast fachowej) | opinie, ekspertyzy |
| V10 | Dowód wtórny w miejsce pierwotnego | Czy notatka, streszczenie, raport, zestawienie zastępuje dowód, który powinien być przeprowadzony bezpośrednio? | notatki, raporty, analizy kryminalne |
| V11 | Selektywność i braki (`Missing`) | Czego brakuje: pełnego nagrania, całej korespondencji, billingów, oryginału, świadka, który musiał coś widzieć? | wszystkie |
| V12 | Obosieczność | Czy ten sam dowód zawiera informacje korzystne dla nas, które przeciwnik pomija? | wszystkie |

## 7. Procedura (algorytm)

Każdy krok ma: wejście, czynność, wynik i regułę przejścia. Kroków nie wolno pomijać; jeżeli krok jest niewykonalny, zapisz powód w polu `weakness` końcowego wyniku.

### Krok 1. Wyodrębnij twierdzenia przeciwnika

- **Czynność:** rozbij stanowisko przeciwnika na twierdzenia atomowe `T1...Tn`. Jedno twierdzenie = jeden fakt lub jedna relacja (kto, co, kiedy, z kim, z jaką wiedzą/zamiarem).
- **Wynik:** lista twierdzeń z lokalizacją w piśmie przeciwnika.
- **Reguła:** twierdzenie złożone („A świadomie zlecił B przelew") rozbij na części („A zlecił", „B wykonał przelew", „A wiedział, że..."). Część dotyczącą wiedzy lub zamiaru oznacz do przekazania do `mens-rea-attack`.

### Krok 2. Zmapuj twierdzenia na dowody

- **Czynność:** dla każdego `T` wskaż dowody `E`, na które przeciwnik się powołuje (wprost) oraz te, które w grafie są z `T` powiązane (pośrednio).
- **Wynik:** macierz `T × E`.
- **Reguła:** twierdzenie bez żadnego dowodu oznacz od razu jako `Missing` po stronie przeciwnika - to gotowe ustalenie, nie wymaga dalszego ataku na dowody.

### Krok 3. Załóż kartę każdego dowodu

Dla każdego `E` wypełnij kartę:

| Pole | Treść |
|---|---|
| id | Identyfikator dowodu |
| typ | zeznanie / wyjaśnienie / dokument / opinia / dowód cyfrowy / rzeczowy / notatka / nagranie / inne |
| lokalizacja | tom, karta, strona, plik, znacznik czasu |
| autor/źródło | kto sporządził, kto zeznaje, kto zabezpieczył |
| sposób pozyskania | czynność procesowa lub pozaprocesowa, podstawa, data |
| forma | oryginał / kopia / odpis / wydruk / zrzut ekranu / streszczenie |
| treść literalna | dosłowny cytat fragmentu, na który powołuje się przeciwnik |
| relacje w grafie | relacje wychodzące z dowodu z typem (`Direct`, `Inferred` itd.) |

- **Reguła:** jeżeli pola „sposób pozyskania" lub „forma" nie da się ustalić z akt, to samo w sobie jest ustaleniem `Unverified` dla V1 lub V3.

### Krok 4. Zmierz rozstęp między treścią dowodu a tezą (V7, V8)

- **Czynność:** zestaw obok siebie: (a) treść literalną dowodu, (b) twierdzenie przeciwnika. Zapisz każdy krok, który przeciwnik musi wykonać, aby przejść od (a) do (b). Każdy krok oznacz typem relacji.
- **Wynik:** łańcuch wnioskowania, np. `E3 [Direct: A był na spotkaniu] → [Inferred: A słyszał rozmowę o transakcji] → [Inferred: A wiedział o nielegalnym charakterze] → T4`.
- **Reguła:** dla każdego kroku `Inferred` sformułuj co najmniej jedno alternatywne wyjaśnienie zgodne z tymi samymi faktami. Jeżeli alternatywa istnieje i nie została przez przeciwnika wykluczona, krok jest punktem ataku.

### Krok 5. Przeprowadź test wektorów V1-V6, V9-V11

- **Czynność:** dla każdego dowodu przejdź przez wektory właściwe dla jego typu (tabela w pkt 6). Każdy wektor otrzymuje wynik:
  - `brak słabości` - sprawdzono, nic nie znaleziono (zapisz, co sprawdzono);
  - `słabość potencjalna` - jest wskazówka, brak pełnego źródła (`Unverified`);
  - `słabość udokumentowana` - jest źródło i cytat (`Direct`).
- **Wynik:** tabela wektorów dla każdego dowodu.
- **Reguła:** nie zgłaszaj słabości, której nie umiesz powiązać z konkretnym miejscem w aktach lub konkretnym brakiem. Ogólnik („świadek może być stronniczy") nie jest wynikiem.

### Krok 6. Skonfrontuj dowód z grafem

- **Czynność:** wyszukaj w grafie:
  - relacje `Contradictory` wobec relacji, które dowód podtrzymuje;
  - relacje `Missing` - czego oczekiwalibyśmy, gdyby teza przeciwnika była prawdziwa (np. wiadomość, połączenie, ślad przelewu, świadek obecny na miejscu), a czego nie ma;
  - relacje `Unverified`, na których przeciwnik opiera się tak, jakby były `Direct`.
- **Test obosieczności (V12):** przeczytaj pełną treść dowodu, nie tylko fragment cytowany przez przeciwnika. Wypisz informacje korzystne dla nas. Jeżeli są - oznacz dowód do przekazania do `argument-reversal`.
- **Wynik:** lista sprzeczności, braków i informacji obosiecznych ze źródłami.

### Krok 7. Oblicz znaczenie dowodu dla sprawy przeciwnika

- **Czynność:** dla każdego dowodu ustal:
  - ile twierdzeń `T` się na nim opiera;
  - czy jest jedynym dowodem dla któregoś `T` (dowód nośny);
  - czy inne dowody są z niego wyprowadzone (dowody pochodne - np. opinia biegłego oparta na tym dokumencie, przeszukanie przeprowadzone na podstawie tej informacji).
- **Wynik:** ocena wagi `W` w skali 1-5:
  - 5 - jedyny dowód twierdzenia istotnego dla odpowiedzialności lub roszczenia;
  - 4 - główny dowód twierdzenia istotnego, inne dowody tylko pośrednie;
  - 3 - jeden z kilku równorzędnych dowodów twierdzenia istotnego;
  - 2 - dowód twierdzenia pobocznego;
  - 1 - dowód tła, bez wpływu na rozstrzygnięcie.

### Krok 8. Steelman - najmocniejsza obrona dowodu

- **Czynność:** dla każdej słabości udokumentowanej lub potencjalnej sformułuj najlepszą odpowiedź przeciwnika. Sprawdź w szczególności:
  - czy słabość da się naprawić (przesłuchanie uzupełniające, dołączenie oryginału, opinia uzupełniająca, nowy świadek łańcucha przechowania);
  - czy inne dowody niezależnie potwierdzają tę samą relację;
  - czy sąd może uznać słabość za nieistotną w ramach swobodnej oceny dowodów;
  - czy nasz atak nie otwiera drogi do dowodu dla nas niekorzystnego.
- **Wynik:** pole `counterattack` oraz ocena odporności `R` w skali 1-5 (5 - słabości nie da się naprawić ani obejść; 1 - przeciwnik łatwo ją usunie).

### Krok 9. Oceń siłę ataku

Dla każdej słabości:

- `S` - siła słabości (1-5): 5 = dowód traci wartość w całości (np. wyłączenie z materiału); 3 = istotne osłabienie wiarygodności; 1 = drobna nieścisłość.
- `K` - współczynnik źródła: `Direct` = 1,0; `Contradictory` udokumentowane po obu stronach = 1,0; `Missing` z uzasadnieniem, dlaczego relacja powinna istnieć = 0,8; `Unverified` = 0,5; słabość oparta wyłącznie na `Inferred` = 0,3.

**Priorytet = W × S × R × K** (maks. 125).

| Priorytet | Kategoria | Postępowanie |
|---|---|---|
| ≥ 60 | Krytyczny | Główna oś ataku, manewr do natychmiastowego przygotowania |
| 30-59 | Istotny | Atak uzupełniający, element przesłuchania lub pisma |
| 10-29 | Pomocniczy | Wykorzystać w ocenie całokształtu, w głosie końcowym lub apelacji |
| < 10 | Odrzucony | Nie zgłaszać; zapisać w notatce roboczej |

### Krok 10. Dobierz manewr procesowy

Dobierz czynność do rodzaju słabości i etapu postępowania. Poniższe przypisania są punktem wyjścia - podstawa prawna zawsze wymaga weryfikacji w aktualnym stanie prawnym i dla właściwej procedury (karna, cywilna, administracyjna).

| Słabość | Typowy manewr | Kierunek podstawy prawnej do weryfikacji (proces karny) |
|---|---|---|
| V2 legalność | Wniosek o nieuwzględnianie dowodu, zastrzeżenie do protokołu, zarzut apelacyjny | zakazy dowodowe, art. 168a, 171 § 7, 174, 178 k.p.k. |
| V1/V3 pochodzenie, autentyczność | Wniosek o przedłożenie oryginału, przesłuchanie osoby zabezpieczającej, biegły informatyk lub od badania dokumentów | art. 167, 193 k.p.k. |
| V4 wiarygodność świadka | Plan pytań, wniosek o konfrontację, ujawnienie wcześniejszych relacji | art. 172, 391 k.p.k. |
| V5/V6 sprzeczności | Konfrontacja, wezwanie do wyjaśnienia sprzeczności, zarzut błędu w ustaleniach faktycznych | art. 7, 410, 424, 438 pkt 3 k.p.k. |
| V7/V8 rozstęp dowód-teza | Argumentacja w piśmie i głosie końcowym, żądanie wskazania źródła wnioskowania | art. 5 § 2, art. 7 k.p.k. |
| V9 opinia biegłego | Wniosek o opinię uzupełniającą, wezwanie biegłego, nowy biegły, wyłączenie biegłego | art. 196, 201 k.p.k. |
| V10 dowód wtórny | Sprzeciw wobec zastąpienia dowodu notatką, wniosek o przeprowadzenie dowodu pierwotnego | art. 174, 389, 392, 393 k.p.k. |
| V11 braki | Wniosek dowodowy o uzupełnienie materiału, argument o niewyjaśnieniu okoliczności | art. 167, 170 k.p.k. |
| V12 obosieczność | Przekazanie do `argument-reversal` | - |

**Reguła taktyczna:** przed zgłoszeniem manewru sprawdź, czy ujawnienie słabości teraz nie pozwoli przeciwnikowi jej naprawić. Jeżeli `R` ≤ 2, rozważ zachowanie argumentu na etap, w którym naprawa nie będzie możliwa (głos końcowy, apelacja) - i zapisz to w polu `action`.

### Krok 11. Bramka jakości (przed wydaniem wyniku)

Wynik nie zostaje wydany, dopóki każda odpowiedź nie brzmi „tak":

- [ ] Każde ustalenie ma typ relacji.
- [ ] Żadne ustalenie `Inferred` nie jest opisane językiem faktu („wynika", „udowodniono") bez oznaczenia.
- [ ] Każda słabość ma źródło (dokument + lokalizacja + cytat) albo status `Unverified`.
- [ ] `Missing` nie zostało przedstawione jako dowód przeciwny.
- [ ] Każda rekomendacja ma steelman w polu `counterattack`.
- [ ] Podstawy prawne oznaczono jako wymagające weryfikacji; nie podano wymyślonych sygnatur.
- [ ] Pole `weakness` opisuje uczciwie słabość własnego ataku.

## 8. Kontrakt wyjściowy

Wynik to lista ustaleń. Jedno ustalenie = jedna słabość jednego dowodu (lub jednej relacji). Ustalenia sortowane malejąco według priorytetu.

### 8.1. Pola obowiązkowe

| Pole | Wymaganie w tym skillu |
|---|---|
| `maneuver` | Nazwa manewru: `evidence-attack/<kod wektora>`, np. `evidence-attack/V7-rozstep-dowod-teza` |
| `target` | Dowód (id, typ, lokalizacja) oraz twierdzenie przeciwnika, które podtrzymuje |
| `thesis` | Jedno zdanie: na czym polega słabość i jaki ma skutek dla twierdzenia przeciwnika |
| `evidence_for` | Źródła potwierdzające słabość - każde z typem relacji |
| `evidence_against` | Źródła przemawiające za wartością dowodu (wynik steelmana) |
| `sources` | Dokumenty, strony, cytaty dosłowne |
| `inferences` | Wszystkie wnioski wyprowadzone przez skill, każdy oddzielnie, z oznaczeniem `Inferred` i wskazaniem, z czego wyprowadzony |
| `counterattack` | Najmocniejsza reakcja przeciwnika i możliwość naprawy dowodu |
| `weakness` | Słabość naszego ataku (np. słabość tylko `Unverified`, ryzyko otwarcia innego dowodu) |
| `legal_basis` | Kierunek podstawy prawnej z adnotacją „do weryfikacji" |
| `action` | Konkretna czynność procesowa, moment jej podjęcia i forma |
| `confidence` | `wysoka` / `średnia` / `niska` - według pkt 8.3 |

### 8.2. Pola dodatkowe tego skilla

| Pole | Opis |
|---|---|
| `attack_vector` | Kod wektora V1-V12 |
| `relation_chain` | Łańcuch od dowodu do tezy z typami relacji (z kroku 4) |
| `scores` | `W`, `S`, `R`, `K`, priorytet i kategoria |
| `handoff` | Skill, do którego warto przekazać ustalenie (`argument-reversal`, `mens-rea-attack`) lub `brak` |

### 8.3. Poziom pewności

| Poziom | Warunek |
|---|---|
| `wysoka` | Słabość oparta na relacjach `Direct` lub udokumentowanej `Contradictory`; steelman nie wskazuje łatwej naprawy |
| `średnia` | Słabość oparta na `Missing` z uzasadnieniem albo na `Direct`, ale przeciwnik ma realną drogę naprawy |
| `niska` | Słabość oparta na `Unverified` lub `Inferred`; wymaga dalszej weryfikacji przed użyciem |

### 8.4. Szablon (JSON)

```json
{
  "maneuver": "evidence-attack/V7-rozstep-dowod-teza",
  "target": {
    "evidence_id": "E3",
    "evidence_type": "protokół przesłuchania świadka",
    "location": "t. II, k. 214-216",
    "supports_claim": "T4: A wiedział o nielegalnym charakterze transakcji"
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
  "attack_vector": "V7",
  "relation_chain": "",
  "scores": { "W": 0, "S": 0, "R": 0, "K": 0, "priority": 0, "category": "" },
  "handoff": "mens-rea-attack"
}
```

### 8.5. Raport dla prawnika (forma czytelna)

Po liście ustaleń w formacie kontraktu skill wydaje krótki raport:

1. **Mapa dowodów przeciwnika** - tabela `T × E` z wagą `W` każdego dowodu.
2. **Ustalenia krytyczne i istotne** - po jednym akapicie na ustalenie: dowód, słabość, źródło, odpowiedź przeciwnika, rekomendowany manewr.
3. **Twierdzenia bez dowodu** - lista `Missing` z kroku 2.
4. **Do weryfikacji** - lista ustaleń `Unverified` z informacją, co trzeba sprawdzić i w jakim dokumencie.
5. **Przekazania** - co trafia do `argument-reversal` i `mens-rea-attack`.

## 9. Przykład (ilustracyjny, dane fikcyjne)

**Graf:**
- `R1` A uczestniczył w spotkaniu z B, 12.03 - `Direct` (zeznanie świadka C, t. II, k. 214).
- `R2` B przekazał informację D - `Direct` (wiadomość SMS, t. III, k. 40).
- `R3` D zlecił przelew - `Direct` (potwierdzenie bankowe, t. III, k. 52).
- `R4` A wiedział o celu przelewu - `Inferred` (wniosek z R1 w uzasadnieniu aktu oskarżenia, s. 7).

**Twierdzenie przeciwnika:** `T4` - A świadomie uczestniczył w transakcji.

**Przebieg:**
- Krok 4: łańcuch `R1 [Direct] → „A słyszał rozmowę o przelewie" [Inferred] → R4 [Inferred] → T4`. Teza opiera się na dwóch krokach `Inferred`. Alternatywa: spotkanie dotyczyło innej sprawy; świadek C nie podaje treści rozmowy.
- Krok 5, V4: świadek C w pierwszym przesłuchaniu (t. I, k. 88) nie wspominał o obecności A; obecność pojawia się dopiero w drugim. Słabość udokumentowana.
- Krok 6: `Missing` - brak jakiejkolwiek komunikacji między A a D; brak dowodu, że A znał treść SMS z R2. `V12` - ten sam świadek C podaje, że A „wyszedł przed końcem spotkania" (k. 215), co pomija akt oskarżenia.
- Krok 8: przeciwnik może wnioskować o przesłuchanie B; może argumentować, że zmiana zeznań C wynika z dokładniejszych pytań. `R` = 3.
- Krok 9: `W` = 5 (jedyny dowód wiedzy A), `S` = 4, `R` = 3, `K` = 1,0 → priorytet 60 → **Krytyczny**.

**Ustalenie (skrót):**
- `thesis`: Twierdzenie o wiedzy A opiera się wyłącznie na dwóch nieudokumentowanych krokach wnioskowania z faktu obecności na spotkaniu; jedyny świadek tej obecności zmienił relację i sam podaje okoliczność przemawiającą przeciwko tezie.
- `action`: w toku przesłuchania C - pytania o treść rozmowy i moment wyjścia A, z ujawnieniem pierwszej relacji; w piśmie - żądanie wskazania źródła dla R4.
- `handoff`: `mens-rea-attack` (R4), `argument-reversal` (k. 215).
- `confidence`: wysoka.

## 10. Błędy zakazane

- Twierdzenie, że dowód jest nielegalny lub sfałszowany, bez wskazania konkretnego źródła tej oceny.
- Przedstawianie braku dowodu (`Missing`) jako dowodu przeciwnego.
- Używanie języka faktu dla relacji `Inferred` („z akt wynika, że A wiedział").
- Podawanie przepisów jako pewnych oraz tworzenie sygnatur orzeczeń z pamięci.
- Atakowanie każdego dowodu z równą siłą - lista bez priorytetów jest bezużyteczna procesowo.
- Rekomendowanie manewru bez sprawdzenia, czy nie pozwoli przeciwnikowi naprawić dowodu przed rozstrzygnięciem.
- Cytowanie wybiórcze dowodu przeciwnika w taki sam sposób, jaki zarzucamy przeciwnikowi - test V12 dotyczy też nas.

## 11. Współpraca z innymi skillami

| Skill | Co przekazuje evidence-attack | Co otrzymuje |
|---|---|---|
| `argument-reversal` | Dowody obosieczne (V12) z cytatami | Alternatywna interpretacja i argumentacja obrony |
| `mens-rea-attack` | Łańcuchy, w których wiedza lub zamiar są `Inferred` | Ocena udokumentowania strony podmiotowej |
| Skille piszące (głos końcowy, apelacja, pisma) | Ustalenia kategorii Krytyczny i Istotny w formacie kontraktu | Tekst procesowy |

<!-- lexai-skill: wersja=1.0.0; kontrakt=lex-skill-contract-v1 -->
