'use strict';
/* =========================================================
   KRAINA 1 — Wykład 1: Wprowadzenie i stacjonarność
   ========================================================= */
World({
  id: 'w1', num: 1, icon: '🌱', title: 'Kraina Stacjonarności', sub: 'Wykład 1: szereg czasowy, składowe, proste modele, stacjonarność, autokowariancja',
  lessons: [
    /* ---------------- L1 ---------------- */
    { id: 'l1', title: 'Czym jest szereg czasowy?', steps: [
      { t: 'text', title: 'Po co nam szeregi czasowe?', html: r`
        <p>Analiza szeregów czasowych to próba podsumowania i uzyskania parametrów statystycznych z punktów ułożonych <b>w porządku chronologicznym</b>. Robimy ją w dwóch celach:</p>
        <ol><li><b>zrozumieć zachowania z przeszłości</b> — jaki mechanizm wygenerował dane;</li><li><b>prognozować przyszłość</b>.</li></ol>
        <p>Zastosowania z wykładu: medycyna, meteorologia, ekonomia, astronomia, socjologia; konkretnie: prognoza popytu/sprzedaży, wskaźników makro (inflacja, PKB), cen akcji i kursów walut, zmian demograficznych i klimatycznych, pogody.</p>` +
        INT(r`Różnica względem „zwykłej” statystyki: tam zwykle zakładamy obserwacje <b>niezależne</b> (kolejność bez znaczenia). Tu <b>kolejność jest wszystkim</b>, a sąsiednie obserwacje są ze sobą powiązane. Cała teoria to opisywanie tej zależności.`) },
      { t: 'text', title: 'Definicja nieformalna i formalna', html:
        DEF('1.1 (nieformalnie)', r`Szereg czasowy to zbiór obserwacji $x_t$ pewnej cechy statystycznej indeksowanych czasem $t\in T$.`) +
        r`<ul><li><b>Szereg ciągły:</b> $T=(a,b)\subseteq\mathbb R$ — pomiar w każdej chwili (np. zapis sejsmografu).</li>
        <li><b>Szereg dyskretny:</b> $T$ przeliczalny, np. $\{1,\dots,n\}$ lub $\mathbb Z$ (miesiące, dni, godziny). <i>Na wykładzie zajmujemy się tymi.</i></li></ul>` +
        DEF('formalna', r`Szereg czasowy $\{X_t\}_{t\in T}$ to <b>proces stochastyczny</b>, w którym dla każdego $t\in T$: $X_t\in L^2(\Omega,\mathcal F,P)$.`) +
        r`<p><b>Rozbiór na części:</b></p><ul>
        <li>$(\Omega,\mathcal F,P)$ — przestrzeń probabilistyczna: $\Omega$ to zbiór wszystkich możliwych „scenariuszy świata” $\omega$, $\mathcal F$ — zdarzenia, którym umiemy przypisać prawdopodobieństwo, $P$ — samo prawdopodobieństwo.</li>
        <li><b>Proces stochastyczny</b> — dla każdej chwili $t$ osobna zmienna losowa $X_t(\omega)$, wszystkie na tej samej przestrzeni (dzięki temu mają sens wspólne rozkłady i kowariancje różnych chwil).</li>
        <li>$X_t\in L^2$ znaczy $E[X_t^2]\lt\infty$. <b>Po co?</b> Z ${G('nierówności Cauchy’ego–Schwarza', 'Nierówność Cauchy’ego–Schwarza')}: $E|X_sX_t|\le\sqrt{E X_s^2}\sqrt{E X_t^2}\lt\infty$, więc wszystkie <b>kowariancje istnieją</b>. A na kowariancjach stoi cała dalsza teoria.</li></ul>` },
      { t: 'text', title: 'Proces vs realizacja', html: r`
        <p>Duża litera $X_t$ — <b>zmienna losowa</b> (coś, co mogło wyjść różnie). Mała $x_t$ — <b>konkretna liczba</b>, którą zaobserwowaliśmy.</p>
        <p>Ustal scenariusz $\omega$. Wtedy $t\mapsto X_t(\omega)=x_t$ to <b>jedna realizacja</b> (trajektoria). Dane w ręku = jedna realizacja. Proces = „maszyna”, która mogła wygenerować wiele innych.</p>` +
        LECT(r`Przykłady z wykładu: miesięczna sprzedaż australijskiego wina czerwonego (I 1980 – VII 1995) oraz miesięczna liczba zgonów w wypadkach (1973–1978). Każda wartość $x_t$ to realizacja zmiennej $X_t$ pochodzącej z pewnego modelu; dopasowanie tego modelu to kluczowy etap analizy.`) +
        WARN(r`Mamy <b>jedną</b> realizację, a chcemy wnioskować o procesie. To możliwe tylko wtedy, gdy proces ma regularność w czasie — stąd <b>stacjonarność</b> (lekcja 4).`) },
      { t: 'viz', title: 'Wiele realizacji jednego procesu', viz: 'realizations',
        read: r`<p><b>Lewy wykres:</b> 30 szarych linii to 30 różnych realizacji <i>tego samego</i> procesu (inne losowania szumu). Żółta to „nasze dane” — jedna z nich. Pionowa turkusowa linia to wybrana chwila $t_0$.</p>
        <p><b>Prawy wykres:</b> zbieramy wartość w chwili $t_0$ z 400 realizacji i robimy histogram. To jest <b>rozkład zmiennej losowej $X_{t_0}$</b>. W praktyce nigdy go nie widzimy (mamy jedną realizację) — tu możemy, bo symulujemy.</p>
        <p><b>Dlaczego tak wygląda:</b></p><ul>
        <li><b>Biały szum / AR(1):</b> przesuwając $t_0$, histogram się <b>nie zmienia</b> — średnia ~0, wariancja stała (dla AR(1) $\frac{\sigma^2}{1-\phi^2}=\frac1{1-0.64}\approx2.78$). To jest stacjonarność „na oko”.</li>
        <li><b>Błądzenie losowe:</b> szare linie rozchodzą się wachlarzem, a histogram <b>poszerza się</b> z $t_0$ — wariancja $=t_0\sigma^2$. Rozkład zależy od czasu ⇒ brak stacjonarności.</li>
        <li><b>AR(1) vs szum:</b> linie AR(1) są „gładsze” — sąsiednie wartości są podobne (dodatnia korelacja $\phi=0.8$), a szum skacze chaotycznie.</li></ul>` },
      { t: 'quiz', q: r`Masz dane o miesięcznej sprzedaży wina 1980–1995. W języku teorii są one…`,
        o: [r`jedną realizacją $\{x_t\}$ procesu $\{X_t\}$`, r`procesem stochastycznym $\{X_t\}$`, r`ciągiem niezależnych zmiennych`, r`szeregiem ciągłym`], a: 0,
        why: r`Dane to konkretne liczby — jedna trajektoria. Proces to model. Niezależności nikt nie zakłada, a miesiące tworzą zbiór przeliczalny.` },
      { t: 'quiz', q: r`Po co w definicji $X_t\in L^2$?`,
        o: [r`Żeby istniały wariancje i kowariancje`, r`Żeby rozkład był normalny`, r`Żeby $X_t$ były niezależne`, r`Żeby $X_t$ były ograniczone`], a: 0,
        why: r`$E X_t^2\lt\infty$ + Cauchy–Schwarz ⇒ $E|X_sX_t|\lt\infty$ ⇒ kowariancje skończone.` }
    ] },
    /* ---------------- L2 ---------------- */
    { id: 'l2', title: 'Składowe szeregu i etapy analizy', steps: [
      { t: 'text', title: 'Cztery składowe', html: r`
        <table class="t"><tr><th>Składowa</th><th>Symbol</th><th>Opis z wykładu</th><th>Przykład</th></tr>
        <tr><td><b>Trend</b> (tendencja rozwojowa)</td><td>$m_t$</td><td>długookresowe, monotoniczne lub wygładzone zmiany wynikające z trwałych czynników</td><td>wzrost zużycia prądu z elektryfikacją</td></tr>
        <tr><td><b>Składowa cykliczna</b> (koniunkturalna)</td><td>$c_t$</td><td>długookresowe, rytmiczne wahania wokół trendu, okres <b>dłuższy niż rok</b></td><td>cykl koniunktury 2–10 lat</td></tr>
        <tr><td><b>Składowa sezonowa</b></td><td>$s_t$</td><td>regularne, powtarzalne wahania o <b>stałym okresie $d$</b>, nie dłuższym niż rok</td><td>miesięczny ($d=12$), kwartalny ($d=4$)</td></tr>
        <tr><td><b>Składowa losowa</b> (szum)</td><td>$U_t$ lub $\varepsilon_t$</td><td>niesystematyczne, nieprzewidywalne zakłócenia o charakterze stochastycznym</td><td>nagła zmiana temperatury</td></tr></table>` +
        DEF('Dekompozycja', r`<b>Addytywna:</b> $X_t=m_t+s_t+U_t$. &nbsp; <b>Multiplikatywna:</b> $X_t=m_t\cdot s_t\cdot U_t$. Wybór zależy od sposobu oddziaływania składowych.`) +
        INT(r`<b>Addytywna</b> — wahania mają stałą wielkość w jednostkach (np. ±5 tys. litrów niezależnie od poziomu). <b>Multiplikatywna</b> — wahania są stałym <i>procentem</i> poziomu (np. ±20%), więc rosną razem z trendem.`) },
      { t: 'viz', title: 'Zbuduj własny szereg', viz: 'decomp',
        read: r`<p><b>Duży wykres:</b> gotowy szereg $X_t$ (żółty) i sam trend (przerywany). <b>Trzy małe:</b> poszczególne składowe osobno.</p>
        <p><b>Dlaczego tak wygląda w trybie addytywnym:</b> sezon dodaje do trendu zawsze tę samą falę $s_t$ (amplituda nie zależy od $m_t$), więc „pasmo” wokół trendu ma <b>stałą szerokość</b>. Sezon oscyluje wokół <b>0</b> (warunek $\sum s_j=0$), szum też.</p>
        <p><b>W trybie multiplikatywnym:</b> $X_t=m_t\cdot s_t\cdot U_t$ — sezon oscyluje wokół <b>1</b> (np. 1.2 = „o 20% więcej”). Ta sama względna zmiana przy większym $m_t$ to większa zmiana bezwzględna, więc wahania <b>rozszerzają się jak lejek</b>, gdy trend rośnie. Szum oscyluje wokół 1 ($E U_t\approx1$).</p>
        <p><b>Co charakterystyczne:</b> zmieniając okres $d$ widzisz, co ile kroków powtarza się wzorzec. Lejek to sygnał, że trzeba użyć logarytmu (Kraina 2).</p>` },
      { t: 'text', title: 'Etapy analizy i dobór modelu', html: r`
        <p><b>Typowa analiza (5 etapów):</b></p>
        <ol><li>Analiza podstawowych własności szeregu.</li><li>Niezbędne transformacje danych.</li><li>Dopasowanie modelu.</li><li>Diagnostyka; jeśli model zły — <b>powrót do etapu 3</b>.</li><li>Prognozowanie.</li></ol>
        <p><b>Główne zadanie</b> — identyfikacja modelu. Obserwując realizację $\{X_t\}$ należy:</p>
        <ol><li>określić, które składowe (trend, sezonowość, cykliczność) występują i ustalić postać analityczną funkcji nielosowych;</li>
        <li>skonstruować estymatory dla tych nielosowych funkcji;</li>
        <li>dobrać model dla funkcji losowej (wahań losowych) i estymatory parametrów jej rozkładu.</li></ol>
        <p>Dopasowanie modelu jest konieczne do prognoz; estymujemy parametry na podstawie znanych danych. Szukamy modeli o <b>możliwie najmniejszej liczbie parametrów</b> — model ma być <b>efektywny i oszczędny</b>.</p>
        <p><b>Proces doboru modelu:</b> (1) na podstawie dostępnej informacji wybieramy klasę modeli; (2) wybieramy model próbny; (3) identyfikujemy model próbny; (4) sprawdzamy dopasowanie do danych; (5) ostatecznym testem jest weryfikacja empiryczna.</p>` +
        INT(r`Dlaczego oszczędność? Każdy parametr trzeba oszacować z tych samych danych. Więcej parametrów = każdy oszacowany mniej dokładnie, a model „uczy się szumu” (przeuczenie) i gorzej prognozuje.`) },
      { t: 'quiz', q: r`Sprzedaż lodów rośnie z roku na rok, a w lipcu jest zawsze ok. 40% wyższa niż średnio. Jaki model?`,
        o: ['multiplikatywny', 'addytywny', 'sam trend', 'sam szum'], a: 0, why: r`„O 40%” — efekt proporcjonalny do poziomu ⇒ multiplikatywny.` },
      { t: 'quiz', q: r`Czym sezonowość różni się od cyklu?`,
        o: ['Sezon: stały okres ≤ 1 rok; cykl: zmienny okres > 1 rok', 'Sezon losowy, cykl deterministyczny', 'Cykl ma zawsze okres 12', 'Niczym'], a: 0, why: r`Patrz tabela.` }
    ] },
    /* ---------------- L3 ---------------- */
    { id: 'l3', title: 'Najprostsze modele i ich momenty', steps: [
      { t: 'text', title: 'iid szum i biały szum', html:
        DEF('1.3 iid szum', r`Proces, którego zmienne są <b>niezależne</b>, mają <b>identyczny rozkład</b> i średnią zero.`) +
        DEF('1.4 Biały szum $WN(0,\\sigma^2)$', r`Proces <b>nieskorelowanych</b> zmiennych, każda o średniej 0 i wariancji $\sigma^2$:
        $$E[U_t]=0,\qquad \mathrm{Cov}(U_s,U_t)=\begin{cases}\sigma^2,&s=t\\0,&s\ne t\end{cases}=\sigma^2\,\mathbb 1\{s=t\}.$$`) +
        r`<p>Ponieważ ${G('niezależność ⇒ nieskorelowanie', 'Nieskorelowanie')}: <b>iid$(0,\sigma^2)$ ⇒ $WN(0,\sigma^2)$</b>, ale nie odwrotnie.</p>` +
        EX(r`$Z_t$ iid $N(0,1)$, $X_t=Z_tZ_{t-1}$.` + STEPS([
          [r`$E[X_t]=E[Z_t]E[Z_{t-1}]=0\cdot0=0$`, r`$Z_t$ i $Z_{t-1}$ niezależne, więc $E$ iloczynu = iloczyn $E$`],
          [r`$\mathrm{Var}(X_t)=E[Z_t^2Z_{t-1}^2]=E Z_t^2\,E Z_{t-1}^2=1$`, r`średnia 0, więc $\mathrm{Var}=E[X^2]$; niezależność`],
          [r`$\mathrm{Cov}(X_t,X_{t+1})=E[Z_tZ_{t-1}Z_{t+1}Z_t]=E[Z_t^2]E[Z_{t-1}]E[Z_{t+1}]=0$`, r`trzy różne niezależne zmienne; $E Z_{t-1}=0$ zeruje całość`],
          [r`$\mathrm{Cov}(X_t,X_{t+h})=0$ dla $h\ge2$`, r`$X_t$ i $X_{t+h}$ nie mają wspólnych $Z$ — są niezależne`]
        ]) + r`Więc to <b>biały szum</b>. Ale $X_t$ i $X_{t+1}$ są <b>zależne</b> (oba zawierają $Z_t$: np. $\mathrm{Cov}(X_t^2,X_{t+1}^2)=E Z_t^4-1=2\ne0$). Biały szum ≠ iid!`) },
      { t: 'text', title: 'Błądzenie losowe, dryf, trend liniowy', html:
        DEF('1.5 Błądzenie losowe', r`$X_t=\begin{cases}0,&t=0\\U_1+\dots+U_t,&t>0\end{cases}$, $\{U_t\}$ iid szum. Równoważnie $X_t=X_{t-1}+U_t$.`) +
        DEF('1.6 Błądzenie losowe z dryfem', r`$X_t=\begin{cases}\delta,&t=0\\\delta+X_{t-1}+U_t,&t>0\end{cases}$, $\delta\in\mathbb R\setminus\{0\}$.`) +
        DEF('1.7 Model z trendem liniowym', r`$X_t=\begin{cases}\alpha,&t=0\\\alpha+\beta t+U_t,&t>0\end{cases}$, $\alpha,\beta\ne0$.`) +
        INT(r`Błądzenie: pijany spacerowicz, w każdym kroku losowy krok. Każdy krok zostaje „na zawsze” w pozycji — szoki się <b>kumulują</b>. W trendzie liniowym szum się nie kumuluje: każde $U_t$ wpływa tylko na swoje $X_t$.`) },
      { t: 'calc', title: 'Policzmy momenty każdego modelu', statement: r`Wyznacz $E X_t$, $\mathrm{Var}X_t$ i $\mathrm{Cov}(X_t,X_{t+h})$ ($h\ge0$, $t\ge1$) dla: trendu liniowego, błądzenia losowego, błądzenia z dryfem ($U_t$ iid $(0,\sigma^2)$).`,
        steps: [
          [r`<b>Trend liniowy:</b> $E X_t=E[\alpha+\beta t+U_t]=\alpha+\beta t+E U_t=\alpha+\beta t$.`, r`${G('Liniowość wartości oczekiwanej', 'Liniowość wartości oczekiwanej')}; $\alpha+\beta t$ to liczba (nielosowa), $E U_t=0$.`],
          [r`$\mathrm{Cov}(X_t,X_{t+h})=\mathrm{Cov}(\alpha+\beta t+U_t,\ \alpha+\beta(t+h)+U_{t+h})=\mathrm{Cov}(U_t,U_{t+h})=\sigma^2\mathbb 1\{h=0\}$.`, r`Reguła K3: dodane stałe nie zmieniają kowariancji. Zostaje kowariancja szumu iid: $\sigma^2$ dla $h=0$, 0 dla $h\ne0$. <b>Wariancja stała</b>, ale <b>średnia zależy od $t$</b>.`],
          [r`<b>Błądzenie:</b> $E X_t=E\big[\sum_{j=1}^tU_j\big]=\sum_{j=1}^tE U_j=0$.`, r`Liniowość $E$ (suma skończona, $t$ składników).`],
          [r`$X_{t+h}=X_t+\sum_{j=t+1}^{t+h}U_j$.`, r`Rozdzielamy sumę $U_1+\dots+U_{t+h}$ na pierwsze $t$ wyrazów (to jest $X_t$) i „nowe” wyrazy od $t+1$ do $t+h$.`],
          [r`$\mathrm{Cov}(X_t,X_{t+h})=\mathrm{Cov}(X_t,X_t)+\mathrm{Cov}\Big(X_t,\sum_{j=t+1}^{t+h}U_j\Big)$.`, r`Reguła K5 (addytywność kowariancji w drugim argumencie).`],
          [r`$\mathrm{Cov}\Big(\sum_{i=1}^tU_i,\sum_{j=t+1}^{t+h}U_j\Big)=\sum_{i=1}^t\sum_{j=t+1}^{t+h}\mathrm{Cov}(U_i,U_j)=0$.`, r`K6 (${G('dwuliniowość', 'Dwuliniowość kowariancji')}). W każdej parze $i\le t\lt j$, więc $i\ne j$ i $\mathrm{Cov}(U_i,U_j)=0$. „Przeszłość” nie jest skorelowana z „nowymi szokami”.`],
          [r`$\mathrm{Var}(X_t)=\mathrm{Var}\Big(\sum_{j=1}^tU_j\Big)=\sum_{j=1}^t\mathrm{Var}(U_j)=t\sigma^2$.`, r`K8: zmienne nieskorelowane ⇒ wariancja sumy = suma wariancji ($t$ razy $\sigma^2$).`],
          [r`Zatem $\ \mathrm{Cov}(X_t,X_{t+h})=t\sigma^2$.`, r`Zależy od $t$, nie tylko od $h$! Ogólnie $\mathrm{Cov}(X_s,X_t)=\sigma^2\min(s,t)$.`],
          [r`<b>Błądzenie z dryfem:</b> $X_t=\delta(t+1)+\sum_{j=1}^tU_j$ (przy $X_0=\delta$), więc $E X_t=\delta(t+1)$, $\mathrm{Var}X_t=t\sigma^2$.`, r`Rozpisanie rekurencji: $X_1=\delta+\delta+U_1=2\delta+U_1$, $X_2=3\delta+U_1+U_2$, … Część deterministyczna dodaje się do średniej, losowa jest jak zwykłe błądzenie. (W Tw. 3.3 przyjmuje się $X_0=0$, wtedy $E X_t=\delta t$.)`]
        ],
        end: r`<table class="t"><tr><th>Model</th><th>$E X_t$</th><th>$\mathrm{Var}X_t$</th><th>$\mathrm{Cov}(X_t,X_{t+h})$</th></tr>
        <tr><td>iid / WN</td><td>0</td><td>$\sigma^2$</td><td>$\sigma^2\mathbb 1\{h=0\}$</td></tr>
        <tr><td>trend liniowy</td><td>$\alpha+\beta t$</td><td>$\sigma^2$</td><td>$\sigma^2\mathbb 1\{h=0\}$</td></tr>
        <tr><td>błądzenie</td><td>0</td><td>$t\sigma^2$</td><td>$t\sigma^2$</td></tr>
        <tr><td>błądzenie z dryfem</td><td>$\delta(t+1)$</td><td>$t\sigma^2$</td><td>$t\sigma^2$</td></tr></table>` },
      { t: 'viz', title: 'Galeria modeli', viz: 'basicModels',
        read: r`<p><b>iid szum (lewy górny):</b> skacze chaotycznie wokół 0, bez pamięci — każda wartość niezależna od poprzedniej. Rozrzut ten sam na całym wykresie (stała wariancja).</p>
        <p><b>Błądzenie losowe (prawy górny):</b> to <b>suma</b> szumu z lewego panelu. Ma długie „wędrówki” w górę i w dół, choć $E X_t=0$ — bo każdy szok zostaje na zawsze. Często wygląda, jakby miało trend — to złudzenie (losuj kilka razy: kierunek się zmienia).</p>
        <p><b>Błądzenie z dryfem (lewy dolny):</b> to samo + stałe pchnięcie $\delta$ w każdym kroku. Przerywana linia to średnia $E X_t$; ścieżka oddala się od niej coraz bardziej (rozrzut $\sim\sqrt t$).</p>
        <p><b>Trend liniowy (prawy dolny):</b> prosta + szum. Wahania wokół prostej mają <b>stałą</b> wielkość i ścieżka <b>wraca</b> do prostej — w przeciwieństwie do dryfu, gdzie odchylenie od $\delta t$ nie ma tendencji do powrotu.</p>
        <p><b>Jak odróżnić dryf od trendu:</b> przy trendzie odchylenia od prostej są krótkotrwałe; przy dryfie — długie, wędrujące. Pierwsze usuwamy <b>odjęciem trendu</b>, drugie <b>różnicowaniem</b>.</p>` },
      { t: 'quiz', q: r`Który proces jest białym szumem, ale nie iid?`,
        o: [r`$X_t=Z_tZ_{t-1}$, $Z_t$ iid $N(0,1)$`, r`$X_t=Z_t$`, r`$X_t=Z_1+\dots+Z_t$`, r`$X_t=1+Z_t$`], a: 0, why: r`Patrz przykład wyżej. $1+Z_t$ ma średnią 1.` },
      { t: 'num', q: r`Błądzenie losowe, $\sigma^2=2$. Ile wynosi $\mathrm{Cov}(X_5,X_9)$?`, a: 10, tol: 0.001, why: r`$\sigma^2\min(5,9)=2\cdot5=10$. Wspólne są szoki $U_1..U_5$.` }
    ] },
    /* ---------------- L4 ---------------- */
    { id: 'l4', title: 'Stacjonarność ścisła i słaba', steps: [
      { t: 'text', title: 'Idea', html: r`<p>Stacjonarność to kluczowe założenie pozwalające na wnioskowanie: <b>prawa rządzące procesem nie zmieniają się w czasie</b>. Wtedy różne fragmenty jednej realizacji są jak powtórzenia tego samego eksperymentu i możemy uśredniać po czasie (np. liczyć $\hat\gamma(h)$ z wielu par oddalonych o $h$).</p>` +
        DEF('2.1 Stacjonarność ścisła', r`$\{X_t\}_{t\in\mathbb Z}$ jest ściśle stacjonarny, jeśli dla każdego $n\in\mathbb N_+$ i każdego $h\in\mathbb Z$ łączny rozkład $(X_1,\dots,X_n)$ jest taki sam jak $(X_{1+h},\dots,X_{n+h})$.`) +
        INT(r`Wytnij dowolne okienko i przesuń w czasie — statystycznie nie da się odróżnić. Dotyczy <b>całych rozkładów</b> wszystkich wymiarów — bardzo mocny warunek, trudny do sprawdzenia.`) +
        DEF('2.2 Stacjonarność słaba (w szerszym sensie)', r`<ol><li>$E[X_t^2]\lt\infty$ dla każdego $t$;</li><li>$E[X_t]=\mu$ — stała;</li><li>$\mathrm{Cov}(X_s,X_{s+h})=\mathrm{Cov}(X_t,X_{t+h})=\gamma(h)$ dla wszystkich $s,t,h$ — kowariancja zależy <b>tylko od odstępu</b>.</li></ol>`) +
        r`<p>Warunek 3 z $h=0$ daje: $\mathrm{Var}(X_t)=\gamma(0)$ — <b>stała wariancja</b>. Warunek 3 to też dokładnie to, co pozwala ${G('zamieniać kowariancję na γ', 'Zamiana kowariancji na autokowariancję')}.</p>` },
      { t: 'proof', title: r`Uwaga 2.1: ścisła + $E X_t^2\lt\infty$ ⇒ słaba`,
        statement: r`Jeśli $\{X_t\}$ ściśle stacjonarny i $E X_t^2\lt\infty$, to jest słabo stacjonarny. Odwrotnie na ogół nie (wyjątek: proces gaussowski).`,
        steps: [
          [r`Warunek 1 mamy z założenia.`, null],
          [r`Ścisła z $n=1$: $X_1$ i $X_{1+h}$ mają <b>ten sam rozkład</b> ⇒ $E X_{1+h}=E X_1=:\mu$ dla każdego $h$.`, r`Wartość oczekiwana zależy tylko od rozkładu. Ten sam rozkład ⇒ ta sama średnia. Każdą chwilę $t$ zapiszemy jako $1+h$.`],
          [r`Ścisła z $n=2$ (para chwil $s$, $s+h$ przesunięta o $t-s$): $(X_s,X_{s+h})\overset{d}=(X_t,X_{t+h})$ ⇒ $\mathrm{Cov}(X_s,X_{s+h})=\mathrm{Cov}(X_t,X_{t+h})$.`, r`Kowariancja $E[X_sX_{s+h}]-\mu^2$ jest funkcją <b>łącznego</b> rozkładu pary. Ta sama łączna para rozkładów ⇒ ta sama kowariancja. Skończoność z $L^2$.`],
          [r`<b>Odwrotność nie zachodzi:</b> np. $X_t$ niezależne, dla parzystych $t$: $N(0,1)$, dla nieparzystych: jednostajny na $[-\sqrt3,\sqrt3]$ (też średnia 0, wariancja 1).`, r`Średnia i kowariancje te same w każdej chwili ⇒ słabo stacjonarny. Ale rozkład $X_1$ ≠ rozkład $X_2$ ⇒ nie ściśle.`],
          [r`<b>Wyjątek gaussowski:</b> rozkład wielowymiarowy normalny jest w pełni wyznaczony przez wektor średnich i macierz kowariancji.`, r`Słaba stacjonarność ⇒ $(X_1..X_n)$ i $(X_{1+h}..X_{n+h})$ mają te same średnie ($\mu$) i te same kowariancje ($\gamma(i-j)$) ⇒ ten sam rozkład normalny ⇒ ściśle stacjonarny.`]
        ] },
      { t: 'viz', title: 'Diagnoza „na oko”', viz: 'stationarity',
        read: r`<p>Szary — szereg. Żółty — <b>średnia w oknie</b> (z ostatnich „Okno” obserwacji). Turkusowy pas — średnia $\pm2$ <b>odchylenia standardowe w oknie</b>. Przesuwając okno w czasie, sprawdzamy, czy „lokalne” średnia i wariancja są stałe — tak jak wymagają warunki 2 i 3 (dla $h=0$).</p>
        <ul><li><b>Biały szum, AR(1):</b> pas jest poziomy i ma stałą szerokość (drobne falowanie to losowość estymacji z okna). AR(1) „płynie” wolniej, ale wraca do tej samej średniej.</li>
        <li><b>Błądzenie:</b> żółta linia wędruje bez powrotu — lokalna średnia się zmienia (ostrzej: wariancja $t\sigma^2$ rośnie).</li>
        <li><b>Trend:</b> pas wznosi się — łamie warunek 2.</li>
        <li><b>Rosnąca wariancja:</b> średnia pozioma, ale pas się rozszerza — łamie warunek 3 dla $h=0$.</li>
        <li><b>Sezonowość:</b> średnia faluje okresowo — łamie warunek 2. (Przy oknie równym okresowi falowanie znika — średnia z pełnego okresu „gubi” sezon!)</li></ul>
        <p><b>Uwaga:</b> to tylko heurystyka. Większe okno = gładsze linie, ale wolniejsza reakcja.</p>` },
      { t: 'quiz', q: r`$X_t=(1+t/100)Z_t$, $Z_t$ iid $N(0,1)$. Który warunek łamie?`,
        o: ['3 (dla h=0: wariancja zależy od t)', '2', '1', 'żaden'], a: 0, why: r`$E X_t=0$, ale $\mathrm{Var}X_t=(1+t/100)^2$.` },
      { t: 'quiz', q: r`Co jest zawsze prawdą?`,
        o: [r`ścisła + $E X_t^2<\infty$ ⇒ słaba`, 'słaba ⇒ ścisła', 'ścisła ⇒ słaba (bez założeń)', 'słaba ⇒ gaussowski'], a: 0,
        why: r`$X_t=u_t$ z szumem iid bez wariancji (np. $u_t=\pm2^k$ z prawd. $\frac12\cdot2^{-k}$, $Eu_t^2=2+4+8+\dots=\infty$) jest ściśle stacjonarny, ale nie słabo — stąd potrzebne $E X_t^2\lt\infty$.` }
    ] },
    /* ---------------- L5 ---------------- */
    { id: 'l5', title: 'Autokowariancja, ACF i ich własności', steps: [
      { t: 'text', title: 'Definicje — i co znaczy każdy symbol', html:
        DEF('2.3 Funkcja autokowariancji', r`Dla procesu słabo stacjonarnego: $\gamma:\mathbb Z\to\mathbb R$, $$\gamma(h)=\mathrm{Cov}(X_t,X_{t+|h|})=E\big[(X_t-\mu)(X_{t+|h|}-\mu)\big].$$ $\gamma(0)=\mathrm{Var}(X_t)$.`) +
        r`<ul><li><b>Dlaczego to funkcja tylko $h$?</b> Bo warunek 3 słabej stacjonarności mówi, że wynik nie zależy od $t$ — wybór $t$ jest dowolny.</li>
        <li><b>Dlaczego $|h|$?</b> Dla ujemnego $h$ para $(X_t,X_{t+h})$ to ta sama para co $(X_{t+h},X_t)$, przesunięta — więc wynik jak dla $|h|$ (formalnie: symetria, dowód niżej).</li>
        <li><b>Dlaczego $(X_t-\mu)$?</b> To definicja kowariancji: iloczyn odchyleń od średnich. Średnia jest wspólna ($\mu$) dzięki warunkowi 2.</li></ul>` +
        DEF('2.4 Funkcja autokorelacji (ACF)', r`$\rho:\mathbb Z\to[-1,1]$, $\ \rho(h)=\dfrac{\gamma(h)}{\gamma(0)}=\dfrac{\mathrm{Cov}(X_t,X_{t+|h|})}{\mathrm{Var}(X_t)}$.`) +
        r`<p><b>Skąd dzielenie przez $\gamma(0)$?</b> Zwykła korelacja Pearsona to $\frac{\mathrm{Cov}(X,Y)}{\sqrt{\mathrm{Var}X\,\mathrm{Var}Y}}$. Tu $X=X_t$, $Y=X_{t+h}$, a obie wariancje równe $\gamma(0)$ (stacjonarność). Więc $\sqrt{\gamma(0)\gamma(0)}=\gamma(0)$ — to <b>ta sama korelacja Pearsona</b>, tylko między „dziś” a „za $h$ kroków”.</p>` +
        INT(r`$\rho(h)$ odpowiada na pytanie: <i>jak silnie wartość teraz jest liniowo powiązana z wartością za $h$ kroków?</i> $\rho(h)=0.8$ — mocno i w tę samą stronę; $-0.5$ — umiarkowanie w przeciwną; $0$ — brak liniowej zależności. Wykres $\rho(h)$ dla $h=0,1,2,\dots$ to „odcisk palca” procesu.`) },
      { t: 'proof', title: 'Tw. 3.1 (1)–(3): nieujemność, symetria, ograniczoność',
        statement: r`$\{X_t\}$ słabo stacjonarny ⇒ (1) $\gamma(0)\ge0$; (2) $\gamma(h)=\gamma(-h)$; (3) $|\gamma(h)|\le\gamma(0)$.`,
        idea: r`Każdy punkt to przetłumaczenie znanej własności kowariancji: K1 (z samą sobą = wariancja), K2 (symetria), Cauchy–Schwarz.`,
        steps: [
          [r`<b>(1)</b> $\gamma(0)=\mathrm{Cov}(X_t,X_t)$`, r`Definicja $\gamma$ z $h=0$.`],
          [r`$=\mathrm{Var}(X_t)=E[(X_t-\mu)^2]\ge0$.`, r`K1. Wartość oczekiwana kwadratu (liczby nieujemnej) jest nieujemna.`],
          [r`<b>(2)</b> Weź $h$ dowolne. $\ \gamma(h)=\mathrm{Cov}(X_t,X_{t+h})$`, r`Definicja (przez chwilę bez modułu, żeby pokazać, skąd moduł się bierze).`],
          [r`$=\mathrm{Cov}(X_{t+h},X_t)$`, r`K2: symetria kowariancji ($ab=ba$ pod wartością oczekiwaną).`],
          [r`Podstaw $s=t+h$, czyli $t=s-h$: $\ =\mathrm{Cov}(X_s,X_{s-h})$`, r`Tylko zmiana nazwy zmiennej.`],
          [r`$=\gamma(-h)$`, r`${G('Odejmujemy indeksy', 'Zamiana kowariancji na autokowariancję')}: $(s-h)-s=-h$. Wolno, bo z warunku 3 wynik nie zależy od $s$.`],
          [r`<b>(3)</b> Niech $U=X_t-\mu$, $V=X_{t+h}-\mu$. Wtedy $\gamma(h)=E[UV]$.`, r`Definicja kowariancji.`],
          [r`$|E[UV]|\le\sqrt{E[U^2]}\sqrt{E[V^2]}$`, r`${G('Nierówność Cauchy’ego–Schwarza', 'Nierówność Cauchy’ego–Schwarza')} (dowód „parabolowy” w Krainie 0, lekcja 1).`],
          [r`$=\sqrt{\mathrm{Var}X_t}\sqrt{\mathrm{Var}X_{t+h}}=\sqrt{\gamma(0)}\sqrt{\gamma(0)}=\gamma(0)$.`, r`$E[U^2]=\mathrm{Var}(X_t)$, a każda wariancja to $\gamma(0)$ (stacjonarność).`]
        ],
        end: r`Dla ACF: $\rho(0)=1$, $\rho(h)=\rho(-h)$, $|\rho(h)|\le1$. Dlatego wystarczy rysować ACF dla $h\ge0$, a słupek przy $h=0$ zawsze ma wysokość 1.` },
      { t: 'proof', title: r`Tw. 3.1 (4): dodatnia półokreśloność $\Gamma_n$`,
        statement: r`Macierz $\Gamma_n=[\gamma(i-j)]_{i,j=1}^n$ jest dodatnio półokreślona: $a^T\Gamma_na\ge0$ dla każdego $a\in\mathbb R^n$.`,
        idea: r`„Dodatnio półokreślona” = forma kwadratowa nigdy nie jest ujemna. Pokażemy, że $a^T\Gamma_na$ to <b>wariancja</b> pewnej zmiennej — a wariancja nie bywa ujemna.`,
        steps: [
          [r`Jak wygląda $\Gamma_n$: $\ \begin{pmatrix}\gamma(0)&\gamma(1)&\cdots&\gamma(n-1)\\\gamma(1)&\gamma(0)&\cdots&\gamma(n-2)\\\vdots&&\ddots&\vdots\\\gamma(n-1)&\cdots&\gamma(1)&\gamma(0)\end{pmatrix}$`, r`Element $(i,j)$ to $\gamma(i-j)$; na przekątnej $i=j$ ⇒ $\gamma(0)$; symetryczna, bo $\gamma(i-j)=\gamma(j-i)$. To macierz kowariancji wektora $(X_1,\dots,X_n)$.`],
          [r`Weź dowolne $a=(a_1,\dots,a_n)^T$ i zmienną $Y=\sum_{i=1}^na_iX_i$.`, r`Pomysł: szukamy wielkości, o której <b>wiemy</b>, że jest $\ge0$, i która rozpisuje się na $a^T\Gamma_na$.`],
          [r`$a^T\Gamma_na=\sum_{i=1}^n\sum_{j=1}^na_i\,\gamma(i-j)\,a_j$`, r`Definicja formy kwadratowej: $a^TMa=\sum_i\sum_ja_iM_{ij}a_j$ (wymnażanie wiersz × macierz × kolumna).`],
          [r`$=\sum_{i=1}^n\sum_{j=1}^na_ia_j\,\mathrm{Cov}(X_i,X_j)$`, r`Zamiana w drugą stronę: $\gamma(i-j)=\mathrm{Cov}(X_i,X_j)$ (stacjonarność).`],
          [r`$=\mathrm{Var}\Big(\sum_{i=1}^na_iX_i\Big)=\mathrm{Var}(Y)\ge0$.`, r`${G('Wariancja sumy', 'Wariancja sumy')} (K7) odczytana od prawej do lewej. Wariancja jest $\ge0$, bo to $E$ kwadratu.`]
        ],
        end: r`<b>Po co to wiedzieć?</b> To <b>test</b>, czy proponowana funkcja w ogóle może być autokowariancją. Same warunki (1)–(3) nie wystarczą — przykład w quizie. Ta własność wróci przy wyborze dzielnika $n$ w $\hat\gamma(h)$ (Kraina 3) i przy równaniach Yule’a–Walkera (Kraina 5).` },
      { t: 'quiz', q: r`Czy $\gamma(0)=1$, $\gamma(\pm1)=0.8$, $\gamma(\pm2)=-0.9$, reszta 0, może być ACVF?`,
        o: ['Nie — nie jest dodatnio półokreślona', 'Tak — spełnia (1)–(3)', 'Nie — bo γ(2)<0', 'Tak — każda symetryczna się nadaje'], a: 0,
        why: r`$a=(1,-1,1)$: $a^T\Gamma_3a=3\gamma(0)-4\gamma(1)+2\gamma(2)=3-3.2-1.8=-2\lt0$. Wariancja $X_1-X_2+X_3$ byłaby ujemna. (Rachunek: 3 wyrazy na przekątnej $\gamma(0)$; pary $(1,2),(2,1),(2,3),(3,2)$ ze znakiem $-$ i $\gamma(1)$; pary $(1,3),(3,1)$ ze znakiem $+$ i $\gamma(2)$.)` },
      { t: 'num', q: r`$\gamma(0)=4$, $\gamma(1)=-1$. Ile wynosi $\rho(-1)$?`, a: -0.25, tol: 0.001, why: r`$\rho(-1)=\rho(1)=-1/4$.` }
    ] },
    /* ---------------- L6 ---------------- */
    { id: 'l6', title: 'Dowody: szum, błądzenie, dryf', steps: [
      { t: 'proof', title: 'Tw. 3.2 (1): biały szum jest słabo stacjonarny',
        statement: r`$\{U_t\}\sim WN(0,\sigma^2)$ jest słabo stacjonarny.`,
        idea: r`Sprawdzamy wprost trzy warunki definicji.`,
        steps: [
          [r`Warunek 1: $E[U_t^2]=\mathrm{Var}(U_t)+(E U_t)^2=\sigma^2+0\lt\infty$.`, r`Z definicji wariancji: $\mathrm{Var}X=E X^2-(EX)^2$, więc $E X^2=\mathrm{Var}X+(EX)^2$.`],
          [r`Warunek 2: $E[U_t]=0$ — nie zależy od $t$.`, r`Definicja WN.`],
          [r`Warunek 3: $\mathrm{Cov}(U_t,U_{t+h})=\sigma^2\mathbb 1\{t=t+h\}=\sigma^2\mathbb 1\{h=0\}$.`, r`Definicja WN: kowariancja $\sigma^2$ dla tej samej chwili, 0 dla różnych. Warunek „$t=t+h$” to po prostu „$h=0$” — <b>$t$ zniknęło</b>, więc wynik zależy tylko od $h$.`]
        ],
        end: r`$\gamma(0)=\sigma^2$, $\gamma(h)=0$ ($h\ne0$); $\rho(0)=1$, $\rho(h)=0$. To „wzorzec braku zależności” — porównujemy z nim reszty modeli.` },
      { t: 'proof', title: 'Tw. 3.2 (2): błądzenie losowe nie jest stacjonarne',
        statement: r`$X_t=\sum_{j=1}^tU_j$, $U_j$ iid $(0,\sigma^2)$, $X_0=0$ — nie jest słabo stacjonarny.`,
        idea: r`Wystarczy jeden złamany warunek. Średnia jest OK, wariancja nie.`,
        steps: [
          [r`$E[X_t]=E\Big[\sum_{j=1}^tU_j\Big]=\sum_{j=1}^tE[U_j]=\sum_{j=1}^t0=0.$`, r`Liniowość $E$ (skończona suma). Warunek 2 spełniony — szukamy dalej.`],
          [r`$\mathrm{Var}(X_t)=\mathrm{Cov}\Big(\sum_{i=1}^tU_i,\sum_{k=1}^tU_k\Big)=\sum_{i=1}^t\sum_{k=1}^t\mathrm{Cov}(U_i,U_k).$`, r`K1 i K6 — wariancja to kowariancja sumy z samą sobą; rozpisujemy na wszystkie pary $(i,k)$.`],
          [r`$=\sum_{i=1}^t\sum_{k=1}^t\sigma^2\mathbb 1\{i=k\}=\sum_{i=1}^t\sigma^2=t\sigma^2.$`, r`Niezależność ⇒ nieskorelowanie: zostają tylko pary z $i=k$ (przekątna tabeli $t\times t$), każda daje $\sigma^2$, jest ich $t$.`],
          [r`Warunek 3 dla $h=0$ wymaga $\mathrm{Var}(X_t)=\gamma(0)$ stałej, a $t\sigma^2$ rośnie z $t$ (do $\infty$).`, r`Sprzeczność ⇒ proces nie jest słabo stacjonarny.`]
        ] },
      { t: 'viz', title: 'Wachlarz błądzenia losowego', viz: 'rwFan',
        read: r`<p><b>Lewy:</b> 60 szarych ścieżek błądzenia (z 500 symulowanych). Żółta — średnia teoretyczna $\delta t$. Turkusowe — granice $\delta t\pm1.96\sigma\sqrt t$, w których w każdej chwili mieści się ok. 95% ścieżek (bo $X_t$ ma odchylenie $\sigma\sqrt t$, a dla sumy wielu szoków rozkład jest w przybliżeniu normalny).</p>
        <p><b>Prawy:</b> wariancja $X_t$ policzona „w poprzek” 500 ścieżek (empiryczna) i teoretyczna $t\sigma^2$. Linia prosta przez zero — wariancja rośnie <b>liniowo</b>, więc odchylenie jak $\sqrt t$ (stąd kształt wachlarza: paraboliczny „lejek” na boki, a nie trójkąt).</p>
        <p><b>Po zaznaczeniu ∇X_t:</b> każda ścieżka zamienia się w ciąg swoich przyrostów $\delta+U_t$ — płaski pas wokół $\delta$ o stałej szerokości, a wariancja w prawym panelu jest pozioma ($=\sigma^2$). To graficzny dowód Tw. 3.3.</p>` },
      { t: 'proof', title: 'Tw. 3.3: błądzenie z dryfem i różnicowanie',
        statement: r`$X_t=\delta+X_{t-1}+U_t$, $X_0=0$, $U_t$ iid $(0,\sigma^2)$, $\delta\ne0$: $\{X_t\}$ niestacjonarny, ale $\nabla X_t=X_t-X_{t-1}$ jest słabo stacjonarny.`,
        idea: r`Rozpisujemy rekurencję do jawnego wzoru, liczymy momenty. Potem różnicujemy i liczymy momenty przyrostów.`,
        steps: [
          [r`$X_1=\delta+X_0+U_1=\delta+U_1$, $\ X_2=\delta+X_1+U_2=2\delta+U_1+U_2$, …`, r`Podstawiamy równanie samo w siebie.`],
          [r`Indukcja: jeśli $X_{t-1}=\delta(t-1)+\sum_{j=1}^{t-1}U_j$, to $X_t=\delta+X_{t-1}+U_t=\delta t+\sum_{j=1}^tU_j.$`, r`Dodajemy jedno $\delta$ i jeden szok $U_t$.`],
          [r`$E[X_t]=\delta t+\sum_{j=1}^tE U_j=\delta t$.`, r`Liniowość $E$; $\delta t$ to liczba.`],
          [r`$\mathrm{Var}(X_t)=\mathrm{Var}\Big(\delta t+\sum_{j=1}^tU_j\Big)=\mathrm{Var}\Big(\sum_{j=1}^tU_j\Big)=t\sigma^2$.`, r`K9: dodanie stałej nie zmienia wariancji; potem rachunek z poprzedniego dowodu.`],
          [r`Średnia i wariancja zależą od $t$ ⇒ <b>niestacjonarny</b> (łamie warunki 2 i 3).`, null],
          [r`Operator ${G('przesunięcia wstecz', 'Operator przesunięcia wstecz B')}: $BX_t=X_{t-1}$; różnicowanie $\nabla=1-B$, więc $\nabla X_t=X_t-X_{t-1}$.`, r`$(1-B)X_t=X_t-BX_t=X_t-X_{t-1}$.`],
          [r`Z równania definiującego: $X_t-X_{t-1}=\delta+U_t$, czyli $Y_t:=\nabla X_t=\delta+U_t$.`, r`Przenosimy $X_{t-1}$ na lewą stronę. Różnicowanie „cofa” sumowanie.`],
          [r`$E[Y_t]=\delta+E[U_t]=\delta$ — stała.`, r`Liniowość $E$.`],
          [r`$\mathrm{Cov}(Y_t,Y_{t+h})=\mathrm{Cov}(\delta+U_t,\delta+U_{t+h})=\mathrm{Cov}(U_t,U_{t+h})=\sigma^2\mathbb 1\{h=0\}$.`, r`K3: stałe $\delta$ znikają z kowariancji. Zostaje kowariancja szumu — zależy tylko od $h$.`],
          [r`$E[Y_t^2]=\mathrm{Var}Y_t+(EY_t)^2=\sigma^2+\delta^2\lt\infty$ ⇒ wszystkie 3 warunki ⇒ $\nabla X_t$ <b>słabo stacjonarny</b>.`, null]
        ],
        end: r`$\nabla X_t$ to biały szum przesunięty o $\delta$. <b>Różnicowanie</b> to podstawowe narzędzie usuwania niestacjonarności typu „błądzenie”.` },
      { t: 'quiz', q: r`Dla błądzenia (bez dryfu) $\mathrm{Cov}(X_t,X_{t+h})$, $h\ge0$, to:`,
        o: [r`$t\sigma^2$`, r`$h\sigma^2$`, r`$(t+h)\sigma^2$`, r`0`], a: 0, why: r`Wspólne są tylko szoki $U_1..U_t$ — patrz lekcja 3.` }
    ] },
    /* ---------------- L7 ---------------- */
    { id: 'l7', title: 'Przykład: zapotrzebowanie na energię', steps: [
      { t: 'text', title: 'Wszystkie składowe naraz', html: r`
        <p>Dzienne i godzinowe zapotrzebowanie na energię elektryczną w systemie elektroenergetycznym:</p>
        <ul><li><b>Trend $m_t$:</b> długookresowy wzrost (rozwój gospodarczy, elektryfikacja).</li>
        <li><b>Sezonowość $s_t$:</b> cykle <b>dobowe</b> (szczyt poranny i wieczorny), <b>tygodniowe</b> (spadek w weekendy), <b>roczne</b> (więcej zimą).</li>
        <li><b>Szum $U_t$:</b> losowe odchylenia — nagłe zmiany temperatury, awarie sieci.</li></ul>
        <p>Surowy szereg jest niestacjonarny w poziomie (trend i cykle). Dopiero usunięcie trendu i różnicowanie sezonowe</p>
        $$\nabla_{24}\nabla X_t=(1-B^{24})(1-B)X_t=X_t-X_{t-1}-X_{t-24}+X_{t-25}$$
        <p>sprowadza szereg do postaci stacjonarnej i pozwala dopasować modele ARMA.</p>` +
        r`<p><b>Rozpisanie:</b> $(1-B^{24})(1-B)=1-B-B^{24}+B^{25}$ (mnożymy jak wielomiany; $B^{24}\cdot B=B^{25}$). <b>Dlaczego $\nabla_{24}$ zabija cykl dobowy:</b> jeśli $s_t=s_{t-24}$ (ta sama godzina dzień wcześniej), to $\nabla_{24}s_t=s_t-s_{t-24}=0$.</p>` +
        KEY(r`Strategia kursu: przekształć do stacjonarności (Kraina 2) → zbadaj zależność ACF/PACF (3, 6) → dopasuj MA/AR/ARMA (4–6) → sprawdź reszty → prognozuj.`) },
      { t: 'quiz', q: r`Który operator usuwa sezonowość o okresie 24?`,
        o: [r`$1-B^{24}$`, r`$(1-B)^{24}$`, r`$B^{24}$`, r`$1-24B$`], a: 0, why: r`$\nabla_{24}X_t=X_t-X_{t-24}$. $(1-B)^{24}$ to 24-krotne zwykłe różnicowanie.` }
    ] }
  ]
});

Gloss('Szereg czasowy', r`Proces stochastyczny $\{X_t\}_{t\in T}$ z $X_t\in L^2$; nieformalnie: obserwacje uporządkowane w czasie.`, 'w1/l1/1');
Gloss('Proces stochastyczny', r`Rodzina zmiennych losowych $\{X_t\}$ indeksowana czasem, na wspólnej przestrzeni $(\Omega,\mathcal F,P)$.`, 'w1/l1/1');
Gloss('Realizacja (trajektoria)', r`$t\mapsto X_t(\omega)=x_t$ dla ustalonego $\omega$. Dane to jedna realizacja.`, 'w1/l1/2');
Gloss('Przestrzeń L²', r`Zmienne z $E[X^2]\lt\infty$; gwarantuje istnienie wariancji i kowariancji.`, 'w1/l1/1');
Gloss('Trend', r`$m_t$ — długookresowa, gładka zmiana poziomu z trwałych przyczyn.`, 'w1/l2/0');
Gloss('Składowa cykliczna', r`$c_t$ — rytmiczne wahania o zmiennym okresie dłuższym niż rok.`, 'w1/l2/0');
Gloss('Sezonowość', r`$s_t$ — regularne wahania o stałym okresie $d\le$ 1 rok.`, 'w1/l2/0');
Gloss('Szum (składowa losowa)', r`$U_t$ — nieprzewidywalne zakłócenia.`, 'w1/l2/0');
Gloss('Dekompozycja addytywna', r`$X_t=m_t+s_t+U_t$ — stała amplituda wahań.`, 'w1/l2/0');
Gloss('Dekompozycja multiplikatywna', r`$X_t=m_ts_tU_t$ — wahania proporcjonalne do poziomu; log ⇒ addytywna.`, 'w1/l2/0');
Gloss('Etapy analizy szeregu', r`Własności → transformacje → model → diagnostyka (ew. powrót) → prognoza.`, 'w1/l2/2');
Gloss('iid szum', r`Niezależne, jednakowo rozłożone, średnia 0.`, 'w1/l3/0');
Gloss('Biały szum WN(0,σ²)', r`Nieskorelowane, średnia 0, wariancja $\sigma^2$: $\mathrm{Cov}(U_s,U_t)=\sigma^2\mathbb 1\{s=t\}$.`, 'w1/l3/0');
Gloss('Błądzenie losowe', r`$X_t=U_1+\dots+U_t$; $E=0$, $\mathrm{Var}=t\sigma^2$, $\mathrm{Cov}(X_s,X_t)=\sigma^2\min(s,t)$.`, 'w1/l3/2');
Gloss('Błądzenie losowe z dryfem', r`$X_t=\delta+X_{t-1}+U_t$; $\nabla X_t=\delta+U_t$ stacjonarne.`, 'w1/l3/1');
Gloss('Model z trendem liniowym', r`$X_t=\alpha+\beta t+U_t$; $E X_t$ zależy od $t$, wariancja stała.`, 'w1/l3/1');
Gloss('Stacjonarność ścisła', r`Rozkłady $(X_1..X_n)$ i $(X_{1+h}..X_{n+h})$ identyczne dla wszystkich $n,h$.`, 'w1/l4/0');
Gloss('Stacjonarność słaba', r`$EX_t^2\lt\infty$, $EX_t=\mu$, $\mathrm{Cov}(X_t,X_{t+h})=\gamma(h)$.`, 'w1/l4/0');
Gloss('Proces gaussowski', r`Wszystkie skończenie wymiarowe rozkłady normalne; słaba ⇔ ścisła stacjonarność.`, 'w1/l4/1');
Gloss('Funkcja autokowariancji (ACVF)', r`$\gamma(h)=\mathrm{Cov}(X_t,X_{t+|h|})$, $\gamma(0)=\mathrm{Var}X_t$.`, 'w1/l5/0');
Gloss('Funkcja autokorelacji (ACF)', r`$\rho(h)=\gamma(h)/\gamma(0)$ — korelacja Pearsona między $X_t$ a $X_{t+h}$.`, 'w1/l5/0');
Gloss('Nierówność Cauchy’ego–Schwarza', r`$|E[UV]|\le\sqrt{EU^2}\sqrt{EV^2}$. Dowód: $E[(V-tU)^2]\ge0$ dla każdego $t$ ⇒ wyróżnik paraboli $\le0$.`, 'w0/l1/4');
Gloss('Dodatnia półokreśloność', r`$a^T\Gamma a\ge0$ dla każdego $a$. Dla $\Gamma_n=[\gamma(i-j)]$: bo $a^T\Gamma_na=\mathrm{Var}(\sum a_iX_i)$.`, 'w1/l5/2');
Gloss('Macierz autokowariancji', r`$\Gamma_n=[\gamma(i-j)]$ — symetryczna, Toeplitza, dodatnio półokreślona.`, 'w1/l5/2');
Gloss('Operator przesunięcia wstecz B', r`$BX_t=X_{t-1}$, $B^kX_t=X_{t-k}$; mnoży się jak zmienna wielomianu.`, 'w1/l6/3');
Gloss('Operator różnicowania ∇', r`$\nabla X_t=(1-B)X_t=X_t-X_{t-1}$.`, 'w1/l6/3');
