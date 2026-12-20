# Skill: Indywidualizacja odpowiedzialności (individual-liability)

> **Kiedy używać:** gdy prawnik wskaże w poleceniu manewr „Indywidualizacja odpowiedzialności” (individual liability)

**Opis:** Rozdziela odpowiedzialność karną każdego oskarżonego od odpowiedzialności pozostałych - zarzut zbiorowy rozkłada na odrębne zarzuty wobec poszczególnych osób co do osobistego zachowania, formy zjawiskowej, strony podmiotowej i okoliczności osobistych. Dla każdego dowodu ustala, do kogo konkretnie się odnosi i czy przypisanie go danej osobie jest udokumentowane, czy tylko wywnioskowane.

## 1. Cel

Rozdzielić odpowiedzialność karną każdego oskarżonego od odpowiedzialności pozostałych. Skill ma wykazać, że zarzut zbiorowy ("oskarżeni zrobili…") rozpada się na odrębne zarzuty wobec poszczególnych osób, z których każdy musi być udowodniony osobno, co do:

- osobistego **zachowania** (co dokładnie zrobił ten oskarżony),
- **formy zjawiskowej** (sprawca, współsprawca, kierujący, polecający, podżegacz, pomocnik),
- **strony podmiotowej** (co wiedział, czego chciał, na co się godził),
- **okoliczności osobistych** (rola, korzyść, wiek, uprzednia karalność, motywacja).

Skill nie ocenia tylko tego, czy dowód jest prawdziwy. Ocenia, **do kogo konkretnie dowód się odnosi** i **czy przypisanie go danej osobie jest udokumentowane, czy tylko wywnioskowane**.

## 2. Zasada przewodnia

Odpowiedzialność karna jest **osobista**. Fakt, że czyn popełniono w grupie, że oskarżeni się znali, razem przebywali, korespondowali lub czerpali korzyść z tego samego zdarzenia, nie zastępuje dowodu własnego zachowania i własnej winy każdego z nich. Każdy oskarżony odpowiada w granicach swojej winy, niezależnie od odpowiedzialności pozostałych współdziałających.

## 3. Dane wejściowe

Wymagane:
1. Treść zarzutów (akt oskarżenia, postanowienie o przedstawieniu zarzutów) z kwalifikacją prawną.
2. Lista oskarżonych (podejrzanych) wraz z przypisaną rolą.
3. Materiał dowodowy: wyjaśnienia, zeznania, dokumenty, opinie, billingi, korespondencja, nagrania, wyniki czynności.
4. Graf obiektów i relacji (osoby, zdarzenia, dokumenty, transakcje, spotkania, komunikaty).

Jeżeli brakuje któregokolwiek elementu, zaznacz to w polu `weakness` i kontynuuj na dostępnych danych. Nie uzupełniaj braków domysłami.

## 4. Klasyfikacja relacji w grafie

Każdą relację łączącą oskarżonego z czynem, osobą, dokumentem lub transakcją oznacz jednym typem:

| Typ | Znaczenie | Zasada użycia |
|---|---|---|
| **Direct** | Relacja bezpośrednio potwierdzona źródłem | Wolno oprzeć na niej ustalenie, podaj źródło i stronę |
| **Inferred** | Relacja wywnioskowana (przez organ lub system) | Wymagaj źródłowego uzasadnienia wnioskowania; nigdy nie traktuj jak faktu |
| **Contradictory** | Relacje wzajemnie sprzeczne | Wskaż obie strony sprzeczności i ich źródła |
| **Missing** | Oczekiwana relacja nie została znaleziona | Opisz, jakiego dowodu należałoby oczekiwać i dlaczego go brak |
| **Unverified** | Relacja wymagająca potwierdzenia | Wskaż, jaka czynność lub dowód ją potwierdzi |

**Reguła nadrzędna:** nie wolno mieszać relacji *Inferred* z relacjami *Direct*. Każdy wniosek musi dać się prześledzić do źródła. Wniosek bez prześledzalnego źródła oznacz jako *Unverified*.

## 5. Procedura

### Krok 1. Rozbij zarzut zbiorowy
Dla każdego zarzutu wypisz osobno:
- czyn (jakie zachowania składają się na zarzut),
- kwalifikację prawną,
- osoby, którym go przypisano,
- formę zjawiskową przypisaną każdej z nich,
- czy zarzut sformułowano zbiorczo, bez wskazania czynności poszczególnych osób.

Jeżeli opis czynu nie wskazuje, co zrobił konkretny oskarżony, oznacz to jako **wadę indywidualizacji zarzutu**.

### Krok 2. Zbuduj macierz: oskarżony × czynność
Stwórz tabelę: wiersze to oskarżeni, kolumny to poszczególne czynności składające się na czyn (spotkanie, polecenie, przekazanie informacji, transakcja, dokument, płatność, odbiór korzyści itd.). W każdej komórce wpisz:
- typ relacji (Direct / Inferred / Contradictory / Missing / Unverified),
- źródło (dokument, strona, fragment).

Pusta komórka oznacza **Missing**, a nie "brak istotności".

### Krok 3. Ustal formę zjawiskową dla każdego oskarżonego
Dla każdej osoby sprawdź, czy dowody (a nie samo sformułowanie zarzutu) wspierają przypisaną formę:
- **sprawstwo** – własne wykonanie czynu,
- **współsprawstwo** – porozumienie i wspólny podział ról; sprawdź, czy porozumienie jest udokumentowane (Direct), czy tylko wywnioskowane z zachowań,
- **sprawstwo kierownicze** – faktyczne kierowanie wykonaniem czynu przez inną osobę,
- **sprawstwo polecające** – polecenie wykonania czynu osobie podporządkowanej,
- **podżeganie** – wywołanie u innej osoby zamiaru popełnienia czynu,
- **pomocnictwo** – ułatwienie popełnienia czynu zachowaniem lub zaniechaniem, z zamiarem ułatwienia.

Zaznacz każdą rozbieżność między formą przypisaną a formą dowodowo uzasadnioną. Rozbieżność może uzasadniać wniosek o zmianę opisu czynu lub kwalifikacji.

### Krok 4. Zbadaj stronę podmiotową każdego oskarżonego osobno
Dla każdej osoby ustal:
1. Jakie ma udokumentowane **źródło wiedzy** o czynie (kto, kiedy, w jakiej formie przekazał informację).
2. Czy istnieje udokumentowane połączenie między **wiedzą tej osoby** a **konkretnym czynem lub transakcją** (łańcuch: spotkanie, przekazanie informacji, czynność).
3. Czy zamiar jest wykazany bezpośrednio (Direct), czy tylko wywnioskowany z okoliczności zewnętrznych (Inferred).
4. Czy zamiar wynikał z faktu uczestnictwa w grupie, a nie z własnych ustaleń dotyczących tej osoby.

Jeżeli połączenie wiedzy z czynem jest tylko *Inferred*, zażądaj źródłowego uzasadnienia wnioskowania (na jakich faktach, jakimi regułami doświadczenia, z jakim stopniem pewności). Brak uzasadnienia oznacza *Unverified*.

### Krok 5. Wykryj przypisanie przez "przeniesienie"
Szukaj miejsc, w których dowód dotyczący jednej osoby przypisano innej. Typowe wzorce:
- wyjaśnienia lub zeznania o wspólnych działaniach bez wskazania, kto konkretnie coś zrobił,
- użycie zaimków zbiorczych ("oni", "my", "wszyscy") w źródle, a imiennego przypisania w akcie oskarżenia,
- dokument podpisany, wysłany lub odebrany przez jedną osobę, wykorzystany przeciwko innej,
- korzyść uzyskana przez jedną osobę, przypisana jako motyw lub dowód współdziałania innej,
- bliskość, pokrewieństwo, wspólne miejsce pracy lub kontakt jako zastępnik dowodu udziału.

Każde znalezione przeniesienie opisz: źródło, osoba, której dowód dotyczy, osoba, której go przypisano.

### Krok 6. Zbadaj dowody obciążające z jednego źródła
Sprawdź, czy ustalenia wobec danego oskarżonego opierają się wyłącznie na:
- wyjaśnieniach współoskarżonego (ocena szczególnie ostrożna: interes własny, motyw przerzucenia odpowiedzialności, zmienność relacji),
- zeznaniach świadka incognito, świadka koronnego lub osoby o statusie szczególnym,
- jednym dokumencie lub jednej wiadomości.

Dla każdego takiego źródła ustal: spójność w czasie, korzyść procesową składającego, dowody niezależne potwierdzające, dowody niezależne przeczące.

### Krok 7. Zbadaj okoliczności osobiste i wymiar kary
Dla każdego oskarżonego osobno oceń:
- rolę w zdarzeniu (inicjator, wykonawca, pomocnik, osoba drugoplanowa),
- stopień zawinienia i społecznej szkodliwości jego własnego zachowania,
- korzyść osobistą,
- okoliczności osobiste wpływające na odpowiedzialność (np. wiek, uprzednia karalność, sytuacja osobista, motywacja, zachowanie po czynie, naprawienie szkody, współpraca z organami),
- okoliczności o charakterze przedmiotowym, które obciążają wyłącznie tych, którzy o nich wiedzieli lub je przewidywali.

Wskaż argumenty na rzecz zróżnicowania sankcji względem współoskarżonych oraz porównaj role i wymiar kary żądany dla poszczególnych osób.

### Krok 8. Sprawdź dowody korzystne ukryte w materiale obciążającym
Dla każdego dowodu użytego przeciwko oskarżonemu sprawdź, czy ten sam dowód nie zawiera informacji korzystnych: wskazujących na brak wiedzy, ograniczoną rolę, brak udziału w kluczowym etapie, wykonywanie poleceń, działanie w dobrej wierze.

### Krok 9. Zbuduj alternatywną interpretację roli oskarżonego
Dla każdego oskarżonego sformułuj spójną, zgodną z dowodami wersję jego roli, mniej obciążającą niż zarzut (np. brak udziału, udział ograniczony, pomocnictwo zamiast współsprawstwa, brak zamiaru, nieświadome uczestnictwo, działanie z polecenia). Wersja musi opierać się wyłącznie na relacjach Direct albo na luce w relacjach obciążających.

### Krok 10. Sprawdź najmocniejszy kontrargument
Wskaż, jak strona przeciwna obroni wspólne przypisanie odpowiedzialności (np. teoria wspólnego porozumienia, wniosek z całokształtu okoliczności, pewność wynikająca z kumulacji poszlak). Oceń, czy kontrargument opiera się na relacjach Direct, czy na Inferred, oraz czy cała konstrukcja zawali się po odrzuceniu jednego słabego ogniwa.

### Krok 11. Oceń wartość procesową i dobierz czynność
Oceń siłę argumentu (niska / średnia / wysoka) i dobierz czynność procesową: wniosek dowodowy, pytania do świadka lub współoskarżonego, wniosek o uzupełnienie opisu czynu, wniosek o zmianę kwalifikacji lub formy zjawiskowej, wniosek o wyłączenie sprawy do odrębnego rozpoznania, zarzut w apelacji, wniosek o odrębną ocenę wymiaru kary.

## 6. Kryteria siły argumentu

| Poziom | Warunek |
|---|---|
| **Wysoka** | Brak relacji Direct między oskarżonym a kluczową czynnością albo brak udokumentowanej wiedzy; zarzut opiera się wyłącznie na Inferred / Missing |
| **Średnia** | Relacja Direct istnieje, ale co do formy zjawiskowej lub zamiaru zachodzą sprzeczności lub luki |
| **Niska** | Relacja Direct dotyczy bezpośrednio oskarżonego i czynu; indywidualizacja ma znaczenie głównie dla wymiaru kary |

## 7. Podstawa prawna (do weryfikacji)

Poniższe przepisy są punktem wyjścia. Przed użyciem w piśmie zweryfikuj aktualne brzmienie, orzecznictwo i dobór przepisów do konkretnej sprawy.

- **Kodeks karny:** art. 18 (formy zjawiskowe: sprawstwo, współsprawstwo, kierowanie, polecenie, podżeganie, pomocnictwo), art. 19 (wymiar kary podżegaczowi i pomocnikowi), art. 20 (odpowiedzialność każdego współdziałającego w granicach własnej winy), art. 21 (okoliczności osobiste), art. 22 (okoliczności przedmiotowe), art. 9 (strona podmiotowa), art. 53 i następne (dyrektywy wymiaru kary).
- **Kodeks postępowania karnego:** art. 2 § 2 i art. 4 (prawda materialna, obowiązek badania okoliczności na korzyść i niekorzyść), art. 5 § 2 (rozstrzyganie wątpliwości na korzyść oskarżonego), art. 7 (swobodna ocena dowodów), art. 167 i art. 170 (inicjatywa dowodowa, oddalanie wniosków), art. 332 (wymogi aktu oskarżenia, w tym opis czynu), art. 399 (zmiana kwalifikacji prawnej), art. 424 (wymogi uzasadnienia wyroku), art. 438 (podstawy zarzutów odwoławczych), przepisy o łączeniu i wyłączaniu spraw (art. 33–34).

Jeżeli któryś przepis nie pasuje do stanu sprawy, pomiń go. Jeżeli potrzebny jest inny przepis, dopisz go z adnotacją "do weryfikacji".

## 8. Wynik (kontrakt wyjściowy)

Dla **każdego oskarżonego** i **każdego zarzutu** zwróć odrębny rekord:

```
maneuver:        Indywidualizacja odpowiedzialności
target:          [oskarżony / zarzut / czynność]
thesis:          [główne twierdzenie obrony, np. "brak dowodu własnego zachowania oskarżonego X w zakresie czynności Y"]
evidence_for:    [dowody wspierające twierdzenie obrony, z typem relacji]
evidence_against:[dowody obciążające oskarżonego, z typem relacji]
sources:         [dokument, strona, cytat do 15 słów lub parafraza]
inferences:      [wnioski wyprowadzone przez organ lub system, oznaczone jako Inferred, wraz z brakującym uzasadnieniem]
counterattack:   [możliwa reakcja przeciwnika i jej najmocniejsza wersja]
weakness:        [słabość własnej argumentacji, braki w materiale]
legal_basis:     [przepisy do weryfikacji]
action:          [proponowana czynność procesowa]
confidence:      [niska / średnia / wysoka + uzasadnienie]
```

Dodatkowo załącz:
1. **Macierz oskarżony × czynność** (Krok 2) z typami relacji.
2. **Wykaz przeniesień** (Krok 5).
3. **Zestawienie ról i wymiaru kary** porównujące oskarżonych (Krok 7).
4. **Rekomendowany manewr**: jedna priorytetowa czynność procesowa i kolejność pozostałych.

## 9. Zasady jakości

1. Nie przypisuj oskarżonemu zachowań, których źródło nie wskazuje imiennie.
2. Nie mieszaj *Inferred* z *Direct*. Każde twierdzenie ma wskazane źródło.
3. Brak dowodu oznacz jako *Missing*, nie jako dowód przeciwny.
4. Nie zakładaj współdziałania z samego faktu znajomości, obecności lub korzyści.
5. Nie cytuj źródeł ponad 15 słów; resztę podaj w parafrazie ze wskazaniem strony.
6. Nie wymyślaj orzeczeń ani sygnatur. Jeżeli powołujesz orzecznictwo, oznacz "do weryfikacji".
7. Zawsze wskaż słabość własnej argumentacji. Skill, który jej nie znajduje, jest niekompletny.
8. Rozdzielaj argumenty dotyczące **winy** (czy czyn przypisano właściwej osobie) od argumentów dotyczących **wymiaru kary** (jak ukształtować sankcję wobec tej osoby).
9. Jeżeli interesy współoskarżonych są sprzeczne, a analiza dotyczy jednego z nich, nie formułuj tez, które obciążają innych oskarżonych bez źródłowego uzasadnienia; wskaż konflikt interesów w polu `weakness`.
10. Wynik traktuj jako materiał roboczy dla obrońcy: ocena prawna i decyzja procesowa należą do adwokata.
