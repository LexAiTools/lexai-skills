# Skill: Uchybienia procesowe (procedural-attack)

> **Kiedy używać:** gdy prawnik wskaże w poleceniu manewr „Uchybienia procesowe” (procedural attack)

**Opis:** Wykrywanie uchybień procesowych w aktach sprawy karnej - bada czynności organów (zarzuty, pouczenia, zatrzymanie, przeszukanie, przesłuchania, opinie, doręczenia, terminy, rozprawa, orzeczenie), ocenia skutek uchybienia dla dowodów i zarzutów oraz proponuje manewr procesowy obrony.

### Wykrywanie uchybień procesowych

---

## 1. CEL

Znaleźć w aktach sprawy **uchybienia procesowe popełnione przez organy postępowania** (prokuratora, Policję, sąd, biegłych) i ustalić, **co z nich wynika dla obrony**: które dowody, ustalenia i zarzuty są nimi dotknięte, jaką mają wagę i jaki manewr procesowy je wykorzysta.

Skill nie szuka sprzeczności w treści zeznań ani nie ocenia winy. Bada **sposób, w jaki dowód powstał, został zabezpieczony, udokumentowany i wprowadzony do procesu**, oraz **prawidłowość samego toku postępowania**.

Skill działa z pozycji obrońcy. Jest narzędziem analitycznym: wskazuje hipotezy uchybień wraz z dowodem w aktach i wymaga weryfikacji prawnej przed użyciem w piśmie procesowym.

---

## 2. DANE WEJŚCIOWE

Minimum do uruchomienia:

| Element | Opis |
|---|---|
| Akta sprawy | Dokumenty w formie tekstowej (z numerem karty/strony, tak aby każde ustalenie dało się wskazać). |
| Etap postępowania | Przygotowawcze / sądowe pierwszej instancji / odwoławcze / po uprawomocnieniu. Od etapu zależy, co jest jeszcze do wykorzystania. |
| Zarzuty / teza oskarżenia | Co jest zarzucane i na jakich dowodach opiera się oskarżenie. |
| Data czynności | Każde uchybienie ocenia się według stanu prawnego z dnia czynności, nie z dnia analizy. |

Wzmacniające (jeśli dostępne): graf relacji (obiekty, osoby, dokumenty, zdarzenia), oś czasu, lista dowodów z odniesieniem do kart, zapisy audio/wideo czynności, pisma stron i postanowienia.

Jeżeli brakuje etapu postępowania lub zarzutów - zapytaj użytkownika, zanim zaczniesz. Brak pozostałych elementów nie blokuje analizy, ale obniża `confidence` i musi zostać wskazany w wyniku.

---

## 3. ZASADY NADRZĘDNE

1. **Każde ustalenie ma źródło.** Brak wskazania dokumentu i karty = brak ustalenia. Nie pisz "w aktach jest...", jeśli nie możesz wskazać gdzie.
2. **Nie mieszaj faktów z wnioskami.** Każdy element wyniku nosi etykietę typu relacji (Direct / Inferred / Contradictory / Missing / Unverified - p. sekcja 4). Wniosek wyprowadzony przez system nigdy nie jest przedstawiany jako fakt wynikający z dokumentu.
3. **"Nie ma w aktach" nie znaczy "nie zrobiono".** Brak pouczenia w protokole, brak zawiadomienia, brak podpisu to najpierw **Missing**, nie uchybienie. Zanim uznasz brak za uchybienie, wykonaj kontrolę kompletności materiału (krok 4 procedury).
4. **Uchybienie nie jest skutkiem.** Stwierdzenie naruszenia przepisu to dopiero połowa pracy. Drugą połową jest ustalenie, czy i jaki skutek to wywołuje (zakaz dowodowy, przyczyna odwoławcza, brak wpływu na treść orzeczenia, uchybienie naprawialne). Nie nadawaj ciężaru uchybieniu bez tej oceny.
5. **Podstawy prawne podawaj jako kierunek, nie jako pewnik.** Numery artykułów, paragrafów i punktów w tym skillu wskazują, gdzie szukać. Pole `legal_basis` w wyniku zawsze oznacz jako wymagające weryfikacji w stanie prawnym na dzień czynności. Nie powołuj orzeczeń ani poglądów doktryny z pamięci - jeśli ich nie ma w materiale, wpisz "do wyszukania" i opisz, czego szukać.
6. **Ocenia się czynność, nie osobę.** Nie wnioskuj o złej woli organu. Opisuj, co zostało zrobione lub pominięte, i z jakim skutkiem.
7. **Myśl o odpowiedzi organu.** Dla każdego uchybienia ustal, czy organ może je jeszcze naprawić (powtórzenie czynności, uzupełnienie, sprostowanie, nowe postanowienie) i czy ujawnienie uchybienia nie ułatwi tej naprawy. To wpływa na dobór momentu i formy manewru.
8. **Poufność.** Pracuj na materiale dostarczonym w sesji. Nie przenoś danych osobowych poza wynik analizy.

---

## 4. KLASYFIKACJA RELACJI (jak skill czyta graf i akta)

Każdy element, na którym opiera się wniosek, otrzymuje jeden z pięciu typów:

| Typ | Znaczenie w analizie procesowej | Przykład |
|---|---|---|
| **Direct** | Potwierdzone wprost treścią dokumentu, protokołu lub zapisu (z kartą). | Protokół zatrzymania wskazuje godzinę 14:20; karta 31. |
| **Inferred** | Wywnioskowane (przez system lub przez ciebie), nieujęte wprost w dokumencie. | Z godzin w dwóch protokołach wynika, że zatrzymany nie mógł być przesłuchany w wymaganym czasie. |
| **Contradictory** | Dwa źródła mówią o tym samym co innego. | Protokół wskazuje obecność obrońcy, wezwanie i zapis audio - jego nieobecność. |
| **Missing** | Relacja, której **oczekujemy** (bo wynika z przepisu lub z innego dokumentu), a nie znaleziono jej. | Brak adnotacji o pouczeniu w protokole przesłuchania podejrzanego. |
| **Unverified** | Twierdzenie wymagające potwierdzenia, którego nie da się rozstrzygnąć na obecnym materiale. | Skan jest nieczytelny w miejscu podpisu. |

Reguły stosowania:

- **Missing wymaga uzasadnienia oczekiwania.** Zapisz, skąd wiemy, że relacja powinna istnieć (przepis, inny dokument w aktach, utrwalona praktyka). Missing bez źródła oczekiwania zamień na Unverified.
- **Inferred nie wystarcza do tezy o uchybieniu.** Jeśli teza uchybienia stoi tylko na Inferred, wymagaj źródłowego uzasadnienia tego wnioskowania (które dokumenty, jaka logika) albo oznacz tezę jako hipotezę do sprawdzenia.
- **Contradictory rozstrzygaj hierarchią źródeł:** zapis audio/wideo czynności, protokół, dokumentacja pochodna, relacja ustna. Wskaż, który dokument przeważa i dlaczego; jeśli nie da się rozstrzygnąć, pozostaw Contradictory i ustal, czym je rozstrzygnąć (np. wniosek o odtworzenie zapisu).
- **Relacja pochodna dziedziczy najsłabszy typ.** Łańcuch Direct → Inferred → Direct jest Inferred.

---

## 5. KATALOG TESTÓW PROCEDURALNYCH

To lista kontrolna, z której skill wybiera testy adekwatne do etapu i rodzaju czynności. Kolumna "Podstawa" to **kierunek poszukiwań** (do weryfikacji, p. zasada 5), głównie Kodeks postępowania karnego (kpk), Kodeks karny (kk), Konstytucja RP, EKPC.

### A. Przesłanki procesowe i skład organu

| ID | Test | Co sprawdzić w materiale | Sygnał uchybienia | Podstawa (kierunek) |
|---|---|---|---|---|
| P-01 | Przedawnienie karalności | Data czynu, kwalifikacja, kary zagrożenia, daty przerwania biegu, czas trwania postępowania. | Upływ terminu przed wydaniem orzeczenia lub błędne liczenie przerw biegu. | art. 17 §1 kpk; art. 101-102 kk |
| P-02 | Skarga / wniosek o ściganie / zezwolenie | Czy przestępstwo wymaga wniosku lub zezwolenia i czy zostały złożone przez uprawnionego, w terminie. | Brak lub wadliwy wniosek, zezwolenie, nieuprawniony oskarżyciel. | art. 17 §1 kpk (sprawdź punkt) |
| P-03 | Ne bis in idem / równoległe postępowanie | Czy ten sam czyn był prawomocnie osądzony lub toczy się o niego inne postępowanie. | Tożsamość czynu i osoby w innej sprawie. | art. 17 §1 kpk (sprawdź punkt) |
| P-04 | Właściwość i skład; wyłączenie | Właściwość rzeczowa, miejscowa, funkcjonalna; skład sądu; powiązania sędziego, prokuratora, biegłego ze sprawą lub stronami. | Sąd/organ niewłaściwy, skład sprzeczny z ustawą, okoliczność uzasadniająca wyłączenie. | rozdz. o właściwości sądów kpk; art. 40-42 kpk; art. 439 §1 kpk (sprawdź punkty) |

### B. Wszczęcie postępowania i zarzuty

| ID | Test | Co sprawdzić w materiale | Sygnał uchybienia | Podstawa (kierunek) |
|---|---|---|---|---|
| P-05 | Postanowienie o przedstawieniu zarzutów | Opis czynu, kwalifikacja, data i miejsce, ogłoszenie, uzasadnienie, pouczenie. | Opis czynu nieprecyzyjny lub niezgodny z kwalifikacją; brak ogłoszenia lub przesłuchania po ogłoszeniu. | art. 71, 313-314 kpk |
| P-06 | Zmiana lub uzupełnienie zarzutów | Czy po zmianie opisu lub kwalifikacji wydano nowe postanowienie i dano szansę wypowiedzenia się. | Rozszerzenie lub zmiana zarzutów bez ogłoszenia; akt oskarżenia wykracza poza zarzuty. | art. 313-314, 332 kpk |
| P-07 | Status procesowy osoby | Czy osoba faktycznie podejrzewana była przesłuchiwana jako świadek, co miało do czasu ogłoszenia zarzutów pozbawić ją uprawnień podejrzanego. | Czynności z osobą "w kierunku" zarzutu bez statusu podejrzanego i pouczeń. | art. 71, 183, 313 kpk |

### C. Prawo do obrony

| ID | Test | Co sprawdzić w materiale | Sygnał uchybienia | Podstawa (kierunek) |
|---|---|---|---|---|
| P-08 | Pouczenia | Czy przed każdą czynnością udzielono wymaganych pouczeń (prawa, obowiązki, skutki) i czy to udokumentowano. | Brak adnotacji o pouczeniu; pouczenie niepełne; brak podpisu na pouczeniu. | art. 16, 300-301, 191 kpk |
| P-09 | Dostęp do obrońcy i jego udział | Czy zatrzymany/podejrzany mógł skontaktować się z obrońcą i czy dopuszczono go do czynności. | Odmowa lub opóźnienie kontaktu bez podstawy; prowadzenie czynności mimo żądania udziału obrońcy. | art. 6, 245, 301 kpk; art. 6 EKPC |
| P-10 | Dostęp do akt i zaznajomienie z materiałami | Czy obrońca otrzymał akta, w jakim zakresie, czy wydano zgodę lub odmowę, czy materiał jest kompletny. | Odmowa bez podstawy; zaznajomienie z niepełnym materiałem; brak możliwości sporządzenia kopii. | art. 156, 321 kpk |
| P-11 | Zawiadomienie o czynnościach z prawem udziału stron | Czy zawiadomiono podejrzanego i obrońcę o terminie i miejscu czynności dowodowej, w jakim czasie i jak. | Czynność bez zawiadomienia lub z zawiadomieniem w terminie uniemożliwiającym udział. | art. 117, 317 kpk |

### D. Zatrzymanie i środki zapobiegawcze

| ID | Test | Co sprawdzić w materiale | Sygnał uchybienia | Podstawa (kierunek) |
|---|---|---|---|---|
| P-12 | Zatrzymanie | Podstawa, godzina zatrzymania i zwolnienia, protokół, pouczenia, powiadomienie bliskich, badania, zażalenie, termin do przekazania sądowi. | Przekroczenie terminów; brak podstaw; rozbieżności godzin; brak pouczenia o zażaleniu. | art. 244-248 kpk |
| P-13 | Środek zapobiegawczy | Podstawy ogólne i szczególne, wniosek prokuratora, zawiadomienie obrońcy o posiedzeniu, uzasadnienie, terminy stosowania, przedłużenia. | Uzasadnienie ogólnikowe; brak powiązania z dowodami; przekroczenie terminów; brak zawiadomienia o posiedzeniu. | art. 249, 257-259, 263 kpk |

### E. Zabezpieczenie dowodów

| ID | Test | Co sprawdzić w materiale | Sygnał uchybienia | Podstawa (kierunek) |
|---|---|---|---|---|
| P-14 | Przeszukanie i zatrzymanie rzeczy | Postanowienie lub nakaz (wydawca, zakres, data), uczestnicy, osoby przybrane, protokół, spis rzeczy, zatwierdzenie czynności w razie braku nakazu. | Przekroczenie zakresu nakazu; brak zatwierdzenia; brak wymaganych uczestników; rozbieżność spisu z tym, co użyto jako dowód. | art. 217-236a kpk (sprawdź przepisy o danych informatycznych) |
| P-15 | Tajemnica zawodowa i obrończa | Czy zajęto lub przesłuchano w zakresie objętym tajemnicą (adwokat, obrońca, duchowny, lekarz, dziennikarz i in.). | Wejście w materiały lub treści objęte tajemnicą bez wymaganej decyzji. | art. 178, 180, 225 kpk |
| P-16 | Kontrola i utrwalanie rozmów; dowód z innego postępowania | Postanowienie, czas trwania, zakres przedmiotowy i podmiotowy, wykorzystanie materiału z innej sprawy. | Wykorzystanie materiału poza zakresem zgody; brak wymaganej decyzji sądu; brak zatwierdzenia wykorzystania. | art. 237-241, 168b kpk i przepisy o kontroli operacyjnej (sprawdź) |
| P-17 | Dowód pozyskany z naruszeniem prawa | Czy dowód powstał przez naruszenie przepisów lub czyn zabroniony i czy nie wchodzi w wyjątek od niedopuszczalności. | Dowód powstały w sposób sprzeczny z prawem, a organ traktuje go jak zwykły. | art. 168a kpk (sprawdź treść w dacie czynności) |

### F. Przesłuchania i dowody osobowe

| ID | Test | Co sprawdzić w materiale | Sygnał uchybienia | Podstawa (kierunek) |
|---|---|---|---|---|
| P-18 | Przesłuchanie świadka | Dane, pouczenie o prawach i odpowiedzialności, prawo odmowy zeznań i odpowiedzi, zakazy dowodowe. | Brak pouczenia; zeznania osoby, która miała prawo odmowy; zakaz przesłuchania co do okoliczności objętych tajemnicą. | art. 177-186, 190-191 kpk |
| P-19 | Metody przesłuchania | Czy zapewniono swobodną wypowiedź, czy nie stosowano metod zakazanych, czy pytania nie sugerowały odpowiedzi. | Zapis lub okoliczności wskazujące presję, sugestię, niejasne oświadczenia o dobrowolności. | art. 171 kpk |
| P-20 | Zapis i protokół przesłuchania | Zgodność protokołu z zapisem audio/wideo, odczytanie i podpisy, poprawki, wpisanie pytań, czas rozpoczęcia i zakończenia. | Protokół odbiega od zapisu; brak podpisu; nieudokumentowane przerwy lub rozmowy przed przesłuchaniem. | art. 143, 147-148 kpk; art. 174 kpk (notatka nie zastępuje zeznań) |
| P-21 | Konfrontacja i okazanie | Warunki, forma, liczba okazywanych osób/przedmiotów, protokół, wcześniejszy opis przez świadka. | Okazanie suggestyjne; brak protokołu; brak wcześniejszego opisu tam, gdzie jest wymagany. | art. 172-173 kpk i rozporządzenie wykonawcze (sprawdź) |
| P-22 | Odczytywanie protokołów na rozprawie | Czy wystąpiły przesłanki odczytania wcześniejszych zeznań lub wyjaśnień; czy odczytanie nie obchodzi prawa odmowy. | Odczytanie bez ustawowej przesłanki; odczytanie zeznań osoby, która później skorzystała z prawa odmowy. | art. 174, 186, 389, 391, 393 kpk (sprawdź) |

### G. Biegli

| ID | Test | Co sprawdzić w materiale | Sygnał uchybienia | Podstawa (kierunek) |
|---|---|---|---|---|
| P-23 | Powołanie biegłego | Postanowienie, tezy, kwalifikacje, możliwość wypowiedzenia się stron, wyłączenie. | Tezy wykraczają poza wiedzę specjalną; brak możliwości zgłoszenia uwag; podstawa do wyłączenia. | art. 193-196 kpk |
| P-24 | Opinia | Zgodność opinii z tezami, podstawa materiałowa, metoda, kompletność, sprzeczności w opinii lub między opiniami. | Opinia wykracza poza tezy; opiera się na materiale, którego nie ma w aktach; niejasna lub sprzeczna, a brak opinii uzupełniającej. | art. 200-201 kpk |

### H. Dokumentowanie czynności

| ID | Test | Co sprawdzić w materiale | Sygnał uchybienia | Podstawa (kierunek) |
|---|---|---|---|---|
| P-25 | Protokoły - elementy wymagane | Data, godzina, miejsce, organ, uczestnicy, opis przebiegu, podpisy, sprostowania. | Brakujące elementy; poprawki bez parafy; rozbieżne opisy tej samej czynności. | art. 143-150 kpk |
| P-26 | Spójność chronologii | Zestawienie dat i godzin z różnych dokumentów (zatrzymanie, wezwania, przesłuchania, nakazy). | Czynność przed wydaniem podstawy; godziny niemożliwe do pogodzenia; ten sam dokument z dwiema datami. | analiza z osi czasu |
| P-27 | Integralność akt | Numeracja kart, brakujące strony, kolejność, dokumenty bez źródła i daty wpływu, kopie zamiast oryginałów. | Luki w numeracji; dokument pojawia się "znikąd"; niespójność spisu akt z treścią. | analiza materiału |

### I. Doręczenia i terminy

| ID | Test | Co sprawdzić w materiale | Sygnał uchybienia | Podstawa (kierunek) |
|---|---|---|---|---|
| P-28 | Doręczenia | Adres, tryb doręczenia, zwrotka, awizo, pouczenie o skutkach, doręczenie obrońcy. | Doręczenie zastępcze na zły adres; brak doręczenia obrońcy; skutek terminu liczony od wadliwego doręczenia. | art. 128-139 kpk |
| P-29 | Terminy | Początek, koniec i zachowanie terminu; terminy zawite; podstawy przywrócenia. | Organ liczy termin od niewłaściwej daty; odrzucenie środka jako spóźnionego błędnie; własny termin obrony zagrożony. | art. 122-126 kpk |

### J. Akt oskarżenia i rozprawa

| ID | Test | Co sprawdzić w materiale | Sygnał uchybienia | Podstawa (kierunek) |
|---|---|---|---|---|
| P-30 | Akt oskarżenia | Wymogi formalne, opis czynu, kwalifikacja, uzasadnienie, wykaz dowodów, doręczenie, tożsamość czynu z zarzutem. | Braki formalne; czyn w akcie inny niż w zarzucie; dowody niewymienione, a wykorzystane. | art. 332-337 kpk (sprawdź) |
| P-31 | Przebieg rozprawy | Obecność oskarżonego i obrońcy (zwłaszcza obowiązkowa), jawność, przerwy, zmiana składu, prowadzenie rozprawy. | Rozprawa bez wymaganej obecności; zmiana składu bez powtórzenia czynności; naruszenie jawności. | art. 374-378 kpk (sprawdź), art. 439 kpk |
| P-32 | Zmiana kwalifikacji i granice oskarżenia | Czy sąd zmienił kwalifikację lub opis czynu i uprzedził strony; czy nie wyszedł poza granice skargi. | Skazanie za inny czyn lub w innej kwalifikacji bez uprzedzenia i szansy obrony. | art. 14, 399 kpk |
| P-33 | Wnioski dowodowe | Które wnioski obrony oddalono, na jakiej podstawie, czy uzasadniono. | Oddalenie bez podstawy z art. 170; oddalenie bez uzasadnienia; dowód kluczowy dla tezy obrony pominięty. | art. 167, 170 kpk |

### K. Orzeczenie

| ID | Test | Co sprawdzić w materiale | Sygnał uchybienia | Podstawa (kierunek) |
|---|---|---|---|---|
| P-34 | Podstawa i uzasadnienie wyroku | Czy sąd oparł się na całokształcie ujawnionych dowodów, czy wskazał dlaczego uznał jedne, odrzucił inne, czy wyjaśnił rozbieżności. | Oparcie na dowodzie nieujawnionym lub niedopuszczalnym; pominięcie dowodów korzystnych; rozumowanie nieweryfikowalne. | art. 7, 410, 424 kpk |
| P-35 | Reformatio in peius i zakres zaskarżenia | Czy po środku odwoławczym na korzyść oskarżonego orzeczono surowiej lub poza zakresem zaskarżenia. | Pogorszenie sytuacji oskarżonego wbrew zakazowi. | art. 434, 443 kpk (sprawdź) |

Skill nie ogranicza się do tej listy. Jeśli w aktach widać nieprawidłowość spoza katalogu, opisz ją jako test dodatkowy (ID: P-X) z uzasadnieniem, według tej samej procedury.

---

## 6. PROCEDURA (algorytm postępowania)

Wykonuj kroki po kolei. Nie przechodź do kolejnego, dopóki poprzedni nie ma wyniku (nawet jeśli jest nim "brak danych").

### Krok 0. Ustal zakres i ramę prawną
1. Ustal etap postępowania i rodzaj sprawy (tryb, rodzaj przestępstwa).
2. Ustal datę każdej analizowanej czynności i oznacz, że stan prawny ma być weryfikowany na ten dzień.
3. Zapisz, jakie materiały skill widzi, a jakich nie widzi (np. brak zapisów audio, brak części akt).

### Krok 1. Zbuduj oś czynności procesowych
Dla każdej istotnej czynności utwórz rekord:

`czynność | organ i osoba prowadząca | data i godzina | miejsce | uczestnicy | podstawa wskazana w dokumencie | źródło (karta) | typ relacji`

Do osi włącz: wszczęcie, zarzuty, zatrzymanie, przeszukania, zabezpieczenia, przesłuchania, opinie, doręczenia, decyzje o środkach, akt oskarżenia, posiedzenia i rozprawy, orzeczenia.

### Krok 2. Przypisz testy do czynności
Dla każdej czynności wybierz z katalogu (sekcja 5) testy adekwatne do jej rodzaju i etapu. Wykonuj tylko te, które mają sens dla danej czynności.

### Krok 3. Zbuduj listę wymaganych elementów i porównaj ją z aktami
Dla każdej pary czynność-test sporządź listę elementów, których ta czynność wymaga, i przy każdym ustal typ relacji:

- jest i potwierdza prawidłowość → **Direct** (zgodne),
- jest i wskazuje naruszenie → **Direct** (kandydat na uchybienie),
- brak, a oczekiwany → **Missing**,
- można wywnioskować z innych dokumentów → **Inferred**,
- dwa źródła mówią co innego → **Contradictory**,
- materiał nie pozwala rozstrzygnąć → **Unverified**.

Dodatkowo uruchom **detektory anomalii** na osi czasu i w grafie:

- czynność poprzedza swoją podstawę (np. przeszukanie przed wydaniem nakazu),
- osoba występuje w dwóch miejscach w tym samym czasie,
- uczestnik czynności nie ma w dokumentach śladu uzasadniającego jego obecność,
- dokument bez autora, daty lub źródła pochodzenia,
- czynność "zniknęła" z łańcucha (np. jest wynik, nie ma czynności, która go wytworzyła),
- różnice w wersjach tego samego dokumentu.

### Krok 4. Kontrola fałszywych alarmów (obowiązkowa)
Zanim cokolwiek z Missing/Contradictory/Unverified zostanie uznane za kandydata na uchybienie, sprawdź:

1. Czy brak nie wynika z **niekompletności materiału dostępnego skillowi** (brakujące strony, zły skan, rozpoznawanie tekstu pominęło fragment, dokument w innym tomie)?
2. Czy dokument zastępczy (zapis audio, notatka urzędowa, adnotacja na innym piśmie) nie potwierdza czynności?
3. Czy to oczekiwanie jest rzeczywiście wymagane na tym etapie i w tym stanie prawnym?
4. Czy organ nie dysponuje prostym sposobem wykazania prawidłowości (np. zapis z kamery, dziennik czynności)?

Wynik kroku: każdy kandydat dostaje status **Do zgłoszenia** (potwierdzony Direct lub dobrze uzasadniony Missing/Contradictory) albo **Do weryfikacji** (Unverified, wraz z opisem, jak go rozstrzygnąć). Odrzuć kandydatów, którzy po kontroli okazali się prawidłowością.

### Krok 5. Zakwalifikuj uchybienie
Dla każdego kandydata ze statusem Do zgłoszenia ustal kategorię (wg drabiny skutków - sekcja 7) i napisz jednym zdaniem: **jaka norma została naruszona, przez kogo i w jaki sposób**.

### Krok 6. Ustal zasięg skutków w grafie (łańcuch dowodowy)
1. Wskaż dowody, ustalenia i zarzuty **bezpośrednio** oparte na dotkniętej czynności (Direct).
2. Wskaż dowody **pochodne** (powstałe dzięki dotkniętej czynności: np. rozpoznanie osoby po zatrzymaniu, wyniki po przeszukaniu, zeznania świadka wskazanego w zatrzymanym telefonie) i oznacz je jako **Inferred**, bo ich związek z uchybieniem wymaga uzasadnienia.
3. Sprawdź, czy dotknięte ustalenie ma **niezależne źródło** (inny dowód, który samodzielnie je potwierdza). Jeśli tak - zapisz je jako ryzyko dla tezy o skutku uchybienia.
4. Nie zakładaj, że niedopuszczalność jednego dowodu "zaraża" dowody pochodne. Polskie prawo nie przesądza tego wprost - traktuj tezę o rozciągnięciu skutku na dowody pochodne jako wymagającą osobnego uzasadnienia prawnego (`legal_basis` = do wyszukania).

### Krok 7. Oceń wpływ na treść orzeczenia
Dla każdego uchybienia odpowiedz:

- Czy dotknięty dowód był **kluczowy** dla ustalenia zarzucanego czynu, jego znamion lub sprawstwa?
- Czy bez niego ustalenia sądu / zarzut **się utrzymują** na pozostałych dowodach?
- Czy uchybienie dotyczy sfery, w której sąd uznał "pewność" (np. wątpliwości rozstrzygane na niekorzyść oskarżonego)?
- Czy uchybienie mogło wpłynąć na treść orzeczenia, co jest podstawową miarą w kontroli odwoławczej uchybień względnych?

### Krok 8. Sprawdź możliwość naprawy i utratę uprawnień
- Czy organ może **naprawić** uchybienie (powtórzyć czynność, uzupełnić dokument, wydać nowe postanowienie)? Jak szybko?
- Czy obrona **utraci możliwość** podniesienia zarzutu, jeśli nie zareaguje teraz (zastrzeżenie do protokołu, termin na zażalenie, zgłoszenie wniosku w określonym czasie, brak sprzeciwu)? Sprawdź w przepisach i orzecznictwie - jeśli nie masz podstawy, wpisz "do weryfikacji".
- Czy uchybienie zostało **konwalidowane** przez zachowanie strony lub późniejszą czynność?

### Krok 9. Zbuduj argumentację, kontrargument i słabość
1. **Teza obrony** - jedno zdanie.
2. **Argumentacja** - norma → fakt (Direct/Inferred/Contradictory/Missing) → skutek.
3. **Najmocniejszy kontrargument** prokuratora lub sądu (np. uchybienie nieistotne, dowód ma niezależne źródło, czynność można powtórzyć, przepis ma charakter instrukcyjny, brak wpływu na treść).
4. **Słabość własna** - co w analizie jest najmniej pewne (rodzaj relacji, brak orzecznictwa, ryzyko sanowania, ryzyko, że ujawnienie ułatwi naprawę uchybienia).

### Krok 10. Dobierz manewr, moment i formę

| Manewr | Kiedy sensowny |
|---|---|
| Zastrzeżenie do protokołu / zgłoszenie na bieżąco | Gdy uchybienie dotyczy trwającej czynności i bezzwłoczna reakcja jest warunkiem skuteczności lub chroni przed prekluzją. |
| Wniosek o wyłączenie dowodu / uznanie za niedopuszczalny | Gdy dowód jest dotknięty zakazem dowodowym i ma znaczenie dla zarzutu. |
| Wniosek o odtworzenie zapisu, odpis, dostęp do materiału | Gdy kluczowe jest rozstrzygnięcie Contradictory lub Unverified i można to zrobić bez ujawniania pełnej teorii obrony. |
| Wniosek dowodowy (np. przesłuchanie funkcjonariusza o przebiegu czynności) | Gdy uchybienie wymaga dowodowego potwierdzenia lub zobrazuje je na rozprawie. |
| Zażalenie / środek zaskarżenia w terminie | Gdy istnieje odrębny tryb zaskarżenia czynności (zatrzymanie, środek zapobiegawczy, przeszukanie). |
| Zarzut w środku odwoławczym | Gdy uchybienie ma skutek względny lub bezwzględny i warto zachować je do kontroli instancyjnej. |
| Wniosek o przywrócenie terminu | Gdy własny termin obrony upłynął z przyczyn niezależnych. |
| Wstrzymanie się i obserwacja | Gdy ujawnienie ułatwiłoby organowi naprawę uchybienia, a rachunek ryzyka prekluzji jest korzystny. Zawsze uzasadnij. |

Dla każdego manewru zapisz: **moment** (natychmiast / na rozprawie / w apelacji / po uzyskaniu dodatkowych materiałów), **formę pisma**, **ryzyko** i **następstwo**, jeśli manewr się powiedzie lub nie.

### Krok 11. Oceń wartość procesową i uszereguj
Zastosuj macierz z sekcji 8, a następnie uszereguj wszystkie uchybienia malejąco. Pierwsze miejsce zajmuje to, które daje największy skutek przy najwyższej pewności ustaleń.

### Krok 12. Kontrola jakości przed wydaniem wyniku
Wykonaj listę z sekcji 10. Dopiero potem podaj wynik.

---

## 7. DRABINA SKUTKÓW (kwalifikacja uchybienia)

Przypisz każde uchybienie do najwyższego uzasadnionego poziomu. Poziom jest **hipotezą**, którą trzeba uzasadnić normą i faktem.

| Poziom | Znaczenie | Przykład |
|---|---|---|
| **S1. Przeszkoda procesowa** | Nie wolno prowadzić lub kontynuować postępowania (przesłanka negatywna). | Przedawnienie; brak wymaganego wniosku o ściganie. |
| **S2. Zakaz dowodowy / niedopuszczalność dowodu** | Dowód nie może być podstawą ustaleń lub jego użycie wymaga szczególnej oceny. | Dowód z rozmów bez wymaganej decyzji; przesłuchanie objęte zakazem. |
| **S3. Bezwzględna przyczyna odwoławcza** | Uchybienie z katalogu przyczyn, które powodują uchylenie niezależnie od wpływu na treść. | Skład sądu sprzeczny z ustawą; nieobecność obrońcy przy obowiązkowej obecności. |
| **S4. Uchybienie względne istotne** | Naruszenie przepisów, które mogło mieć wpływ na treść orzeczenia. | Oddalenie wniosku dowodowego bez podstawy; pominięcie dowodów korzystnych. |
| **S5. Uchybienie względne nieistotne** | Naruszenie bez realnego wpływu na ustalenia. | Drobna omyłka w protokole potwierdzona zapisem. |
| **S6. Nieprawidłowość bez znaczenia** | Błąd o charakterze porządkowym; nadaje się tylko jako kontekst. | Brak parafy na poprawce niezmieniającej treści. |

Uchybienia S5-S6 skill raportuje krótko, bez manewru, chyba że są elementem większego wzoru (kilka drobnych uchybień przy tej samej czynności może razem osłabiać wiarygodność czynności).

---

## 8. OCENA WARTOŚCI PROCESOWEJ

Wartość = **potencjalny skutek** (S1-S6) × **pewność ustaleń** (z typów relacji) × **odporność na naprawę**.

| Potencjalny skutek | Direct | Inferred | Missing (uzasadnione) | Unverified |
|---|---|---|---|---|
| S1-S2 | **Krytyczna** | Wysoka | Wysoka | Do weryfikacji, priorytet pierwszy |
| S3 | **Krytyczna** | Wysoka | Wysoka | Do weryfikacji, priorytet pierwszy |
| S4 | Wysoka | Średnia | Średnia | Do weryfikacji |
| S5 | Niska | Niska | Niska | Pomiń lub zanotuj |
| S6 | Pozorna | Pozorna | Pozorna | Pomiń |

Korekty:

- **Obniż o jeden stopień**, jeśli organ może łatwo naprawić uchybienie lub dotknięte ustalenie ma niezależne źródło.
- **Podnieś o jeden stopień**, jeśli uchybienie dotyka dowodu jedynego lub kluczowego dla tezy oskarżenia, albo powtarza się wzorcowo w kilku czynnościach.
- **Do weryfikacji** dotyczy wszystkiego, co opiera się wyłącznie na Unverified. Taka pozycja nigdy nie dostaje oceny "Krytyczna" ani "Wysoka" - dostaje opis, co rozstrzygnie sprawę.

Poziomy: **Krytyczna** (może przesądzić o umorzeniu, wyłączeniu kluczowego dowodu lub uchyleniu wyroku) / **Wysoka** / **Średnia** / **Niska** / **Pozorna**.

---

## 9. KONTRAKT WYJŚCIOWY

Wynik składa się z (a) krótkiego **podsumowania rankingowego**, (b) **rekordów uchybień** w stałym formacie, (c) listy **pozycji do weryfikacji**.

### 9.1. Podsumowanie rankingowe
Tabela: numer, manewr, target, wartość procesowa, pewność ustaleń, ewentualna rekomendacja momentu.

### 9.2. Rekord uchybienia (dla każdej pozycji)

```yaml
maneuver:        # nazwa wykrytego manewru, np. "Wyłączenie dowodu z przeszukania (P-14)"
target:          # czynność, dokument, dowód lub osoba, której dotyczy uchybienie
thesis:          # główne twierdzenie obrony: jakie uchybienie, kto je popełnił, z jakim skutkiem (poziom S1-S6)
evidence_for:    # dowody potwierdzające uchybienie; przy każdym: typ relacji (Direct/Inferred/Contradictory/Missing/Unverified) i karta
evidence_against:# dowody lub okoliczności przeczące uchybieniu lub jego skutkowi (m.in. zapisy, dokumenty zastępcze, niezależne źródła dowodu)
sources:         # dokumenty, karty, fragmenty (krótkie cytaty do 15 słów) - wszystko, co stoi za polami powyżej
inferences:      # wnioski wyprowadzone przez system, osobno od faktów; dla każdego: na jakim rozumowaniu i jakich dokumentach się opiera
counterattack:   # najmocniejsza reakcja organu / oskarżyciela / sądu (w tym możliwość naprawy uchybienia)
weakness:        # słabość własnej argumentacji: najsłabszy element, ryzyko sanowania, ryzyko prekluzji, luka w orzecznictwie
legal_basis:     # kierunek podstawy prawnej + adnotacja "wymaga weryfikacji w stanie prawnym na dzień czynności"; orzecznictwo: "do wyszukania: ..." jeśli nie ma w materiale
action:          # proponowana czynność procesowa: manewr, moment, forma pisma, ryzyko, następstwo
confidence:      # poziom pewności ustaleń (wysoki/średni/niski) + wartość procesowa (Krytyczna/Wysoka/Średnia/Niska/Pozorna) + co obniża pewność
```

Zasady wypełniania:

- Wszystkie 12 pól jest obowiązkowych. Jeśli nie ma treści, wpisz "brak" i podaj dlaczego.
- `evidence_for` i `inferences` to **osobne** pola. Nic, co wynika z wnioskowania, nie trafia do `evidence_for` bez etykiety Inferred.
- `sources` musi pozwalać odnaleźć każde ustalenie w aktach. Pozycje bez źródła nie mogą występować w `evidence_for`.
- Cytaty z dokumentów: krótkie (do 15 słów), w cudzysłowie, z kartą.
- `confidence` odzwierciedla **pewność ustaleń** (co wiemy), a nie siłę argumentu prawnego; wartość procesową podaj obok.

### 9.3. Pozycje do weryfikacji
Dla każdego kandydata ze statusem Do weryfikacji: co wiemy (Direct), czego nie wiemy, co to rozstrzygnie (dokument, zapis, wniosek, pytanie do klienta), jaki skutek będzie miała odpowiedź.

---

## 10. KONTROLA JAKOŚCI PRZED WYDANIEM WYNIKU

Przed wydaniem wyniku sprawdź, że:

1. Każde twierdzenie o uchybieniu ma `sources` z kartą i typem relacji.
2. Żaden Inferred nie został przedstawiony jako Direct. Żadne Missing nie jest przedstawione jako udowodniony fakt.
3. Dla każdego Missing zapisano źródło oczekiwania (przepis lub dokument).
4. Wykonano kontrolę kompletności materiału (krok 4) i opisano wynik.
5. Każde uchybienie ma kwalifikację S1-S6 i uzasadnienie wpływu na treść orzeczenia (krok 7).
6. Każde uchybienie ma opisany `counterattack` i `weakness`, w tym możliwość naprawy.
7. `legal_basis` jest oznaczone jako wymagające weryfikacji; nie wskazano orzeczeń z pamięci.
8. Ranking jest zgodny z macierzą z sekcji 8 (wraz z korektami).
9. Wskazano, czego skill nie widział (brakujące materiały), i jak to wpływa na wynik.
10. Wynik zawiera dla każdej pozycji manewr z momentem i formą pisma.

---

## 11. PRZYKŁAD (fikcyjny, ilustracyjny)

**Sytuacja.** Podejrzany Jan K. przesłuchany w śledztwie w dniu X o 16:10, protokół k. 41. Postanowienie o przedstawieniu zarzutów datowane na dzień X, godzina na postanowieniu: 17:30 (k. 38). W protokole przesłuchania brak adnotacji o pouczeniu o prawie do obrońcy. Wyjaśnienia Jana K. są jednym z dowodów na sprawstwo.

**Wynik skillu (skrót):**

```yaml
maneuver: Wyłączenie wyjaśnień jako dowodu przesłuchania bez statusu podejrzanego i bez pouczeń (P-05, P-07, P-08, P-26)
target: Protokół przesłuchania Jana K. z dnia X (k. 41)
thesis: Przesłuchanie przeprowadzono przed wydaniem postanowienia o przedstawieniu zarzutów, bez udokumentowanych pouczeń. Skutek: kandydat na S2 (dowód dotknięty uchybieniem), do rozstrzygnięcia w zakresie dopuszczalności wykorzystania.
evidence_for:
  - Godzina przesłuchania 16:10 (protokół, k. 41) - Direct
  - Godzina postanowienia o zarzutach 17:30 (k. 38) - Direct
  - Brak adnotacji o pouczeniu w protokole - Missing (oczekiwanie: obowiązek udokumentowania pouczenia przed przesłuchaniem)
evidence_against:
  - Brak dostępu do zapisu audio z przesłuchania (mógłby potwierdzić pouczenie) - Unverified
  - Wyjaśnienia powtórzone na rozprawie k. 212 (ryzyko niezależnego źródła)
sources: k. 38, k. 41, k. 212
inferences:
  - Skoro przesłuchano przed zarzutami, a treść wskazuje na zarzucane zachowanie, osoba była faktycznie podejrzanym - Inferred (do uzasadnienia na podstawie treści pytań, k. 41)
counterattack: Prokurator wskaże, że przesłuchano w charakterze świadka z pouczeniem o prawie odmowy odpowiedzi (jeśli taka adnotacja istnieje na innej karcie) i że zapis audio potwierdza pouczenie; może też powtórzyć przesłuchanie po ogłoszeniu zarzutów.
weakness: Teza o faktycznym statusie podejrzanego opiera się na Inferred. Możliwa naprawa przez powtórzenie przesłuchania.
legal_basis: art. 71, 183, 300-301, 313 kpk, art. 16 kpk - wymaga weryfikacji w stanie prawnym na dzień X; orzecznictwo o statusie podejrzanego "in personam" i skutkach braku pouczenia - do wyszukania.
action: Najpierw wniosek o dostęp do zapisu audio i odpisu z dziennika czynności (rozstrzyga Unverified i nie ujawnia pełnej teorii). Po jego uzyskaniu - wniosek o niewykorzystywanie wyjaśnień jako dowodu albo zarzut w apelacji, zależnie od etapu. Ryzyko: ujawnienie może skłonić do powtórzenia przesłuchania.
confidence: ustalenia - średni (dwa Direct, jedno Missing, kluczowa teza Inferred); wartość procesowa - Wysoka (S2 przy Direct+Missing, korekta w dół przez możliwość naprawy i niezależne źródło)
```

---

## 12. OGRANICZENIA

- Skill nie stwierdza, że uchybienie "na pewno" ma skutek. Wskazuje hipotezę, dowód w aktach, kwalifikację i ryzyko.
- Nie zastępuje weryfikacji przepisów i orzecznictwa przez adwokata. Numeracja artykułów w katalogu to kierunek poszukiwań, a stan prawny zmienia się; sprawdź brzmienie na dzień czynności.
- Nie ocenia wiarygodności zeznań ani winy, nie szuka sprzeczności w treści dowodów (poza sprzecznościami dotyczącymi przebiegu czynności).
- Skutki uchybień proceduralnych w prawie karnym są silnie zależne od orzecznictwa i okoliczności. Przy każdej tezie o skutku wskaż, co należy zweryfikować.
- Jakość wyniku zależy od kompletności i czytelności materiału. Brak zapisów audio, skanów i spisów akt obniża pewność ustaleń; skill musi to jawnie wskazać.
