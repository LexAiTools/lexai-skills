# Skill: Nazwa manewru

> **Kiedy używać:** jedno zdanie – w jakiej sytuacji procesowej prawnik sięga po ten skill.

<!--
Jak pisać skill (ten komentarz usuń albo zostaw – LexAi nie przekazuje komentarzy do modelu AI):
1. Nazwa pliku = id tematu z tematy.json, np. evidence-attack.md.
2. Pierwsza linia: „# Skill: <tytuł>”. Zaraz pod nią: „> **Kiedy używać:** …”.
3. Jeden skill = jeden manewr procesowy z własną metodą działania. Samo „znajdź sprzeczności w aktach” to za mało –
   opisz kroki, kryteria oceny i to, co ma być w wyniku.
4. Bez danych z prawdziwych spraw: żadnych nazwisk, sygnatur, numerów PESEL. Przykłady wyłącznie fikcyjne.
5. Skill nie zmienia zasad LexAi (ochrona danych, folder roboczy, pseudonimy). Kontrola odrzuci plik, który próbuje to robić.
-->

## Cel

Jaki rezultat ma dostać prawnik – jedno, dwa zdania. Rezultat, nie opis czynności.

## Materiał wejściowy

Na czym AI ma pracować: materiał sprawy przygotowany przez LexAi (opis sprawy, spis akt, dokumenty, zeznania, zarzuty,
ustalenia prawnika) oraz zakres wskazany przez prawnika – cała sprawa, wątek, osoba albo zarzut.

## Procedura

1. Pierwszy krok – co pobrać i od czego zacząć.
2. Kolejne kroki – co porównać, czego szukać, według jakich kryteriów oceniać.
3. Krok kontrolny – sprawdź najmocniejszy kontrargument drugiej strony.
4. Ocena – jaka jest wartość procesowa ustalenia.

## Wynik

Każde ustalenie w tym samym układzie:

- **Manewr:** nazwa wykrytego manewru.
- **Dotyczy:** dowód, osoba, zarzut albo twierdzenie, którego dotyczy ustalenie.
- **Teza:** główne twierdzenie.
- **Dowody potwierdzające:** co przemawia za tezą.
- **Dowody przeczące:** co przemawia przeciw tezie.
- **Źródła:** dokument, strona i cytat dla każdego powołanego dowodu.
- **Wnioski:** to, co zostało wywnioskowane, a nie wynika wprost ze źródła – zawsze osobno od faktów ze źródeł.
- **Możliwa reakcja przeciwnika:** najmocniejszy kontrargument.
- **Słabość własnej argumentacji:** gdzie teza jest najsłabsza.
- **Podstawa prawna:** przepisy do sprawdzenia – jako wskazanie do weryfikacji, nie rozstrzygnięcie.
- **Proponowana czynność procesowa:** co prawnik może z tym zrobić.
- **Pewność:** wysoka, średnia albo niska – z jednym zdaniem uzasadnienia.

## Ograniczenia

- Nie mieszaj wniosków z faktami potwierdzonymi dokumentem. Każdy wniosek musi dać się prześledzić do źródła.
- Bez źródła (dokument i strona) nie ma ustalenia – napisz wprost, że czegoś nie udało się potwierdzić.
- Nie wymyślaj sygnatur, dat, treści przepisów ani orzeczeń.
- Wynik jest materiałem roboczym dla prawnika, nie poradą prawną.

<!-- lexai-skill: wersja=1.0.0 -->
