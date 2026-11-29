'use strict';
/* =========================================================
   WYKŁAD 1 — ROZBIÓR LINIJKA PO LINIJCE
   Wprowadzenie do szeregów czasowych i stacjonarność
   ========================================================= */
Rebuild('w1', [
  /* ===================== 1. CO TO JEST ANALIZA SZEREGÓW ===================== */
  { id: 'l1', title: '1. Czym jest analiza szeregów i szereg czasowy', steps: [
    LN('Motto wykładu: po co analizujemy szeregi?', 'Wykład 1 · s. 2 (cytat wstępny, za Nielsenem [1])', {
      lec: r`Analiza szeregów czasowych to próba <b>podsumowania</b> i <b>uzyskania parametrów statystycznych</b> z szeregu punktów ułożonych <b>w porządku chronologicznym</b>. Robimy ją, by <b>zrozumieć zachowania z przeszłości</b> i <b>prognozować przyszłość</b>.`,
      sym: [
        [r`„podsumowanie”`, r`opis danych kilkoma liczbami: średnia, wariancja, siła zależności między kolejnymi wartościami (to będzie ACF)`],
        [r`„parametry statystyczne”`, r`liczby opisujące <i>mechanizm</i>, który wygenerował dane, np. $\mu$, $\sigma^2$, $\phi$, $\theta$ w modelach AR/MA`],
        [r`„porządek chronologiczny”`, r`kolejność obserwacji jest częścią informacji — nie wolno ich przetasować`]
      ],
      human: r`<p>Mamy liczby zapisane jedna po drugiej w czasie. Chcemy: (1) zrozumieć, jaka „maszyna” je produkuje, (2) użyć tej wiedzy, by powiedzieć coś o kolejnych liczbach, których jeszcze nie ma.</p>`,
      why: r`<p>Każde z tych dwóch celów wymaga <b>modelu</b>. Zrozumienie przeszłości = oszacowanie parametrów modelu. Prognoza = przedłużenie modelu w przyszłość. Cały kurs uczy budować takie modele.</p>`,
      props: [
        r`<b>Kolejność jest istotna.</b> W zwykłej statystyce (próba iid) przetasowanie danych nic nie zmienia. Tu zniszczyłoby całą informację o zależności „dziś–jutro”.`,
        r`Dwa cele są powiązane: dobrze zrozumiany mechanizm daje dobrą prognozę.`
      ],
      ex: r`<p>Temperatura z kolejnych dni: 12, 13, 15, 14, 16… „Podsumowanie”: średnio 14°, wahania ±2°, dzień do dnia bardzo podobne. „Parametr”: np. współczynnik $\phi\approx0.8$ mówiący, że jutro ≈ 0.8·(dziś − średnia) + średnia + losowość. „Prognoza”: jutro ok. 15–16°.</p>`,
      pit: r`<p>Mylenie „analizy szeregu” z samym rysowaniem wykresu. Wykres to dopiero etap 1 — analiza kończy się modelem i prognozą z oceną niepewności.</p>`,
      check: { q: r`Co odróżnia dane szeregu czasowego od zwykłej próby iid?`, o: ['Kolejność obserwacji niesie informację i nie wolno jej zmieniać', 'Szereg ma więcej obserwacji', 'Szereg zawsze ma rozkład normalny', 'Szereg nie ma średniej'], a: 0, why: r`W próbie iid kolejność jest bez znaczenia. W szeregu kolejne wartości są zależne, więc kolejność jest kluczowa.` }
    }),
    LN('Wprowadzenie: badanie punktów uporządkowanych w czasie', 'Wykład 1 · rozdz. 1, s. 2', {
      lec: r`Analiza szeregów czasowych polega na badaniu punktów pomiarowych uporządkowanych w czasie, w celu zrozumienia <b>mechanizmów generujących dane</b> w przeszłości oraz <b>prognozowania ich przyszłych wartości</b>.`,
      sym: [[r`„punkty pomiarowe”`, r`pojedyncze obserwacje $x_1,x_2,\dots,x_n$`], [r`„mechanizm generujący”`, r`model probabilistyczny (proces stochastyczny), który — jak zakładamy — „wyprodukował” dane`]],
      human: r`<p>To zdanie wprowadza kluczowe słowo: <b>mechanizm generujący dane</b>. Zakładamy, że za liczbami stoi jakaś reguła z dodatkiem losowości. Nie widzimy jej bezpośrednio — widzimy tylko jej „produkty”.</p>`,
      why: r`<p>To ustawia całe myślenie: dane ≠ model. Dane to jedno losowanie z modelu. Dlatego za chwilę pojawi się formalna definicja: szereg czasowy = proces stochastyczny.</p>`,
      props: [r`Mechanizm ma część <b>deterministyczną</b> (trend, sezon — przewidywalne) i <b>losową</b> (szum).`, r`Prognoza zawsze jest niepewna — bo część losowa jest nieprzewidywalna.`],
      ex: r`<p>Sprzedaż lodów: mechanizm = „więcej latem, mniej zimą (sezon) + rosnący trend + losowe wahania pogody”. Obserwujemy tylko liczby sprzedaży.</p>`,
      check: { q: r`„Mechanizm generujący dane” to w języku matematyki:`, o: ['proces stochastyczny (model)', 'zbiór obserwacji', 'wykres', 'średnia z próby'], a: 0, why: r`Mechanizm = model probabilistyczny, z którego dane są jedną realizacją.` }
    }),
    LN('Definicja 1.1 (nieformalna) — szereg czasowy', 'Wykład 1 · Definicja 1.1, s. 2', {
      gl: ['Szereg czasowy'],
      lec: r`<b>Szeregiem czasowym</b> nazywamy zbiór obserwacji $x_t$ pewnej cechy statystycznej indeksowanych czasem $t\in T$.`,
      sym: [
        [r`$x_t$`, r`wartość obserwacji w chwili $t$ (mała litera = konkretna, zaobserwowana liczba)`],
        [r`$t$`, r`indeks czasu: numer miesiąca, dnia, godziny…`],
        [r`$T$`, r`zbiór wszystkich chwil, w których mamy (lub moglibyśmy mieć) obserwację`],
        [r`„cecha statystyczna”`, r`to, co mierzymy: sprzedaż, temperatura, kurs…`]
      ],
      human: r`<p>Szereg czasowy to po prostu <b>lista pomiarów, z których każdy ma przypisaną chwilę</b>. Np. $x_1=120$ (styczeń), $x_2=95$ (luty), …</p>`,
      why: r`<p>Indeksowanie czasem pozwala mówić o „poprzedniej” i „następnej” wartości: $x_{t-1}$, $x_{t+1}$. Cała teoria będzie badać relacje między $x_t$ a $x_{t-h}$ — wartościami odległymi o $h$ kroków.</p>`,
      props: [r`Nieformalna, bo nie mówi nic o losowości — traktuje dane jak zwykłe liczby.`, r`Za chwilę wykład poda wersję formalną (proces stochastyczny).`],
      ex: r`<p>$T=\{1,\dots,12\}$, $x_t$ = liczba pasażerów w miesiącu $t$ roku 2025.</p>`,
      check: { q: r`W zapisie $x_t$ litera $t$ oznacza:`, o: ['indeks czasu (chwilę obserwacji)', 'wartość obserwacji', 'liczbę obserwacji', 'trend'], a: 0, why: r`$t$ to „kiedy”, $x_t$ to „ile”.` }
    }),
    LN('Szeregi ciągłe i dyskretne', 'Wykład 1 · s. 2', {
      gl: ['Szereg dyskretny / ciągły'],
      lec: r`Wyróżniamy szeregi czasowe <b>ciągłe</b>, czyli takie, że $T=(a,b)\subseteq\mathbb R$, oraz <b>dyskretne</b>, czyli takie, dla których $T$ jest zbiorem <b>przeliczalnym</b>.`,
      sym: [
        [r`$(a,b)\subseteq\mathbb R$`, r`przedział liczb rzeczywistych — każda chwila między $a$ a $b$ (nieskończenie wiele, „gęsto”)`],
        [r`„przeliczalny”`, r`zbiór, którego elementy da się ponumerować 1, 2, 3, … (skończony lub jak $\mathbb N$, $\mathbb Z$)`],
        [r`$\mathbb Z$`, r`liczby całkowite $\dots,-1,0,1,2,\dots$ — typowy $T$ w teorii`]
      ],
      human: r`<p><b>Ciągły:</b> pomiar „w każdej chwili” (sejsmograf, EKG). <b>Dyskretny:</b> pomiary co jakiś krok (co dzień, co miesiąc). W praktyce i na tym wykładzie — prawie zawsze <b>dyskretny</b>, z równymi odstępami.</p>`,
      why: r`<p>W dyskretnym czasie mówimy o „kroku”: $X_{t-1}$ to poprzednia wartość. To pozwala definiować operatory przesunięcia $B$, różnicowanie $\nabla$, modele AR/MA — wszystko oparte na „o jeden krok wstecz”. W czasie ciągłym potrzebne byłyby równania różniczkowe stochastyczne.</p>`,
      props: [r`Dla dyskretnych zwykle $T=\{1,\dots,n\}$ (dane) lub $T=\mathbb Z$ (teoria — wygodnie mieć nieskończoną przeszłość i przyszłość, np. w $\sum_{j=0}^\infty\psi_je_{t-j}$).`, r`Równe odstępy są ważne: „opóźnienie $h$” musi znaczyć ten sam odstęp czasu w całym szeregu.`],
      ex: r`<p>Ciągły: temperatura rejestrowana analogowo. Dyskretny: średnia dobowa temperatura (jedna liczba na dzień).</p>`,
      pit: r`<p>Dane „co tydzień, ale z dziurami” to nadal szereg dyskretny, ale z brakami — metody z wykładu zakładają kompletne, równo rozmieszczone dane.</p>`,
      check: { q: r`Dzienne kursy walut to szereg:`, o: ['dyskretny', 'ciągły', 'ani jeden, ani drugi', 'zawsze stacjonarny'], a: 0, why: r`Zbiór dni jest przeliczalny.` }
    }),
    LN('Definicja formalna: szereg = proces stochastyczny w L²', 'Wykład 1 · s. 2', {
      gl: ['Proces stochastyczny', 'Przestrzeń L²'],
      lec: r`Formalnie szereg czasowy $\{X_t\}_{t\in T}$ jest <b>procesem stochastycznym</b>, w którym dla każdego $t\in T$: $X_t\in L^2(\Omega,\mathcal F,P)$ jest indeksowane czasem.`,
      sym: [
        [r`$\Omega$`, r`zbiór wszystkich możliwych „scenariuszy świata” $\omega$ (wyników losowania)`],
        [r`$\mathcal F$`, r`σ-ciało: rodzina zdarzeń (podzbiorów $\Omega$), którym umiemy przypisać prawdopodobieństwo`],
        [r`$P$`, r`miara prawdopodobieństwa: $P(A)\in[0,1]$ dla $A\in\mathcal F$, $P(\Omega)=1$`],
        [r`$(\Omega,\mathcal F,P)$`, r`przestrzeń probabilistyczna — „scena”, na której dzieje się cała losowość`],
        [r`$X_t$`, r`zmienna losowa = funkcja $X_t:\Omega\to\mathbb R$; dla każdego scenariusza $\omega$ daje liczbę $X_t(\omega)$`],
        [r`$\{X_t\}_{t\in T}$`, r`rodzina zmiennych losowych, po jednej na każdą chwilę — <b>proces stochastyczny</b>`],
        [r`$L^2(\Omega,\mathcal F,P)$`, r`zbiór zmiennych losowych z <b>skończonym drugim momentem</b>: $E[X^2]\lt\infty$`]
      ],
      human: r`<p>W każdej chwili $t$ nie mamy jednej liczby, tylko <b>zmienną losową</b> — „liczbę, która mogła wyjść różnie”. Wszystkie te zmienne żyją na wspólnej przestrzeni $\Omega$: wybór jednego $\omega$ ustala wartości we <b>wszystkich</b> chwilach naraz (cały przebieg historii).</p>`,
      why: r`<p><b>Po co wspólna $\Omega$?</b> Żeby mówić o zależności między chwilami: $\mathrm{Cov}(X_s,X_t)$, łączne rozkłady $(X_1,\dots,X_n)$. Gdyby każda $X_t$ była na osobnej przestrzeni, pytanie „jak $X_t$ zależy od $X_{t-1}$” nie miałoby sensu.</p>
        <p><b>Po co $L^2$?</b> Cała dalsza teoria (stacjonarność słaba, ACVF, ACF, modele liniowe) opiera się na <b>wariancjach i kowariancjach</b>. Istnieją one tylko gdy $E[X_t^2]\lt\infty$:</p>
        <ul><li>$E|X_t|\le\sqrt{E X_t^2}\lt\infty$ — średnia istnieje (nierówność Cauchy’ego–Schwarza z $V=1$);</li>
        <li>$E|X_sX_t|\le\sqrt{E X_s^2}\sqrt{E X_t^2}\lt\infty$ — kowariancja istnieje.</li></ul>`,
      props: [
        r`$L^2$ jest przestrzenią liniową: suma i wielokrotność zmiennych z $L^2$ jest w $L^2$ (bo $(a+b)^2\le2a^2+2b^2$). Dlatego kombinacje liniowe $\sum a_iX_i$ — podstawa modeli — mają sens.`,
        r`W $L^2$ jest „iloczyn skalarny” $\langle X,Y\rangle=E[XY]$ i „długość” $\|X\|=\sqrt{E X^2}$. Kowariancja to iloczyn skalarny odchyleń od średnich — stąd geometryczne intuicje (kąty = korelacje, rzut = predyktor liniowy).`,
        r`Zbieżność w $L^2$ (średniokwadratowa) pozwala nadać sens nieskończonym sumom $\sum\psi_je_{t-j}$ (Kraina 0, lekcja 6).`
      ],
      ex: r`<p>Rzut monetą co minutę: $\Omega$ = wszystkie nieskończone ciągi O/R; $X_t(\omega)=1$ gdy w minucie $t$ wypadł orzeł, inaczej 0. $E X_t^2=\frac12\lt\infty$ ✓. Proces $\{X_t\}$: dla każdego $\omega$ dostajemy cały ciąg zer i jedynek.</p>`,
      pit: r`<p>Nie każdy szum ma skończoną wariancję. Przykład: rzucasz monetą do pierwszego orła; po $k$ rzutach $u=2^k$. Wtedy $Eu^2=\sum_k4^k\cdot\frac1{2^k}=2+4+8+\dots=\infty$. Taki proces <b>nie</b> leży w $L^2$, więc ACF nie ma dla niego sensu teoretycznego.</p>`,
      check: { q: r`Dlaczego wymagamy, by wszystkie $X_t$ były na <b>tej samej</b> przestrzeni $(\Omega,\mathcal F,P)$?`, o: ['Żeby mieć sens łączne rozkłady i kowariancje różnych chwil', 'Żeby wszystkie $X_t$ miały ten sam rozkład', 'Żeby $X_t$ były niezależne', 'Żeby czas był dyskretny'], a: 0, why: r`Wspólna przestrzeń = wspólny „scenariusz” dla wszystkich chwil, więc można pytać o zależności między nimi. Nie wymusza ona tego samego rozkładu ani niezależności.` }
    }),
    LN('Zastosowania szeregów czasowych', 'Wykład 1 · s. 2', {
      lec: r`Dziedziny: medycyna, meteorologia, ekonomia, astronomia, socjologia. Typowe analizy: prognozowanie popytu/sprzedaży produktu w kolejnych okresach; prognozowanie wskaźników makroekonomicznych (inflacja, PKB…); prognozowanie cen akcji, kursów walut; analiza zmian demograficznych, socjologicznych, klimatycznych; prognozowanie pogody.`,
      human: r`<p>Wszędzie, gdzie coś mierzymy regularnie i chcemy wiedzieć, co będzie dalej.</p>`,
      why: r`<p>Każdy przykład ma inne „składowe”: sprzedaż — silny sezon; PKB — trend i cykl koniunkturalny; kursy akcji — prawie błądzenie losowe; pogoda — sezon roczny + silna zależność dzień do dnia. Dlatego potrzebujemy całego zestawu narzędzi z kolejnych wykładów.</p>`,
      props: [r`Medycyna: EKG, liczba zachorowań tygodniowo.`, r`Astronomia: jasność gwiazd zmiennych (okresowość).`, r`Socjologia/demografia: liczba urodzeń, migracje.`],
      ex: r`<p>Sklep planuje zamówienia na grudzień — potrzebuje prognozy sprzedaży uwzględniającej trend (rozwój sklepu) i sezon (święta).</p>`
    }),
    KEEP('Proces vs realizacja'),
    KEEP('Wiele realizacji jednego procesu')
  ] },
  /* ===================== 2. SKŁADOWE I DEKOMPOZYCJA ===================== */
  { id: 'l2', title: '2. Składowe szeregu i dekompozycja', steps: [
    LN('Składowa 1: trend $m_t$', 'Wykład 1 · s. 2, punkt 1', {
      gl: ['Trend'],
      lec: r`<b>Trend</b> (tendencja rozwojowa, $m_t$) — długookresowe, monotoniczne lub wygładzone zmiany wartości szeregu wynikające z <b>trwałych czynników</b>.`,
      sym: [[r`$m_t$`, r`funkcja <b>nielosowa</b> (deterministyczna) czasu: dla każdego $t$ jedna liczba — „poziom” szeregu`], [r`„monotoniczne”`, r`stale rosnące albo stale malejące`], [r`„wygładzone”`, r`bez szybkich wahań — zmienia się powoli`]],
      human: r`<p>Trend to <b>ogólny kierunek</b>, w którym szereg „dryfuje” przez lata, po zignorowaniu wahań sezonowych i przypadkowych. Jak linia, którą narysowałbyś „na oko” przez środek chmury punktów.</p>`,
      why: r`<p>Trend łamie stacjonarność (średnia zależy od czasu). Dlatego zanim zbadamy zależność losową, trend trzeba <b>oszacować i usunąć</b> (Wykład 2: MNK, filtry, różnicowanie).</p>`,
      props: [r`Typowe postacie: liniowy $\beta_0+\beta_1t$, wielomianowy, wykładniczy, „dowolny gładki” (wtedy filtry).`, r`Przyczyny trwałe: rozwój gospodarczy, wzrost populacji, postęp technologiczny, zmiany klimatu.`],
      ex: r`<p>Poziom wody w jeziorze Huron spada średnio o ok. 0.02 stopy rocznie (1875–1972) — trend liniowy malejący.</p>`,
      pit: r`<p>Błądzenie losowe potrafi <b>wyglądać</b> jak trend, choć nie ma żadnego trwałego czynnika (Kraina 1, „Galeria modeli”). Trend deterministyczny i „trend stochastyczny” (błądzenie) usuwa się inaczej.</p>`,
      check: { q: r`Trend $m_t$ jest:`, o: ['funkcją nielosową czasu', 'zmienną losową o średniej 0', 'okresową funkcją z okresem 12', 'zawsze liniowy'], a: 0, why: r`Trend to składowa deterministyczna.` }
    }),
    LN('Składowa 2: cykl $c_t$', 'Wykład 1 · s. 2, punkt 2', {
      gl: ['Składowa cykliczna'],
      lec: r`<b>Składowa cykliczna</b> (koniunkturalna, $c_t$) — długookresowe, rytmiczne wahania wokół trendu o okresie <b>dłuższym niż rok</b>.`,
      sym: [[r`$c_t$`, r`odchylenie od trendu związane z „falami” wieloletnimi`], [r`„okres”`, r`czas trwania jednego pełnego wahania (np. od szczytu do szczytu)`]],
      human: r`<p>Gospodarka ma lata lepsze i gorsze: boom → spowolnienie → recesja → ożywienie. Ta fala trwa kilka lat i <b>nie ma stałej długości</b>.</p>`,
      why: r`<p>Cykl trzeba odróżnić od trendu (bo trend to kierunek, cykl — falowanie) i od sezonu (bo sezon jest regularny). Na wykładzie 2 cykl wyodrębnia filtr Hodricka–Prescotta.</p>`,
      props: [r`Okres zmienny (2–10+ lat), amplituda zmienna.`, r`W modelu dekompozycji często łączony z trendem w jedno $m_t$ („trend wraz z cyklem”).`],
      ex: r`<p>PKB: wzrost długookresowy (trend) + fale koniunktury co ~5–8 lat (cykl).</p>`,
      pit: r`<p>„Cykl” ≠ „sezon”, mimo że oba falują. Sezon ma <b>stały</b> okres ≤ 1 rok.</p>`,
      check: { q: r`Cykl koniunkturalny ma okres:`, o: ['zmienny, dłuższy niż rok', 'stały, 12 miesięcy', 'zawsze 4 kwartały', '1 dzień'], a: 0, why: r`Patrz definicja.` }
    }),
    LN('Składowa 3: sezonowość $s_t$', 'Wykład 1 · s. 2, punkt 3', {
      gl: ['Sezonowość'],
      lec: r`<b>Składowa sezonowa</b> ($s_t$) — regularne, powtarzalne wahania o <b>stałym okresie $d$</b> nieprzekraczającym jednego roku (np. cykl miesięczny, kwartalny).`,
      sym: [[r`$s_t$`, r`deterministyczna funkcja okresowa: $s_{t+d}=s_t$`], [r`$d$`, r`okres sezonowości: 12 dla danych miesięcznych z sezonem rocznym, 4 dla kwartalnych, 7 dla dziennych z sezonem tygodniowym, 24 dla godzinowych z dobowym`]],
      human: r`<p>Wzorzec, który <b>powtarza się co $d$ kroków</b>: każdy lipiec podobny do poprzedniego lipca. Wynika z kalendarza i przyrody (pory roku, dni tygodnia, święta).</p>`,
      why: r`<p>Sezon łamie stacjonarność (średnia zależy od pory roku). Usuwamy go: filtrami (2×12-MA), różnicowaniem sezonowym $\nabla_d$, zmiennymi 0-1 lub szeregiem Fouriera (Wykład 2).</p>`,
      props: [r`Okresowość: $s_t=s_{t-d}$ — kluczowa własność, dzięki której $\nabla_ds_t=0$.`, r`Normalizacja (Wykład 2): w modelu addytywnym $\sum_{j=1}^ds_j=0$.`, r`Może być kilka sezonowości naraz (energia: dobowa, tygodniowa, roczna).`],
      ex: r`<p>Sprzedaż wina: co roku szczyt w grudniu — $d=12$.</p>`,
      check: { q: r`Dla danych godzinowych z cyklem dobowym $d=$`, o: ['24', '12', '7', '365'], a: 0, why: r`24 godziny na dobę.` }
    }),
    LN('Składowa 4: szum $U_t$', 'Wykład 1 · s. 3, punkt 4', {
      gl: ['Szum (składowa losowa)'],
      lec: r`<b>Składowa losowa</b> (szum, $U_t$ lub $\varepsilon_t$) — niesystematyczne, nieprzewidywalne zakłócenia o charakterze stochastycznym.`,
      sym: [[r`$U_t,\ \varepsilon_t$`, r`zmienne losowe — jedyna <b>losowa</b> składowa dekompozycji`], [r`„niesystematyczne”`, r`bez stałego wzorca (inaczej byłoby trendem/sezonem)`]],
      human: r`<p>Wszystko, czego nie tłumaczą trend, cykl i sezon: przypadkowe zdarzenia, błędy pomiaru, drobne wpływy, których nie modelujemy jawnie.</p>`,
      why: r`<p>„Nieprzewidywalny” <b>nie</b> znaczy „bez struktury”! Szum może być <b>skorelowany</b> w czasie (np. AR(1)) — wtedy część go da się przewidzieć z przeszłości. Wykłady 3–6 zajmują się właśnie modelowaniem tej części ($U_t$ jako MA, AR, ARMA).</p>`,
      props: [r`Zakładamy $E U_t=0$ (addytywny) lub $E U_t=1$ (multiplikatywny) — inaczej średnia „przeciekałaby” do trendu.`, r`W modelu addytywnym (Wykład 2) $U_t$ ma być stacjonarny.`],
      ex: r`<p>Zużycie prądu nagle wzrosło, bo był wyjątkowo zimny dzień — tego nie przewidzi trend ani sezon.</p>`,
      pit: r`<p>Nie myl szumu $U_t$ z <b>białym szumem</b>. Szum w dekompozycji może być autoskorelowany; biały szum — nie.</p>`,
      check: { q: r`Jedyną losową składową w dekompozycji jest:`, o: ['szum $U_t$', 'trend', 'sezon', 'cykl'], a: 0, why: r`Pozostałe są deterministyczne.` }
    }),
    LN('Dekompozycja addytywna i multiplikatywna', 'Wykład 1 · s. 3', {
      gl: ['Dekompozycja addytywna', 'Dekompozycja multiplikatywna'],
      lec: r`W zależności od sposobu oddziaływania składowych stosuje się dekompozycję <b>addytywną</b> $X_t=m_t+s_t+U_t$ bądź <b>multiplikatywną</b> $X_t=m_t\cdot s_t\cdot U_t$.`,
      sym: [[r`$X_t$`, r`obserwowany szereg (zmienna losowa, bo zawiera $U_t$)`], [r`$+$`, r`składowe <b>dodają się</b>: sezon przesuwa poziom o stałą liczbę jednostek`], [r`$\cdot$`, r`składowe <b>mnożą się</b>: sezon zmienia poziom o stały procent`]],
      human: r`<p><b>Addytywna:</b> „w grudniu sprzedajemy o 500 litrów więcej niż wynika z trendu” — niezależnie od tego, czy trend to 1000, czy 5000. <b>Multiplikatywna:</b> „w grudniu sprzedajemy o 30% więcej” — przy trendzie 1000 to +300, przy 5000 to +1500.</p>`,
      why: r`<p>Wybór modelu decyduje o tym, jak usuwamy składowe: w addytywnym — <b>odejmujemy</b>; w multiplikatywnym — <b>dzielimy</b> albo najpierw <b>logarytmujemy</b>, bo $\ln(m_ts_tU_t)=\ln m_t+\ln s_t+\ln U_t$ (wtedy model staje się addytywny).</p>`,
      props: [r`Rozpoznanie na wykresie: stała szerokość wahań → addytywny; „lejek” (wahania rosną z poziomem) → multiplikatywny.`, r`Cykl $c_t$ zwykle siedzi w $m_t$ (trend wraz z cyklem).`],
      ex: r`<p>$m_t=100$, sezon grudniowy: addytywnie $s=+20$ ⇒ $X\approx120$; multiplikatywnie $s=1.2$ ⇒ $X\approx120$. Ale przy $m_t=500$: addytywnie 520, multiplikatywnie 600.</p>`,
      pit: r`<p>Logarytm wymaga $X_t>0$. Dla danych z zerami lub ujemnymi nie zadziała wprost.</p>`,
      check: { q: r`Wahania sezonowe rosną proporcjonalnie do poziomu. Jak najprościej sprowadzić model do addytywnego?`, o: ['Zlogarytmować szereg', 'Odjąć średnią', 'Zróżnicować raz', 'Podnieść do kwadratu'], a: 0, why: r`$\ln$ zamienia iloczyn na sumę.` }
    }),
    KEEP('Zbuduj własny szereg'),
    KEEP('Sprzedaż lodów')
  ] },
  /* ===================== 3. ETAPY ANALIZY I DOBÓR MODELU ===================== */
  { id: 'l3', title: '3. Etapy analizy i dobór modelu', steps: [
    LN('Pięć etapów typowej analizy', 'Wykład 1 · s. 3', {
      gl: ['Etapy analizy szeregu'],
      lec: r`Etap 1: analiza podstawowych własności szeregu. Etap 2: niezbędne transformacje danych. Etap 3: dopasowanie modelu. Etap 4: diagnostyka dopasowanego modelu — jeśli model jest zły, <b>wracamy do etapu 3</b>. Etap 5: prognozowanie.`,
      sym: [[r`Etap 1`, r`wykres, ocena trendu/sezonu/zmiennej wariancji, ACF próbkowa`], [r`Etap 2`, r`Box–Cox/log, usunięcie trendu i sezonu, różnicowanie (Wykład 2) — cel: stacjonarność`], [r`Etap 3`, r`wybór klasy (MA/AR/ARMA) i estymacja parametrów (Wykłady 4–6)`], [r`Etap 4`, r`czy reszty są białym szumem? — ACF reszt, testy Boxa–Pierce’a / Ljunga–Boxa, punktów zwrotnych (Wykład 3)`], [r`Etap 5`, r`przedłużenie modelu w przyszłość`]],
      human: r`<p>Przepis: obejrzyj → wyczyść → dopasuj → sprawdź (i ewentualnie popraw) → prognozuj.</p>`,
      why: r`<p>Pętla 3↔4 jest kluczowa: rzadko trafiamy z modelem za pierwszym razem. Diagnostyka mówi, co poprawić (np. reszty mają korelację przy $h=12$ ⇒ zapomnieliśmy o sezonie).</p>`,
      props: [r`Bez etapu 2 modele z etapu 3 nie mają sensu — zakładają stacjonarność.`, r`Etap 4 opiera się na tym, że dobre reszty ≈ biały szum (nic przewidywalnego nie zostało).`],
      ex: r`<p>Wino: (1) trend + sezon + lejek; (2) ln, potem $\nabla\nabla_{12}$; (3) dopasowanie np. MA; (4) ACF reszt w paśmie, $Q_{LB}$ nieistotne; (5) prognoza na 12 miesięcy.</p>`,
      check: { q: r`Diagnostyka pokazała autokorelację reszt. Co robimy?`, o: ['Wracamy do etapu 3 i poprawiamy model', 'Od razu prognozujemy', 'Kończymy analizę', 'Usuwamy dane'], a: 0, why: r`Pętla 3↔4.` }
    }),
    LN('Główne zadanie: identyfikacja modelu (3 kroki)', 'Wykład 1 · s. 3', {
      lec: r`Głównym zadaniem jest identyfikacja modelu matematycznego. Obserwując realizację $\{X_t\}_t$, należy: (1) określić, które składowe — trend, sezonowość, cykliczność — występują, i ustalić <b>postać analityczną</b> funkcji nielosowych; (2) skonstruować <b>estymatory</b> tych funkcji; (3) dobrać model dla <b>funkcji losowej</b> (wahań losowych) oraz estymatory parametrów jej rozkładu.`,
      sym: [[r`„postać analityczna”`, r`wzór, np. $m_t=\beta_0+\beta_1t$ albo $s_t=\sum[\alpha_k\cos+\beta_k\sin]$`], [r`„estymator”`, r`przepis liczący przybliżenie nieznanej wielkości z danych, np. $\hat\beta=(\mathbf T^T\mathbf T)^{-1}\mathbf T^T\mathbf X$`], [r`„funkcja losowa”`, r`składowa $U_t$ — tu dobieramy MA/AR/ARMA`]],
      human: r`<p>Najpierw część przewidywalna (jaki wzór, jakie liczby), potem część losowa (jaki model zależności, jakie parametry).</p>`,
      why: r`<p>Krok (1)–(2) = Wykład 2. Krok (3) = Wykłady 3–6. To mapa całego kursu.</p>`,
      check: { q: r`Dobór modelu MA/AR dotyczy:`, o: ['części losowej $U_t$', 'trendu', 'sezonu', 'cyklu'], a: 0, why: r`Krok (3).` }
    }),
    LN('Dopasowanie modelu: oszczędność i efektywność', 'Wykład 1 · s. 3', {
      lec: r`Dopasowanie modelu jest konieczne do prognoz. Dopasowując model, <b>estymujemy jego parametry</b> na podstawie znanych danych. W praktyce szukamy modeli o <b>możliwie najmniejszej liczbie parametrów</b>. Dobry model powinien być <b>efektywny i oszczędny</b>.`,
      human: r`<p><b>Oszczędny</b> = mało parametrów. <b>Efektywny</b> = dobrze opisuje dane i daje trafne prognozy.</p>`,
      why: r`<p>Każdy parametr szacujemy z tych samych $n$ obserwacji. Więcej parametrów ⇒ każdy oszacowany mniej dokładnie ⇒ model „uczy się szumu” (przeuczenie) i gorzej prognozuje. Przykład z Wykładu 2: wielomian wysokiego stopnia dopasowuje się świetnie, ale na końcach szaleje.</p>`,
      props: [r`Zasada „brzytwy Ockhama”.`, r`ARMA(1,1) (2 parametry) często zastępuje AR(10) — to oszczędność.`],
      pit: r`<p>„Najlepsze dopasowanie do danych” ≠ najlepszy model. Wielomian stopnia $n-1$ przechodzi przez wszystkie punkty i jest bezużyteczny do prognozy.</p>`,
      check: { q: r`Dlaczego preferujemy mało parametrów?`, o: ['Każdy parametr jest dokładniej oszacowany i model mniej się przeucza', 'Bo komputer liczy szybciej', 'Bo tak jest ładniej', 'Bo dane muszą być stacjonarne'], a: 0, why: r`Kompromis dopasowanie–precyzja.` }
    }),
    LN('Proces doboru modelu w pięciu krokach', 'Wykład 1 · s. 3–4', {
      lec: r`(1) Na podstawie dostępnej informacji dobieramy <b>klasę modeli</b>; (2) wybieramy <b>model próbny</b>; (3) dokonujemy <b>identyfikacji</b> modelu próbnego; (4) sprawdzamy, czy model jest dobrze dopasowany do danych empirycznych; (5) ostatecznym testem jest <b>weryfikacja empiryczna</b>.`,
      sym: [[r`klasa modeli`, r`np. „ARMA”, „modele z trendem liniowym + sezon”`], [r`model próbny`, r`konkretny kandydat, np. AR(2)`], [r`identyfikacja`, r`ustalenie rzędów i oszacowanie parametrów`], [r`weryfikacja empiryczna`, r`czy prognozy sprawdzają się na nowych danych`]],
      human: r`<p>Od ogółu do szczegółu, a na koniec test „w prawdziwym życiu”.</p>`,
      why: r`<p>Krok 3 w praktyce: ACF/PACF (MA urywa ACF, AR urywa PACF). Krok 4: diagnostyka reszt. Krok 5: np. odłożenie ostatnich obserwacji i sprawdzenie prognoz.</p>`,
      check: { q: r`„Model próbny” to:`, o: ['konkretny kandydat z wybranej klasy, np. AR(2)', 'ostateczny model', 'zbiór danych', 'test statystyczny'], a: 0, why: r`Kandydat do sprawdzenia.` }
    }),
    LN('Przykłady 1.1 i 1.2: wino i zgony w wypadkach', 'Wykład 1 · Przykłady 1.1–1.2, s. 4 (za Brockwell & Davis)', {
      lec: r`1.1: miesięczna sprzedaż (kilolitry) australijskich win czerwonych, I 1980 – VII 1995. 1.2: miesięczna liczba zgonów spowodowanych wypadkiem, 1973–1978.`,
      human: r`<p><b>Wino:</b> wyraźny trend rosnący, silny sezon roczny (szczyt w okresie świątecznym) i wahania rosnące z poziomem ⇒ model multiplikatywny (wróci w Wykładzie 2). <b>Zgony:</b> wyraźny sezon (więcej wypadków latem), poziom stosunkowo stały.</p>`,
      why: r`<p>To „etap 1” na żywo: patrzymy na wykres i rozpoznajemy składowe, zanim dobierzemy metody.</p>`,
      props: [r`Oba szeregi miesięczne ⇒ $d=12$.`, r`Oba niestacjonarne (sezon) ⇒ wymagają transformacji przed ARMA.`]
    }),
    KEEP('Czym sezonowość')
  ] },
  /* ===================== 4. SZEREG JAKO PROCES + PROSTE MODELE ===================== */
  { id: 'l4', title: '4. Szereg jako proces; najprostsze modele', steps: [
    LN('„Szereg czasowy to także proces stochastyczny” — jak to rozumieć', 'Wykład 1 · s. 4', {
      gl: ['Realizacja (trajektoria)'],
      lec: r`Mamy konkretne dane $\{x_t\}_t$. Przyjmujemy, że każda wartość $x_t$ pochodzi z pewnego modelu, a więc jest <b>realizacją</b> pewnej zmiennej losowej $X_t$. Dopasowanie odpowiedniego modelu do danych jest ważnym etapem analizy.`,
      sym: [[r`$x_t$`, r`liczba (obserwacja)`], [r`$X_t$`, r`zmienna losowa (model)`], [r`$x_t=X_t(\omega)$`, r`obserwacja = wartość zmiennej losowej dla „naszego” scenariusza $\omega$`]],
      human: r`<p>Gdyby historię można było „puścić od nowa”, dostalibyśmy inne liczby, ale z tymi samymi prawidłowościami. Prawidłowości = model. Nasze dane = jedno z możliwych wykonań.</p>`,
      why: r`<p>Bez tego kroku nie da się mówić o niepewności: „prognoza 120 ± 10” ma sens tylko, gdy przyszła wartość jest zmienną losową z jakimś rozkładem.</p>`,
      pit: r`<p>Mamy <b>jedną</b> realizację. Żeby z jednej trajektorii wnioskować o całym procesie, potrzebna jest stacjonarność — inaczej każda chwila ma „swój” rozkład, a my z niej mamy tylko jedną liczbę.</p>`
    }),
    LN('Przykład 1.3: iid szum', 'Wykład 1 · Przykład 1.3, s. 5', {
      gl: ['iid szum'],
      lec: r`Jednym z najprostszych modeli jest proces, którego zmienne są <b>niezależne</b>, mają <b>identyczny rozkład</b> oraz <b>średnią równą zero</b> (iid szum).`,
      sym: [[r`i (independent)`, r`niezależne: $P(X_s\in A,X_t\in B)=P(X_s\in A)P(X_t\in B)$ dla $s\ne t$ — znajomość jednej nic nie mówi o drugiej`], [r`i.d. (identically distributed)`, r`każda $X_t$ ma ten sam rozkład (ten sam histogram)`], [r`$E X_t=0$`, r`wahania wokół zera`]],
      human: r`<p>Losujemy co chwilę z tej samej „urny”, niezależnie od poprzednich losowań. Brak jakiejkolwiek pamięci.</p>`,
      why: r`<p>To „model zerowy”: jeśli dane wyglądają jak iid, to nie ma czego modelować — przeszłość nic nie mówi o przyszłości (poza średnią). Testy z Wykładu 3 sprawdzają właśnie hipotezę iid.</p>`,
      props: [r`$\mathrm{Cov}(X_s,X_t)=0$ dla $s\ne t$ (z niezależności).`, r`Jeśli $E X_t^2=\sigma^2\lt\infty$, to iid $\subset$ $WN(0,\sigma^2)$.`, r`Ściśle stacjonarny (wszystkie łączne rozkłady to iloczyny tych samych rozkładów).`],
      ex: r`<p>Rzut kostką minus 3.5 co sekundę; błędy pomiaru idealnego przyrządu.</p>`,
      check: { q: r`Czy iid szum może mieć rozkład niesymetryczny (np. przesunięty wykładniczy z $E=0$)?`, o: ['Tak — wymagamy tylko niezależności, tego samego rozkładu i średniej 0', 'Nie, musi być normalny', 'Nie, musi być symetryczny', 'Tylko jednostajny'], a: 0, why: r`Definicja nie narzuca kształtu.` }
    }),
    LN('Przykład 1.4: biały szum $WN(0,\sigma^2)$', 'Wykład 1 · Przykład 1.4, s. 5', {
      gl: ['Biały szum WN(0,σ²)'],
      lec: r`Proces $\{X_t\}$ <b>nieskorelowanych</b> zmiennych losowych, z których każda ma średnią zero i wariancję $\sigma^2$, nazywamy białym szumem i oznaczamy $WN(0,\sigma^2)$.`,
      sym: [[r`$WN$`, r`white noise`], [r`$0$`, r`$E X_t=0$`], [r`$\sigma^2$`, r`$\mathrm{Var}X_t=\sigma^2$ — ta sama dla wszystkich $t$`], [r`„nieskorelowane”`, r`$\mathrm{Cov}(X_s,X_t)=0$ dla $s\ne t$ — brak <i>liniowej</i> zależności`]],
      human: r`<p>Jak iid, ale <b>słabsze</b> wymaganie: nie żądamy niezależności ani tego samego rozkładu — tylko średnia 0, stała wariancja i zerowe korelacje.</p>`,
      why: r`<p>Biały szum to <b>cegiełka</b>, z której budujemy wszystkie modele: MA(q) $=\sum\theta_je_{t-j}$, AR, ARMA. Wystarczy nam brak korelacji, bo modele są liniowe, a w rachunkach używamy tylko kowariancji.</p>`,
      props: [r`Zwięźle: $\mathrm{Cov}(X_s,X_t)=\sigma^2\mathbb 1\{s=t\}$.`, r`iid z $\sigma^2\lt\infty$ ⇒ WN; odwrotnie nie (przykład $Z_tZ_{t-1}$).`, r`Gaussowski WN = iid $N(0,\sigma^2)$ (dla normalnych brak korelacji ⇔ niezależność).`, r`ACF: $\rho(0)=1$, $\rho(h)=0$ dla $h\ne0$.`],
      ex: r`<p>$X_t=Z_tZ_{t-1}$, $Z_t$ iid $N(0,1)$: WN(0,1), ale nie iid (rachunek w lekcji z momentami).</p>`,
      pit: r`<p>„Biały szum” ≠ „szum gaussowski”. Wykres może wyglądać „losowo”, a mimo to zmienne mogą być zależne nieliniowo (np. zmienność grupująca się w czasie na giełdzie).</p>`,
      check: { q: r`Które wymaganie <b>nie</b> wchodzi w definicję białego szumu?`, o: ['niezależność', 'średnia 0', 'stała wariancja', 'zerowe kowariancje różnych chwil'], a: 0, why: r`WN wymaga tylko braku korelacji.` }
    }),
    KEEP('iid szum i biały szum'),
    LN('Przykład 1.5: błądzenie losowe', 'Wykład 1 · Przykład 1.5, s. 5', {
      gl: ['Błądzenie losowe'],
      lec: r`$\{X_t\}_{t\in\mathbb N}$ taki, że $X_t=0$ dla $t=0$ oraz $X_t=U_1+\dots+U_t$ dla $t>0$, gdzie $\{U_t\}$ jest szumem iid.`,
      sym: [[r`$U_j$`, r`„krok” w chwili $j$ (iid)`], [r`$X_t$`, r`pozycja po $t$ krokach = suma wszystkich dotychczasowych kroków`], [r`$t\in\mathbb N$`, r`proces zaczyna się w 0 — ma „początek”`]],
      human: r`<p>Pijany spacerowicz: startuje z 0, co chwilę robi losowy krok. Gdzie jest teraz? Tam, gdzie zaprowadziła go suma wszystkich kroków.</p>`,
      why: r`<p>Najprostszy model <b>niestacjonarności</b>: każdy szok zostaje na zawsze. Model dla cen akcji, kursów (w przybliżeniu). Pokazuje, że „wędrujący” wykres nie musi oznaczać trendu.</p>`,
      props: [r`Rekurencyjnie: $X_t=X_{t-1}+U_t$ — dziś = wczoraj + nowy krok.`, r`$E X_t=0$, $\mathrm{Var}X_t=t\sigma^2$, $\mathrm{Cov}(X_s,X_t)=\sigma^2\min(s,t)$.`, r`Przyrosty $\nabla X_t=U_t$ są iid — różnicowanie „naprawia” błądzenie.`],
      ex: r`<p>$U$: +1, −1, −1, +1, +1 ⇒ $X$: 1, 0, −1, 0, 1.</p>`,
      pit: r`<p>Mimo $E X_t=0$ realizacja może długo przebywać daleko od zera — „wędrówki” są normalne (wariancja rośnie).</p>`,
      check: { q: r`Błądzenie losowe rekurencyjnie:`, o: [r`$X_t=X_{t-1}+U_t$`, r`$X_t=U_t+U_{t-1}$`, r`$X_t=0.5X_{t-1}+U_t$`, r`$X_t=tU_t$`], a: 0, why: r`Suma do $t$ = suma do $t-1$ plus $U_t$.` }
    }),
    LN('Przykład 1.6: błądzenie losowe z dryfem', 'Wykład 1 · Przykład 1.6, s. 5', {
      gl: ['Błądzenie losowe z dryfem'],
      lec: r`$X_t=\delta$ dla $t=0$ oraz $X_t=\delta+X_{t-1}+U_t$ dla $t>0$, gdzie $\{U_t\}$ iid, a $\delta\in\mathbb R\setminus\{0\}$.`,
      sym: [[r`$\delta$`, r`dryf — stałe „pchnięcie” w każdym kroku`], [r`$\mathbb R\setminus\{0\}$`, r`$\delta\ne0$ (dla $\delta=0$ to zwykłe błądzenie)`]],
      human: r`<p>Spacerowicz idzie pod wiatr: w każdym kroku wiatr przesuwa go o $\delta$, plus losowy krok.</p>`,
      why: r`<p>Model „trendu stochastycznego”: rośnie średnio liniowo ($E X_t$ liniowe w $t$), ale odchylenia od tej linii się kumulują. Kontrast z trendem deterministycznym (Przykład 1.7).</p>`,
      props: [r`Rozwinięcie (Tw. 3.3, z $X_0=0$): $X_t=\delta t+\sum_{j\le t}U_j$.`, r`$\nabla X_t=\delta+U_t$ — stacjonarny.`],
      ex: r`<p>$\delta=0.5$, $U$: +1, −1, 0 ⇒ (od $X_0=0.5$): $X_1=2$, $X_2=1.5$, $X_3=2$.</p>`,
      check: { q: r`Co usuwa niestacjonarność błądzenia z dryfem?`, o: ['różnicowanie $\\nabla$', 'odjęcie stałej', 'logarytm', 'nic'], a: 0, why: r`$\nabla X_t=\delta+U_t$.` }
    }),
    LN('Przykład 1.7: model z trendem liniowym', 'Wykład 1 · Przykład 1.7, s. 6', {
      gl: ['Model z trendem liniowym'],
      lec: r`$X_t=\alpha$ dla $t=0$; $X_t=\alpha+\beta t+U_t$ dla $t>0$, gdzie $\{U_t\}$ iid, $\alpha,\beta\in\mathbb R\setminus\{0\}$.`,
      sym: [[r`$\alpha$`, r`wyraz wolny (poziom w $t=0$)`], [r`$\beta$`, r`nachylenie — o ile rośnie średnia w jednym kroku`], [r`$U_t$`, r`szum wokół prostej`]],
      human: r`<p>Prosta + niezależne wahania wokół niej. Każde wahanie dotyczy tylko „swojej” chwili i nie przenosi się dalej.</p>`,
      why: r`<p>Porównaj z dryfem: oba mają średnią liniową, ale tu $\mathrm{Var}X_t=\sigma^2$ (stała!), a w dryfie $t\sigma^2$. Trend deterministyczny usuwamy <b>odjęciem</b> oszacowanego trendu (MNK), dryf — <b>różnicowaniem</b>.</p>`,
      props: [r`$E X_t=\alpha+\beta t$ — niestacjonarny (łamie warunek stałej średniej).`, r`$X_t-(\alpha+\beta t)=U_t$ — stacjonarny po odjęciu trendu.`, r`$\nabla X_t=\beta+U_t-U_{t-1}$ — też stacjonarny, ale z „wprowadzoną” ujemną korelacją ($\rho(1)=-\frac12$).`],
      check: { q: r`Wariancja $X_t$ w modelu z trendem liniowym:`, o: [r`stała $\sigma^2$`, r`$t\sigma^2$`, r`$\beta^2t$`, r`0`], a: 0, why: r`$\alpha+\beta t$ jest stałą dla danego $t$; dodanie stałej nie zmienia wariancji.` }
    }),
    KEEP('Policzmy momenty każdego modelu'),
    KEEP('Galeria modeli'),
    KEEP('Błądzenie losowe, $\\sigma^2=2$'),
  ] },
  /* ===================== 5. STACJONARNOŚĆ ===================== */
  { id: 'l5', title: '5. Pojęcie stacjonarności', steps: [
    LN('Stacjonarność — kluczowe założenie', 'Wykład 1 · rozdz. 2, s. 6', {
      lec: r`Stacjonarność jest kluczowym założeniem pozwalającym na <b>wnioskowanie statystyczne</b> w szeregach czasowych. Oznacza, że <b>prawa rządzące procesem nie zmieniają się wraz z upływem czasu</b>.`,
      human: r`<p>„Maszyna” generująca dane działa tak samo dziś, jak 10 lat temu. Zmienia się tylko <i>wynik losowania</i>, nie <i>zasady</i>.</p>`,
      why: r`<p>Mamy jedną realizację: w każdej chwili $t$ — <b>jedną</b> liczbę. Z jednej liczby nie oszacujemy rozkładu $X_t$. Ale jeśli rozkład jest taki sam we wszystkich chwilach, to $n$ obserwacji to $n$ „próbek” z tego samego rozkładu — i np. $\bar x$ szacuje wspólną średnią $\mu$. Podobnie pary $(x_t,x_{t+h})$ dla różnych $t$ to próbki z tego samego rozkładu pary — stąd $\hat\gamma(h)$.</p>`,
      props: [r`Bez stacjonarności $\bar x$, $\hat\gamma$, $\hat\rho$ nie szacują niczego sensownego.`, r`Dlatego Wykład 2 (usuwanie trendu i sezonu) poprzedza modelowanie.`],
      check: { q: r`Dlaczego stacjonarność pozwala liczyć średnią po czasie?`, o: ['Bo wszystkie $X_t$ mają tę samą średnią, więc obserwacje z różnych chwil „szacują to samo”', 'Bo dane są niezależne', 'Bo średnia zawsze wynosi 0', 'Bo czas jest dyskretny'], a: 0, why: r`Uśredniamy próbki tej samej wielkości.` }
    }),
    LN('Definicja 2.1: stacjonarność ścisła', 'Wykład 1 · Definicja 2.1, s. 6–7', {
      gl: ['Stacjonarność ścisła'],
      lec: r`$\{X_t\}_{t\in\mathbb Z}$ jest <b>ściśle stacjonarny</b>, jeśli dla dowolnego $n\in\mathbb N_+$ oraz dowolnego przesunięcia $h\in\mathbb Z$ łączny rozkład wektora $(X_1,\dots,X_n)$ jest tożsamy z rozkładem $(X_{1+h},\dots,X_{n+h})$.`,
      sym: [[r`$n$`, r`długość „okienka” — dowolna`], [r`$h$`, r`przesunięcie okienka w czasie — dowolne`], [r`łączny rozkład`, r`opis prawdopodobieństw <b>wszystkich naraz</b> wartości w okienku (nie tylko każdej osobno), np. $P(X_1\le a_1,\dots,X_n\le a_n)$`], [r`„tożsamy”`, r`identyczny: te same prawdopodobieństwa dla każdych $a_1..a_n$`]],
      human: r`<p>Wytnij z procesu dowolny kawałek długości $n$ i przesuń go w czasie — statystycznie nie odróżnisz kopii od oryginału. Proces „nie wie, która jest godzina”.</p>`,
      why: r`<p>To najpełniejsza wersja „prawa się nie zmieniają”: niezmienne są <b>wszystkie</b> własności probabilistyczne (rozkłady, momenty dowolnych rzędów, zależności nieliniowe).</p>`,
      props: [r`$n=1$: każde $X_t$ ma ten sam rozkład.`, r`$n=2$: rozkład pary $(X_t,X_{t+h})$ zależy tylko od $h$.`, r`Trudny do sprawdzenia z danych (trzeba znać całe rozkłady).`, r`Nie wymaga istnienia momentów: $X_t=u_t$ z szumem iid bez wariancji (np. $u_t=\pm2^k$ z prawd. $\frac12\cdot2^{-k}$) jest ściśle stacjonarny.`],
      ex: r`<p>iid szum — ściśle stacjonarny: $(X_1..X_n)$ i $(X_{1+h}..X_{n+h})$ to po $n$ niezależnych kopii tego samego rozkładu.</p>`,
      pit: r`<p>Samo „każde $X_t$ ma ten sam rozkład” (warunek dla $n=1$) <b>nie wystarcza</b>. Trzeba zgodności łącznych rozkładów dla wszystkich $n$.</p>`,
      check: { q: r`Czy ściśle stacjonarny proces musi mieć skończoną wariancję?`, o: ['Nie', 'Tak', 'Tylko gdy n=1', 'Tylko dla gaussowskich'], a: 0, why: r`Definicja mówi tylko o rozkładach. Np. $X_t=u_t$, gdzie $u_t$ iid i $u_t=\pm2^k$ z prawd. $\frac12\cdot2^{-k}$: ściśle stacjonarny, a $Eu_t^2=2+4+8+\dots=\infty$.` }
    }),
    LN('Definicja 2.2: stacjonarność słaba — trzy warunki', 'Wykład 1 · Definicja 2.2, s. 7', {
      gl: ['Stacjonarność słaba'],
      lec: r`$\{X_t\}_{t\in\mathbb Z}$ jest <b>słabo stacjonarny</b> (w szerszym sensie, kowariancyjnie), jeśli: (1) $E[X_t^2]\lt\infty$ dla każdego $t$; (2) $E[X_t]=\mu\in\mathbb R$ dla każdego $t$; (3) $\mathrm{Cov}(X_s,X_{s+h})=\mathrm{Cov}(X_t,X_{t+h})=\gamma(h)$ dla wszystkich $s,t,h\in\mathbb Z$.`,
      sym: [[r`(1)`, r`proces „całkowalny z kwadratem” — gwarantuje istnienie średnich i kowariancji`], [r`(2) $\mu$`, r`jedna i ta sama średnia w każdej chwili`], [r`(3) $\gamma(h)$`, r`kowariancja dwóch wartości odległych o $h$ — <b>nie zależy od tego, gdzie</b> ($s$ czy $t$) je weźmiemy`]],
      human: r`<p>Słaba stacjonarność patrzy tylko na <b>dwa pierwsze „piętra”</b>: średnie i kowariancje. Muszą być niezmienne w czasie.</p>`,
      why: r`<p>Modele liniowe (MA, AR, ARMA) i ich analiza (ACF, Yule–Walker, prognozy liniowe) używają <b>tylko</b> średnich i kowariancji. Więc słaba stacjonarność wystarcza — i jest dużo łatwiejsza do sprawdzenia niż ścisła.</p>
        <p><b>Warunek 3 to licencja na zamianę</b> $\mathrm{Cov}(X_a,X_b)\to\gamma(b-a)$ — używaną w każdym dowodzie.</p>`,
      props: [r`Z (3) dla $h=0$: $\mathrm{Var}X_t=\gamma(0)$ — stała wariancja.`, r`Gdy mówimy „stacjonarny” bez przymiotnika — zwykle chodzi o słabą.`, r`Sprawdzanie: oblicz $E X_t$ i $\mathrm{Cov}(X_t,X_{t+h})$; jeśli w wyniku nie ma $t$ (tylko $h$) — stacjonarny.`],
      ex: r`<p>Trend liniowy łamie (2) ($E X_t=\alpha+\beta t$). Błądzenie łamie (3) ($\mathrm{Var}X_t=t\sigma^2$). Proces $X_t=(1+t/100)Z_t$ łamie (3) dla $h=0$.</p>`,
      pit: r`<p>Warunek (3) mówi „$\mathrm{Cov}(X_s,X_{s+h})$ nie zależy od $s$” — <b>nie</b> mówi, że kowariancje są zerowe! AR(1) ma niezerowe $\gamma(h)$ i jest stacjonarny.</p>`,
      check: { q: r`$E X_t=0$, $\mathrm{Var}X_t=1$, $\mathrm{Cov}(X_t,X_{t+1})=(-1)^t\cdot0.3$. Stacjonarny?`, o: ['Nie — kowariancja przy h=1 zależy od t', 'Tak', 'Tak, bo wariancja stała', 'Nie wiadomo'], a: 0, why: r`Znak zmienia się z parzystością $t$ — łamie (3).` }
    }),
    LN('Uwaga 2.1: związek ścisłej i słabej', 'Wykład 1 · Uwaga 2.1, s. 7', {
      lec: r`Jeśli proces jest ściśle stacjonarny i spełnia $E[X_t^2]\lt\infty$, to jest również słabo stacjonarny. Zależność odwrotna na ogół nie zachodzi (wyjątek: stacjonarny proces gaussowski).`,
      human: r`<p>Ścisła + skończona wariancja ⇒ słaba. Słaba ⇏ ścisła, chyba że proces jest gaussowski.</p>`,
      why: r`<p>Dowód i kontrprzykład na następnym kroku. Wyjątek gaussowski jest ważny praktycznie: przy normalności wszystko, co ważne, siedzi w średnich i kowariancjach.</p>`,
      gl: ['Proces gaussowski'],
      check: { q: r`Gaussowski proces słabo stacjonarny jest:`, o: ['też ściśle stacjonarny', 'niekoniecznie ściśle stacjonarny', 'iid', 'błądzeniem losowym'], a: 0, why: r`Rozkład normalny wyznaczają średnie i kowariancje.` }
    }),
    KEEP('Uwaga 2.1: ścisła'),
    KEEP('Diagnoza „na oko”'),
    KEEP('X_t=(1+t/100)Z_t')
  ] },
  /* ===================== 6. ACVF I ACF ===================== */
  { id: 'l6', title: '6. Autokowariancja i autokorelacja', steps: [
    LN('Definicja 2.3: funkcja autokowariancji $\\gamma(h)$', 'Wykład 1 · Definicja 2.3, s. 7', {
      gl: ['Funkcja autokowariancji (ACVF)'],
      lec: r`Dla procesu słabo stacjonarnego $\{X_t\}$ funkcję $\gamma:\mathbb Z\to\mathbb R$, $\ \gamma(h)=\mathrm{Cov}(X_t,X_{t+|h|})=E[(X_t-\mu)(X_{t+|h|}-\mu)]$, nazywamy <b>funkcją autokowariancji</b>. Zauważmy, że $\gamma(0)=\mathrm{Var}(X_t)$.`,
      sym: [[r`$\gamma:\mathbb Z\to\mathbb R$`, r`dla każdego całkowitego opóźnienia $h$ jedna liczba rzeczywista`], [r`$h$`, r`opóźnienie (lag) — odstęp w czasie`], [r`$|h|$`, r`moduł: dla ujemnych $h$ bierzemy ten sam odstęp „w drugą stronę”`], [r`$\mu$`, r`wspólna średnia (warunek 2)`], [r`„auto”`, r`kowariancja procesu z <b>samym sobą</b> (przesuniętym)`]],
      human: r`<p>$\gamma(h)$ mówi, jak bardzo wartość <b>teraz</b> i wartość <b>za $h$ kroków</b> „chodzą razem”: dodatnia — gdy jedna nad średnią, druga też; ujemna — przeciwnie; 0 — brak liniowego związku.</p>`,
      why: r`<p>Dzięki stacjonarności to <b>jedna liczba na każde $h$</b> (zamiast tabeli dla każdej pary chwil). Ta funkcja to „odcisk palca” procesu — po niej rozpoznajemy modele (MA: zeruje się po $q$; AR: gaśnie).</p>`,
      props: [r`$\gamma(0)=\mathrm{Cov}(X_t,X_t)=\mathrm{Var}X_t\ge0$.`, r`Symetria $\gamma(h)=\gamma(-h)$ — stąd $|h|$ w definicji.`, r`Ma jednostki „kwadrat jednostek danych” (np. °C²) — trudno porównywać różne szeregi ⇒ ACF.`],
      ex: r`<p>Biały szum: $\gamma(0)=\sigma^2$, $\gamma(h)=0$ ($h\ne0$). AR(1) z $\phi=0.8$, $\sigma^2=1$: $\gamma(h)=\frac{0.8^{|h|}}{0.36}$, np. $\gamma(0)\approx2.78$, $\gamma(1)\approx2.22$.</p>`,
      pit: r`<p>$\gamma$ jest zdefiniowana <b>tylko</b> dla procesu słabo stacjonarnego. Dla błądzenia losowego „$\gamma(h)$” nie istnieje (kowariancja zależy od $t$).</p>`,
      check: { q: r`$\gamma(0)$ to:`, o: ['wariancja $X_t$', 'średnia', 'korelacja', 'zawsze 1'], a: 0, why: r`Kowariancja z samym sobą.` }
    }),
    LN('Definicja 2.4: funkcja autokorelacji $\\rho(h)$', 'Wykład 1 · Definicja 2.4, s. 7', {
      gl: ['Funkcja autokorelacji (ACF)'],
      lec: r`Funkcję $\rho:\mathbb Z\to[-1,1]$, $\ \rho(h)=\frac{\gamma(h)}{\gamma(0)}=\frac{\mathrm{Cov}(X_t,X_{t+|h|})}{\mathrm{Var}(X_t)}$ nazywamy <b>funkcją autokorelacji</b> (ACF).`,
      sym: [[r`$[-1,1]$`, r`wartości zawsze w tym przedziale, bo Tw. 3.1(3) daje $|\gamma(h)|\le\gamma(0)$ (nierówność Cauchy’ego–Schwarza), więc $|\gamma(h)/\gamma(0)|\le1$`], [r`$\gamma(h)/\gamma(0)$`, r`normalizacja: dzielimy przez wariancję`]],
      human: r`<p>To samo co $\gamma$, ale <b>bez jednostek</b>: zwykła korelacja Pearsona między „teraz” a „za $h$”. $\rho=0.8$ — silny dodatni związek.</p>`,
      why: r`<p><b>Dlaczego dzielimy przez $\gamma(0)$, a nie przez $\sqrt{\mathrm{Var}X_t\mathrm{Var}X_{t+h}}$?</b> Bo przy stacjonarności obie wariancje to $\gamma(0)$, więc $\sqrt{\gamma(0)\gamma(0)}=\gamma(0)$ — wychodzi dokładnie korelacja Pearsona.</p><p>ACF pozwala porównywać szeregi o różnych skalach i jest podstawowym narzędziem identyfikacji modeli.</p>`,
      props: [r`$\rho(0)=1$ zawsze.`, r`$\rho(h)=\rho(-h)$ — rysujemy tylko $h\ge0$.`, r`$|\rho(h)|\le1$.`, r`Skalowanie $X_t$ (np. zmiana jednostek) nie zmienia $\rho$.`],
      ex: r`<p>AR(1): $\rho(h)=\phi^{|h|}$. MA(1): $\rho(1)=\frac\theta{1+\theta^2}$, $\rho(h)=0$ dla $|h|\ge2$.</p>`,
      check: { q: r`Pomnożenie szeregu przez 10 zmienia:`, o: ['$\\gamma(h)$ (100 razy), ale nie $\\rho(h)$', 'tylko $\\rho(h)$', 'oba', 'żadne'], a: 0, why: r`$\mathrm{Cov}(10X,10Y)=100\mathrm{Cov}$; w ilorazie 100 się skraca.` }
    }),
    KEEP('Tw. 3.1 (1)–(3)'),
    KEEP('Tw. 3.1 (4)'),
    KEEP('Czy $\\gamma(0)=1$'),
    KEEP('$\\gamma(0)=4$')
  ] },
  /* ===================== 7. TW. 3.2, 3.3 ===================== */
  { id: 'l7', title: '7. Tw. 3.2–3.3: szum, błądzenie, różnicowanie', steps: [
    LN('Twierdzenie 3.2 — o czym jest', 'Wykład 1 · Twierdzenie 3.2, s. 8', {
      lec: r`1. Proces białego szumu $WN(0,\sigma^2)$ jest słabo stacjonarny. 2. Proces błądzenia losowego $X_t=\sum_{j=1}^tU_j$ dla $U_j\sim$ i.i.d.$(0,\sigma^2)$ z warunkiem $X_0=0$ nie jest stacjonarny.`,
      sym: [[r`i.i.d.$(0,\sigma^2)$`, r`niezależne, jednakowo rozłożone, średnia 0, wariancja $\sigma^2$`]],
      human: r`<p>Dwa „wzorcowe” przypadki: najprostszy proces stacjonarny i najprostszy niestacjonarny. Oba zbudowane z tego samego szumu — różnica: sumujemy czy nie.</p>`,
      why: r`<p>Pokazuje <b>metodę</b> sprawdzania stacjonarności: policz $E X_t$, $\mathrm{Var}X_t$, $\mathrm{Cov}(X_t,X_{t+h})$ i zobacz, czy zależą od $t$.</p>`
    }),
    KEEP('Tw. 3.2 (1)'),
    KEEP('Tw. 3.2 (2)'),
    KEEP('Wachlarz błądzenia losowego'),
    LN('Twierdzenie 3.3 i operator ∇ — o czym jest', 'Wykład 1 · Twierdzenie 3.3, s. 9', {
      gl: ['Operator przesunięcia wstecz B', 'Operator różnicowania ∇'],
      lec: r`Błądzenie z dryfem $X_t=\delta+X_{t-1}+U_t$, $X_0=0$, $U_t\sim$ i.i.d.$(0,\sigma^2)$, $\delta\ne0$, jest niestacjonarne. Jednak proces pierwszych przyrostów $\nabla X_t=X_t-X_{t-1}$ jest stacjonarny. W dowodzie: $\nabla=(1-B)$, gdzie $BX_t=X_{t-1}$.`,
      sym: [[r`$B$`, r`operator przesunięcia wstecz: zamienia ciąg $(X_t)$ na $(X_{t-1})$ — „patrz krok wcześniej”`], [r`$\nabla=1-B$`, r`różnicowanie: $\nabla X_t=X_t-BX_t=X_t-X_{t-1}$`], [r`„przyrost”`, r`zmiana wartości w jednym kroku`]],
      human: r`<p>Sam szereg ucieka (średnia rośnie, wariancja rośnie), ale jego <b>zmiany z kroku na krok</b> zachowują się stabilnie: zawsze średnio $\delta$, z tym samym rozrzutem.</p>`,
      why: r`<p>To pierwsze spotkanie z różnicowaniem — najważniejszym narzędziem „naprawiania” niestacjonarności (Wykład 2 rozwija je dla trendów wielomianowych i sezonu).</p>`,
      props: [r`$B$ jest liniowy: $B(aX_t+bY_t)=aX_{t-1}+bY_{t-1}$.`, r`Potęgi: $B^k X_t=X_{t-k}$; operatory mnożą się jak wielomiany.`]
    }),
    KEEP('Tw. 3.3: błądzenie z dryfem'),
    KEEP('Dla błądzenia (bez dryfu)')
  ] },
  /* ===================== 8. ENERGIA ===================== */
  { id: 'l8', title: '8. Przykład: zapotrzebowanie na energię', steps: [
    KEEP('Wszystkie składowe naraz'),
    KEEP('usuwa sezonowość o okresie 24')
  ] }
]);
