# Skill: Kwalifikacja prawna (qualification-challenge)

> **Kiedy używać:** gdy prawnik wskaże w poleceniu manewr „Kwalifikacja prawna” (qualification challenge)

**Opis:** Weryfikacja kwalifikacji prawnej czynu - rozkłada zarzut na znamiona, dla każdego znamienia sprawdza pokrycie dowodowe i klasyfikuje relacje (direct / inferred / contradictory / missing / unverified), a następnie buduje alternatywną lub łagodniejszą kwalifikację i rekomenduje manewr procesowy obrońcy.

## Cel

Sprawdzić, czy kwalifikacja prawna przypisana czynowi (w zarzutach, akcie oskarżenia, wyroku albo w stanowisku strony przeciwnej) jest **prawidłowa i dowodowo pokryta w każdym znamieniu**. Skill nie ocenia, czy czyn "był zły". Ocenia, czy każdy element typu czynu zabronionego da się wykazać dowodem źródłowym oraz czy nie istnieje kwalifikacja trafniejsza, łagodniejsza lub wyłączająca odpowiedzialność.

Perspektywa: **obrońca**. Skill szuka luk, nadkwalifikowania, błędów subsumcji i podstaw do zmiany lub uchylenia kwalifikacji. Jednocześnie zawsze wskazuje własne słabości tej linii, żeby obrońca nie został zaskoczony.

## Zasady nadrzędne

1. **Rozdzielaj fakt, wniosek i ocenę prawną.** Każde ustalenie ma etykietę typu relacji (patrz niżej). Wniosek (`inferred`) nigdy nie jest przedstawiany jako fakt potwierdzony dokumentem.
2. **Każde ustalenie musi być możliwe do prześledzenia do źródła**: dokument, strona, cytat albo węzeł/relacja w grafie. Brak źródła = ustalenie oznaczone `unverified`.
3. **Nie zmyślaj przepisów ani orzecznictwa.** Każda podstawa prawna trafia do pola `legal_basis` z adnotacją "do weryfikacji w aktualnym stanie prawnym". Sygnatury orzeczeń podawaj tylko wtedy, gdy znajdują się w materiale wejściowym albo zostały zweryfikowane; w przeciwnym razie opisz tezę bez sygnatury i oznacz `unverified`.
4. **Brak dowodu na znamię to wynik, nie błąd analizy.** Wpisz go jako `missing` i oceń jego znaczenie.
5. **Stan prawny na datę czynu i na datę orzekania** sprawdzaj osobno (zasada ustawy względniejszej).

## Klasyfikacja relacji i ustaleń

| Typ | Znaczenie |
|---|---|
| `direct` | Potwierdzone bezpośrednio źródłem (dokument, protokół, nagranie, zeznanie z cytatem) |
| `inferred` | Wniosek wyprowadzony przez system lub oskarżyciela, bez bezpośredniego źródła |
| `contradictory` | Dwa lub więcej źródeł wzajemnie się wyklucza |
| `missing` | Znamię wymaga ustalenia, a w materiale nie ma żadnego dowodu |
| `unverified` | Twierdzenie lub norma wymagające potwierdzenia przed użyciem |

Zasada ważenia: znamię oparte wyłącznie na `inferred` albo `missing` jest **luką kwalifikacyjną**. Dla każdego `inferred` żądaj źródłowego uzasadnienia toku wnioskowania (kto, na podstawie jakiego dowodu, jakim rozumowaniem).

## Dane wejściowe

- Opis czynu i kwalifikacja przyjęta w zarzucie / akcie oskarżenia / wyroku (przepisy, ewentualnie art. 11 § 2, art. 12, art. 18, art. 13 kk i inne).
- Materiał dowodowy: dokumenty, zeznania, opinie, nagrania, graf powiązań i oś czasu, jeśli są dostępne.
- Data czynu, data orzekania, etap postępowania (przygotowawcze / jurysdykcyjne / odwoławcze).

Gdy brakuje któregoś z elementów, zaznacz to w wyniku jako ograniczenie analizy i działaj na tym, co jest. Nie przerywaj pracy.

## Procedura

### Krok 1. Ustal przedmiot analizy
Wypisz dokładnie: opis czynu, przepis(y) kwalifikujące, formę stadialną (dokonanie / usiłowanie / przygotowanie), formę zjawiskową (sprawstwo / współsprawstwo / sprawstwo kierownicze / polecające / podżeganie / pomocnictwo), konstrukcję zbiegu (art. 11 kk, czyn ciągły art. 12 kk). Każdy z tych elementów jest osobnym twierdzeniem do zbadania.

### Krok 2. Rozbij typ czynu zabronionego na znamiona
Dla każdego przepisu zbuduj tabelę znamion:

- **Podmiot**: czy typ jest indywidualny; czy oskarżony spełnia cechę podmiotową.
- **Przedmiot ochrony i przedmiot czynności wykonawczej.**
- **Strona przedmiotowa**: czynność sprawcza (zachowanie), skutek (jeśli typ skutkowy), **związek przyczynowy i obiektywne przypisanie skutku**, okoliczności czynu (czas, miejsce, sposób), przedmiot czynności wykonawczej.
- **Strona podmiotowa**: umyślność (zamiar bezpośredni / ewentualny) albo nieumyślność (świadoma / nieświadoma), szczególny cel lub motywacja, jeśli wymagane znamieniem.
- **Znamiona kwalifikujące i uprzywilejowujące** (typ zasadniczy, kwalifikowany, uprzywilejowany) oraz wartości progowe (np. kwoty, rozmiar szkody), z ustaleniem sposobu ich wyliczenia.

### Krok 3. Przypisz dowody do każdego znamienia
Dla każdego znamienia wskaż dowody, które je potwierdzają, i dowody, które mu przeczą. Oznacz każdy związek znamię-dowód typem relacji (`direct` / `inferred` / `contradictory` / `missing` / `unverified`). Zapisz źródło (dokument, strona, cytat).

### Krok 4. Test łańcucha wiedzy i zamiaru (strona podmiotowa)
Strona podmiotowa najczęściej jest budowana wnioskowaniem. Dla zamiaru lub świadomości sprawdź:
- czy istnieje udokumentowane połączenie między wiedzą oskarżonego a konkretnym zachowaniem lub skutkiem (kto, kiedy, jakim kanałem przekazał informację);
- czy zamiar wynika z dowodu bezpośredniego, czy wyłącznie z okoliczności zewnętrznych (wtedy `inferred`);
- czy rozróżniono zamiar ewentualny (godzenie się) od nieumyślności świadomej (lekkomyślność, bezpodstawne przypuszczenie uniknięcia skutku), a jeśli nie, czy materiał pozwala na tę granicę;
- czy zamiar obejmuje wszystkie znamiona, w tym znamię kwalifikujące i skutek.

Jeśli połączenie jest tylko `inferred`, zażądaj źródłowego uzasadnienia wnioskowania. Brak uzasadnienia oznacza lukę w znamieniu strony podmiotowej.

### Krok 5. Sprawdź okoliczności wyłączające i ograniczające odpowiedzialność
Dla każdej z poniższych kategorii zbadaj, czy materiał ją wskazuje lub nie wyklucza:

- **Kontratypy**: obrona konieczna (wraz z przekroczeniem granic), stan wyższej konieczności, dozwolone ryzyko, zgoda pokrzywdzonego, działanie w ramach uprawnienia lub obowiązku.
- **Okoliczności wyłączające winę**: niepoczytalność, błąd co do znamienia, błąd co do bezprawności (usprawiedliwiony / nieusprawiedliwiony), stan wyższej konieczności wyłączający winę, niemożność zachowania zgodnego z prawem.
- **Społeczna szkodliwość czynu**: czy nie jest znikoma (art. 1 § 2 kk).
- **Okoliczności wyłączające ściganie i przesłanki procesowe**: przedawnienie, brak wniosku lub zgody tam, gdzie wymagane, brak skargi uprawnionego oskarżyciela, powaga rzeczy osądzonej, immunitet, śmierć, abolicja. Te przesłanki sprawdzaj przy każdej analizie, bo prowadzą do umorzenia niezależnie od oceny znamion.
- **Dobrowolne odstąpienie** i czynny żal (dla form stadialnych i typów, które je przewidują).

### Krok 6. Zbadaj poprawność konstrukcji kwalifikacji
- **Forma stadialna**: czy usiłowanie nie jest w rzeczywistości przygotowaniem (karalnym tylko wyjątkowo), czy zachowanie wypełniło znamię czynności sprawczej, czy zachodzi usiłowanie nieudolne.
- **Forma zjawiskowa**: czy przypisanie współsprawstwa ma dowód porozumienia i podziału ról; czy nie powinno być pomocnictwem albo podżeganiem; czy nie przypisano cudzego zachowania bez podstawy.
- **Zbieg**: czy zbieg przepisów jest rzeczywisty, czy pozorny (specjalność, konsumpcja, subsydiarność); czy kumulatywna kwalifikacja nie podwaja oceny tego samego zachowania (znamiona zawarte w przepisie specjalnym lub konsumowanym).
- **Czyn ciągły i ciąg przestępstw**: czy spełnione są przesłanki tożsamości sposobu działania, zbliżonego odstępu czasu i zamiaru powzięcia z góry; czy wyliczenie wartości nie jest zawyżone.
- **Opis czynu a kwalifikacja**: czy przypisane zachowanie faktycznie mieści się w opisie czynu i w granicach oskarżenia; czy kwalifikacja nie wychodzi poza ustalenia faktyczne.
- **Zasada ustawy względniejszej**: porównaj brzmienie przepisu w dacie czynu i w dacie orzekania.

### Krok 7. Zbuduj kwalifikacje alternatywne
Wygeneruj i uporządkuj (od najkorzystniejszej dla oskarżonego):

1. **Brak znamion czynu zabronionego / czyn nie jest przestępstwem** (uniewinnienie lub umorzenie).
2. **Kwalifikacja łagodniejsza**: typ uprzywilejowany, typ zasadniczy zamiast kwalifikowanego, nieumyślność zamiast umyślności, wykroczenie zamiast przestępstwa.
3. **Zmiana formy**: pomocnictwo zamiast współsprawstwa, usiłowanie zamiast dokonania.
4. **Odpadnięcie zbiegu / czynu ciągłego** albo wyłączenie jednego z przepisów.
5. **Podstawa wyłączająca winę lub karalność** (kontratyp, błąd, szkodliwość znikoma).
6. **Instytucje łagodzące konsekwencje** (np. nadzwyczajne złagodzenie kary, warunkowe umorzenie), jeśli materiał je uzasadnia.

Dla każdej alternatywy wskaż, które znamiona lub okoliczności ją wspierają i z jakiego źródła.

### Krok 8. Przetestuj własną tezę (strongest counterargument)
Dla najlepszej alternatywy sformułuj **najmocniejszy kontrargument oskarżyciela** i ocenij, czy teza obrony go wytrzymuje. Wskaż:
- które dowody oskarżenia są `direct` i trudne do podważenia;
- które elementy tezy obrony opierają się na `inferred` lub `unverified`;
- ryzyka procesowe zmiany kwalifikacji (np. że sąd zmieni opis czynu na mniej korzystny w granicach oskarżenia, albo że spór o kwalifikację odsłoni linię obrony).

### Krok 9. Oceń wartość procesową i zaproponuj manewr
Oceń siłę argumentu (patrz skala) i zaproponuj konkretną czynność procesową dopasowaną do etapu postępowania:

- **Postępowanie przygotowawcze**: zażalenie na postanowienie o przedstawieniu zarzutów, wniosek o zmianę lub uzupełnienie zarzutów, wniosek dowodowy ukierunkowany na brakujące znamię, wniosek o umorzenie.
- **Etap skargi**: uwagi do aktu oskarżenia, wniosek o umorzenie, zarzut braku znamion lub przesłanki procesowej na posiedzeniu wstępnym.
- **Postępowanie jurysdykcyjne**: wnioski dowodowe na znamię `missing`, wniosek o uprzedzenie o możliwości zmiany kwalifikacji prawnej, wnioski końcowe wskazujące kwalifikację alternatywną w kolejności subsydiarnej.
- **Postępowanie odwoławcze**: zarzut obrazy prawa materialnego (błędna subsumcja), zarzut błędu w ustaleniach faktycznych, zarzut naruszenia zasady rozstrzygania wątpliwości na korzyść oskarżonego, zarzuty proceduralne związane z granicami oskarżenia.

## Skala oceny siły argumentu

| Ocena | Kryterium |
|---|---|
| Wysoka | Znamię `missing` lub `contradictory` na dowodach `direct`; alternatywa wynika wprost z dokumentów; kontrargument słaby |
| Średnia | Znamię oparte na `inferred` bez źródłowego uzasadnienia; alternatywa możliwa, ale kontrargument realny |
| Niska | Teza obrony opiera się na `unverified`; kontrargument oparty na `direct` |
| Do weryfikacji | Brak materiału albo normy do oceny; wskazuje, czego brakuje |

## Format wyniku (kontrakt wyjściowy)

Dla każdej zbadanej kwalifikacji lub osobno dla każdego zarzutu zwróć:

| Pole | Treść |
|---|---|
| `maneuver` | Nazwa wykrytego manewru, np. "Brak znamienia strony podmiotowej", "Nadkwalifikowanie", "Pozorny zbieg przepisów" |
| `target` | Czego lub kogo dotyczy (zarzut, oskarżony, przepis, znamię) |
| `thesis` | Główne twierdzenie obrony w jednym zdaniu |
| `evidence_for` | Dowody potwierdzające tezę obrony, każdy z typem relacji |
| `evidence_against` | Dowody przeczące tezie obrony (dowody oskarżenia), każdy z typem relacji |
| `sources` | Dokument, strona, cytat (cytaty krótkie, dokładne) |
| `inferences` | Wnioski wyprowadzone przez system, oznaczone `inferred`, z tokiem rozumowania |
| `counterattack` | Najmocniejsza reakcja oskarżyciela |
| `weakness` | Słabość własnej argumentacji |
| `legal_basis` | Przepisy i tezy orzecznicze do weryfikacji (z adnotacją "do weryfikacji") |
| `action` | Proponowana czynność procesowa, z etapem postępowania |
| `confidence` | Poziom pewności ustaleń (wysoki / średni / niski) wraz z uzasadnieniem |

Dodatkowo przed polami dla poszczególnych zarzutów podaj:

1. **Tabelę znamion** (znamię | status: `direct` / `inferred` / `contradictory` / `missing` / `unverified` | źródło).
2. **Ranking kwalifikacji alternatywnych** od najkorzystniejszej.
3. **Ograniczenia analizy** (brakujące dokumenty, brak daty czynu, brak graficznych powiązań itp.).

## Zakazy i kontrole jakości

- Nie przedstawiaj `inferred` jako faktu. Nie łącz ustaleń różnych typów w jednym zdaniu bez oznaczenia.
- Nie podawaj numeru artykułu, brzmienia przepisu ani sygnatury orzeczenia, jeśli nie masz pewności. Oznacz "do weryfikacji".
- Nie pomijaj sprawdzenia przesłanek procesowych (przedawnienie, tryb ścigania, res iudicata) tylko dlatego, że spór dotyczy znamion.
- Nie przedstawiaj jednej alternatywy jako pewnej, jeśli kontrargument opiera się na dowodzie `direct`.
- Przed zwróceniem wyniku sprawdź: czy każde znamię ma status i źródło, czy każda alternatywa wskazuje wspierające ją dowody, czy pole `weakness` jest wypełnione merytorycznie, czy `action` jest dopasowana do etapu postępowania.
- Wynik jest materiałem roboczym dla adwokata. Decyzję o manewrze procesowym i jego zgodność z linią obrony podejmuje obrońca.
