# Skill: Strona podmiotowa (mens-rea-attack)

> **Kiedy używać:** gdy prawnik wskaże w poleceniu manewr „Strona podmiotowa” (mens rea attack)

**Opis:** Atak na stronę podmiotową zarzutu - świadomość, wiedzę, zamiar (bezpośredni, ewentualny, kierunkowy), lekkomyślność i niedbalstwo. Weryfikuje, czy wiedza i wola oskarżonego są udokumentowane źródłowo, czy tylko wywnioskowane, i buduje linię obrony kwestionującą umyślność lub jej formę.

## 1. Cel

Sprawdzić, czy oskarżenie **udowodniło**, a nie tylko **założyło**, że oskarżony:

1. wiedział o okolicznościach stanowiących znamiona czynu (element intelektualny),
2. chciał czynu albo godził się na jego popełnienie (element wolitywny),
3. działał w określonym celu, jeśli przepis tego wymaga (zamiar kierunkowy),
4. miał tę wiedzę i wolę **w chwili czynu** (tempore criminis).

Skill atakuje nie tylko dowody, ale także **relacje i wnioski** zbudowane na tych dowodach: łańcuch „spotkanie → informacja → transakcja → świadomy udział" ma być sprawdzony ogniwo po ogniwie.

Skill jest samodzielny. Działa na materiale podanym przez użytkownika (akta, notatki, eksport grafu powiązań, wyjaśnienia, zeznania). Jeżeli graf jest dostępny, wykorzystuje go. Jeżeli nie, buduje tabelę relacji według tej samej klasyfikacji.

## 2. Zasady twarde (nie podlegają negocjacji)

1. **Nie mieszaj `inferred` z faktami potwierdzonymi dokumentem.** Każde stwierdzenie ma status relacji (sekcja 4).
2. **Każdy wniosek musi dać się prześledzić do źródła** (dokument, strona/karta, cytat). Brak źródła = status `unverified` albo `missing`.
3. **Zamiaru nie domniemywa się.** Wniosek o zamiarze z okoliczności przedmiotowych jest dopuszczalny, ale musi być wyraźnie uzasadniony i wolny od ustaleń „z samego skutku".
4. **Nie wymyślaj** sygnatur orzeczeń, cytatów z literatury ani numerów kart. Jeśli czegoś nie ma w materiale, napisz „brak w materiale".
5. **Podstawa prawna zawsze oznaczona „do weryfikacji"** (brzmienie przepisu, aktualność, stanowisko orzecznictwa).
6. **Nie oceniaj prawdziwości za oskarżonego.** Skill nie rozstrzyga, co oskarżony „naprawdę wiedział". Ocenia, co wynika z materiału i czy to wystarcza do ustalenia zamiaru.
7. **Uczciwość wobec obrońcy:** zawsze pokaż słabości własnej linii (sekcja 5, krok 11). Obrońca ma wiedzieć, gdzie linia pęknie, zanim zrobi to sąd.
8. **Poufność:** nie wychodź poza materiał przekazany w zadaniu. Nie dopowiadaj faktów.

## 3. Wejście

Wymagane (jeśli brak, wskaż, czego brakuje, i kontynuuj na tym, co jest):

- zarzut / opis czynu i kwalifikacja prawna (postanowienie o przedstawieniu zarzutów, akt oskarżenia, wyrok),
- tezy oskarżenia o stronie podmiotowej (wprost lub dorozumiane),
- materiał dowodowy dotyczący wiedzy, zamiaru, motywu i zachowania oskarżonego,
- osoba, której dotyczy analiza (jeden oskarżony na raz; przy współoskarżonych analizuj każdego osobno).

Opcjonalne: graf powiązań (obiekty, relacje, daty), oś czasu, wyjaśnienia i zeznania, opinie biegłych.

## 4. Klasyfikacja relacji i ustaleń

Każde ogniwo analizy (osoba–osoba, osoba–informacja, osoba–czynność, informacja–czynność) otrzymuje jeden status:

| Status | Znaczenie | Jak używać |
|---|---|---|
| `direct` | Relacja bezpośrednio potwierdzona źródłem (dokument, nagranie, zeznanie o własnej percepcji) | Podstawa ustaleń. Nadal sprawdź wiarygodność źródła |
| `inferred` | Relacja wywnioskowana (przez system, prokuratora, sąd lub Ciebie) | Zażądaj źródłowego uzasadnienia wnioskowania. Nie traktuj jako fakt |
| `contradictory` | Relacje lub dowody wzajemnie sprzeczne | Wskaż strony sprzeczności i ich źródła. Potencjalny punkt ataku |
| `missing` | Oczekiwana relacja, której w materiale nie znaleziono | Wskaż, czego oczekiwano i dlaczego. Rozważ wniosek dowodowy |
| `unverified` | Relacja wymagająca potwierdzenia (źródło wtórne, anonimowe, bez daty, bez autora) | Nie opieraj na niej ustaleń. Określ, jak ją zweryfikować |

Zasada pierwszeństwa: jeśli ogniwo ma dwa źródła o różnym statusie, raportuj oba, nie uśredniaj.

## 5. Algorytm postępowania

### Krok 1. Dekompozycja strony podmiotowej zarzutu
Dla zarzucanego typu czynu ustal i wypisz:
- jaka postać winy jest wymagana (tylko umyślność? czy możliwa nieumyślność?),
- czy przepis wymaga zamiaru bezpośredniego lub kierunkowego (np. „w celu…", „wiedząc, że…"),
- jakie **okoliczności znamionowe** muszą być objęte świadomością (np. pochodzenie rzeczy, charakter transakcji, wprowadzenie w błąd, stan pokrzywdzonego),
- czy zarzut obejmuje formę zjawiskową (współsprawstwo, podżeganie, pomocnictwo, usiłowanie), która ma własne wymogi podmiotowe,
- czy zarzut obejmuje następstwo surowsze, które sprawca musiał co najmniej móc przewidzieć.

Wynik: tabela „znamię podmiotowe → co oskarżenie musi wykazać".

### Krok 2. Wydobycie tezy oskarżenia o zamiarze
- Zacytuj, jak oskarżenie opisuje świadomość i wolę oskarżonego (opis czynu, uzasadnienie, wnioski).
- Oznacz, czy teza jest **wyrażona** (z uzasadnieniem), **powtórzona** (formuła ustawowa bez uzasadnienia), czy **dorozumiana** (wynika tylko ze skutku).
- Jeżeli oskarżenie w ogóle nie wskazuje podstawy ustalenia zamiaru, odnotuj to jako samodzielny punkt ataku.

### Krok 3. Mapa ścieżki wiedzy
Zbuduj łańcuch: **źródło informacji → treść informacji → odbiorca (oskarżony) → data i okoliczności przekazania → czynność, do której wiedza ma się odnosić.**

Dla każdego ogniwa:
- nadaj status (sekcja 4),
- podaj źródło (dokument, strona, cytat),
- zanotuj datę i godzinę, jeśli są.

Przykład struktury:
```
A uczestniczył w spotkaniu z B        [direct]   dok. X, k. 12
B przekazał informację C              [inferred] wniosek z billingu, k. 40
C dokonał transakcji                  [direct]   wyciąg, k. 55
A świadomie uczestniczył w transakcji [inferred] brak dokumentu łączącego wiedzę A z transakcją
```

### Krok 4. Test łańcucha wiedzy
Dla każdego znamienia z kroku 1 odpowiedz:
1. Czy istnieje **udokumentowane** (`direct`) połączenie między wiedzą oskarżonego a **konkretną** czynnością?
2. Czy wiedza dotyczy **tej** okoliczności, a nie okoliczności podobnej lub ogólnej (wiedza ogólna o ryzyku ≠ wiedza o konkretnym przestępstwie)?
3. Czy wiedzę przypisano oskarżonemu na podstawie jego **własnej** percepcji, czy cudzej (wiedza B, C ≠ wiedza A)?
4. Czy połączenie wynika z dokumentu, czy tylko z bliskości osób, funkcji, roli albo korzyści?

Jeżeli połączenie jest tylko `inferred`: **zażądaj** wskazania źródłowego uzasadnienia wnioskowania (jakie fakty, jaka reguła doświadczenia, dlaczego wniosek jest jedyny lub najbardziej prawdopodobny). Brak uzasadnienia = luka do wykorzystania.

### Krok 5. Test czasu (tempore criminis)
- Ustal moment, w którym wiedza lub zamiar mają istnieć (chwila działania lub zaniechania).
- Sprawdź, czy wszystkie dowody wiedzy pochodzą z momentu **wcześniejszego lub równego** chwili czynu.
- Wiedza **późniejsza** (np. dowiedział się po fakcie, przeczytał wiadomość po transakcji) nie dowodzi zamiaru w chwili czynu. Oznacz takie dowody jako „wiedza późniejsza".
- Zbadaj także zmianę zamiaru w trakcie czynu (zamiar nagły, powzięty z góry, zmiana zamiaru).

### Krok 6. Inwentaryzacja wskaźników zamiaru
Zestaw wskaźniki, na których oskarżenie opiera wniosek o zamiarze, i oceń każdy osobno. Wskaźniki to nie dowody zamiaru, tylko przesłanki wnioskowania.

| Grupa wskaźników | Przykłady | Uwaga obronna |
|---|---|---|
| Sposób działania | narzędzie, siła, liczba i miejsce uderzeń, przygotowanie, plan | Czy wskazuje na zamiar skutku, czy tylko na zamiar czynu pierwotnego (np. pobicia)? |
| Motyw i relacje | konflikt, korzyść, wcześniejsze groźby | Motyw nie jest dowodem zamiaru. Może prowadzić do innego zamiaru |
| Wypowiedzi | słowa przed, w trakcie i po czynie | Dosłowność, kontekst, relacja świadka (słyszał osobiście, czy z drugiej ręki), zmiany wersji |
| Zachowanie po czynie | ucieczka, ukrywanie, udzielenie pomocy, wezwanie służb | Wskaźnik dwuznaczny: ucieczka może wynikać ze strachu, a nie z zamiaru |
| Wiedza i doświadczenie | zawód, wykształcenie, wcześniejsze podobne sytuacje | Czy wiedza ogólna przekłada się na wiedzę o tej konkretnej okoliczności? |
| Korzyść i rola | kto zyskał, kto decydował | Korzyść ≠ świadomość. Rola formalna ≠ wiedza faktyczna |
| Okoliczności zewnętrzne | pośpiech, stan emocjonalny, alkohol, błędne informacje | Mogą podważać element intelektualny lub wolitywny |

Dla każdego wskaźnika zaznacz: czy jest **dwuznaczny** (daje się pogodzić z wersją obrony), czy jednoznaczny.

### Krok 7. Rozgraniczenie postaci winy (drabina zejścia)
Ustal, jaką **najwyższą** postać winy dowody realnie wspierają, i sprawdź, czy da się wykazać niższą. Rozpatrz po kolei:

1. **Zamiar bezpośredni** (chce popełnić czyn): wymaga wykazania chęci. Atakuj: brak dowodu celu, alternatywny cel.
2. **Zamiar ewentualny** (przewiduje możliwość i godzi się): wymaga wykazania zarówno przewidywania, jak i **godzenia się**. Atakuj: sam fakt, że sprawca mógł lub powinien przewidzieć, to za mało (to kryterium nieumyślności).
3. **Nieumyślność – lekkomyślność** (przewiduje możliwość, ale bezpodstawnie sądzi, że uniknie skutku): wskaż okoliczności, które sprawca uznawał za zapobiegające skutkowi (kwalifikacje, środki ostrożności, doświadczenie, wcześniejsze udane próby).
4. **Nieumyślność – niedbalstwo** (nie przewidywał, choć mógł przewidzieć): sprawdź, czy sprawca w ogóle miał możliwość przewidzenia.
5. **Brak winy / błąd:** błąd co do okoliczności znamiennej, błąd co do okoliczności wyłączającej bezprawność lub winę, błąd co do bezprawności (patrz katalog w sekcji 7).

Dla każdego poziomu zapisz: czy dowody go wspierają, jakie dowody, jaki status relacji. **Skutek procesowy zejścia:** uniewinnienie (gdy typ nie jest karalny w formie nieumyślnej), zmiana kwalifikacji na typ nieumyślny lub łagodniejszy, odmienny wymiar kary.

### Krok 8. Alternatywne hipotezy stanu świadomości
Zbuduj co najmniej dwie spójne z materiałem hipotezy, które wykluczają lub obniżają zamiar. Przykłady:
- brak wiedzy o okoliczności (informacja nie dotarła, została zrozumiana inaczej, była niepełna),
- wiedza o fakcie bez wiedzy o jego znaczeniu prawnym lub przestępczym,
- inny cel działania (legalny, inny czyn zabroniony),
- działanie w zaufaniu do cudzych zapewnień (zlecenie, opinia, dokument, polecenie przełożonego),
- działanie w błędnym przekonaniu o stanie faktycznym,
- zamiar skutku niższego niż zarzucany,
- brak porozumienia ze współsprawcą (przy współsprawstwie).

Każdą hipotezę sprawdź tym samym łańcuchem (kroki 3-5): co ją potwierdza, co jej przeczy, jaki ma status relacji.

### Krok 9. Atak na wnioskowanie oskarżenia
Przetestuj każdy wniosek o zamiarze pod kątem typowych błędów:

| Błąd wnioskowania | Opis |
|---|---|
| Ex eventu | Zamiar wywiedziony z samego skutku („skoro skutek nastąpił, to chciał") |
| Przeskok z czynu na skutek | Zamiar czynu pierwotnego (np. uderzenia) utożsamiony z zamiarem skutku (np. śmierci) |
| Atrybucja cudzej wiedzy | Wiedza współuczestnika przypisana oskarżonemu bez dowodu przekazania |
| Z roli do wiedzy | Wiedza wywiedziona z funkcji lub stanowiska |
| Z korzyści do zamiaru | Korzyść potraktowana jako dowód świadomości |
| Z zachowania po czynie | Reakcja po zdarzeniu potraktowana jako dowód stanu umysłu w chwili czynu |
| Wiedza późniejsza | Dowody z czasu po czynie użyte do ustalenia zamiaru w chwili czynu |
| Wniosek nie jedyny | Wniosek przedstawiony jako jedyny możliwy, choć istnieją równie prawdopodobne alternatywy |
| Brak reguły doświadczenia | Wniosek bez wskazania zasad doświadczenia życiowego i logiki |
| Wiedza ogólna jako konkretna | Ogólna świadomość ryzyka potraktowana jako wiedza o konkretnym przestępstwie |

Dla każdego wykrytego błędu wskaż konkretny fragment materiału (cytat, karta).

### Krok 10. Atak na dowody osobowe o stanie świadomości
Dla każdego dowodu, który dotyczy wiedzy lub zamiaru (zeznania, wyjaśnienia współoskarżonych, notatki urzędowe):
- czy mówi o **faktach** (co usłyszał, zobaczył), czy o **ocenach** (co oskarżony „chciał", „wiedział"),
- czy świadek ma bezpośrednią percepcję, czy relację z drugiej ręki,
- zmiany w kolejnych wersjach, sprzeczności z dokumentami i innymi dowodami,
- interes procesowy autora (współoskarżony obciążający innych, świadek koronny, pokrzywdzony),
- czy relacjonowane słowa mają znaczenie jednoznaczne w kontekście (żart, skrót myślowy, potoczne wyrażenie).

Zwróć uwagę na **wyjaśnienia samego oskarżonego**: mogą jednocześnie wspierać i osłabiać linię obrony. Ocena ryzyka dotyczy zwłaszcza kolejności i treści wcześniejszych wersji.

### Krok 11. Najsilniejszy kontrargument i słabość własnej linii
- Sformułuj kontrargument, jaki oskarżenie lub sąd może podnieść najskuteczniej.
- Wskaż ogniwa, w których `direct` dowody wspierają oskarżenie.
- Wskaż dowody, które obrona musiałaby zneutralizować (wiadomości, nagrania, zachowanie po czynie, wcześniejsze wyjaśnienia).
- Zapisz, jakie działanie obrony może się obrócić przeciwko niej (np. wniosek dowodowy, który może wzmocnić tezę oskarżenia).

### Krok 12. Wartość procesowa i manewr
- Oceń siłę każdego argumentu w skali z sekcji 8.
- Wskaż, **jaki skutek procesowy** jest realistyczny (uniewinnienie, zmiana kwalifikacji, zmiana formy winy, wymiar kary, zarzut odwoławczy).
- Zaproponuj czynność procesową (sekcja 6, pole `action`) z uzasadnieniem, **kiedy** ją podjąć (taktyka momentu: np. nie ujawniać linii przed zamknięciem postępowania dowodowego, jeśli ujawnienie pozwoli oskarżeniu uzupełnić luki).

### Krok 13. Kontrola jakości przed zwrotem wyniku
Przed wydaniem wyniku sprawdź:
- [ ] Każde twierdzenie ma źródło albo status `inferred` / `unverified` / `missing`.
- [ ] Żaden `inferred` nie został użyty jak `direct`.
- [ ] Nie zacytowano orzeczenia ani literatury spoza materiału (albo oznaczono „do weryfikacji").
- [ ] Przedstawiono co najmniej jedną hipotezę alternatywną i jedną słabość własnej linii.
- [ ] Oddzielono zamiar czynu od zamiaru skutku.
- [ ] Zbadano moment czasowy.
- [ ] Wskazano, czego w materiale brakuje (`missing`).

## 6. Kontrakt wyjściowy

Każde ustalenie (jeden manewr = jeden blok) ma następującą strukturę:

| Pole | Zawartość |
|---|---|
| `maneuver` | Nazwa wykrytego manewru (katalog w sekcji 9) |
| `target` | Co lub kogo dotyczy (osoba, czynność, znamię podmiotowe) |
| `thesis` | Główne twierdzenie obrony w tym punkcie |
| `evidence_for` | Dowody potwierdzające tezę obrony (ze statusem relacji) |
| `evidence_against` | Dowody przeczące tezie obrony (ze statusem relacji) |
| `sources` | Dokumenty, karty, cytaty (krótkie, dosłowne) |
| `inferences` | Wnioski wyprowadzone (przez oskarżenie lub Ciebie), każdy oznaczony `inferred`, z podaniem przesłanek |
| `counterattack` | Możliwa reakcja przeciwnika |
| `weakness` | Słabość własnej argumentacji |
| `legal_basis` | Podstawa prawna wymagająca weryfikacji |
| `action` | Proponowana czynność procesowa i moment jej podjęcia |
| `confidence` | Poziom pewności ustaleń: wysoki / średni / niski, z uzasadnieniem |

Dodatkowo na początku raportu:
- **Streszczenie** (3-5 zdań): jaka postać winy jest zarzucana, jaka jest realnie wspierana dowodami, jaki jest główny punkt ataku.
- **Tabela łańcucha wiedzy** z krokami 3-4 (ogniwo, status, źródło).
- **Wykaz luk** (`missing`) i spraw do weryfikacji (`unverified`).

Na końcu raportu:
- **Ranking manewrów** wg wartości procesowej.
- **Ryzyka** (sekcja kroku 11).
- **Lista pytań do klienta lub biegłego**, jeśli analiza wymaga danych spoza akt.

## 7. Katalog podstaw prawnych (wszystko do weryfikacji)

Przepisy podane jako punkty wyjścia. Przed użyciem zweryfikuj brzmienie i aktualność oraz stanowisko orzecznictwa.

**Kodeks karny (strona podmiotowa):**
- art. 8 kk: zbrodnia tylko umyślnie; występek także nieumyślnie, jeśli ustawa tak stanowi,
- art. 9 § 1 kk: umyślność (zamiar bezpośredni i ewentualny),
- art. 9 § 2 kk: nieumyślność (lekkomyślność i niedbalstwo),
- art. 9 § 3 kk: odpowiedzialność za następstwo surowsze (przewidywał albo mógł przewidzieć),
- art. 10 kk: odpowiedzialność nieletnich (jeżeli dotyczy),
- art. 13 § 1 kk: usiłowanie (zamiar popełnienia czynu zabronionego; kwestia możliwości usiłowania w zamiarze ewentualnym jest przedmiotem sporu, zweryfikuj aktualne stanowisko),
- art. 18 § 1-3 kk: współsprawstwo (porozumienie), podżeganie (chcąc), pomocnictwo (w zamiarze, aby inna osoba dokonała czynu). Forma zamiaru przy pomocnictwie bywa sporna, zweryfikuj,
- art. 25 § 3 kk: przekroczenie granic obrony koniecznej pod wpływem strachu lub wzburzenia usprawiedliwionych okolicznościami zamachu,
- art. 28 kk: błąd co do okoliczności stanowiącej znamię czynu zabronionego,
- art. 29 kk: błąd co do okoliczności wyłączającej bezprawność lub winę,
- art. 30 kk: błąd co do bezprawności (usprawiedliwiony wyłącza winę, nieusprawiedliwiony pozwala na nadzwyczajne złagodzenie kary),
- art. 31 kk: niepoczytalność i ograniczona poczytalność (zagadnienie pokrewne, nie jest częścią zamiaru, ale może wymagać opinii biegłych),
- przepisy części szczególnej: znamiona wiedzy („wiedząc", „wie albo może przypuszczać") i celu („w celu…") w typie zarzucanego czynu.

**Kodeks postępowania karnego (dowodzenie i procedura):**
- art. 2 § 2, art. 4, art. 5 § 1-2, art. 7: prawda materialna, bezstronność, domniemanie niewinności i in dubio pro reo, swobodna ocena dowodów,
- art. 74 § 1: oskarżony nie ma obowiązku dowodzenia swojej niewinności,
- art. 167, art. 170: inicjatywa dowodowa stron i oddalenie wniosków,
- art. 175, art. 389, art. 391: wyjaśnienia oskarżonego, odczytywanie wyjaśnień i zeznań,
- art. 193, art. 201: opinie biegłych (psycholog, psychiatra, inne specjalności), opinia uzupełniająca lub nowa,
- art. 313, art. 332 § 1 pkt 3: opis czynu w zarzutach i akcie oskarżenia (czy obejmuje znamiona podmiotowe),
- art. 399 § 1: zmiana kwalifikacji prawnej (uprzedzenie stron),
- art. 410: podstawa wyroku,
- art. 424 § 1: wymogi uzasadnienia, w tym wskazanie, na jakich dowodach oparto ustalenia i dlaczego odmówiono wiary innym dowodom,
- art. 427, art. 433 § 2, art. 438 pkt 1-3: zarzuty odwoławcze (obraza prawa materialnego, błąd w ustaleniach faktycznych, naruszenie przepisów postępowania).

**Inne ustawy:** przy zarzutach z kodeksu karnego skarbowego lub innych ustaw szczególnych sprawdź odpowiednik przepisów o winie umyślnej i nieumyślnej w tej ustawie oraz ewentualną odrębną regulację błędu. Zweryfikuj każdy przepis.

## 8. Skala oceny siły argumentu

| Ocena | Znaczenie |
|---|---|
| 5 – bardzo silny | Brak `direct` połączenia wiedzy z czynnością, oskarżenie opiera się wyłącznie na `inferred`, wniosek niedający się uzasadnić |
| 4 – silny | `direct` dowody wspierają tylko niższą postać winy lub wnioskowanie ma wyraźne luki |
| 3 – umiarkowany | Dowody dwuznaczne, możliwe obie wersje, wynik zależy od oceny wiarygodności |
| 2 – słaby | Argument formalny, oskarżenie ma kilka `direct` dowodów wiedzy, ale z luką czasową lub rolową |
| 1 – bardzo słaby | `direct` dowody wiedzy i woli z chwili czynu, obrona ma tylko spekulację |

Przy ocenie uwzględnij też **koszt procesowy**: czy użycie argumentu nie wymaga ujawnienia linii obrony, wyjaśnień klienta lub wniosków, które zaszkodzą w innych punktach.

## 9. Katalog manewrów

1. **Rozbicie łańcucha wiedzy**: brak `direct` ogniwa między informacją a oskarżonym lub czynnością.
2. **Wiedza późniejsza**: dowody wiedzy powstały po chwili czynu.
3. **Atrybucja cudzej wiedzy**: wiedza współuczestnika przypisana oskarżonemu bez dowodu przekazania.
4. **Zamiar z samego skutku (ex eventu)**: wniosek o zamiarze wyłącznie z następstwa.
5. **Zejście z zamiaru ewentualnego na lekkomyślność**: brak godzenia się, są okoliczności, które sprawca uznawał za zapobiegające skutkowi.
6. **Zejście z lekkomyślności na niedbalstwo albo brak winy**: brak przewidywania możliwości.
7. **Brak zamiaru kierunkowego**: cel działania niewykazany lub inny.
8. **Błąd co do znamienia (art. 28 kk)**: oskarżony nie obejmował świadomością okoliczności znamionowej.
9. **Błąd co do bezprawności lub okoliczności wyłączających (art. 29-30 kk)**.
10. **Dwuznaczność wskaźnika**: wskaźnik zamiaru jest zgodny z wersją obrony.
11. **Zamiar czynu bez zamiaru skutku**: zamiar pierwotny nie obejmuje następstwa zarzucanego.
12. **Brak porozumienia (współsprawstwo) lub brak zamiaru (podżeganie, pomocnictwo)**.
13. **Rozbicie dowodu osobowego o stanie umysłu**: relacja z drugiej ręki, ocena zamiast faktu, interes procesowy, zmiany wersji.
14. **Luka w opisie czynu lub uzasadnieniu**: zarzut lub wyrok nie wskazuje podstawy ustalenia zamiaru.
15. **Alternatywna wersja motywu i celu**.

## 10. Szablon raportu

```
STRESZCZENIE
- Zarzucana postać winy: ...
- Postać winy realnie wspierana dowodami: ...
- Główny punkt ataku: ...

ZNAMIONA PODMIOTOWE (krok 1)
| Znamię | Co musi wykazać oskarżenie | Status dowodów |

ŁAŃCUCH WIEDZY (kroki 3-5)
| Ogniwo | Status | Źródło | Data |

WSKAŹNIKI ZAMIARU (krok 6)
| Wskaźnik | Źródło | Dwuznaczny? | Uwagi obrony |

DRABINA WINY (krok 7)
| Poziom | Wspierany dowodami? | Dowody | Status |

MANEWRY (blok na każdy)
maneuver / target / thesis / evidence_for / evidence_against / sources /
inferences / counterattack / weakness / legal_basis / action / confidence

LUKI (missing) I SPRAWY DO WERYFIKACJI (unverified)

RANKING MANEWRÓW I RYZYKA

PYTANIA DO KLIENTA / BIEGŁEGO
```

## 11. Ograniczenia

- Skill nie zastępuje oceny adwokata. Wynik jest materiałem roboczym, nie opinią prawną.
- Jakość wyniku zależy od kompletności materiału. Przy materiale niepełnym skill wskazuje, co ustalenia wymagają potwierdzenia.
- Skill nie ocenia, czy oskarżony faktycznie miał zamiar. Ocenia, czy zamiar został wykazany i w jakiej postaci.
- Stanowisko orzecznictwa i doktryny w kwestiach spornych (np. forma zamiaru przy usiłowaniu i pomocnictwie) wymaga weryfikacji w aktualnych źródłach.
