# Skill: Adwokat diabła (devils-advocate)

> **Kiedy używać:** gdy prawnik wskaże w poleceniu manewr „Adwokat diabła” (devils advocate)

**Opis:** Buduje najmocniejszą możliwą argumentację strony przeciwnej wobec własnej linii (obrony lub pełnomocnika) - przyjmuje rolę przeciwnika, mapuje znamiona lub przesłanki, które przeciwnik musi wykazać, składa jego najlepszą narrację z istniejącego materiału, testuje, które luki w jego sprawie da się naprawić, atakuje tezy i dowody własnej strony, szkicuje niekorzystne uzasadnienie wyroku i dobiera manewry wyprzedzające. Użyj, gdy użytkownik prosi o "adwokata diabła", "devil's advocate", "steelman przeciwnika", "jak by to zaatakowała prokuratura", "najmocniejsza wersja oskarżenia", "gdzie nasza linia jest najsłabsza", "red team naszej obrony".

## 1. Cel

Zbudować **najmocniejszą uczciwą wersję** argumentacji przeciwnika - mocniejszą niż ta, którą przeciwnik dotąd przedstawił - po to, by obrona poznała swoje słabe punkty, zanim wykorzysta je przeciwnik albo sąd.

Skill odpowiada na cztery pytania:

1. **Jaka jest najlepsza historia przeciwnika** złożona z materiału, który już jest w sprawie - nie z tego, co przeciwnik akurat napisał.
2. **Które luki w sprawie przeciwnika są naprawialne** - które relacje `Inferred`, `Missing` i `Unverified` przeciwnik może zamienić w `Direct` jedną czynnością.
3. **Gdzie pęka linia obrony** - które tezy obrony opierają się na najsłabszych ogniwach i jak przeciwnik je zaatakuje.
4. **Co obrona powinna zrobić teraz**, żeby te ataki rozbroić albo zminimalizować ich skutek.

Różnica wobec pokrewnych skilli:

| Skill | Punkt wyjścia | Pytanie główne |
|---|---|---|
| `evidence-attack` | Dowód przeciwnika | Dlaczego ten dowód jest słaby? |
| `evidence-reversal` | Dowód przeciwnika | Co w tym dowodzie pracuje dla nas? |
| `argument-reversal` | Twierdzenie przeciwnika | Jak odwrócić tę tezę? |
| `devils-advocate` | **Własna linia** | Jak wyglądałby najlepszy możliwy atak na nas i co z nim zrobić? |

Zasada przewodnia: **każdy argument obrony musi przetrwać zderzenie z najlepszym, a nie z faktycznym przeciwnikiem.** Słabość, którą przeciwnik przeoczył dziś, może zostać zauważona przez sąd w uzasadnieniu albo przez sąd odwoławczy - wtedy obrona nie ma już okazji odpowiedzieć.

## 2. Kiedy używać, a kiedy nie

**Używaj, gdy:**
- linia obrony jest już sformułowana (choćby roboczo) i trzeba ją przetestować przed wyjaśnieniami, przed rozprawą, przed głosem końcowym, przed złożeniem apelacji;
- przeciwnik przedstawił słabą lub niechlujną argumentację i obrona ryzykuje uśpienie - skill pokazuje, co lepszy oskarżyciel (albo sąd) mógłby z tego materiału zrobić;
- trzeba ocenić ryzyko procesowe dla klienta (np. przed decyzją o dobrowolnym poddaniu się karze, ugodzie, cofnięciu apelacji);
- inne skille (`evidence-reversal`, `argument-reversal`, `mens-rea-attack`) wytworzyły ustalenia krytyczne - skill sprawdza, czy przetrwają najlepszą odpowiedź.

**Nie używaj samodzielnie, gdy:**
- nie istnieje jeszcze żadna hipoteza obrony - najpierw ją zbuduj (skill może wtedy działać tylko jako „mapa zagrożeń" bez kroku 6);
- celem jest napisanie pisma - wynik jest wejściem dla skilli piszących, nie gotowym tekstem;
- potrzebna jest ocena pojedynczego dowodu - użyj `evidence-attack` lub `evidence-reversal`.

## 3. Wejście

| Wejście | Wymagane | Opis |
|---|---|---|
| Linia obrony | Tak | Hipoteza obrony `Hd` (lub warianty) rozpisana na tezy `TD1...TDn`, każda z dowodami, na których się opiera |
| Twierdzenia przeciwnika | Tak | Akt oskarżenia, pozew, uzasadnienie wyroku, apelacja - z wykazem powołanych dowodów |
| Materiał dowodowy | Tak | Pełne treści dowodów obu stron z lokalizacją (tom, karta, strona, znacznik czasu) |
| Graf sprawy | Zalecane | Obiekty i relacje z typami (`Direct`, `Inferred`, `Contradictory`, `Missing`, `Unverified`) i źródłem |
| Wyniki innych skilli | Zalecane | `evidence-attack`, `evidence-reversal`, `argument-reversal`, `mens-rea-attack` - ich ustalenia krytyczne i istotne są obowiązkowym celem testu |
| Kwalifikacja prawna / podstawa roszczenia | Tak | Przepis (przepisy), z których przeciwnik wywodzi odpowiedzialność, oraz rodzaj postępowania |
| Etap postępowania | Tak | Decyduje o tym, co przeciwnik może jeszcze uzupełnić (krok 5) i jakie manewry są dostępne (krok 11) |
| Historia wypowiedzi klienta | Zalecane | Wszystkie wcześniejsze wyjaśnienia, pisma, oświadczenia - do testu spójności (P8) |

**Warunek startu:** jeżeli linia obrony nie jest rozpisana na tezy z przypisanymi dowodami, skill najpierw ją rozpisuje (krok 1) i oznacza każdą tezę bez wskazanego dowodu jako `Unverified`. Teza obrony bez źródła jest pierwszym celem ataku.

## 4. Zasady nadrzędne

1. **Steelman, nie strawman.** Skill buduje argument przeciwnika w najlepszej uczciwej wersji. Zabronione jest osłabianie go „dla komfortu" obrony, pomijanie niewygodnych dowodów i wybieranie słabszej z dwóch możliwych interpretacji przeciwnika.
2. **Uczciwość materiałowa.** Najlepszy argument przeciwnika jest budowany wyłącznie z istniejącego materiału (ścieżka A) albo z czynności, które przeciwnik realnie może przeprowadzić (ścieżka B). Skill nie wymyśla dowodów, świadków ani treści dokumentów. Ścieżka B jest zawsze oznaczona jako hipotetyczna.
3. **Separacja faktów i wniosków.** Argument przeciwnika złożony z relacji `Direct` i argument zbudowany na `Inferred` są oznaczane osobno. Przeciwnik też musi wykazać każde ogniwo - skill to rejestruje, ale nie wolno mu zakładać, że przeciwnik tego nie zrobi.
4. **Symetria standardu.** Do linii obrony skill stosuje te same wymagania, które obrona stosuje wobec przeciwnika: każde `Inferred` obrony musi mieć źródło, każde `Missing` obrony musi być wykazane co do zakresu.
5. **Realny standard dowodowy.** Siła argumentu przeciwnika jest oceniana wobec standardu, który obowiązuje w danym postępowaniu (w procesie karnym - wątpliwości nieusuwalne rozstrzyga się na korzyść oskarżonego; w procesie cywilnym - ciężar dowodu i przewaga przekonania). Skill nie może ani zawyżyć, ani zaniżyć tego progu - kierunek do weryfikacji w kroku 11.
6. **Wynik służy obronie.** Każde zagrożenie kończy się odpowiedzią obrony i manewrem. Lista zagrożeń bez działań jest niekompletna.
7. **Podstawa prawna zawsze do weryfikacji.** Przepisy są podawane jako kierunek do sprawdzenia w aktualnym stanie prawnym. Skill nie tworzy sygnatur orzeczeń z pamięci; jeśli potrzebne jest orzecznictwo, pisze: „wymaga wyszukania orzecznictwa w zakresie: ...".

## 5. Klasyfikacja relacji - z perspektywy przeciwnika

W tym skillu każda relacja jest oceniana z dwóch stron: jako zasób przeciwnika i jako zasób obrony.

| Typ | Znaczenie | W rękach przeciwnika | W linii obrony |
|---|---|---|---|
| `Direct` | Relacja bezpośrednio potwierdzona źródłem | Fundament narracji; obrona musi ją wyjaśnić, nie zignorować | Najmocniejsze tezy obrony - ale sprawdzić, czy to samo źródło nie zawiera treści niekorzystnych |
| `Inferred` | Relacja wywnioskowana | Ogniwo do naprawy - przeciwnik szuka źródła, które zamieni je w `Direct` (krok 5) | Ogniwo do ataku - przeciwnik zażąda uzasadnienia (P7) |
| `Contradictory` | Relacje wzajemnie sprzeczne | Przeciwnik szuka wyjaśnienia sprzeczności na swoją korzyść (P5) | Sprzeczność w wypowiedziach klienta lub świadków obrony - cel P8 |
| `Missing` | Oczekiwana relacja nieznaleziona | Przeciwnik sprawdza, czy brak można uzupełnić (P4) albo czy brak jest w ogóle oczekiwany | Obrona oparta na braku jest krucha, jeśli zakres dowodu nie jest wykazany |
| `Unverified` | Relacja wymagająca potwierdzenia | Ryzyko dla obu stron; przeciwnik zweryfikuje to, co mu się opłaca | Teza obrony `Unverified` traktowana jest przez skill tak, jakby przeciwnik już ją obalił, dopóki nie zostanie potwierdzona |

**Reguła łańcucha:** siła argumentu przeciwnika jest równa sile najsłabszej relacji w jego łańcuchu - **po uwzględnieniu naprawy**, którą przeciwnik może przeprowadzić (krok 5). Dlatego skill liczy siłę dwukrotnie: „sprawa jak jest" i „sprawa po naprawie".

## 6. Wektory ataku (taksonomia)

Każdy zbudowany argument przeciwnika przypisuje się do jednego wektora głównego i ewentualnie wektorów pomocniczych.

| Kod | Wektor | Pytanie testowe | Typowy cel |
|---|---|---|---|
| P1 | Spójność narracji | Czy historia przeciwnika wyjaśnia więcej faktów `Direct`, prościej i z mniejszą liczbą założeń niż historia obrony? | całość `Hd` |
| P2 | Kumulacja poszlak | Czy fakty, z których każdy osobno jest neutralny, razem tworzą obraz, którego `Hd` nie wyjaśnia bez serii zbiegów okoliczności? | odwrócenia O2 z `evidence-reversal`, neutralizacje |
| P3 | Naprawa wnioskowania | Czy przeciwnik może znaleźć źródło `Direct` dla relacji, która dziś jest `Inferred`? | luki wykazane przez `mens-rea-attack` |
| P4 | Uzupełnienie braku | Czy przeciwnik może przeprowadzić czynność, która wypełni relację `Missing` (przesłuchanie, opinia, żądanie dokumentu, analiza nośnika)? | odwrócenia O4 obrony |
| P5 | Rozbrojenie sprzeczności | Czy istnieje wiarygodne wyjaśnienie sprzeczności, które nie szkodzi tezie przeciwnika (upływ czasu, różna perspektywa, nieistotny szczegół)? | `Contradictory`, na których obrona buduje |
| P6 | Atak na dowody obrony | Czy dowody obrony (świadkowie, dokumenty, opinie prywatne) mają słabości: interes, relacje z klientem, późne pojawienie się, brak oryginału? | dowody `TD1...TDn` |
| P7 | Atak na wnioskowanie obrony | Czy teza obrony wymaga kroku `Inferred`, którego obrona nie uzasadnia źródłem? | interpretacje z `evidence-reversal` i `argument-reversal` |
| P8 | Niespójność obrony | Czy klient lub świadkowie obrony zmieniali wersję, czy linia obrony zawiera tezy wzajemnie sprzeczne, czy obrona jednocześnie atakuje i wykorzystuje to samo źródło? | historia wyjaśnień, pisma, linia obrony jako całość |
| P9 | Kwalifikacja zapasowa | Czy nawet przy przyjęciu faktów obrony przeciwnik może utrzymać odpowiedzialność na innej podstawie (inna postać winy, forma zjawiskowa, łagodniejszy typ, inna podstawa roszczenia)? | kwalifikacja prawna |
| P10 | Optyka sądu | Czy sąd, w granicach swobodnej oceny dowodów, może odrzucić tezę obrony jako „przyjętą linię obrony" lub uznać argument obrony za nieistotny - i czy takie uzasadnienie przetrwa kontrolę instancyjną? | najważniejsze tezy obrony |
| P11 | Okoliczności obciążające | Czy materiał zawiera okoliczności zaostrzające odpowiedzialność, wymiar kary lub wysokość roszczenia, których przeciwnik jeszcze nie podniósł? | wymiar kary, szkoda, środki |

## 7. Procedura (algorytm)

Kroków nie wolno pomijać. Jeżeli krok jest niewykonalny, powód trafia do pola `weakness`.

### Krok 1. Rozpisanie własnej linii

- **Czynność:** rozpisz hipotezę obrony `Hd` na tezy atomowe `TD1...TDn`. Dla każdej tezy wskaż: dowody, na których się opiera, typ relacji, ewentualne kroki `Inferred` i warunki (np. „TD3 jest prawdziwa tylko, jeśli TD2 jest prawdziwa").
- **Wynik:** drzewo zależności linii obrony z oznaczeniem **tez nośnych** (takich, których upadek pociąga za sobą upadek `Hd` lub jej istotnej części).
- **Reguła:** teza bez wskazanego dowodu otrzymuje status `Unverified` i przechodzi do kroku 6 jako cel o najwyższym priorytecie.

### Krok 2. Zmiana roli - mapa celu przeciwnika

- **Czynność:** przyjmij rolę przeciwnika. Wypisz znamiona (proces karny) albo przesłanki (proces cywilny, administracyjny), które przeciwnik musi wykazać: `Z1...Zn` - strona przedmiotowa, strona podmiotowa, sprawstwo, skutek, związek przyczynowy, wysokość szkody itd.
- **Dla każdego znamienia** wskaż minimalny wymagany poziom wykazania i to, która teza obrony go atakuje.
- **Wynik:** macierz `Z × TD` - które znamię jest atakowane przez którą tezę obrony, a które **nie jest atakowane wcale** (to także wynik: obrona może przegapić znamię, które przeciwnik łatwo wykaże).
- **Reguła:** przeciwnikowi wystarczy wygrać tam, gdzie obrona nie walczy. Znamię nieatakowane z silnym materiałem przeciwnika trafia do raportu jako „przyjęte przez obronę" - prawnik musi świadomie to potwierdzić.

### Krok 3. Inwentaryzacja zasobów przeciwnika

- **Czynność:** zbierz cały materiał, którym przeciwnik dysponuje - nie tylko powołany. Podziel go na:
  - **powołany** - wykorzystany przez przeciwnika;
  - **zgromadzony, niepowołany** - w aktach, ale przeciwnik go nie użył (przeciwnik może to zrobić w każdej chwili);
  - **dostępny** - nie ma go w aktach, ale przeciwnik może go realnie pozyskać na obecnym etapie (ścieżka B).
- **Reguła:** zasób „dostępny" jest zapisywany wyłącznie jako opis czynności i jej oczekiwanego zakresu, z etykietą `ścieżka B - hipotetyczna`. Skill nie przypisuje mu treści.
- **Wynik:** rejestr zasobów `R1...Rn` z typem relacji, lokalizacją i statusem.

### Krok 4. Budowa najmocniejszej narracji przeciwnika

To jest rdzeń skilla.

- **Czynność:**
  1. Dla każdego znamienia `Z` wybierz **najlepszą ścieżkę dowodową** przeciwnika z zasobów `powołany` i `zgromadzony, niepowołany` (ścieżka A). Najlepsza = najkrótszy łańcuch z największym udziałem relacji `Direct`.
  2. Złóż z tych ścieżek jedną narrację `Hp*` - wersję zdarzeń przeciwnika, która **wyjaśnia wszystkie fakty `Direct`** w sprawie, także te, które obrona uważa za korzystne dla siebie.
  3. Dla każdego faktu `Direct`, który obrona wykorzystuje (np. odwrócenia z `evidence-reversal`), zapisz, jak `Hp*` go wchłania - czy przez wyjaśnienie, przez zakwestionowanie, czy przez uznanie za nieistotny.
  4. Policz założenia: ile kroków `Inferred` potrzebuje `Hp*`, a ile `Hd`. Narracja wymagająca mniej założeń przy wyjaśnieniu tej samej liczby faktów jest silniejsza (P1).
- **Wynik:** narracja `Hp*` w 5-10 zdaniach, każde zdanie z oznaczeniem typu relacji i źródła; tabela „fakty obrony wchłonięte przez `Hp*`".
- **Reguła antystrawmanowa:** jeżeli istnieją dwie interpretacje faktu korzystne dla przeciwnika, skill przyjmuje silniejszą. Jeżeli `Hp*` jest słabsza niż narracja faktycznie przedstawiona przez przeciwnika, skill popełnił błąd - wróć do kroku 4.1.

### Krok 5. Test naprawialności

Rzeczywiste zagrożenie to nie tylko to, co przeciwnik ma, ale to, co może zdobyć.

- **Czynność:** dla każdego słabego ogniwa `Hp*` (`Inferred`, `Missing`, `Unverified`, `Contradictory`) ustal:
  1. **Czynność naprawcza** - co przeciwnik musiałby zrobić (przesłuchać, zażądać, zlecić opinię, odczytać, skonfrontować);
  2. **Dostępność** - czy na tym etapie postępowania przeciwnik może to zrobić i czy grożą mu ograniczenia (prekluzja, zakaz dowodowy, upływ czasu, utrata nośnika, odmowa zeznań);
  3. **Przewidywany wynik** - czy wynik czynności jest przewidywalny na podstawie materiału (np. świadek już raz mówił na ten temat), czy nieznany;
  4. **Ryzyko dla przeciwnika** - czy naprawa może przynieść wynik korzystny dla obrony.
- **Wynik:** naprawialność `N` w skali 1-5:
  - 1 - luka nienaprawialna (dowód utracony, prekluzja, zakaz dowodowy, źródło nie istnieje);
  - 2 - naprawa teoretycznie możliwa, ale wynik nieprzewidywalny lub ryzykowny dla przeciwnika;
  - 3 - naprawa możliwa jedną czynnością o niepewnym wyniku;
  - 4 - naprawa możliwa jedną czynnością, wynik prawdopodobnie korzystny dla przeciwnika;
  - 5 - naprawa prosta i pewna (np. przeciwnik po prostu nie powołał dowodu, który już jest w aktach).
- **Reguła:** ogniwo z `N` ≥ 4 traktuje się w dalszych krokach jak `Direct` z adnotacją „po naprawie". Przewaga obrony oparta na takiej luce jest **pozorna** i musi zostać tak opisana w raporcie.
- **Reguła taktyczna:** jeżeli obrona swoim działaniem (wnioskiem, pytaniem, pismem) może podpowiedzieć przeciwnikowi naprawę, zapisz to jako ryzyko w polu `weakness` każdego ustalenia, które na tej luce się opiera.

### Krok 6. Atak na tezy obrony

- **Czynność:** dla każdej tezy `TD` (zaczynając od tez nośnych i `Unverified`) zbuduj najlepszy atak przeciwnika, sprawdzając kolejno wektory:
  - **P6** - słabości dowodów obrony: interes procesowy, relacja z klientem, moment pojawienia się dowodu, forma (kopia, wydruk, oświadczenie), zgodność z innymi dowodami;
  - **P7** - wnioskowanie obrony: każdy krok `Inferred` w tezie; czy przeciwnik może powiedzieć „to tylko interpretacja obrony" i czy ma rację;
  - **P8** - spójność: zestawienie z historią wyjaśnień klienta, pismami obrony, innymi tezami tej samej linii oraz z listą źródeł atakowanych przez `evidence-attack` (obrona nie może atakować źródła i jednocześnie na nim budować bez uzasadnienia częściowej wiarygodności);
  - **P5** - sprzeczności, na których buduje obrona: czy przeciwnik może je wyjaśnić w sposób neutralny.
- **Wynik:** dla każdej tezy - atak przeciwnika, wektor, ogniwo, w które uderza, i ocena, czy teza po ataku: `stoi` / `osłabiona` / `upada`.
- **Reguła:** jeżeli upada teza nośna, skill sprawdza w drzewie z kroku 1, które inne tezy upadają razem z nią, i opisuje efekt domina w raporcie.

### Krok 7. Kwalifikacja zapasowa i okoliczności obciążające

- **Czynność:** załóż, że obrona wygrywa spór o fakty w zakresie swoich najmocniejszych tez. Zapytaj:
  - **P9** - czy przy faktach przyjętych za obroną przeciwnik może utrzymać odpowiedzialność na innej podstawie: inna postać zamiaru lub nieumyślność (jeśli typ czynu ją przewiduje), inna forma zjawiskowa (np. pomocnictwo zamiast współsprawstwa), typ podstawowy lub uprzywilejowany, inny czyn zabroniony o zbliżonych znamionach, w sprawach cywilnych - inna podstawa roszczenia przy tym samym stanie faktycznym;
  - **P11** - czy materiał zawiera okoliczności obciążające, których przeciwnik nie podniósł, a sąd może wziąć pod uwagę z urzędu.
- **Wynik:** lista „miękkich lądowań" przeciwnika z oceną, czy linia obrony je przewiduje.
- **Reguła:** zbyt agresywna linia zaprzeczająca wszystkiemu może zamknąć obronie drogę do walki o łagodniejszą kwalifikację. Każde P9 wymaga odpowiedzi: czy obrona przygotowuje linię ewentualną i w jakiej kolejności ją przedstawi.

### Krok 8. Symulacja niekorzystnego uzasadnienia

- **Czynność:** napisz szkic (10-20 zdań) uzasadnienia rozstrzygnięcia niekorzystnego dla klienta - tak, jak napisałby je staranny sąd chcący, by wyrok przetrwał kontrolę instancyjną. Szkic musi:
  - opierać ustalenia na wskazanych dowodach (z kroku 4);
  - odnieść się do każdej tezy nośnej obrony i wyjaśnić, dlaczego sąd jej nie przyjął (z kroku 6);
  - nie zawierać oczywistych błędów, które obrona łatwo wykaże w apelacji.
- **Następnie** oznacz w szkicu każde zdanie jako:
  - `odporne` - obrona nie ma na nie dobrego zarzutu odwoławczego;
  - `kruche` - obrona ma realny zarzut (wskaż jaki);
  - `zależne` - odporność zależy od wyniku czynności, której jeszcze nie przeprowadzono.
- **Wynik:** szkic uzasadnienia z mapą odporności (wektor P10). Zdania `odporne` wskazują, gdzie obrona musi działać **teraz**, w pierwszej instancji - później będzie za późno.
- **Reguła:** szkic jest narzędziem roboczym, oznaczonym jako symulacja; nie wolno go przedstawiać jako prognozy wyroku.

### Krok 9. Kalibracja i odsiew

- **Czynność:** przejrzyj wszystkie argumenty przeciwnika z kroków 4-8 i odrzuć lub oznacz:
  - argumenty oparte wyłącznie na ścieżce B bez realnej dostępności (`N` ≤ 1) - odrzucić;
  - argumenty wymagające dowodów niedopuszczalnych lub czynności, których przeciwnik nie może przeprowadzić - odrzucić z adnotacją;
  - argumenty oparte na łańcuchu dwóch i więcej kroków `Inferred` bez możliwości naprawy - zachować z niską pewnością;
  - argumenty, które dublują się (ten sam atak na tę samą tezę różnymi słowami) - połączyć.
- **Reguła:** odsiew nie może usuwać argumentów tylko dlatego, że są niewygodne. Każde odrzucenie ma jednozdaniowe uzasadnienie w notatce roboczej.

### Krok 10. Ocena zagrożenia

Dla każdego argumentu przeciwnika:

- `I` - wpływ, 1-5 (5 - upadek tezy nośnej lub całej `Hd`; 3 - osłabienie istotnej tezy; 1 - wpływ marginalny);
- `L` - prawdopodobieństwo użycia, 1-5 (5 - przeciwnik już go użył lub materiał jest w powołanych dowodach; 3 - materiał w aktach, niepowołany; 1 - wymaga ścieżki B o niepewnym wyniku);
- `N` - naprawialność z kroku 5 (dla argumentów niewymagających naprawy przyjmij 5);
- `Rd` - gotowość obrony, 1-5 (5 - obrona ma gotową, udokumentowaną odpowiedź `Direct`; 3 - odpowiedź istnieje, ale opiera się na `Inferred`; 1 - brak odpowiedzi);
- `K` - współczynnik źródła argumentu przeciwnika: łańcuch `Direct` = 1,0; `Contradictory` rozstrzygalne na korzyść przeciwnika = 0,9; jeden krok `Inferred` z naprawą `N` ≥ 4 = 0,9; jeden krok `Inferred` bez naprawy = 0,7; `Missing` uzupełnialny = 0,6; `Unverified` = 0,5; dwa i więcej kroków `Inferred` = 0,3.

**Zagrożenie = I × L × (6 − Rd) × K × N / 5** (maks. 125).

Gotowość obrony `Rd` jest w formule odwrócona: argument, na który obrona ma gotową odpowiedź, jest mniej groźny niż argument słabszy, na który obrona nie ma nic.

| Zagrożenie | Kategoria | Postępowanie |
|---|---|---|
| ≥ 50 | Krytyczne | Wymaga zmiany lub uzupełnienia linii obrony; manewr wyprzedzający przed najbliższą czynnością |
| 25-49 | Istotne | Przygotowana odpowiedź w piśmie, przesłuchaniu lub głosie końcowym |
| 8-24 | Monitorowane | Odpowiedź w rezerwie; reagować, jeśli przeciwnik podniesie |
| < 8 | Pomijalne | Notatka robocza |

### Krok 11. Odpowiedź obrony i manewr

Dla każdego zagrożenia krytycznego i istotnego dobierz jedną z odpowiedzi:

| Odpowiedź | Kiedy | Przykładowy manewr |
|---|---|---|
| **Wzmocnienie** | Teza obrony słuszna, ale słabo udokumentowana (`Rd` niskie) | Wniosek dowodowy o dowód `Direct` potwierdzający tezę; dokument źródłowy zamiast oświadczenia |
| **Szczepionka** | Fakt niekorzystny `Direct` i tak wyjdzie | Obrona sama ujawnia i wyjaśnia fakt jako pierwsza (w wyjaśnieniach, piśmie, przesłuchaniu), zanim przeciwnik nada mu swoją interpretację |
| **Przebudowa** | Teza nośna upada w kroku 6 | Zmiana lub zawężenie tezy; zastąpienie tezy kategorycznej tezą „przeciwnik nie wykazał" |
| **Linia ewentualna** | Zagrożenie typu P9 | Przygotowanie wywodu na wypadek przyjęcia faktów przeciwnika - z ustaloną kolejnością w głosie końcowym |
| **Zamknięcie luki przed naprawą** | Obrona korzysta z luki, którą przeciwnik może naprawić (`N` ≥ 4) | Nie budować na niej osi obrony; jeśli już się na niej opiera - przygotować wariant na wypadek naprawy |
| **Milczenie taktyczne** | Atak możliwy, ale przeciwnik go nie widzi, a każda reakcja obrony by go podpowiedziała | Nie podnosić; przygotować odpowiedź w rezerwie; ponowna ocena po każdej czynności przeciwnika |
| **Rekomendacja strategiczna** | Zagrożenia krytyczne kumulują się i obrona nie ma na nie odpowiedzi | Informacja dla prawnika o ryzyku całościowym - do rozważenia z klientem (np. konsensualne zakończenie, ugoda) |

**Kierunki podstaw prawnych do weryfikacji (proces karny, w aktualnym stanie prawnym):** standard dowodowy i reguła rozstrzygania wątpliwości - art. 5 § 2 k.p.k.; swobodna ocena dowodów - art. 7 k.p.k.; podstawa wyroku z całokształtu - art. 410 k.p.k.; wnioski dowodowe i ich oddalenie - art. 167, 170 k.p.k.; zmiana kwalifikacji i uprzedzenie o niej - art. 399 k.p.k.; zakres uzasadnienia - art. 424 k.p.k.; względne przyczyny odwoławcze - art. 438 k.p.k.; formy zjawiskowe i postacie winy - art. 9, 18 k.k.; wymiar kary - art. 53 k.k.; konsensualne zakończenie - art. 335, 387 k.p.k. W sprawach karnoskarbowych - odpowiednie przepisy k.k.s.; w cywilnych - m.in. art. 6 k.c., art. 232, 233 k.p.c. Wszystko **do weryfikacji**.

**Reguła czasu:**

| Sytuacja | Rekomendacja |
|---|---|
| Szczepionka wymaga ujawnienia faktu niekorzystnego | Ujawniać tylko wtedy, gdy `L` ≥ 4 (fakt i tak wyjdzie) - inaczej obrona sama dostarcza przeciwnikowi materiału |
| Zagrożenie zależy od czynności, którą przeciwnik może przeprowadzić | Nie składać wniosków ani nie zadawać pytań, które tę czynność podpowiedzą, chyba że wynik czynności jest dla obrony przewidywalnie korzystny |
| Zdanie uzasadnienia z kroku 8 jest `odporne` | Działać w pierwszej instancji - zarzut apelacyjny nie zastąpi dowodu, którego nie przeprowadzono |
| Linia ewentualna (P9) przy linii zaprzeczającej | Ustalić kolejność i sposób przedstawienia z prawnikiem i klientem, aby linia ewentualna nie została odczytana jako przyznanie |

### Krok 12. Bramka jakości

Wynik nie zostaje wydany, dopóki każda odpowiedź nie brzmi „tak":

- [ ] Linia obrony jest rozpisana na tezy z oznaczeniem tez nośnych.
- [ ] Mapa znamion wskazuje także znamiona, których obrona nie atakuje.
- [ ] Narracja `Hp*` jest co najmniej tak silna jak narracja faktycznie przedstawiona przez przeciwnika i wyjaśnia fakty `Direct` wykorzystywane przez obronę.
- [ ] Każdy argument przeciwnika ma źródło; ścieżka B jest oznaczona jako hipotetyczna i nie ma przypisanej treści.
- [ ] Dla każdej luki przeciwnika przeprowadzono test naprawialności; przewagi pozorne są opisane.
- [ ] Do tez obrony zastosowano ten sam standard co do tez przeciwnika (`Inferred` i `Missing` obrony oznaczone).
- [ ] Sprawdzono spójność z `evidence-attack` i historią wypowiedzi klienta.
- [ ] Szkic uzasadnienia ma mapę odporności i jest oznaczony jako symulacja.
- [ ] Każde zagrożenie krytyczne i istotne ma odpowiedź obrony, manewr i regułę czasu.
- [ ] Podstawy prawne oznaczono jako do weryfikacji; brak wymyślonych sygnatur.

## 8. Kontrakt wyjściowy

Jedno ustalenie = jeden argument przeciwnika wobec jednej tezy obrony lub jednego znamienia. Ustalenia sortowane malejąco według zagrożenia.

### 8.1. Pola obowiązkowe

W tym skillu `thesis` to argument przeciwnika, a obrona jest stroną broniącą się. Znaczenie pól wspólnego kontraktu jest dostosowane w następujący sposób:

| Pole | Wymaganie w tym skillu |
|---|---|
| `maneuver` | `devils-advocate/<kod wektora>`, np. `devils-advocate/P3-naprawa-wnioskowania` |
| `target` | Teza obrony (`TD`) lub znamię (`Z`), w które argument uderza, z oznaczeniem, czy jest nośna |
| `thesis` | Argument przeciwnika w najmocniejszej uczciwej wersji - jedno lub dwa zdania |
| `evidence_for` | Dowody wspierające argument przeciwnika - każdy z typem relacji i statusem (powołany / niepowołany / ścieżka B) |
| `evidence_against` | Dowody obrony, które argument przeciwnika osłabiają - każdy z typem relacji |
| `sources` | Dokumenty, lokalizacje, cytaty dosłowne |
| `inferences` | Każdy krok `Inferred` w argumencie przeciwnika i w odpowiedzi obrony - oddzielnie, ze wskazaniem, z czego wyprowadzony |
| `counterattack` | Replika przeciwnika na odpowiedź obrony (drugi ruch) - czy przeciwnik ma czym odpowiedzieć na manewr obrony |
| `weakness` | Słabość własnej linii odsłonięta przez argument: które ogniwo pęka, efekt domina, ryzyko podpowiedzenia przeciwnikowi naprawy |
| `legal_basis` | Kierunek podstawy prawnej z adnotacją „do weryfikacji" |
| `action` | Odpowiedź obrony (rodzaj z kroku 11), konkretna czynność, moment i forma |
| `confidence` | `wysoka` / `średnia` / `niska` - pewność, że argument przeciwnika jest realny i trafnie oceniony, według pkt 8.3 |

### 8.2. Pola dodatkowe tego skilla

| Pole | Opis |
|---|---|
| `attack_vector` | Kod wektora P1-P11 (główny i pomocnicze) |
| `opponent_path` | `A` (materiał istniejący) / `B` (materiał możliwy do pozyskania - hipotetyczny) |
| `repairability` | Ogniwo, czynność naprawcza, dostępność, `N` i uzasadnienie |
| `defense_thesis_status` | `stoi` / `osłabiona` / `upada` - po ataku; z listą tez zależnych (efekt domina) |
| `judgment_simulation` | Zdanie szkicu uzasadnienia z kroku 8, którego dotyczy ustalenie, i ocena: `odporne` / `kruche` / `zależne` |
| `defense_response` | Rodzaj odpowiedzi: wzmocnienie / szczepionka / przebudowa / linia ewentualna / zamknięcie luki / milczenie taktyczne / rekomendacja strategiczna |
| `scores` | `I`, `L`, `N`, `Rd`, `K`, zagrożenie, kategoria |
| `handoff` | Skill, do którego warto przekazać ustalenie, lub `brak` |

### 8.3. Poziom pewności

| Poziom | Warunek |
|---|---|
| `wysoka` | Argument przeciwnika zbudowany z relacji `Direct` w materiale powołanym lub zgromadzonym; ogniwa słabe mają `N` ≥ 4; ocena `I` oparta na drzewie zależności z kroku 1 |
| `średnia` | Argument zawiera jeden krok `Inferred` lub opiera się na materiale zgromadzonym, ale niepowołanym; albo naprawa ma `N` = 3 |
| `niska` | Argument wymaga ścieżki B, łańcucha wielostopniowego `Inferred` lub opiera się na `Unverified` |

### 8.4. Szablon (JSON)

```json
{
  "maneuver": "devils-advocate/P3-naprawa-wnioskowania",
  "target": {
    "defense_thesis": "TD2: A nie wiedział o celu transakcji",
    "element": "Z2: strona podmiotowa - świadomość",
    "load_bearing": true
  },
  "thesis": "",
  "evidence_for": [
    { "source": "", "location": "", "quote": "", "relation_type": "Direct", "status": "zgromadzony, niepowołany" }
  ],
  "evidence_against": [
    { "source": "", "location": "", "quote": "", "relation_type": "Direct" }
  ],
  "sources": [
    { "document": "", "location": "", "quote": "" }
  ],
  "inferences": [
    { "statement": "", "relation_type": "Inferred", "derived_from": [""], "side": "przeciwnik" }
  ],
  "counterattack": "",
  "weakness": "",
  "legal_basis": [
    { "provision": "", "status": "do weryfikacji" }
  ],
  "action": { "response_type": "", "step": "", "timing": "", "form": "" },
  "confidence": "średnia",
  "attack_vector": { "primary": "P3", "secondary": ["P2"] },
  "opponent_path": "A",
  "repairability": { "link": "", "repair_step": "", "available": true, "N": 0, "rationale": "" },
  "defense_thesis_status": { "status": "osłabiona", "dependent_theses": [""] },
  "judgment_simulation": { "sentence": "", "rating": "odporne" },
  "defense_response": "",
  "scores": { "I": 0, "L": 0, "N": 0, "Rd": 0, "K": 0, "threat": 0, "category": "" },
  "handoff": "brak"
}
```

### 8.5. Raport dla prawnika

Po liście ustaleń skill wydaje krótki raport:

1. **Najmocniejsza wersja sprawy przeciwnika** - narracja `Hp*` w 5-10 zdaniach z oznaczeniem typów relacji; porównanie z narracją faktycznie przedstawioną (czym `Hp*` jest silniejsza).
2. **Mapa znamion** - tabela `Z × TD` ze wskazaniem znamion nieatakowanych przez obronę.
3. **Przewagi pozorne** - luki przeciwnika, na których obrona buduje, a które przeciwnik może łatwo naprawić (`N` ≥ 4).
4. **Tezy obrony po teście** - tabela: teza, nośna tak/nie, status po ataku (`stoi` / `osłabiona` / `upada`), efekt domina.
5. **Zagrożenia krytyczne i istotne** - po jednym akapicie: argument przeciwnika, źródła, odpowiedź obrony, manewr, moment.
6. **Szkic niekorzystnego uzasadnienia** - z mapą odporności, wyraźnie oznaczony jako symulacja.
7. **Miękkie lądowania przeciwnika (P9)** i okoliczności obciążające (P11) - z oceną gotowości linii ewentualnej.
8. **Ocena ryzyka całościowego** - jedno-trzy zdania, bez prognozy wyniku w procentach; czy linia obrony wymaga przebudowy.
9. **Przekazania** - co trafia do `evidence-attack`, `evidence-reversal`, `argument-reversal`, `mens-rea-attack`, `missing-evidence`.

## 9. Przykład (ilustracyjny, dane fikcyjne)

Kontynuacja przykładu ze skilla `evidence-reversal`.

**Linia obrony `Hd`:** A był na spotkaniu z B (12.03) w sprawie remontu i nie wiedział o transakcji przeprowadzonej przez D (14.03).

**Tezy obrony (krok 1):**
- `TD1` - A wyszedł ze spotkania przed rozmową o pieniądzach (`E3.P7`, `Direct`) - **nośna**.
- `TD2` - A nie wiedział o celu transakcji (`Inferred` z `TD1`, `TD3`) - **nośna**.
- `TD3` - A nie miał kontaktu z D (billing `E7`, `Missing` o wykazanym zakresie).
- `TD4` - przeszukanie u A nic nie wykazało (`E9`, `Direct`).

**Krok 2 - mapa znamion:** przeciwnik musi wykazać m.in. `Z1` - udział A w transakcji (czynność wykonawcza lub pomocnicza) i `Z2` - świadomość A. Obrona atakuje `Z2` (`TD1`, `TD2`), ale **nie atakuje bezpośrednio `Z1`** w zakresie ewentualnej roli pomocniczej - to odnotowane do kroku 7.

**Krok 3 - zasoby przeciwnika:**
- `E7` billing (zgromadzony, niepowołany) - poza brakiem kontaktu A-D zawiera 3 połączenia A-B w dniu 13.03 (`Direct`).
- `E12` wyciąg z rachunku A (zgromadzony, niepowołany) - przelew od B do A 15.03, tytuł: „remont" (`Direct`).
- Świadek B - dotąd nieprzesłuchany (ścieżka B, hipotetyczna).

**Krok 4 - narracja `Hp*`:** A uczestniczył w spotkaniu (`E3.P2`, `Direct`). Nawet jeśli wyszedł przed rozmową o pieniądzach (`E3.P7` - wchłonięte, nie kwestionowane), dzień po spotkaniu trzykrotnie rozmawiał z B (`E7`, `Direct`), a dzień po transakcji otrzymał od B przelew (`E12`, `Direct`). Brak kontaktu A-D (`TD3`) jest zgodny z rolą A jako osoby kontaktującej się wyłącznie z B. Wiedza A o transakcji przekazana telefonicznie przez B 13.03 (`Inferred`). `Hp*` wyjaśnia wszystkie fakty `Direct`, na których opiera się obrona, i wymaga jednego kroku `Inferred`; `Hd` wymaga wyjaśnienia trzech rozmów i przelewu jako zbiegu okoliczności.

**Krok 5 - naprawialność:** ogniwo „B przekazał A informację 13.03" (`Inferred`). Czynność naprawcza: przesłuchanie B. Dostępność: tak. Przewidywany wynik: nieznany - B może obciążyć A, ale może też zeznać, że rozmowy dotyczyły remontu. `N` = 3.

**Krok 6 - atak na tezy obrony:**
- `TD1` - P6: jedyny świadek (C) podaje moment wyjścia A słowami „chyba przed" (`E3.P7` w pełnym brzmieniu). Teza `osłabiona`.
- `TD2` - P7 + P2: wywnioskowana z `TD1` i `TD3`; obie nie wykluczają przekazania wiedzy po spotkaniu. Teza `osłabiona`; efekt domina: upadek `TD2` przekreśla linię co do `Z2`.
- `TD3` - P5: brak kontaktu A-D jest zgodny z `Hp*` (rola przez pośrednika). Teza `stoi` jako fakt, ale traci znaczenie dowodowe.

**Krok 7 - P9:** przy przyjęciu, że A nie znał celu transakcji, ale przyjął przelew - przeciwnik może rozważać kwalifikację opartą na zamiarze ewentualnym lub inną formę zjawiskową (kierunek do weryfikacji). Linia obrony nie zawiera wariantu ewentualnego.

**Krok 8 - szkic uzasadnienia (fragment):** „Sąd nie dał wiary wyjaśnieniom A co do braku wiedzy o transakcji. Nawet przyjmując, że oskarżony opuścił spotkanie przed rozmową o środkach finansowych, nie wyjaśnił, czego dotyczyły trzy rozmowy z B w dniu następnym ani dlaczego przelew od B nastąpił dzień po transakcji." - ocena: `odporne`, dopóki obrona nie przedstawi dokumentacji remontu.

**Krok 10 - ocena głównego argumentu (rozmowy A-B + przelew → wiedza A):** `I` = 5 (uderza w `TD2`, nośną), `L` = 4 (materiał w aktach, niepowołany - przeciwnik lub sąd może go zauważyć w każdej chwili), `Rd` = 2 (obrona ma tylko twierdzenie, że chodziło o remont - `Unverified`), `K` = 0,7 (jeden krok `Inferred` bez pewnej naprawy), `N` = 5 (argument nie wymaga naprawy, żeby był groźny; naprawa przez B tylko go wzmacnia) → 5 × 4 × 4 × 0,7 × 5 / 5 = **56 - Krytyczne**.

**Ustalenie (skrót):**
- `thesis`: Wiedza A o transakcji nie musi pochodzić ze spotkania - trzy rozmowy z B dzień po spotkaniu i przelew od B dzień po transakcji tworzą łańcuch poszlak, którego linia obrony nie wyjaśnia.
- `weakness`: oś obrony (`TD1`) odpowiada tylko na wersję „wiedza ze spotkania"; nie ma odpowiedzi na wersję „wiedza po spotkaniu". Tytuł przelewu „remont" jest jedynym wsparciem i pochodzi od B.
- `action`: **wzmocnienie + szczepionka** - przed złożeniem wyjaśnień lub przed rozprawą zebrać dokumentację remontu (umowa, faktury, zdjęcia, korespondencja z wykonawcami) jako dowód `Direct` tytułu przelewu; w wyjaśnieniach A samodzielnie omówić rozmowy z B i przelew, zanim zrobi to przeciwnik (`L` = 4 - fakt i tak wyjdzie). **Nie** składać wniosku o przesłuchanie B, dopóki obrona nie zna jego przewidywanej relacji (ryzyko naprawy ogniwa przez przeciwnika).
- `counterattack`: przeciwnik może wskazać, że dokumentacja remontu nie wyklucza równoległego przekazania informacji o transakcji, i zażądać przesłuchania B.
- `handoff`: `missing-evidence` (dokumentacja remontu), `mens-rea-attack` (ponowna ocena `Z2` po uwzględnieniu `E7` i `E12`).
- `confidence`: wysoka (argument zbudowany z relacji `Direct` z materiału w aktach).

## 10. Błędy zakazane

- Budowanie argumentu przeciwnika słabszego niż ten, który przeciwnik faktycznie przedstawił (strawman).
- Wymyślanie dowodów, treści zeznań lub dokumentów przeciwnika; przypisywanie treści dowodom ze ścieżki B.
- Traktowanie luki w sprawie przeciwnika jako trwałej przewagi bez testu naprawialności.
- Stosowanie do tez obrony łagodniejszego standardu niż do tez przeciwnika (niezaznaczanie `Inferred` i `Unverified` obrony).
- Pominięcie znamion, których obrona nie atakuje.
- Przedstawianie szkicu niekorzystnego uzasadnienia jako prognozy wyniku sprawy albo podawanie procentowych szans.
- Lista zagrożeń bez odpowiedzi obrony, manewru i reguły czasu.
- Rekomendowanie manewru, który podpowiada przeciwnikowi naprawę luki, bez wskazania tego ryzyka w polu `weakness`.
- Podawanie przepisów jako pewnych i tworzenie sygnatur orzeczeń z pamięci.

## 11. Współpraca z innymi skillami

| Skill | Co przekazuje devils-advocate | Co otrzymuje |
|---|---|---|
| `evidence-attack` | Dowody przeciwnika, które `Hp*` wykorzystuje najmocniej - priorytety ataku | Listę źródeł atakowanych - do testu spójności (P8) |
| `evidence-reversal` | Odwrócenia, które `Hp*` wchłania lub neutralizuje; przewagi pozorne | Ustalenia krytyczne i istotne - obowiązkowe cele testu |
| `argument-reversal` | Najmocniejszą narrację `Hp*` jako cel odwrócenia | Odwrócenia na poziomie twierdzeń - do testu w kroku 6 |
| `mens-rea-attack` | Ogniwa strony podmiotowej, które przeciwnik może naprawić | Ocenę udokumentowania wiedzy i zamiaru |
| `missing-evidence` | Dowody, których obrona potrzebuje do wzmocnienia tez (`Rd` niskie) | Listę braków i sposobów ich uzupełnienia |
| `contradiction-hunt` | Sprzeczności w linii obrony i wypowiedziach klienta (P8) | Sprzeczności w materiale - do testu P5 |
| `source-reliability` | Dowody obrony do oceny wiarygodności (P6) | Ocenę źródeł obu stron |
| Skille piszące (wyjaśnienia, głos końcowy, apelacja) | Zagrożenia krytyczne i istotne z odpowiedzią obrony i regułą czasu; szczepionki do wplecenia w tekst | Tekst procesowy |

<!-- lexai-skill: wersja=1.0.0; kontrakt=lex-skill-contract-v1 -->
