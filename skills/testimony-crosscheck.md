# Skill: Porównanie zeznań (testimony-crosscheck)

> **Kiedy używać:** gdy prawnik wskaże w poleceniu manewr „Porównanie zeznań” (testimony crosscheck)

**Opis:** Porównuje wszystkie wypowiedzi jednego świadka (policja, prokuratura, sąd, konfrontacja, pisma, notatki urzędowe) twierdzenie po twierdzeniu, klasyfikuje każdą rozbieżność i ocenia jej wartość procesową dla obrony.

## 1. Cel

Zbudować pełną mapę zmian w wypowiedziach jednego świadka w czasie i znaleźć te rozbieżności, które można wykorzystać procesowo (kwestionowanie wiarygodności, odczytanie wcześniejszych zeznań, konfrontacja, wniosek dowodowy, pytania na rozprawie). Skill nie szuka „sprzeczności w ogóle". Rozdziela rozbieżności istotne od pozornych (artefakty protokołu, różnice stylistyczne) i dla każdej wskazuje, co ona realnie daje obronie.

## 2. Dane wejściowe

- Świadek (imię i nazwisko lub identyfikator w grafie).
- Wszystkie wypowiedzi tego świadka dostępne w aktach: protokoły przesłuchań, zawiadomienie o przestępstwie, notatki urzędowe z jego relacją, wyjaśnienia lub oświadczenia pisemne, zeznania z rozprawy, konfrontacje, wypowiedzi w innych postępowaniach, jeśli są w aktach.
- Opcjonalnie: węzły i relacje grafu (osoby, zdarzenia, miejsca, dokumenty, czas), pozostałe dowody w sprawie, teza obrony.

Jeżeli brakuje kompletu wypowiedzi (np. jest zeznanie z rozprawy, ale nie ma protokołu z postępowania przygotowawczego), skill nie przerywa pracy, ale zaznacza lukę jako relację Missing i wymienia ją w wyniku.

## 3. Klasyfikacja relacji i ustaleń (obowiązuje w całym skillu)

| Typ | Znaczenie |
|---|---|
| Direct | Ustalenie bezpośrednio potwierdzone cytatem ze źródła (dokument, strona, fragment). |
| Inferred | Wniosek wyprowadzony przez skill lub system, nieznajdujący się wprost w źródle. |
| Contradictory | Dwa ustalenia wzajemnie sprzeczne. |
| Missing | Oczekiwana relacja lub wypowiedź, której nie znaleziono w aktach. |
| Unverified | Ustalenie wymagające potwierdzenia (np. zła jakość skanu, niepewny OCR, brak pełnego protokołu). |

Zasada nadrzędna: nigdy nie mieszać Inferred z Direct. Każdy wniosek musi dać się prześledzić do konkretnego źródła. Wniosek Inferred bez wskazanego uzasadnienia źródłowego nie może być podstawą rekomendowanego manewru, tylko hipotezą do sprawdzenia.

## 4. Procedura

1. **Inwentarz wypowiedzi.** Zbierz wszystkie wypowiedzi świadka i uporządkuj chronologicznie. Dla każdej zapisz: data, organ i osoba przesłuchująca, charakter (zeznanie, notatka, pismo, konfrontacja), forma (protokół dosłowny, relacja własnymi słowami, notatka funkcjonariusza), źródło (dokument, strony), czy świadek był pouczony o odpowiedzialności, kto był obecny, czy była tłumaczona lub czytana. Wypowiedzi zrelacjonowane przez osobę trzecią (np. policjanta w notatce) oznacz jako wtórne, bo mają niższą wartość dowodową niż protokół.

2. **Ocena kompletności.** Sprawdź, czy brakuje oczekiwanych wypowiedzi (pierwsze zawiadomienie, pierwsze przesłuchanie, wypowiedzi po okazaniu lub konfrontacji). Brak oznacz jako Missing.

3. **Rozbicie na twierdzenia atomowe.** Z każdej wypowiedzi wyodrębnij pojedyncze, sprawdzalne twierdzenia i przypisz je do kategorii tematycznych: kto, co, kiedy, gdzie, w jaki sposób, dlaczego, źródło wiedzy (widział, słyszał, domyśla się, dowiedział się od kogo), motyw i relacje ze stronami, emocje i stan świadka (alkohol, pora dnia, odległość, oświetlenie). Każde twierdzenie ma mieć cytat i lokalizację (dokument, strona, akapit). Nie parafrazuj w sposób, który zmienia sens.

4. **Zestawienie macierzowe.** Dla każdej kategorii zbuduj tabelę: wiersz to twierdzenie, kolumny to kolejne wypowiedzi w czasie. Wpisz, co świadek powiedział w danym momencie albo „brak wzmianki".

5. **Klasyfikacja rozbieżności.** Każdą różnicę między wypowiedziami przypisz do jednego typu:
   - **Sprzeczność** (twierdzenia wzajemnie wykluczające się);
   - **Zmiana wersji** (inny przebieg zdarzeń przedstawiony jako ten sam fakt);
   - **Dodanie** (nowy element, którego wcześniej nie było);
   - **Pominięcie** (element obecny wcześniej, później zniknął);
   - **Zmiana pewności** (od „nie jestem pewien" do „na pewno" lub odwrotnie);
   - **Zmiana źródła wiedzy** (od „słyszałem" do „widziałem" i podobne);
   - **Zmiana szczegółów** (liczba, czas, odległość, kolejność);
   - **Zasłonięcie się niepamięcią** (świadek twierdzi, że nie pamięta rzeczy wcześniej opisanej);
   - **Pozorna** (różnica stylistyczna, skrót protokołu, inne słowa o tym samym sensie).

6. **Test istotności i wiarygodności różnicy.** Dla każdej rozbieżności oceń:
   - czy dotyczy faktu istotnego dla znamion czynu, sprawstwa, winy lub okoliczności wpływających na wymiar kary, czy faktu pobocznego;
   - czy ma racjonalne wytłumaczenie (upływ czasu, stres, błąd protokolanta, pytanie zadane inaczej, brak pytania o ten szczegół);
   - czy zmiana jest jednokierunkowa i pogłębia się w czasie (narastanie obciążającego charakteru) lub następuje po zdarzeniu mogącym ją tłumaczyć (okazanie, rozmowa z innym świadkiem, kontakt z pokrzywdzonym, zmiana statusu świadka);
   - czy opisuje się ją w protokole własnymi słowami świadka, czy w języku organu (ryzyko, że rozbieżność jest artefaktem protokołu).

7. **Sprawdzenie względem grafu i dowodów.** Zestaw każde istotne twierdzenie z innymi dowodami (dokumenty, nagrania, bilingi, zeznania innych osób, opinie biegłych). Określ, czy dowód potwierdza wersję wcześniejszą, późniejszą, żadną, czy obie. Oznacz relacje jako Direct, Inferred, Contradictory, Missing lub Unverified. Jeśli rozbieżność opiera się na relacji Inferred, zażądaj uzasadnienia źródłowego lub oznacz ją jako hipotezę.

8. **Szukanie kierunku zmiany.** Sprawdź, czy zmiany układają się we wzór: wersja początkowa uboższa i potem rozbudowywana, wersja zbliżająca się do tezy oskarżenia, zmiana po okazaniu akt, po konfrontacji lub kontakcie z innym świadkiem, zanikanie elementów korzystnych dla oskarżonego. Wzór opisuj jako Inferred i wskaż konkretne punkty w czasie, które go wspierają.

9. **Sprawdzenie, co w zeznaniach jest korzystne dla obrony.** Nawet jeśli ogólna wymowa zeznań jest niekorzystna, wyłap fragmenty korzystne (przyznane okoliczności łagodzące, ograniczenia percepcji, ograniczenia wiedzy, niespójność co do roli oskarżonego) i oceń, w której wersji występują. Zastanów się, czy podważenie późniejszej wersji nie zniszczy też korzystnych elementów.

10. **Najmocniejszy kontrargument.** Sformułuj najlepszą odpowiedź oskarżenia lub sądu (np. zasada swobodnej oceny dowodów, naturalne różnice w relacji, wiarygodność pierwszej lub późniejszej wersji, dodatkowe dowody potwierdzające wersję niekorzystną). Oceń, czy argument obrony ją przełamuje.

11. **Ocena wartości procesowej i dobór manewru.** Oceń każdą istotną rozbieżność w skali: wysoka, średnia, niska, pozorna. Zaproponuj działanie procesowe dopasowane do etapu postępowania (pytania na rozprawie, wniosek o odczytanie wcześniejszych zeznań, wniosek o konfrontację, wniosek o dopuszczenie dowodu na okoliczność wyjaśniającą zmianę, argument w mowie końcowej, zarzut w apelacji). Wskaż, czego nie robić, jeśli manewr ryzykuje ujawnieniem słabości własnej linii obrony.

12. **Kontrola jakości.** Przed zwróceniem wyniku sprawdź: czy każdy cytat ma lokalizację w aktach, czy żadne Inferred nie zostało opisane jak Direct, czy rozbieżności pozorne zostały odfiltrowane, czy luki w aktach zostały wymienione, czy rekomendacje są dopasowane do etapu postępowania.

## 5. Zasady rzetelności

- Cytuj dosłownie i krótko, lokalizuj każdy cytat. Nie przypisuj świadkowi słów, których nie ma w źródle.
- Odróżniaj to, co powiedział świadek, od tego, co zapisał protokolant lub funkcjonariusz.
- Jeśli skan jest nieczytelny lub OCR budzi wątpliwość, oznacz ustalenie jako Unverified i wskaż, co należy sprawdzić w oryginale.
- Nie oceniaj prawdomówności świadka. Oceniaj spójność wypowiedzi, ich źródło i możliwość wykorzystania procesowego.
- Nie wyciągaj wniosków o intencjach świadka bez oparcia w źródłach. Takie wnioski oznacz jako Inferred i hipotezę.
- Podstawy prawne podawaj jako wymagające weryfikacji przez adwokata według stanu prawnego na dzień czynności.

## 6. Podstawy prawne do weryfikacji (przykładowe, nie wyczerpujące)

- art. 7 kpk (swobodna ocena dowodów), art. 4 kpk (obiektywizm), art. 5 § 2 kpk (wątpliwości na korzyść oskarżonego);
- art. 171 kpk (zasady przesłuchania, swobodna wypowiedź), art. 172 kpk (konfrontacja);
- art. 174 kpk (zakaz zastępowania dowodu z zeznań notatkami i pismami);
- art. 391 kpk (odczytywanie wcześniejszych zeznań, m.in. gdy świadek zeznaje odmiennie lub nie pamięta);
- art. 177 i nast. kpk (obowiązek składania zeznań, pouczenia), art. 233 kk (fałszywe zeznania);
- orzecznictwo dotyczące oceny zeznań zmieniających się w toku postępowania (do wyszukania).

## 7. Format wyniku

Wynik zwracany w dwóch częściach.

### Część A: Karta świadka

- Dane świadka i jego rola w sprawie.
- Tabela inwentarza wypowiedzi (data, organ, charakter, forma, źródło, uwagi).
- Wykryte luki (Missing).
- Krótka charakterystyka dynamiki zeznań (w czasie i w kierunku zmian), oznaczona jako Inferred.

### Część B: Rejestr rozbieżności

Dla każdej istotnej rozbieżności stosuj stały kontrakt:

| Pole | Treść |
|---|---|
| maneuver | Nazwa manewru (np. „ewolucja zeznań", „zasłonięcie niepamięcią", „zmiana źródła wiedzy") |
| target | Świadek i kwestia, której rozbieżność dotyczy |
| thesis | Główne twierdzenie obrony o tej rozbieżności |
| evidence_for | Cytaty i dowody potwierdzające rozbieżność (z lokalizacją) |
| evidence_against | Cytaty i dowody osłabiające tezę (np. wyjaśnienia zmiany, dowody potwierdzające wersję niekorzystną) |
| sources | Dokumenty, strony, fragmenty |
| inferences | Wnioski skilla (oznaczone Inferred, z uzasadnieniem źródłowym) |
| counterattack | Spodziewana reakcja oskarżenia lub sądu |
| weakness | Słabość własnej argumentacji |
| legal_basis | Podstawy prawne do weryfikacji |
| action | Proponowana czynność procesowa i etap postępowania |
| confidence | Pewność ustaleń: wysoka, średnia, niska, wraz z typem relacji (Direct, Inferred, Contradictory, Missing, Unverified) |

Dodatkowo przy każdej rozbieżności podaj: typ rozbieżności (pkt 5), ocenę istotności (wysoka, średnia, niska, pozorna) i wskaźnik wartości procesowej.

### Podsumowanie

- Trzy do pięciu rozbieżności o największej wartości procesowej, w kolejności użycia.
- Rozbieżności, których nie warto podnosić, z uzasadnieniem.
- Brakujące dokumenty, które należy uzyskać.
- Proponowany plan pytań lub wniosków, jeśli zbliża się rozprawa.
