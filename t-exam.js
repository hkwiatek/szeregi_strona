'use strict';
/* =========================================================
   ZERÓWKA Z ZESZŁEGO ROKU — 6 pytań, każde rozpisane do końca
   ========================================================= */

/* ---------------- PYTANIE 1 ---------------- */
Topic({
  id: 'e1', group: 'exam', no: 1,
  title: 'Stacjonarność ścisła i słaba + szereg ściśle, ale nie słabo stacjonarny',
  short: 'Dwie definicje, związek między nimi i prosty kontrprzykład: AR(1) z „dzikim” szumem.',
  ask: r`Podaj definicję szeregu <b>słabo</b> i <b>ściśle</b> stacjonarnego oraz wskaż przykład szeregu, który jest <b>ściśle stacjonarny, ale nie jest słabo stacjonarny</b>.`,
  need: [
    r`Definicja ścisłej stacjonarności: rozkłady łączne niezmiennicze na przesunięcia, dla <b>każdego</b> $n$ i <b>każdego</b> $h$.`,
    r`Definicja słabej stacjonarności: <b>trzy</b> warunki — $E X_t^2\lt\infty$, stała średnia, kowariancja zależna tylko od opóźnienia.`,
    r`Związek: ścisła + skończony drugi moment ⇒ słaba; w drugą stronę nie (poza procesem gaussowskim).`,
    r`Kontrprzykład: prosty proces (np. $X_t=u_t$ albo $X_t=0.5X_{t-1}+u_t$) z szumem iid <b>bez skończonej wariancji</b> + <b>uzasadnienie obu części</b>: dlaczego ściśle i dlaczego nie słabo.`
  ],
  answer: ANS([
    [r`<b>Def. (ścisła stacjonarność).</b> Proces $\{X_t\}_{t\in\mathbb Z}$ jest ściśle stacjonarny, jeśli dla każdego $n\in\mathbb N_+$, każdych $t_1,\dots,t_n\in\mathbb Z$ i każdego $h\in\mathbb Z$ wektory $(X_{t_1},\dots,X_{t_n})$ oraz $(X_{t_1+h},\dots,X_{t_n+h})$ mają <b>ten sam rozkład łączny</b>.`, r`Kluczowe słowa: „każdego $n$”, „każdego $h$”, „rozkład łączny”. Na wykładzie z $t_i=i$: $(X_1,\dots,X_n)\overset d=(X_{1+h},\dots,X_{n+h})$.`],
    [r`<b>Def. (słaba stacjonarność).</b> Proces $\{X_t\}$ jest słabo stacjonarny, jeśli: (1) $E X_t^2\lt\infty$ dla każdego $t$; (2) $E X_t=\mu$ nie zależy od $t$; (3) $\mathrm{Cov}(X_t,X_{t+h})=\gamma(h)$ zależy tylko od $h$, nie od $t$.`, r`Trzy warunki — wypisz wszystkie trzy. Warunek (1) jest konieczny, bo bez niego (2) i (3) mogą nie mieć sensu.`],
    [r`<b>Związek.</b> Jeśli proces jest ściśle stacjonarny i $E X_t^2\lt\infty$, to jest słabo stacjonarny. Odwrotnie na ogół nie (wyjątek: proces gaussowski).`, r`Za to zdanie zwykle jest dodatkowy punkt — pokazuje, że rozumiesz, po co jest ten przykład.`],
    [r`<b>Przykład.</b> Szum „z rzutów monetą”: w każdej chwili $t$ rzucamy monetą, aż wypadnie orzeł; jeśli trwało to $k$ rzutów, to $u_t=\pm2^k$ (znak losujemy drugą monetą). Czyli $P(u_t=\pm2^k)=\tfrac12\cdot\tfrac1{2^k}$, $k=1,2,\dots$, i $u_t$ są niezależne. Bierzemy $X_t=0.5X_{t-1}+u_t$ (albo po prostu $X_t=u_t$).`, r`To zwykły AR(1) — tylko szum jest „dziki”: rzadko, ale czasem wylosuje gigantyczną wartość.`],
    [r`<b>Ściśle stacjonarny:</b> $u_t$ są iid, a $X_t=\sum_{j\ge0}0.5^ju_{t-j}$ to <b>ten sam przepis</b> zastosowany do ciągu iid przesuniętego w czasie. Przesunięcie ciągu iid nie zmienia jego rozkładu, więc nie zmienia też rozkładu $(X_{t_1+h},\dots,X_{t_n+h})$.`, r`Dla $X_t=u_t$ jeszcze prościej: ciąg iid — każde okno wygląda tak samo.`],
    [r`<b>Nie jest słabo stacjonarny:</b> $E u_t^2=\sum_{k\ge1}(2^k)^2\cdot\frac1{2^k}=\sum_{k\ge1}2^k=2+4+8+\dots=\infty$. Więc $EX_t^2=\infty$ — warunek (1) nie zachodzi.`, r`Wystarczy obalić jeden warunek. $X_t=u_t+(\text{reszta niezależna od }u_t)$, a dodanie niezależnej reszty nie zmniejszy nieskończonego $Eu_t^2$.`]
  ]),
  parts: [
    P('Ścisła stacjonarność — co dokładnie mówi definicja', r`
      ${DEF('Ścisła stacjonarność (Wykład 1, Def. 2.1)', r`Proces $\{X_t\}_{t\in\mathbb Z}$ jest <b>ściśle stacjonarny</b>, jeśli dla dowolnego $n\in\mathbb N_+$ i dowolnego przesunięcia $h\in\mathbb Z$ łączny rozkład wektora $(X_1,\dots,X_n)$ jest taki sam jak łączny rozkład wektora $(X_{1+h},\dots,X_{n+h})$.`)}
      <table class="t"><tr><th>Symbol</th><th>Znaczenie</th></tr>
      <tr><td>$\{X_t\}_{t\in\mathbb Z}$</td><td>rodzina zmiennych losowych, po jednej na każdą chwilę $t$ (proces stochastyczny)</td></tr>
      <tr><td>$n$</td><td>ile chwil naraz oglądamy: $n=1$ to pojedyncze obserwacje, $n=2$ pary, $n=3$ trójki itd.</td></tr>
      <tr><td>$h$</td><td>przesunięcie w czasie: „to samo okno, ale $h$ kroków później”</td></tr>
      <tr><td>„rozkład łączny”</td><td>pełny opis losowości wektora: wszystkie prawdopodobieństwa typu $P(X_1\le x_1,\dots,X_n\le x_n)$, nie tylko średnie i wariancje</td></tr></table>
      ${INT(r`Wyobraź sobie, że wycinasz z wykresu okno długości $n$ i przesuwasz je po osi czasu. Ścisła stacjonarność mówi: <b>statystycznie każde okno wygląda identycznie</b> — nie da się po samym fragmencie powiedzieć, „która to była godzina”.`)}
      <p><b>Co z tego wynika (konsekwencje, które warto umieć):</b></p>
      <ul>
        <li>$n=1$: każde $X_t$ ma <b>ten sam rozkład brzegowy</b>. Więc jeśli $EX_t$ istnieje, jest stała; jeśli $\mathrm{Var}X_t$ istnieje, jest stała.</li>
        <li>$n=2$: rozkład pary $(X_t,X_{t+h})$ zależy tylko od $h$. Więc jeśli kowariancja istnieje, zależy tylko od $h$.</li>
        <li>Definicja <b>nic nie mówi o momentach</b> — mogą w ogóle nie istnieć. To właśnie wykorzystuje kontrprzykład.</li>
      </ul>`),
    P('Słaba stacjonarność — trzy warunki i po co każdy', r`
      ${DEF('Słaba stacjonarność (Wykład 1, Def. 2.2)', r`Proces $\{X_t\}_{t\in\mathbb Z}$ jest <b>słabo stacjonarny</b> (stacjonarny w szerszym sensie, kowariancyjnie stacjonarny), jeśli:<br>1. $E[X_t^2]\lt\infty$ dla każdego $t$;<br>2. $E[X_t]=\mu\in\mathbb R$ dla każdego $t$;<br>3. $\mathrm{Cov}(X_s,X_{s+h})=\mathrm{Cov}(X_t,X_{t+h})=\gamma(h)$ dla wszystkich $s,t,h\in\mathbb Z$.`)}
      <table class="t"><tr><th>Warunek</th><th>Co znaczy</th><th>Po co</th></tr>
      <tr><td>$E X_t^2\lt\infty$</td><td>proces ma skończony drugi moment („całkowalny z kwadratem”, $X_t\in L^2$)</td><td>bez tego wariancja i kowariancja mogą nie istnieć; z nierówności Cauchy’ego–Schwarza $|E[X_sX_t]|\le\sqrt{EX_s^2\,EX_t^2}\lt\infty$, więc wszystkie kowariancje są dobrze określone. Też $E|X_t|\le\sqrt{EX_t^2}$, więc średnia istnieje.</td></tr>
      <tr><td>$EX_t=\mu$</td><td>poziom procesu się nie zmienia</td><td>wyklucza trend (np. $X_t=\alpha+\beta t+U_t$ ma $EX_t=\alpha+\beta t$)</td></tr>
      <tr><td>$\mathrm{Cov}(X_t,X_{t+h})=\gamma(h)$</td><td>siła zależności zależy tylko od odstępu</td><td>wyklucza rosnącą wariancję (błądzenie losowe: $\mathrm{Var}X_t=t\sigma^2$) i zmieniającą się strukturę zależności; dla $h=0$ daje stałą wariancję $\gamma(0)$</td></tr></table>
      ${INT(r`Słaba stacjonarność sprawdza tylko „dwa pierwsze piętra” rozkładu: średnie i kowariancje. Wszystko, czego potrzebują ACF, modele ARMA i prognozy liniowe.`)}`),
    P(r`Dowód: ścisła + $EX_t^2\lt\infty$ ⇒ słaba`, r`
      <p>Zakładamy ścisłą stacjonarność i $E X_t^2\lt\infty$. Sprawdzamy trzy warunki po kolei.</p>
      ${STEPS([
        [r`(1) $E X_t^2\lt\infty$`, r`to nasze założenie`],
        [r`(2) $X_t\overset d=X_{t+h}$, więc $E X_t=E X_{t+h}$`, r`ścisła stacjonarność z $n=1$: jedna zmienna przesunięta o $h$ ma ten sam rozkład. Wartość oczekiwana zależy <b>tylko od rozkładu</b>, a ten jest wspólny. Średnia istnieje, bo $E|X_t|\le\sqrt{EX_t^2}$.`],
        [r`(3) $(X_t,X_{t+h})\overset d=(X_0,X_h)$`, r`ścisła stacjonarność z $n=2$ i przesunięciem o $-t$`],
        [r`$\mathrm{Cov}(X_t,X_{t+h})=E[X_tX_{t+h}]-\mu^2=E[X_0X_h]-\mu^2=\mathrm{Cov}(X_0,X_h)$`, r`$E[X_tX_{t+h}]$ to funkcja rozkładu łącznego pary — ten sam rozkład daje tę samą liczbę. Wynik zależy tylko od $h$: to jest $\gamma(h)$.`]
      ])}
      ${WARN(r`Bez założenia $EX_t^2\lt\infty$ ten dowód się sypie w punkcie (1) — i to jest dokładnie dziura, w którą trafia kontrprzykład (szum bez skończonej wariancji).`)}`),
    P('Prosty kontrprzykład: szum z rzutów monetą', r`
      <p>Potrzebujemy szumu, który jest iid (to da ścisłą stacjonarność), ale <b>nie ma skończonej wariancji</b> (to zepsuje słabą). Najprostszy taki szum zbudujesz monetą:</p>
      ${DEF('Szum „monetowy”', r`W chwili $t$ rzucasz monetą, aż wypadnie orzeł. Jeśli trwało to $k$ rzutów, to $|u_t|=2^k$; znak $+$ albo $-$ losujesz drugą monetą. Każda chwila — nowe, niezależne rzuty.`)}
      <table class="t"><tr><th>liczba rzutów $k$</th><th>1</th><th>2</th><th>3</th><th>4</th><th>…</th></tr>
      <tr><td>$P(K=k)$</td><td>$\frac12$</td><td>$\frac14$</td><td>$\frac18$</td><td>$\frac1{16}$</td><td>…</td></tr>
      <tr><td>$|u_t|=2^k$</td><td>2</td><td>4</td><td>8</td><td>16</td><td>…</td></tr>
      <tr><td>$u_t^2=4^k$</td><td>4</td><td>16</td><td>64</td><td>256</td><td>…</td></tr>
      <tr><td>wkład do $Eu_t^2$: $4^k\cdot\frac1{2^k}$</td><td>2</td><td>4</td><td>8</td><td>16</td><td>…</td></tr></table>
      ${STEPS([
        [r`$E u_t=0$?`, r`$u_t$ i $-u_t$ są równie prawdopodobne, ale uwaga: nawet $E|u_t|=\sum_k2^k\cdot\frac1{2^k}=1+1+1+\dots=\infty$, więc średnia w ogóle nie jest dobrze określona`],
        [r`$E u_t^2=\sum_{k\ge1}4^k\cdot\frac{1}{2^k}=\sum_{k\ge1}2^k$`, r`wartość oczekiwana = suma (wartość × prawdopodobieństwo); $\frac{4^k}{2^k}=2^k$`],
        [r`$=2+4+8+16+\dots=\infty$`, r`każdy kolejny wyraz jest <b>większy</b>, a nie mniejszy — suma rośnie bez końca`]
      ])}
      ${INT(r`Wielkie wartości są rzadkie ($2^{10}=1024$ zdarza się raz na ~1000), ale ich kwadraty rosną szybciej, niż maleje prawdopodobieństwo. Średni kwadrat „nie ma gdzie się zatrzymać”.`)}`),
    P('Trzy proste procesy z tym szumem — każdy ściśle, żaden słabo', r`
      <table class="t"><tr><th>Proces</th><th>Dlaczego ściśle stacjonarny</th><th>Dlaczego nie słabo</th></tr>
      <tr><td>$X_t=u_t$</td><td>ciąg iid: rozkład dowolnego okna to iloczyn tych samych rozkładów, w którym nie ma $t$</td><td>$EX_t^2=Eu_t^2=\infty$</td></tr>
      <tr><td>$X_t=u_t+0.5\,u_{t-1}$ (MA(1))</td><td>$X_t$ liczone z okna $(u_{t-1},u_t)$ zawsze tym samym wzorem; okna ciągu iid po przesunięciu mają ten sam rozkład</td><td>zawiera $u_t$, niezależne od $0.5u_{t-1}$ ⇒ $EX_t^2=\infty$</td></tr>
      <tr><td>$X_t=0.5\,X_{t-1}+u_t$ (AR(1))</td><td>rozwiązanie $X_t=u_t+0.5u_{t-1}+0.25u_{t-2}+\dots$ — ten sam przepis na przesuniętym ciągu iid</td><td>jak wyżej: zawiera $u_t$ ⇒ $EX_t^2=\infty$</td></tr></table>
      <p><b>Dlaczego dodanie niezależnej reszty $R$ nie „naprawi” wariancji?</b> Dla ustalonej liczby $r$: $(u+r)^2\ge\frac12u^2-r^2$ (bo $u^2=((u+r)-r)^2\le2(u+r)^2+2r^2$). Średnia prawej strony to $\infty$, więc i lewej.</p>
      ${KEY(r`Przepis na egzamin: <b>„dowolny ciąg iid bez skończonej wariancji”</b> jest ściśle, ale nie słabo stacjonarny. Każdy stały wzór (MA, AR z $|\phi|\lt1$) zastosowany do takiego szumu — też.`)}
      ${NOTE(r`W książkach zwykle podaje się <b>rozkład Cauchy’ego</b>. To ta sama idea: Cauchy to iloraz $Z/W$ dwóch niezależnych $N(0,1)$ — gdy $W$ wypadnie blisko zera, iloraz jest ogromny, i to na tyle często, że $EX^2=\infty$. Na egzaminie możesz napisać „iid Cauchy, bo nie ma wariancji” albo użyć szumu monetowego, który łatwo policzyć.`)}`),
    P('Odwrotnie: słabo, ale nie ściśle stacjonarny (warto znać)', r`
      <p>Niezależne $X_t$, dwa różne „losowania” na zmianę:</p>
      <table class="t"><tr><th></th><th>wartości</th><th>$EX_t$</th><th>$EX_t^2$</th></tr>
      <tr><td>$t$ parzyste</td><td>$-1$ lub $+1$ (moneta, po $\frac12$)</td><td>$0$</td><td>$1$</td></tr>
      <tr><td>$t$ nieparzyste</td><td>$-2$ ($\frac18$), $0$ ($\frac34$), $+2$ ($\frac18$)</td><td>$0$</td><td>$4\cdot\frac18+4\cdot\frac18=1$</td></tr></table>
      <ul>
        <li><b>Słabo stacjonarny:</b> średnia zawsze $0$, wariancja zawsze $1$, kowariancje $0$ (niezależne) ⇒ to biały szum $WN(0,1)$.</li>
        <li><b>Nie ściśle:</b> $P(X_0=0)=0$, a $P(X_1=0)=\frac34$ — rozkłady w różnych chwilach są różne.</li>
      </ul>
      ${THM('Wyjątek: proces gaussowski', r`Jeśli $\{X_t\}$ jest gaussowski i słabo stacjonarny, to jest ściśle stacjonarny — bo rozkład normalny jest <b>w całości wyznaczony</b> przez średnie i kowariancje.`)}`),
    P('Jak na egzaminie uzasadniać „jest / nie jest stacjonarny” — szablon', r`
      ${HOW(r`<ol><li>Policz $E X_t$. Zależy od $t$? → <b>nie</b> jest słabo stacjonarny (np. trend $\alpha+\beta t$).</li><li>Policz $\mathrm{Var}X_t$. Zależy od $t$ albo jest $\infty$? → <b>nie</b> (np. błądzenie: $t\sigma^2$).</li><li>Policz $\mathrm{Cov}(X_t,X_{t+h})$ rozpisując sumy (dwuliniowość). Wynik zależy tylko od $h$? → <b>jest</b>.</li></ol>`)}
      <table class="t"><tr><th>Proces</th><th>$EX_t$</th><th>$\mathrm{Var}X_t$</th><th>Słabo stacj.?</th></tr>
      <tr><td>biały szum $WN(0,\sigma^2)$</td><td>$0$</td><td>$\sigma^2$</td><td>✅ $\gamma(0)=\sigma^2$, $\gamma(h)=0$</td></tr>
      <tr><td>iid z $EX^2\lt\infty$</td><td>$\mu$</td><td>$\sigma^2$</td><td>✅ (i ściśle)</td></tr>
      <tr><td>błądzenie $X_t=\sum_{j=1}^tU_j$</td><td>$0$</td><td>$t\sigma^2$</td><td>❌ wariancja rośnie</td></tr>
      <tr><td>z dryfem $X_t=\delta+X_{t-1}+U_t$</td><td>$\delta(t+1)$</td><td>$t\sigma^2$</td><td>❌ średnia i wariancja rosną</td></tr>
      <tr><td>trend $\alpha+\beta t+U_t$</td><td>$\alpha+\beta t$</td><td>$\sigma^2$</td><td>❌ średnia rośnie</td></tr>
      <tr><td>MA(1) $e_t+\theta e_{t-1}$</td><td>$0$</td><td>$\sigma^2(1+\theta^2)$</td><td>✅ dla każdego $\theta$</td></tr>
      <tr><td>AR(1), $|\phi|\lt1$</td><td>$0$</td><td>$\sigma^2/(1-\phi^2)$</td><td>✅</td></tr></table>`, { viz: 'stationarity', read: r`<p>Ruchoma średnia i ruchome ±2 odchylenia w oknie. Dla procesu stacjonarnego pas jest poziomy i stałej szerokości; dla błądzenia rozszerza się; dla trendu przesuwa w górę. To ilustracja warunków (2) i (3), nie formalny test.</p>` })
  ],
  pit: r`<ul><li>Podanie przykładu „słabo, ale nie ściśle” zamiast odwrotnego — czytaj pytanie dwa razy.</li><li>Pominięcie warunku $EX_t^2\lt\infty$ w definicji słabej stacjonarności — a przecież właśnie on obala przykład.</li><li>Napisanie „ten szum nie ma wariancji” <b>bez uzasadnienia</b> — dopisz jedną linijkę rachunku, np. $Eu_t^2=2+4+8+\dots=\infty$.</li><li>Podanie błądzenia losowego $X_t=X_{t-1}+u_t$ jako przykładu — ono nie jest <b>ani</b> ściśle, <b>ani</b> słabo stacjonarne ($\mathrm{Var}X_t=t\sigma^2$).</li><li>W ścisłej stacjonarności pisanie tylko o rozkładach brzegowych ($n=1$) — trzeba „dla każdego $n$”.</li></ul>`,
  cards: [
    [r`Ile warunków ma słaba stacjonarność?`, r`Trzy: $EX_t^2\lt\infty$, $EX_t=\mu$, $\mathrm{Cov}(X_t,X_{t+h})=\gamma(h)$.`],
    [r`Czy każdy ciąg iid jest ściśle stacjonarny?`, r`Tak — rozkład łączny to iloczyn tych samych dystrybuant.`],
    [r`Czy każdy ciąg iid jest słabo stacjonarny?`, r`Nie — tylko gdy $EX_t^2\lt\infty$. Kontrprzykład: szum z rzutów monetą $u_t=\pm2^k$ ($Eu_t^2=2+4+8+\dots=\infty$).`],
    [r`Prosty proces: ściśle, ale nie słabo stacjonarny?`, r`$X_t=0.5X_{t-1}+u_t$ (albo $X_t=u_t$) z szumem iid bez wariancji, np. $u_t=\pm2^k$ z $P=\frac12\cdot2^{-k}$.`],
    [r`Czy $X_t=X_{t-1}+u_t$ jest ściśle stacjonarny?`, r`Nie — to błądzenie losowe, $\mathrm{Var}X_t=t\sigma^2$ rośnie, więc rozkład $X_t$ zmienia się w czasie. Nie jest ani ściśle, ani słabo.`],
    [r`Kiedy słaba ⇒ ścisła?`, r`Dla procesu gaussowskiego (rozkład wyznaczony przez średnie i kowariancje).`],
    [r`Czy biały szum $WN(0,\sigma^2)$ musi być ściśle stacjonarny?`, r`Nie — tylko nieskorelowany; rozkłady mogą się zmieniać (na zmianę $\pm1$ i $\{-2,0,2\}$).`]
  ],
  links: [['w1/l5', '🎓 Kraina 1 · Pojęcie stacjonarności'], ['w1/l7', '🎓 Kraina 1 · Szum, błądzenie, różnicowanie']]
});

/* ---------------- PYTANIE 2 ---------------- */
Topic({
  id: 'e2', group: 'exam', no: 2,
  title: 'AR(p): definicja, ACVF, ACF, PACF, stacjonarność AR(1), identyfikacja rzędu z PACF',
  short: 'Wzory bez dowodów + jak z wykresu PACF odczytać p.',
  ask: r`Zdefiniuj proces AR(p) oraz podaj wzór na autokowariancję, autokorelację, częściową autokorelację oraz warunek stacjonarności procesu AR(1) (bez dowodów). Opisz, jak zidentyfikować rząd modelu AR(p) na podstawie funkcji częściowej autokorelacji.`,
  need: [
    r`Równanie AR(p) z założeniami: $e_t\sim WN(0,\sigma^2)$, $\phi_p\ne0$, rozwiązanie słabo stacjonarne; zapis $\Phi(B)X_t=e_t$.`,
    r`Warunek przyczynowości/stacjonarności: pierwiastki $\Phi(z)$ poza kołem jednostkowym; dla AR(1): $|\phi|\lt1$.`,
    r`ACVF: równania Yule’a–Walkera $\gamma(h)=\sum\phi_j\gamma(h-j)$, $\gamma(0)=\sum\phi_j\gamma(j)+\sigma^2$; dla AR(1) jawnie: $\gamma(h)=\sigma^2\phi^{|h|}/(1-\phi^2)$.`,
    r`ACF: $\rho(h)=\sum\phi_j\rho(h-j)$; AR(1): $\rho(h)=\phi^{|h|}$; wygasa, <b>nie urywa się</b>.`,
    r`PACF: definicja ($\alpha(k)=\phi_{kk}$) i własność: $\alpha(p)=\phi_p$, $\alpha(k)=0$ dla $k\gt p$.`,
    r`Procedura identyfikacji: próbkowa PACF, pasmo $\pm1.96/\sqrt n$, $p$ = ostatnie opóźnienie poza pasmem.`
  ],
  answer: ANS([
    [r`<b>Def.</b> Proces $\{X_t\}$ jest procesem AR(p), jeśli jest słabo stacjonarnym rozwiązaniem równania $X_t=\phi_1X_{t-1}+\dots+\phi_pX_{t-p}+e_t$, gdzie $\{e_t\}\sim WN(0,\sigma^2)$, $\sigma^2\gt0$, $\phi_p\ne0$. Operatorowo: $\Phi(B)X_t=e_t$, $\Phi(z)=1-\phi_1z-\dots-\phi_pz^p$, $BX_t=X_{t-1}$.`, r`Wersja ze stałą: $X_t=c+\sum\phi_iX_{t-i}+e_t$, wtedy $\mu=c/(1-\phi_1-\dots-\phi_p)$.`],
    [r`<b>Warunek:</b> jednoznaczne stacjonarne przyczynowe rozwiązanie istnieje ⇔ $\Phi(z)\ne0$ dla $|z|\le1$. Wtedy $X_t=\sum_{j\ge0}\psi_je_{t-j}$, $\sum|\psi_j|\lt\infty$.`, null],
    [r`<b>AR(1)</b> $X_t=\phi X_{t-1}+e_t$: stacjonarny (przyczynowy) ⇔ $|\phi|\lt1$; wtedy $X_t=\sum_{j\ge0}\phi^je_{t-j}$.`, r`Pierwiastek $\Phi(z)=1-\phi z$ to $z_0=1/\phi$; $|z_0|\gt1\iff|\phi|\lt1$.`],
    [r`<b>Autokowariancja</b> (przyczynowy AR(p)): $\gamma(h)=\phi_1\gamma(h-1)+\dots+\phi_p\gamma(h-p)$ dla $h\ge1$, oraz $\gamma(0)=\phi_1\gamma(1)+\dots+\phi_p\gamma(p)+\sigma^2$. Dla AR(1): $\gamma(h)=\dfrac{\sigma^2\phi^{|h|}}{1-\phi^2}$.`, r`To są równania Yule’a–Walkera.`],
    [r`<b>Autokorelacja:</b> $\rho(h)=\phi_1\rho(h-1)+\dots+\phi_p\rho(h-p)$, $h\ge1$, $\rho(0)=1$. Dla AR(1): $\rho(h)=\phi^{|h|}$. ACF wygasa wykładniczo (lub jako tłumiona sinusoida), <b>nie urywa się</b>.`, null],
    [r`<b>Częściowa autokorelacja:</b> $\alpha(k)=\mathrm{Corr}(X_t-P_{k-1}X_t,\ X_{t-k}-P_{k-1}X_{t-k})$, gdzie $P_{k-1}$ — najlepszy predyktor liniowy na podstawie $X_{t-1},\dots,X_{t-k+1}$. Równoważnie $\alpha(k)=\phi_{kk}$ — ostatni współczynnik w regresji $X_t$ na $X_{t-1},\dots,X_{t-k}$. Dla AR(p): $\alpha(p)=\phi_p\ne0$, $\alpha(k)=0$ dla $k\gt p$. AR(1): $\alpha(1)=\phi$, $\alpha(k)=0$, $k\ge2$.`, null],
    [r`<b>Identyfikacja rzędu:</b> liczymy próbkową PACF $\hat\alpha(k)$, $k=1,2,\dots$ Dla AR(p) przy $k\gt p$: $\hat\alpha(k)\approx N(0,1/n)$, więc rysujemy pasmo $\pm1.96/\sqrt n$. Za $p$ bierzemy <b>ostatnie opóźnienie, dla którego $\hat\alpha(k)$ wychodzi poza pasmo</b>, jeśli dalej słupki są w paśmie. Jednocześnie ACF powinna wygasać stopniowo (to odróżnia AR od MA).`, r`Dopisz przykład: PACF poza pasmem w $k=1,2$, dalej w środku ⇒ AR(2).`]
  ]),
  parts: [
    P('Definicja AR(p) — każdy symbol', r`
      ${DEF('Wykład 5, Def. 1.1', r`Proces $\{X_t\}_{t\in\mathbb Z}$ spełnia równanie autoregresyjne rzędu $p$, jeżeli $X_t=c+\phi_1X_{t-1}+\dots+\phi_pX_{t-p}+e_t$, gdzie $c,\phi_1,\dots,\phi_p\in\mathbb R$, $\phi_p\ne0$, $\{e_t\}\sim WN(0,\sigma^2)$, $\sigma^2\gt0$. Słabo stacjonarne rozwiązanie nazywamy procesem AR(p).`)}
      <table class="t"><tr><th>Symbol</th><th>Znaczenie</th><th>Dlaczego tak</th></tr>
      <tr><td>$\phi_1,\dots,\phi_p$</td><td>wagi przeszłych wartości</td><td>„auto-regresja”: regresja procesu na samego siebie z przeszłości</td></tr>
      <tr><td>$\phi_p\ne0$</td><td>ostatnia waga niezerowa</td><td>inaczej to byłby AR niższego rzędu — rząd ma być dokładnie $p$</td></tr>
      <tr><td>$e_t\sim WN(0,\sigma^2)$</td><td>innowacja, „nowa informacja” w chwili $t$</td><td>nieskorelowane szoki o stałej wariancji</td></tr>
      <tr><td>$\sigma^2\gt0$</td><td>szum naprawdę losowy</td><td>przy $\sigma^2=0$ proces byłby deterministyczny</td></tr>
      <tr><td>$c$</td><td>stała</td><td><b>nie jest średnią!</b> $\mu=\frac{c}{1-\phi_1-\dots-\phi_p}$ (bierzemy $E$ obu stron: $\mu=c+\sum\phi_i\mu$)</td></tr></table>
      ${NOTE(r`Wykład 5, Uwaga 1.1: samo równanie <b>nie przesądza</b>, czy rozwiązanie jest stacjonarne ani przyczynowe. Dlatego potrzebny jest warunek na pierwiastki.`)}
      <p><b>Zapis operatorowy.</b> $B$ — operator przesunięcia wstecz, $BX_t=X_{t-1}$, $B^kX_t=X_{t-k}$. Przenosimy wszystkie $X$ na lewo: $X_t-\phi_1X_{t-1}-\dots-\phi_pX_{t-p}=e_t$, czyli $(1-\phi_1B-\dots-\phi_pB^p)X_t=e_t$, tj. $\Phi(B)X_t=e_t$.</p>`),
    P('Warunek stacjonarności AR(1) i ogólnie AR(p)', r`
      ${THM('Wykład 5, Tw. 2.1', r`Równanie $\Phi(B)X_t=e_t$ ma jednoznaczne słabo stacjonarne i przyczynowe rozwiązanie wtedy i tylko wtedy, gdy $\Phi(z)\ne0$ dla wszystkich $z\in\mathbb C$, $|z|\le1$ (wszystkie pierwiastki <b>poza</b> kołem jednostkowym).`)}
      <p><b>AR(1)</b>: $\Phi(z)=1-\phi z$. Pierwiastek: $1-\phi z_0=0\Rightarrow z_0=1/\phi$. Warunek $|z_0|\gt1\iff\frac1{|\phi|}\gt1\iff|\phi|\lt1$.</p>
      <table class="t"><tr><th>$\phi$</th><th>Co się dzieje</th></tr>
      <tr><td>$|\phi|\lt1$</td><td>stacjonarny i przyczynowy: $X_t=\sum_{j\ge0}\phi^je_{t-j}$; szoki wygasają geometrycznie</td></tr>
      <tr><td>$|\phi|=1$</td><td>brak rozwiązania stacjonarnego ($\phi=1$: błądzenie losowe, $\mathrm{Var}$ rośnie jak $t$)</td></tr>
      <tr><td>$|\phi|\gt1$</td><td>istnieje rozwiązanie stacjonarne, ale <b>nieprzyczynowe</b>: $X_t=-\sum_{j\ge1}\phi^{-j}e_{t+j}$ — zależy od przyszłości (Wykład 5, Uwaga 2.2)</td></tr></table>
      ${INT(r`Skąd $|\phi|\lt1$ „na chłopski rozum”: podstawiaj równanie samo w siebie: $X_t=e_t+\phi X_{t-1}=e_t+\phi e_{t-1}+\phi^2X_{t-2}=\dots=\sum_{j=0}^{k-1}\phi^je_{t-j}+\phi^kX_{t-k}$. Ogon $\phi^kX_{t-k}$ znika tylko, gdy $|\phi|\lt1$. Wtedy wagi $\phi^j$ tworzą szereg geometryczny $\sum|\phi|^j=\frac{1}{1-|\phi|}\lt\infty$.`)}
      <p><b>AR(2)</b> (dobrze znać): warunek ⇔ $\phi_1+\phi_2\lt1$, $\phi_2-\phi_1\lt1$, $|\phi_2|\lt1$ — wnętrze trójkąta.</p>`, { viz: 'ar1', read: r`<p>Przy $|\phi|\lt1$ trajektoria krąży wokół zera, ACF to $\phi^h$. Przy $|\phi|\ge1$ proces „ucieka” — nie ma stałej wariancji.</p>` }),
    P('Autokowariancja i autokorelacja — wzory i skąd się biorą', r`
      <p><b>Wzór ogólny (Yule–Walker).</b> Pomnóż równanie przez $X_{t-h}$ ($h\ge1$) i weź $E$:</p>
      ${STEPS([
        [r`$E[X_tX_{t-h}]=\sum_{j=1}^p\phi_jE[X_{t-j}X_{t-h}]+E[e_tX_{t-h}]$`, r`liniowość $E$`],
        [r`$E[e_tX_{t-h}]=0$ dla $h\ge1$`, r`przyczynowość: $X_{t-h}$ zbudowany z $e_{t-h},e_{t-h-1},\dots$, a $e_t$ nieskorelowane z nimi (biały szum)`],
        [r`$\gamma(h)=\sum_{j=1}^p\phi_j\gamma(h-j),\quad h\ge1$`, r`$E[X_{t-j}X_{t-h}]=\gamma(h-j)$ ze stacjonarności (zależy tylko od odstępu)`],
        [r`$\gamma(0)=\sum_{j=1}^p\phi_j\gamma(j)+\sigma^2$`, r`dla $h=0$: $E[e_tX_t]=E[e_t(\sum\phi_jX_{t-j}+e_t)]=0+E e_t^2=\sigma^2$`],
        [r`$\rho(h)=\sum_{j=1}^p\phi_j\rho(h-j),\quad h\ge1$`, r`dzielimy przez $\gamma(0)$`]
      ])}
      <p><b>AR(1) jawnie:</b> $\gamma(h)=\phi\gamma(h-1)$ ⇒ $\gamma(h)=\phi^h\gamma(0)$; $\gamma(0)=\phi\gamma(1)+\sigma^2=\phi^2\gamma(0)+\sigma^2$ ⇒ $\gamma(0)=\frac{\sigma^2}{1-\phi^2}$. Stąd</p>
      $$\gamma(h)=\frac{\sigma^2\phi^{|h|}}{1-\phi^2},\qquad\rho(h)=\phi^{|h|}.$$
      ${EX('Liczbowo', r`$\phi=0.8$, $\sigma^2=1$: $\gamma(0)=1/0.36\approx2.78$, $\rho(1)=0.8$, $\rho(2)=0.64$, $\rho(3)=0.512$, $\rho(5)\approx0.33$ — wolno, ale stale maleje. $\phi=-0.6$: $\rho=1,-0.6,0.36,-0.216,\dots$ — zmienia znak, moduł maleje.`)}
      ${KEY(r`Kształt ACF AR(p): suma wyrazów typu $\lambda^h$ (pierwiastki odwrotne $\lambda$ wielomianu). Rzeczywiste $\lambda$ — wygasanie wykładnicze; zespolone — tłumiona sinusoida (cykl). <b>Nigdy nie urywa się</b> po $p$ — dlatego do rzędu AR używamy PACF.`)}`),
    P('PACF — definicja i dlaczego dla AR(p) urywa się po p', r`
      ${DEF('Wykład 6, Def. 2.2', r`$\alpha(k)=\mathrm{Corr}\big(X_t-P_{k-1}X_t,\ X_{t-k}-P_{k-1}X_{t-k}\big)$, gdzie $P_{k-1}Y$ — najlepszy predyktor liniowy $Y$ na podstawie obserwacji pośrednich $X_{t-1},\dots,X_{t-k+1}$ ($P_0Y=0$).`)}
      <p><b>Po ludzku:</b> korelacja $X_t$ i $X_{t-k}$ po „wyczyszczeniu” obu z liniowego wpływu tego, co leży pomiędzy. Odpowiada na pytanie: <i>czy $X_{t-k}$ wnosi coś nowego, gdy znamy już $X_{t-1},\dots,X_{t-k+1}$?</i></p>
      <p><b>Równoważnie</b> (Stw. 2.2): rozwiąż $\min E\big(X_t-\sum_{j=1}^ka_jX_{t-j}\big)^2$; rozwiązanie $(\phi_{k1},\dots,\phi_{kk})$ spełnia $R_k\boldsymbol\phi_k=\boldsymbol\rho_k$. Wtedy $\alpha(k)=\phi_{kk}$ — <b>ostatni</b> współczynnik.</p>
      <p>Pierwsze wartości: $\alpha(1)=\rho(1)$, $\ \alpha(2)=\dfrac{\rho(2)-\rho(1)^2}{1-\rho(1)^2}$.</p>
      ${THM('Wykład 6, Tw. 2.1', r`Dla przyczynowego AR(p) z $\phi_p\ne0$: $\alpha(p)=\phi_p\ne0$ i $\alpha(k)=0$ dla $k\gt p$.`)}
      <p><b>Dlaczego (idea):</b> dla $k\ge p$ wstaw do regresji współczynniki $(\phi_1,\dots,\phi_p,0,\dots,0)$. Błąd to dokładnie $e_t$, który jest nieskorelowany ze wszystkimi regresorami $X_{t-1},\dots,X_{t-k}$ — czyli spełnia równania normalne. Rozwiązanie jest jednoznaczne, więc to jest <b>ta</b> regresja. Jej ostatni współczynnik to $\phi_p$ (gdy $k=p$) albo $0$ (gdy $k\gt p$).</p>
      ${EX('AR(1), φ = 0.8', r`$\alpha(1)=0.8$, $\alpha(2)=\frac{0.64-0.64}{1-0.64}=0$. Korelacja $\rho(2)=0.64$ była <b>w całości</b> przeniesiona przez $X_{t-1}$.`)}`),
    P('Identyfikacja rzędu p z PACF — procedura krok po kroku', r`
      ${HOW(r`<ol>
        <li>Upewnij się, że szereg jest stacjonarny (usuń trend/sezonowość, ew. różnicuj).</li>
        <li>Policz próbkową PACF $\hat\alpha(k)$, $k=1,\dots,K$ (np. $K\approx n/4$ lub 20–40) — algorytmem Durbina–Levinsona z $\hat\rho$ albo regresjami.</li>
        <li>Narysuj pasmo $\pm1.96/\sqrt n$. Uzasadnienie: dla AR(p) i $k\gt p$ estymator $\hat\alpha(k)$ ma w przybliżeniu rozkład $N(0,1/n)$.</li>
        <li>Znajdź <b>ostatnie</b> $k$, dla którego $|\hat\alpha(k)|\gt1.96/\sqrt n$, przy czym dalej słupki leżą w paśmie (pojedyncze „wyskoki” daleko, np. przy $k=17$, ignoruj — przy 20 słupkach spodziewamy się ok. 1 fałszywego alarmu na 5%).</li>
        <li>To $k$ to kandydat na $p$. Potwierdź: ACF powinna <b>wygasać</b>, a nie urywać się. Dopasuj AR(p), sprawdź reszty (ACF reszt, Ljung–Box) i ew. porównaj AIC dla $p-1,p,p+1$.</li></ol>`)}
      ${EX('n = 400', r`Pasmo: $1.96/\sqrt{400}=0.098$. PACF: $\hat\alpha(1)=0.62$, $\hat\alpha(2)=-0.31$, $\hat\alpha(3)=0.05$, $\hat\alpha(4)=-0.07$, … wszystkie dalsze $\lt0.098$ co do modułu. Ostatni poza pasmem: $k=2$ ⇒ <b>AR(2)</b>.`)}
      <table class="t"><tr><th></th><th>ACF</th><th>PACF</th></tr>
      <tr><td>AR(p)</td><td>wygasa</td><td><b>urywa się po $p$</b></td></tr>
      <tr><td>MA(q)</td><td><b>urywa się po $q$</b></td><td>wygasa</td></tr>
      <tr><td>ARMA(p,q)</td><td>wygasa (od $q$)</td><td>wygasa</td></tr></table>`, { viz: 'cutoff', read: r`<p>Słupki próbkowej PACF i pasmo ±1.96/√n. Dla AR(p) wszystko po $p$ mieści się w paśmie — tak wygląda „urwanie” w praktyce.</p>` })
  ],
  pit: r`<ul><li>Mylenie: AR → urywa się <b>PACF</b>, MA → urywa się <b>ACF</b>.</li><li>Pisanie „$\rho(h)=\phi^h$” dla AR(2) — to tylko AR(1).</li><li>Warunek stacjonarności jako „pierwiastki wewnątrz koła” — w konwencji $\Phi(z)=1-\phi z$ pierwiastki mają być <b>poza</b> kołem (odwrotności — wewnątrz).</li><li>Zapominanie, że $c$ to nie średnia.</li></ul>`,
  cards: [
    [r`ACF AR(1)?`, r`$\rho(h)=\phi^{|h|}$`],
    [r`Wariancja AR(1)?`, r`$\sigma^2/(1-\phi^2)$`],
    [r`PACF AR(1)?`, r`$\alpha(1)=\phi$, $\alpha(k)=0$ dla $k\ge2$`],
    [r`$\alpha(2)$ ogólnie?`, r`$\frac{\rho(2)-\rho(1)^2}{1-\rho(1)^2}$`],
    [r`Pasmo dla PACF?`, r`$\pm1.96/\sqrt n$`],
    [r`AR(1) z $\phi=1.5$ — stacjonarny?`, r`Ma rozwiązanie stacjonarne, ale nieprzyczynowe (zależy od przyszłych szoków). W sensie wykładu: nie spełnia warunku.`]
  ],
  links: [['w5/l1', '🎓 Kraina 5 · Definicja AR(p)'], ['w5/l2', '🎓 Kraina 5 · Przyczynowość'], ['w5/l3', '🎓 Kraina 5 · AR(1)'], ['w6/l3', '🎓 Kraina 6 · PACF i urywanie']]
});

/* ---------------- PYTANIE 3 ---------------- */
Topic({
  id: 'e3', group: 'exam', no: 3,
  title: 'MA(1): definicja, ACF, PACF i dowód stacjonarności',
  short: 'Dowód trzech warunków słabej stacjonarności linijka po linijce.',
  ask: r`Podaj definicję procesu MA(1), wzór funkcji autokorelacji i częściowej autokorelacji dla MA(1). <b>Udowodnij</b>, że proces MA(1) jest stacjonarny.`,
  need: [
    r`Definicja: $X_t=e_t+\theta e_{t-1}$, $e_t\sim WN(0,\sigma^2)$.`,
    r`ACF: $\rho(0)=1$, $\rho(\pm1)=\frac{\theta}{1+\theta^2}$, $\rho(h)=0$ dla $|h|\ge2$.`,
    r`PACF: $\alpha(1)=\frac{\theta}{1+\theta^2}$, $\alpha(2)=-\frac{\theta^2}{1+\theta^2+\theta^4}$; ogólnie $\alpha(k)=-\frac{(-\theta)^k(1-\theta^2)}{1-\theta^{2(k+1)}}$; wygasa.`,
    r`Dowód: $E X_t^2\lt\infty$, $EX_t=0$, $\mathrm{Cov}(X_t,X_{t+h})$ zależy tylko od $h$ — z rozpisaniem kowariancji przez dwuliniowość.`
  ],
  answer: ANS([
    [r`<b>Def.</b> $\{X_t\}$ jest procesem MA(1), jeśli $X_t=e_t+\theta e_{t-1}$, $t\in\mathbb Z$, gdzie $\{e_t\}\sim WN(0,\sigma^2)$, $\theta\in\mathbb R$ ($\theta\ne0$ dla rzędu dokładnie 1).`, null],
    [r`<b>Dowód stacjonarności.</b> (1) $EX_t=Ee_t+\theta Ee_{t-1}=0$ — stała.`, r`Liniowość wartości oczekiwanej, $Ee_t=0$.`],
    [r`(2) $\mathrm{Var}X_t=\mathrm{Var}e_t+\theta^2\mathrm{Var}e_{t-1}+2\theta\mathrm{Cov}(e_t,e_{t-1})=\sigma^2(1+\theta^2)\lt\infty$, więc $EX_t^2=\mathrm{Var}X_t+(EX_t)^2\lt\infty$.`, r`$\mathrm{Cov}(e_t,e_{t-1})=0$ z def. białego szumu.`],
    [r`(3) $\mathrm{Cov}(X_t,X_{t+h})=\mathrm{Cov}(e_t+\theta e_{t-1},\ e_{t+h}+\theta e_{t+h-1})$ $=\mathrm{Cov}(e_t,e_{t+h})+\theta\mathrm{Cov}(e_t,e_{t+h-1})+\theta\mathrm{Cov}(e_{t-1},e_{t+h})+\theta^2\mathrm{Cov}(e_{t-1},e_{t+h-1})$.`, r`Dwuliniowość: każdy składnik z każdym — 4 pary.`],
    [r`$\mathrm{Cov}(e_a,e_b)=\sigma^2$ gdy $a=b$, $0$ gdy $a\ne b$. Zatem: $h=0$: $\sigma^2+\theta^2\sigma^2$; $h=1$: tylko $\theta\mathrm{Cov}(e_t,e_t)=\theta\sigma^2$; $h=-1$: tylko $\theta\mathrm{Cov}(e_{t-1},e_{t-1})=\theta\sigma^2$; $|h|\ge2$: wszystkie indeksy różne ⇒ $0$.`, null],
    [r`$\gamma(h)=\begin{cases}\sigma^2(1+\theta^2),&h=0\\ \theta\sigma^2,&|h|=1\\0,&|h|\ge2\end{cases}$ — zależy tylko od $h$, nie od $t$. Trzy warunki spełnione ⇒ MA(1) jest słabo stacjonarny dla każdego $\theta$. ∎`, null],
    [r`<b>ACF:</b> $\rho(h)=\gamma(h)/\gamma(0)$: $\rho(0)=1$, $\rho(\pm1)=\dfrac{\theta}{1+\theta^2}$, $\rho(h)=0$ dla $|h|\ge2$ (urywa się po 1).`, null],
    [r`<b>PACF:</b> $\alpha(1)=\rho(1)=\dfrac{\theta}{1+\theta^2}$, $\alpha(2)=\dfrac{\rho(2)-\rho(1)^2}{1-\rho(1)^2}=-\dfrac{\theta^2}{1+\theta^2+\theta^4}$, ogólnie $\alpha(k)=-\dfrac{(-\theta)^k(1-\theta^2)}{1-\theta^{2(k+1)}}$ — nie urywa się, wygasa geometrycznie (jak $|\theta|^k$).`, r`Jeśli nie pamiętasz ogólnego wzoru, $\alpha(1)$, $\alpha(2)$ + „wygasa” zwykle wystarcza.`]
  ]),
  parts: [
    P('Definicja MA(1) — po co i jak wygląda', r`
      ${DEF('Wykład 4, Def. 1.3 dla q = 1', r`$X_t=e_t+\theta e_{t-1}$, $\{e_t\}\sim WN(0,\sigma^2)$. Operatorowo: $X_t=\Theta(B)e_t$, $\Theta(z)=1+\theta z$.`)}
      <p><b>Po ludzku:</b> dzisiejsza wartość = dzisiejszy szok + ułamek $\theta$ wczorajszego szoku. Każdy szok „żyje” dokładnie dwa okresy, potem znika. Stąd „pamięć” długości 1 — i ACF urwana po 1.</p>
      <p><b>Biały szum przypomnienie:</b> $E e_t=0$, $\mathrm{Var}e_t=\sigma^2$, $\mathrm{Cov}(e_s,e_t)=0$ dla $s\ne t$. Zwięźle: $\mathrm{Cov}(e_a,e_b)=\sigma^2\cdot\mathbb 1\{a=b\}$.</p>`, { viz: 'maProcess', read: r`<p>Ustaw $\theta_2=0$, żeby mieć MA(1). Teoretyczna ACF ma jeden niezerowy słupek ($h=1$), potem zera. Próbkowa ACF po $h=1$ mieści się w paśmie.</p>` }),
    P('Dowód stacjonarności — rozpisany do końca', r`
      <p><b>Warunek (2): stała średnia.</b></p>
      ${STEPS([[r`$E X_t=E[e_t+\theta e_{t-1}]=Ee_t+\theta\,Ee_{t-1}=0+\theta\cdot0=0$`, r`liniowość $E$: $E[aU+bV]=aEU+bEV$; biały szum ma średnią 0`]])}
      <p><b>Warunek (3): kowariancja zależy tylko od $h$.</b> Rozpisujemy jak mnożenie nawiasów $(a+b)(c+d)=ac+ad+bc+bd$:</p>
      ${STEPS([
        [r`$\mathrm{Cov}(X_t,X_{t+h})=\mathrm{Cov}(e_t+\theta e_{t-1},\ e_{t+h}+\theta e_{t+h-1})$`, r`podstawiamy definicję; $X_{t+h}$ to ten sam wzór z $t\to t+h$`],
        [r`$=\mathrm{Cov}(e_t,e_{t+h})+\theta\,\mathrm{Cov}(e_t,e_{t+h-1})+\theta\,\mathrm{Cov}(e_{t-1},e_{t+h})+\theta^2\,\mathrm{Cov}(e_{t-1},e_{t+h-1})$`, r`dwuliniowość kowariancji: $\mathrm{Cov}(aU+bV,cW+dZ)=ac\,\mathrm{Cov}(U,W)+ad\,\mathrm{Cov}(U,Z)+bc\,\mathrm{Cov}(V,W)+bd\,\mathrm{Cov}(V,Z)$`],
        [r`Wyraz 1: $\ne0$ ⇔ $t=t+h$ ⇔ $h=0$`, r`biały szum: kowariancja niezerowa tylko dla tego samego indeksu`],
        [r`Wyraz 2: $\ne0$ ⇔ $t=t+h-1$ ⇔ $h=1$`, null],
        [r`Wyraz 3: $\ne0$ ⇔ $t-1=t+h$ ⇔ $h=-1$`, null],
        [r`Wyraz 4: $\ne0$ ⇔ $t-1=t+h-1$ ⇔ $h=0$`, null]
      ])}
      <table class="t"><tr><th>$h$</th><th>przeżywają</th><th>$\gamma(h)$</th></tr>
      <tr><td>$0$</td><td>wyraz 1 ($\sigma^2$) i 4 ($\theta^2\sigma^2$)</td><td>$\sigma^2(1+\theta^2)$</td></tr>
      <tr><td>$1$</td><td>wyraz 2: $\theta\mathrm{Cov}(e_t,e_t)$</td><td>$\theta\sigma^2$</td></tr>
      <tr><td>$-1$</td><td>wyraz 3: $\theta\mathrm{Cov}(e_{t-1},e_{t-1})$</td><td>$\theta\sigma^2$</td></tr>
      <tr><td>$|h|\ge2$</td><td>żaden</td><td>$0$</td></tr></table>
      <p>W żadnym wierszu nie ma $t$ ⇒ warunek (3) spełniony. Ponieważ z $h=0$ mamy $\mathrm{Var}X_t=\sigma^2(1+\theta^2)\lt\infty$, to $EX_t^2=\mathrm{Var}X_t+(EX_t)^2=\sigma^2(1+\theta^2)\lt\infty$ — warunek (1). ∎</p>
      ${KEY(r`Ten dowód działa dla <b>każdego</b> $\theta\in\mathbb R$ — MA(1) jest zawsze stacjonarny (w odróżnieniu od AR(1)). Warunek $|\theta|\lt1$ dotyczy <b>odwracalności</b>, nie stacjonarności.`)}`, { viz: 'doubleSum', read: r`<p>Kratka $(j,k)$ to składnik $\theta_j\theta_k\mathrm{Cov}(e_{t+h-j},e_{t-k})$. Świecą tylko te, gdzie indeksy szoków się pokrywają — dokładnie tak, jak w tabelce wyżej.</p>` }),
    P('ACF MA(1) — wzór, granice, interpretacja', r`
      $$\rho(h)=\frac{\gamma(h)}{\gamma(0)}=\begin{cases}1,&h=0\\[2pt]\dfrac{\theta}{1+\theta^2},&|h|=1\\[4pt]0,&|h|\ge2\end{cases}$$
      <ul>
        <li><b>Urywa się po 1</b> — bo szok żyje 2 okresy: $X_t$ i $X_{t+2}$ nie mają wspólnego szoku.</li>
        <li>$|\rho(1)|\le\frac12$: z $(1-|\theta|)^2\ge0$ mamy $1+\theta^2\ge2|\theta|$, więc $\frac{|\theta|}{1+\theta^2}\le\frac12$. Równość dla $\theta=\pm1$. Jeśli w danych $\hat\rho(1)=0.7$ i reszta zero — to <b>nie</b> jest MA(1).</li>
        <li>$\theta$ i $1/\theta$ dają <b>tę samą</b> ACF: $\frac{1/\theta}{1+1/\theta^2}=\frac{\theta}{\theta^2+1}$. Dlatego wybieramy wersję odwracalną $|\theta|\lt1$.</li>
      </ul>
      ${EX('θ = 0.5', r`$\rho(1)=\frac{0.5}{1.25}=0.4$; $\theta=2$: $\frac{2}{5}=0.4$ — ta sama ACF.`)}`),
    P('PACF MA(1) — wyliczenie α(1), α(2) i wzór ogólny', r`
      ${STEPS([
        [r`$\alpha(1)=\rho(1)=\dfrac{\theta}{1+\theta^2}$`, r`dla opóźnienia 1 nie ma obserwacji pośrednich do usunięcia`],
        [r`$\alpha(2)=\dfrac{\rho(2)-\rho(1)^2}{1-\rho(1)^2}=\dfrac{-\rho(1)^2}{1-\rho(1)^2}$`, r`wzór na $\alpha(2)$ (Wykład 6, Stw. 2.1) i $\rho(2)=0$`],
        [r`$=\dfrac{-\theta^2/(1+\theta^2)^2}{\big((1+\theta^2)^2-\theta^2\big)/(1+\theta^2)^2}=-\dfrac{\theta^2}{1+\theta^2+\theta^4}$`, r`$(1+\theta^2)^2-\theta^2=1+2\theta^2+\theta^4-\theta^2=1+\theta^2+\theta^4$`]
      ])}
      $$\alpha(k)=-\frac{(-\theta)^k(1-\theta^2)}{1-\theta^{2(k+1)}},\quad k\ge1.$$
      <p>Sprawdzenie dla $k=1$: $-\frac{-\theta(1-\theta^2)}{1-\theta^4}=\frac{\theta(1-\theta^2)}{(1-\theta^2)(1+\theta^2)}=\frac{\theta}{1+\theta^2}$ ✓.</p>
      ${EX('θ = 0.5 (Wykład 6, Przykład 2.2)', r`$\alpha(1)=0.4$, $\alpha(2)=-\frac{0.25}{1.3125}=-\frac{4}{21}\approx-0.190$, $\alpha(3)=\frac{0.125\cdot0.75}{1-0.5^8}\approx0.094$, $\alpha(4)\approx-0.047$ — znaki naprzemienne, moduł maleje ~2× co krok. <b>Nie urywa się.</b>`)}
      ${INT(r`Dlaczego PACF MA nie jest zerowa, choć $\rho(2)=0$? Odwracalny MA(1) to AR(∞): $e_t=\sum(-\theta)^jX_{t-j}$, czyli $X_t$ zależy od <b>całej</b> przeszłości z wagami $(-\theta)^j$. Każde kolejne opóźnienie wnosi trochę nowej informacji.`)}`)
  ],
  pit: r`<ul><li>Pisanie „MA(1) jest stacjonarny dla $|\theta|\lt1$” — jest dla każdego $\theta$.</li><li>Pominięcie kowariancji przy $h=-1$ lub argumentu, że wynik nie zależy od $t$.</li><li>Brak uzasadnienia, dlaczego wyrazy się zerują („bo biały szum jest nieskorelowany”).</li><li>Twierdzenie, że PACF MA(1) urywa się — to ACF się urywa.</li></ul>`,
  cards: [
    [r`$\gamma(0)$ MA(1)?`, r`$\sigma^2(1+\theta^2)$`],
    [r`$\rho(1)$ MA(1)?`, r`$\theta/(1+\theta^2)$, co do modułu $\le1/2$`],
    [r`$\alpha(2)$ MA(1)?`, r`$-\theta^2/(1+\theta^2+\theta^4)$`],
    [r`Dla jakich θ MA(1) jest stacjonarny?`, r`Dla wszystkich.`],
    [r`Dla jakich θ MA(1) jest odwracalny?`, r`$|\theta|\lt1$`]
  ],
  links: [['w4/l2', '🎓 Kraina 4 · MA(q): momenty i ACF'], ['w4/l4', '🎓 Kraina 4 · Odwracalność'], ['w6/l2', '🎓 Kraina 6 · PACF dla opóźnienia 2']]
});

/* ---------------- PYTANIE 4 ---------------- */
Topic({
  id: 'e4', group: 'exam', no: 4,
  title: 'Najlepszy predyktor liniowy procesu stacjonarnego',
  short: 'Definicja, równania normalne, wzór macierzowy, błąd prognozy.',
  ask: r`Podaj definicję najlepszego predyktora liniowego procesu stacjonarnego $\{X_t\}$ o średniej $\mu$ i funkcji autokowariancji $\gamma(\cdot)$.`,
  need: [
    r`Definicja: $P_nX_{n+h}=a_0+a_1X_n+\dots+a_nX_1$ minimalizujący $E(X_{n+h}-P_nX_{n+h})^2$.`,
    r`Równania normalne $\Gamma_n\mathbf a_n=\boldsymbol\gamma_n(h)$ i $a_0=\mu(1-\sum a_i)$.`,
    r`Wzór końcowy $P_nX_{n+h}=\mu+\sum a_i(X_{n+1-i}-\mu)$ i błąd średniokwadratowy $\gamma(0)-\mathbf a_n^\top\boldsymbol\gamma_n(h)$.`,
    r`Własność: błąd nieskorelowany z $X_1,\dots,X_n$; $E(X_{n+h}-P_nX_{n+h})=0$.`
  ],
  answer: ANS([
    [r`<b>Def.</b> Niech $\{X_t\}$ słabo stacjonarny, $EX_t=\mu$, ACVF $\gamma$. Najlepszym predyktorem liniowym $X_{n+h}$ ($h\ge1$) na podstawie $X_1,\dots,X_n$ nazywamy zmienną $P_nX_{n+h}=a_0+a_1X_n+a_2X_{n-1}+\dots+a_nX_1$, której współczynniki $a_0,\dots,a_n$ minimalizują błąd średniokwadratowy $S(a_0,\dots,a_n)=E\big(X_{n+h}-a_0-\sum_{i=1}^na_iX_{n+1-i}\big)^2$.`, r`To jest właściwa odpowiedź na pytanie. Resztę dopisz jako charakteryzację.`],
    [r`Przyrównując pochodne do zera: $\partial S/\partial a_0=0\Rightarrow a_0=\mu\big(1-\sum_{i=1}^na_i\big)$; $\ \partial S/\partial a_j=0\Rightarrow\sum_{i=1}^na_i\gamma(i-j)=\gamma(h+j-1)$, $j=1,\dots,n$.`, null],
    [r`Macierzowo: $\Gamma_n\mathbf a_n=\boldsymbol\gamma_n(h)$, gdzie $\Gamma_n=[\gamma(i-j)]_{i,j=1}^n$, $\boldsymbol\gamma_n(h)=(\gamma(h),\gamma(h+1),\dots,\gamma(h+n-1))^\top$. Stąd $P_nX_{n+h}=\mu+\sum_{i=1}^na_i(X_{n+1-i}-\mu)$.`, null],
    [r`Błąd prognozy: $E(X_{n+h}-P_nX_{n+h})^2=\gamma(0)-\mathbf a_n^\top\boldsymbol\gamma_n(h)$. Błąd ma średnią 0 i jest nieskorelowany z $X_1,\dots,X_n$: $E[(X_{n+h}-P_nX_{n+h})X_j]=0$.`, null]
  ]),
  parts: [
    P('Definicja — co minimalizujemy i dlaczego liniowo', r`
      <p>Chcemy przewidzieć przyszłą wartość $X_{n+h}$ znając $X_1,\dots,X_n$. Ograniczamy się do <b>funkcji liniowych</b> (z wyrazem wolnym) obserwacji:</p>
      $$\hat X=a_0+a_1X_n+a_2X_{n-1}+\dots+a_nX_1.$$
      <p>„Najlepszy” = minimalny <b>błąd średniokwadratowy</b> (MSE): $E(X_{n+h}-\hat X)^2$.</p>
      <table class="t"><tr><th>Dlaczego…</th><th>Odpowiedź</th></tr>
      <tr><td>…liniowy?</td><td>do jego wyznaczenia wystarczą $\mu$ i $\gamma$ — dokładnie to, co daje słaba stacjonarność. Najlepszy <i>dowolny</i> predyktor $E[X_{n+h}\mid X_1..X_n]$ wymaga pełnego rozkładu. Dla procesu gaussowskiego oba są równe.</td></tr>
      <tr><td>…kwadrat błędu?</td><td>różniczkowalny, daje układ liniowy, rozkłada się na wariancję + kwadrat obciążenia</td></tr>
      <tr><td>…$a_0$?</td><td>proces ma średnią $\mu\ne0$; bez stałej predyktor byłby obciążony</td></tr></table>
      ${NOTE(r`Wykład 6, Def. 2.1 — wersja dla zmiennych scentrowanych: $\hat Y=a_1^*Z_1+\dots+a_m^*Z_m$ minimalizuje $E(Y-\sum a_jZ_j)^2$; reszta $U=Y-\hat Y$. Predyktor procesu to szczególny przypadek: $Y=X_{n+h}-\mu$, $Z_j=X_{n+1-j}-\mu$.`)}`),
    P('Wyprowadzenie równań normalnych', r`
      ${STEPS([
        [r`$S=E\big(X_{n+h}-a_0-\sum_ia_iX_{n+1-i}\big)^2$`, r`funkcja kwadratowa zmiennych $a_0,\dots,a_n$`],
        [r`$\frac{\partial S}{\partial a_0}=-2E\big(X_{n+h}-a_0-\sum_ia_iX_{n+1-i}\big)=0$`, r`pochodna kwadratu: $2(\cdot)\cdot$ pochodna środka; $E$ i pochodna można zamienić (wszystko w $L^2$)`],
        [r`$\mu-a_0-\sum_ia_i\mu=0\Rightarrow a_0=\mu\big(1-\sum_ia_i\big)$`, r`$EX_t=\mu$ dla każdego $t$`],
        [r`$\frac{\partial S}{\partial a_j}=-2E\big[(X_{n+h}-a_0-\sum_ia_iX_{n+1-i})X_{n+1-j}\big]=0$`, r`warunek: błąd „prostopadły” do $X_{n+1-j}$`],
        [r`$\mathrm{Cov}(X_{n+h},X_{n+1-j})=\sum_ia_i\mathrm{Cov}(X_{n+1-i},X_{n+1-j})$`, r`wstawiamy $a_0$, przechodzimy na $X-\mu$ (stałe nie zmieniają kowariancji)`],
        [r`$\gamma(h+j-1)=\sum_{i=1}^na_i\gamma(i-j)$`, r`odstępy: $(n+h)-(n+1-j)=h+j-1$, $(n+1-i)-(n+1-j)=j-i$, $\gamma$ parzysta`]
      ])}
      <p>Macierzowo $\Gamma_n\mathbf a_n=\boldsymbol\gamma_n(h)$. Jeśli $\Gamma_n$ odwracalna (np. $\gamma(0)\gt0$, $\gamma(h)\to0$), rozwiązanie jest jednoznaczne: $\mathbf a_n=\Gamma_n^{-1}\boldsymbol\gamma_n(h)$. To minimum, bo $S$ jest wypukła ($\Gamma_n$ dodatnio półokreślona — Tw. 3.1(4) z Wykładu 1).</p>`),
    P('Własności predyktora', r`
      <ol>
        <li>$E(X_{n+h}-P_nX_{n+h})=0$ — nieobciążony (z równania dla $a_0$).</li>
        <li>$E[(X_{n+h}-P_nX_{n+h})X_j]=0$, $j=1,\dots,n$ — błąd nieskorelowany z danymi (to są równania normalne). Interpretacja: wszystko, co liniowo dało się z danych wyciągnąć, zostało wyciągnięte.</li>
        <li>MSE $=\gamma(0)-\mathbf a_n^\top\boldsymbol\gamma_n(h)\le\gamma(0)$ — nigdy gorzej niż prognoza średnią.</li>
        <li>$P_n$ jest liniowy: $P_n(\alpha U+\beta V+c)=\alpha P_nU+\beta P_nV+c$.</li>
        <li>$P_nX_j=X_j$ dla $j\le n$ (znamy już tę wartość).</li>
      </ol>`),
    P('Przykłady: AR(1) i MA(1)', r`
      ${EX('AR(1), h = 1', r`$X_t=\phi X_{t-1}+e_t$, $\mu=0$. Zgadujemy $P_nX_{n+1}=\phi X_n$. Błąd $=e_{n+1}$, a $e_{n+1}$ jest nieskorelowane z $X_1..X_n$ (przyczynowość) ⇒ równania normalne spełnione ⇒ to jest najlepszy predyktor. MSE $=\sigma^2$. Na $h$ kroków: $P_nX_{n+h}=\phi^hX_n$, MSE $=\sigma^2\frac{1-\phi^{2h}}{1-\phi^2}\to\gamma(0)$.`)}
      ${EX('Liczbowo: n = 2, AR(1), φ = 0.5, σ² = 1', r`$\gamma(0)=4/3$, $\gamma(1)=2/3$, $\gamma(2)=1/3$. Układ: $\begin{bmatrix}4/3&2/3\\2/3&4/3\end{bmatrix}\begin{bmatrix}a_1\\a_2\end{bmatrix}=\begin{bmatrix}2/3\\1/3\end{bmatrix}$. Rozwiązanie: $a_1=0.5$, $a_2=0$ (sprawdź: $\frac43\cdot0.5=\frac23$ ✓, $\frac23\cdot0.5=\frac13$ ✓). MSE $=\frac43-0.5\cdot\frac23=1=\sigma^2$ ✓.`)}
      ${EX('MA(1), h = 2', r`$X_{n+2}=e_{n+2}+\theta e_{n+1}$ — oba szoki są w przyszłości, nieskorelowane z danymi ⇒ $P_nX_{n+2}=\mu$. MA(q) „zapomina” po $q$ krokach.`)}`),
    P('Związek z PACF i Durbinem–Levinsonem', r`
      <p>Dla $h=1$ piszemy $P_nX_{n+1}=\phi_{n1}X_n+\dots+\phi_{nn}X_1$ (proces scentrowany). Wtedy <b>$\alpha(n)=\phi_{nn}$</b> — PACF to ostatni współczynnik najlepszego predyktora. Algorytm Durbina–Levinsona liczy $\phi_{n,\cdot}$ rekurencyjnie bez odwracania macierzy (zob. zagadnienie 12).</p>`)
  ],
  pit: r`<ul><li>Pominięcie $a_0$ / $\mu$ przy procesie o niezerowej średniej.</li><li>Pomylenie indeksów: $a_1$ stoi przy <b>najnowszej</b> obserwacji $X_n$.</li><li>Napisanie, że to „warunkowa wartość oczekiwana” — to najlepszy predyktor dowolny; liniowy jest mu równy tylko dla gaussowskich.</li></ul>`,
  cards: [
    [r`Co minimalizuje najlepszy predyktor liniowy?`, r`$E(X_{n+h}-P_nX_{n+h})^2$`],
    [r`Równania normalne macierzowo?`, r`$\Gamma_n\mathbf a_n=\boldsymbol\gamma_n(h)$`],
    [r`$a_0$?`, r`$\mu(1-\sum a_i)$`],
    [r`MSE?`, r`$\gamma(0)-\mathbf a_n^\top\boldsymbol\gamma_n(h)$`],
    [r`Predyktor AR(1) na 1 krok?`, r`$\phi X_n$, MSE $\sigma^2$`]
  ],
  links: [['w6/l1', '🎓 Kraina 6 · Najlepszy predyktor liniowy']]
});

/* ---------------- PYTANIE 5 ---------------- */
Topic({
  id: 'e5', group: 'exam', no: 5,
  title: 'ARMA(p,q): definicja, stacjonarność, przyczynowość, odwracalność',
  short: 'Warunki na pierwiastki Φ i Θ oraz co każdy z nich daje.',
  ask: r`Podaj definicję procesu ARMA(p, q) oraz warunek jego stacjonarności. Zdefiniuj przyczynowość, odwracalność oraz warunki, przy których proces jest odwracalny/przyczynowy.`,
  need: [
    r`Równanie $\Phi(B)X_t=\Theta(B)e_t$ z założeniami (WN, $\phi_p\ne0$, $\theta_q\ne0$, brak wspólnych pierwiastków).`,
    r`Stacjonarność: istnieje jednoznaczne rozwiązanie stacjonarne ⇔ $\Phi(z)\ne0$ dla $|z|=1$.`,
    r`Przyczynowość: $X_t=\sum_{j\ge0}\psi_je_{t-j}$, $\sum|\psi_j|\lt\infty$ ⇔ $\Phi(z)\ne0$ dla $|z|\le1$; $\Psi=\Theta/\Phi$.`,
    r`Odwracalność: $e_t=\sum_{j\ge0}\pi_jX_{t-j}$, $\sum|\pi_j|\lt\infty$ ⇔ $\Theta(z)\ne0$ dla $|z|\le1$; $\Pi=\Phi/\Theta$.`,
    r`Przykład ARMA(1,1): $|\phi|\lt1$, $|\theta|\lt1$, $\psi_j=(\phi+\theta)\phi^{j-1}$.`
  ],
  answer: ANS([
    [r`<b>Def.</b> $\{X_t\}$ jest procesem ARMA(p,q), jeśli jest słabo stacjonarny i dla każdego $t$: $X_t-\phi_1X_{t-1}-\dots-\phi_pX_{t-p}=e_t+\theta_1e_{t-1}+\dots+\theta_qe_{t-q}$, $\{e_t\}\sim WN(0,\sigma^2)$, $\sigma^2\gt0$, $\phi_p\ne0$, $\theta_q\ne0$, a wielomiany $\Phi(z)=1-\phi_1z-\dots-\phi_pz^p$ i $\Theta(z)=1+\theta_1z+\dots+\theta_qz^q$ nie mają wspólnych pierwiastków. Zwięźle: $\Phi(B)X_t=\Theta(B)e_t$.`, r`Ze stałą: $X_t=c+\dots$, $\mu=c/\Phi(1)$.`],
    [r`<b>Stacjonarność:</b> równanie ma (jednoznaczne) rozwiązanie stacjonarne ⇔ $\Phi(z)\ne0$ dla $|z|=1$.`, r`Na wykładzie łączone z przyczynowością (warunek $|z|\le1$). Napisz oba — pokażesz, że wiesz o różnicy.`],
    [r`<b>Przyczynowość:</b> proces jest przyczynowy, jeśli istnieją $\psi_j$, $\sum_{j\ge0}|\psi_j|\lt\infty$, takie że $X_t=\sum_{j=0}^\infty\psi_je_{t-j}$ (zależy tylko od bieżącego i przeszłych szoków). Warunek: $\Phi(z)\ne0$ dla $|z|\le1$. Wtedy $\Psi(z)=\sum\psi_jz^j=\Theta(z)/\Phi(z)$.`, null],
    [r`<b>Odwracalność:</b> proces jest odwracalny, jeśli istnieją $\pi_j$, $\sum_{j\ge0}|\pi_j|\lt\infty$, takie że $e_t=\sum_{j=0}^\infty\pi_jX_{t-j}$ (szok odtwarzalny z bieżącej i przeszłych obserwacji). Warunek: $\Theta(z)\ne0$ dla $|z|\le1$. Wtedy $\Pi(z)=\Phi(z)/\Theta(z)$.`, null],
    [r`<b>Przykład ARMA(1,1)</b> $X_t=\phi X_{t-1}+e_t+\theta e_{t-1}$: przyczynowy ⇔ $|\phi|\lt1$, odwracalny ⇔ $|\theta|\lt1$, $\psi_0=1$, $\psi_j=(\phi+\theta)\phi^{j-1}$.`, null]
  ]),
  parts: [
    P('Definicja ARMA — skąd taki kształt i po co założenia', r`
      ${DEF('Wykład 6, Def. 3.1', r`$X_t=c+\sum_{i=1}^p\phi_iX_{t-i}+e_t+\sum_{j=1}^q\theta_je_{t-j}$, $\{e_t\}\sim WN(0,\sigma^2)$, $\sigma^2\gt0$. Słabo stacjonarne rozwiązanie = proces ARMA. Wymagamy $\phi_p\ne0$, $\theta_q\ne0$ i braku wspólnych pierwiastków $\Phi$, $\Theta$.`)}
      <table class="t"><tr><th>Element</th><th>Rola</th></tr>
      <tr><td>część AR $\sum\phi_iX_{t-i}$</td><td>zależność od przeszłych <b>wartości</b> — pamięć długa, wygasająca</td></tr>
      <tr><td>część MA $\sum\theta_je_{t-j}$</td><td>zależność od przeszłych <b>szoków</b> — pamięć krótka, $q$ kroków</td></tr>
      <tr><td>brak wspólnych pierwiastków</td><td>inaczej da się skrócić czynnik i model ma niższy rząd. Przykład z wykładu: $(1-0.8B)X_t=(1-0.8B)e_t$ ⇒ $X_t=e_t$ — to biały szum udający ARMA(1,1)</td></tr>
      <tr><td>$c$</td><td>$\mu=c/(1-\sum\phi_i)=c/\Phi(1)$; dalej pracujemy na $Y_t=X_t-\mu$</td></tr></table>
      ${KEY(r`ARMA pozwala opisać dane <b>mniejszą liczbą parametrów</b> niż czysty AR lub MA (zasada oszczędności). $q=0$ → AR(p), $p=0$ → MA(q).`)}`),
    P('Przyczynowość — definicja, warunek, jak liczyć ψ', r`
      ${THM('Wykład 6, Tw. 3.1 (1)', r`Jeśli $\Phi$ i $\Theta$ nie mają wspólnych pierwiastków, to równanie ma jednoznaczne słabo stacjonarne rozwiązanie przyczynowe ⇔ $\Phi(z)\ne0$ dla $|z|\le1$. Wtedy $X_t=\sum_{j\ge0}\psi_je_{t-j}$, $\Psi(z)=\Theta(z)/\Phi(z)$, $\sum|\psi_j|\lt\infty$.`)}
      <p><b>Po ludzku:</b> skutek nie wyprzedza przyczyny — $X_t$ zależy tylko od $e_t,e_{t-1},\dots$ Konsekwencja: $\mathrm{Cov}(e_t,X_{t-k})=0$ dla $k\ge1$ — klucz do równań Yule’a–Walkera i prognoz.</p>
      <p><b>Dlaczego warunek na $\Phi$, a nie na $\Theta$?</b> $\Psi=\Theta/\Phi$ to iloraz. Licznik (wielomian) zawsze jest „porządny”; kłopot robi dzielenie przez $\Phi$. Rozwinięcie $1/\Phi(z)$ w szereg potęgowy ma sumowalne współczynniki, gdy $\Phi$ nie ma zer w kole $|z|\le1$ (jak $\frac1{1-\phi z}=\sum\phi^jz^j$ działa tylko dla $|\phi|\lt1$).</p>
      <p><b>Rekurencja na $\psi$:</b> z $\Phi(z)\Psi(z)=\Theta(z)$, porównując współczynniki przy $z^k$: $\psi_0=1$, $\psi_k=\theta_k+\sum_{i=1}^{\min(p,k)}\phi_i\psi_{k-i}$ ($\theta_k=0$ dla $k\gt q$).</p>
      ${EX('ARMA(1,1)', r`$\psi_1=\theta+\phi$, $\psi_2=\phi\psi_1=\phi(\phi+\theta)$, … ⇒ $\psi_j=(\phi+\theta)\phi^{j-1}$. Np. $\phi=0.8$, $\theta=-0.75$: $\psi=1,\,0.05,\,0.04,\,0.032,\dots$`)}`, { viz: 'impulse', read: r`<p>$\psi_j$ = o ile zmieni się $X_{t+j}$, gdy podbijesz jeden szok $e_t$ o 1. Suma $\phi+\theta$ ustala reakcję po 1 kroku, $\phi$ — tempo dalszego wygasania.</p>` }),
    P('Odwracalność — definicja, warunek, po co', r`
      ${THM('Wykład 6, Tw. 3.1 (2)', r`Stacjonarny proces jest odwracalny ⇔ $\Theta(z)\ne0$ dla $|z|\le1$. Wtedy $e_t=\sum_{j\ge0}\pi_jX_{t-j}$, $\Pi(z)=\Phi(z)/\Theta(z)$, $\sum|\pi_j|\lt\infty$.`)}
      <p><b>Po co:</b></p>
      <ul>
        <li><b>Jednoznaczność:</b> MA(1) z $\theta$ i z $1/\theta$ ma tę samą ACF — z danych ich nie odróżnisz. Odwracalność wybiera jedną wersję ($|\theta|\lt1$).</li>
        <li><b>Szoki z danych:</b> $e_t$ da się policzyć z obserwacji — potrzebne do prognoz, estymacji (MNW, Hannan–Rissanen) i reszt.</li>
        <li>Odwracalny proces to AR(∞): $X_t=-\sum_{j\ge1}\pi_jX_{t-j}+e_t$.</li>
      </ul>
      ${EX('MA(1)', r`$\Theta(z)=1+\theta z$, pierwiastek $-1/\theta$; poza kołem ⇔ $|\theta|\lt1$. $\frac{1}{1+\theta z}=\sum(-\theta)^jz^j$, więc $e_t=\sum_{j\ge0}(-\theta)^jX_{t-j}$.`)}
      ${KEY(r`Symetria: <b>AR-część ↔ przyczynowość</b> (pierwiastki $\Phi$), <b>MA-część ↔ odwracalność</b> (pierwiastki $\Theta$). Oba warunki: pierwiastki <b>poza</b> kołem jednostkowym.`)}`),
    P('Stacjonarność vs przyczynowość — subtelność', r`
      <ul>
        <li>Jeśli $\Phi(z)\ne0$ na <b>okręgu</b> $|z|=1$, rozwiązanie stacjonarne istnieje i jest jednoznaczne (może zależeć od przyszłości).</li>
        <li>Jeśli dodatkowo $\Phi(z)\ne0$ w <b>całym kole</b> $|z|\le1$ — jest przyczynowe.</li>
        <li>AR(1) z $|\phi|\gt1$: stacjonarny, nieprzyczynowy, $X_t=-\sum_{j\ge1}\phi^{-j}e_{t+j}$.</li>
        <li>Pierwiastek na okręgu (np. $\phi=1$): brak rozwiązania stacjonarnego — błądzenie losowe, potrzebne różnicowanie (ARIMA).</li>
      </ul>
      ${HOW(r`<b>Jak sprawdzić w zadaniu:</b> wypisz $\Phi(z)$, $\Theta(z)$; znajdź pierwiastki (dla stopnia 2 — wyróżnik; zespolone: $|z|=\sqrt{\mathrm{Re}^2+\mathrm{Im}^2}$); sprawdź, czy brak wspólnych; porównaj moduły z 1. Np. $\Phi(z)=1-0.5z$: $z=2$ ✓; $\Theta(z)=1+2z$: $z=-0.5$ ✗ — przyczynowy, nieodwracalny.`)}`)
  ],
  pit: r`<ul><li>Zamiana: przyczynowość ↔ $\Theta$ (źle!). Przyczynowość to $\Phi$.</li><li>„Pierwiastki w kole” zamiast „poza kołem”.</li><li>Pominięcie warunku „brak wspólnych pierwiastków”.</li></ul>`,
  cards: [
    [r`Warunek przyczynowości ARMA?`, r`$\Phi(z)\ne0$ dla $|z|\le1$`],
    [r`Warunek odwracalności ARMA?`, r`$\Theta(z)\ne0$ dla $|z|\le1$`],
    [r`$\Psi(z)$?`, r`$\Theta(z)/\Phi(z)$`],
    [r`$\Pi(z)$?`, r`$\Phi(z)/\Theta(z)$`],
    [r`$\psi_j$ dla ARMA(1,1)?`, r`$\psi_0=1$, $\psi_j=(\phi+\theta)\phi^{j-1}$`]
  ],
  links: [['w6/l4', '🎓 Kraina 6 · Procesy ARMA'], ['w6/l5', '🎓 Kraina 6 · ARMA(1,1)'], ['w5/l2', '🎓 Kraina 5 · Przyczynowość AR']]
});

/* ---------------- PYTANIE 6 ---------------- */
Topic({
  id: 'e6', group: 'exam', no: 6,
  title: 'Model ARCH(p) — opis i zastosowanie',
  short: 'Warunkowa wariancja zależna od przeszłych kwadratów; dane finansowe.',
  ask: r`Opisz model warunkowej heteroskedastyczności ARCH(p) oraz wskaż, dla jakiego rodzaju danych się go wykorzystuje.`,
  note: r`Tego tematu nie ma w wykładach 1–6 dostępnych w grze. Omówienie oparte na standardowej literaturze (Engle 1982; Brockwell &amp; Davis, rozdz. 7; Tsay).`,
  need: [
    r`Równania: $X_t=\sigma_te_t$, $\sigma_t^2=\alpha_0+\sum_{i=1}^p\alpha_iX_{t-i}^2$, $e_t$ iid $(0,1)$, $\alpha_0\gt0$, $\alpha_i\ge0$.`,
    r`Własności: $E[X_t\mid\mathcal F_{t-1}]=0$, $\mathrm{Var}(X_t\mid\mathcal F_{t-1})=\sigma_t^2$; nieskorelowany, ale zależny; $X_t^2$ ma strukturę AR(p).`,
    r`Stacjonarność: $\sum\alpha_i\lt1$, wtedy $\mathrm{Var}X_t=\alpha_0/(1-\sum\alpha_i)$.`,
    r`Zastosowanie: szeregi finansowe (stopy zwrotu) — skupiska zmienności, grube ogony; jak wykryć: ACF $X_t^2$, test ARCH-LM.`
  ],
  answer: ANS([
    [r`<b>Model ARCH(p)</b> (Autoregressive Conditional Heteroskedasticity, Engle 1982): $X_t=\sigma_te_t$, $\ \sigma_t^2=\alpha_0+\alpha_1X_{t-1}^2+\dots+\alpha_pX_{t-p}^2$, gdzie $\{e_t\}$ iid, $Ee_t=0$, $\mathrm{Var}e_t=1$ (często $N(0,1)$), $e_t$ niezależne od $X_{t-1},X_{t-2},\dots$; $\alpha_0\gt0$, $\alpha_i\ge0$.`, r`Warunki na $\alpha$ zapewniają $\sigma_t^2\gt0$.`],
    [r`<b>Interpretacja:</b> warunkowa wariancja (zmienność) w chwili $t$ zależy od kwadratów ostatnich $p$ obserwacji: duże wahania wczoraj ⇒ większa zmienność dziś. $E(X_t\mid X_{t-1},\dots)=0$, $\mathrm{Var}(X_t\mid X_{t-1},\dots)=\sigma_t^2$ — zmienna w czasie (heteroskedastyczność warunkowa).`, null],
    [r`<b>Własności:</b> $X_t$ jest białym szumem (nieskorelowany, $EX_t=0$), ale <b>nie</b> niezależny; $X_t^2$ spełnia równanie AR(p): $X_t^2=\alpha_0+\sum\alpha_iX_{t-i}^2+v_t$, $v_t=X_t^2-\sigma_t^2$. Przy $\sum\alpha_i\lt1$ proces jest stacjonarny, $\mathrm{Var}X_t=\frac{\alpha_0}{1-\sum\alpha_i}$. Rozkład brzegowy ma grubsze ogony niż normalny (kurtoza $\gt3$).`, null],
    [r`<b>Zastosowanie:</b> dane finansowe o wysokiej częstotliwości — dzienne stopy zwrotu akcji, indeksów, kursów walut, cen surowców, kryptowalut. Charakterystyczne: <b>skupiska zmienności</b> (volatility clustering), grube ogony, brak autokorelacji samych zwrotów przy silnej autokorelacji ich kwadratów. Używa się do modelowania ryzyka (VaR), wyceny opcji, prognoz zmienności.`, null]
  ]),
  parts: [
    P('Skąd potrzeba ARCH — czego nie umie ARMA', r`
      <p>W ARMA szum $e_t$ ma <b>stałą</b> wariancję $\sigma^2$. Prognoza ma więc zawsze tę samą niepewność — bez względu na to, czy rynek jest spokojny, czy panikuje.</p>
      <p>Dzienne stopy zwrotu $r_t=\ln P_t-\ln P_{t-1}$ wyglądają inaczej:</p>
      <ul>
        <li>ACF $r_t$ ≈ 0 (zwroty prawie nieprzewidywalne),</li>
        <li>ACF $r_t^2$ lub $|r_t|$ <b>wyraźnie dodatnia</b> i długo wygasa,</li>
        <li>okresy spokoju przeplatane okresami burz — duże zmiany (dowolnego znaku) idą w grupach,</li>
        <li>histogram ma grubsze ogony niż normalny.</li>
      </ul>
      ${INT(r`„Dziś nie wiem, <b>w którą stronę</b> pójdzie kurs, ale wiem, że <b>skoro wczoraj było nerwowo, dziś też pewnie będzie</b>”. ARCH modeluje dokładnie to: średnia nieprzewidywalna, wariancja przewidywalna.`)}`),
    P('Definicja ARCH(p) — każdy symbol', r`
      $$X_t=\sigma_te_t,\qquad\sigma_t^2=\alpha_0+\sum_{i=1}^p\alpha_iX_{t-i}^2.$$
      <table class="t"><tr><th>Symbol</th><th>Znaczenie</th></tr>
      <tr><td>$e_t$</td><td>iid, średnia 0, wariancja 1 („czysty” szok), niezależny od przeszłości</td></tr>
      <tr><td>$\sigma_t$</td><td>warunkowe odchylenie standardowe — „zmienność” w chwili $t$, znana na koniec $t-1$</td></tr>
      <tr><td>$\alpha_0\gt0$</td><td>minimalny poziom wariancji</td></tr>
      <tr><td>$\alpha_i\ge0$</td><td>jak mocno duży ruch sprzed $i$ okresów podbija dzisiejszą zmienność</td></tr>
      <tr><td>$\mathcal F_{t-1}$</td><td>informacja do chwili $t-1$: $X_{t-1},X_{t-2},\dots$</td></tr></table>
      <p>W praktyce: $r_t=\mu_t+X_t$, gdzie $\mu_t$ to np. model ARMA dla średniej, a ARCH opisuje zmienność reszt.</p>`),
    P('Własności — wyprowadzenia', r`
      ${STEPS([
        [r`$E[X_t\mid\mathcal F_{t-1}]=\sigma_tE[e_t]=0$`, r`$\sigma_t$ znane w $t-1$, $e_t$ niezależny od przeszłości`],
        [r`$\mathrm{Var}(X_t\mid\mathcal F_{t-1})=\sigma_t^2E[e_t^2]=\sigma_t^2$`, r`wariancja warunkowa zmienia się w czasie — stąd „heteroskedastyczność warunkowa”`],
        [r`$\mathrm{Cov}(X_t,X_{t-h})=E[X_{t-h}E(X_t\mid\mathcal F_{t-1})]=0$, $h\ge1$`, r`prawo wieży: $X_{t-h}$ znane w $t-1$ — więc $X_t$ jest nieskorelowany: <b>biały szum</b>`],
        [r`$EX_t^2=E\sigma_t^2=\alpha_0+\sum\alpha_iEX_{t-i}^2$`, r`przy stacjonarności $EX_t^2=v$ stałe`],
        [r`$v=\dfrac{\alpha_0}{1-\sum_i\alpha_i}$`, r`rozwiązanie istnieje i jest dodatnie ⇔ $\sum\alpha_i\lt1$`],
        [r`$X_t^2=\alpha_0+\sum\alpha_iX_{t-i}^2+v_t$, $v_t=X_t^2-\sigma_t^2$`, r`$E[v_t\mid\mathcal F_{t-1}]=0$ — kwadraty zachowują się jak AR(p); dlatego ACF/PACF $X_t^2$ wskazuje rząd $p$`]
      ])}
      ${EX('ARCH(1): kurtoza', r`Dla $e_t\sim N(0,1)$ i $3\alpha_1^2\lt1$: $\dfrac{EX_t^4}{(EX_t^2)^2}=3\,\dfrac{1-\alpha_1^2}{1-3\alpha_1^2}\gt3$. Np. $\alpha_1=0.5$: $3\cdot\frac{0.75}{0.25}=9$ — dużo grubsze ogony niż normalny.`)}
      ${KEY(r`ARCH to przykład procesu, który jest <b>białym szumem, ale nie iid</b> — nieskorelowany, a jednak zależny (przez wariancję).`)}`),
    P('GARCH i praktyka (rozszerzenie)', r`
      <p><b>GARCH(p,q)</b> (Bollerslev 1986): $\sigma_t^2=\alpha_0+\sum_{i=1}^p\alpha_iX_{t-i}^2+\sum_{j=1}^q\beta_j\sigma_{t-j}^2$. Najczęściej GARCH(1,1) — zastępuje ARCH z dużym $p$; warunek stacjonarności $\alpha_1+\beta_1\lt1$.</p>
      ${HOW(r`<ol><li>Dopasuj model średniej (np. ARMA), weź reszty $\hat\varepsilon_t$.</li><li>Narysuj ACF $\hat\varepsilon_t^2$ — istotne słupki ⇒ efekt ARCH.</li><li>Test ARCH-LM (Engle): regresja $\hat\varepsilon_t^2$ na $\hat\varepsilon_{t-1}^2,\dots,\hat\varepsilon_{t-p}^2$; $nR^2\sim\chi^2_p$ przy $H_0$: brak efektu ARCH. Albo Ljung–Box dla kwadratów (McLeod–Li).</li><li>Dopasuj ARCH/GARCH metodą największej wiarygodności; sprawdź standaryzowane reszty $\hat\varepsilon_t/\hat\sigma_t$.</li></ol>`)}`)
  ],
  pit: r`<ul><li>Pisanie, że $X_t$ jest skorelowany — nie jest; skorelowane są <b>kwadraty</b>.</li><li>Brak warunków $\alpha_0\gt0$, $\alpha_i\ge0$.</li><li>Mylenie wariancji warunkowej (zmienna) z bezwarunkową (stała).</li></ul>`,
  cards: [
    [r`Równanie wariancji ARCH(p)?`, r`$\sigma_t^2=\alpha_0+\sum_{i=1}^p\alpha_iX_{t-i}^2$`],
    [r`Wariancja bezwarunkowa ARCH(p)?`, r`$\alpha_0/(1-\sum\alpha_i)$, gdy $\sum\alpha_i\lt1$`],
    [r`Czy ARCH jest białym szumem?`, r`Tak (nieskorelowany), ale nie iid.`],
    [r`Jak wykryć efekt ARCH?`, r`ACF kwadratów reszt, test ARCH-LM, McLeod–Li.`],
    [r`Typowe dane?`, r`Finansowe stopy zwrotu — skupiska zmienności.`]
  ],
  links: []
});
