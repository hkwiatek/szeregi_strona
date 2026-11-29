'use strict';
/* =========================================================
   LISTA ZAGADNIEŃ — punkty 10–18
   ========================================================= */
const BEYOND = r`Ten temat wykracza poza wykłady 1–6 dostępne w grze (lista zagadnień obejmuje cały semestr). Omówienie oparte na standardowej literaturze z bibliografii wykładu: Brockwell &amp; Davis, <i>Introduction to Time Series and Forecasting</i> (rozdz. 2, 3, 5, 6, 7). Notacja dopasowana do wykładów.`;

/* ---------------- 10 ---------------- */
Topic({
  id: 'z10', group: 'zag', no: 10,
  title: 'Definicja procesu MA(∞)',
  short: 'Nieskończona średnia ruchoma, warunek sumowalności, ACVF.',
  ask: r`Definicja procesu MA($\infty$).`,
  need: [
    r`$X_t=\sum_{j=0}^\infty\psi_je_{t-j}$, $\{e_t\}\sim WN(0,\sigma^2)$, $\sum|\psi_j|\lt\infty$ (Wykład 4, Def. 1.2).`,
    r`Sens zbieżności (w $L^2$), dlaczego potrzebny warunek na wagi.`,
    r`Własności: stacjonarny, $EX_t=0$, $\gamma(h)=\sigma^2\sum_j\psi_j\psi_{j+h}$, $\mathrm{Var}=\sigma^2\sum\psi_j^2$.`,
    r`Przykłady: MA(q), przyczynowy AR(1), ARMA.`
  ],
  answer: ANS([
    [r`<b>Def.</b> Proces $\{X_t\}$ jest procesem średniej ruchomej nieskończonego rzędu MA($\infty$), jeśli $X_t=\sum_{j=0}^{\infty}\psi_je_{t-j}$, gdzie $\{e_t\}\sim WN(0,\sigma^2)$, a współczynniki spełniają $\sum_{j=0}^\infty|\psi_j|\lt\infty$ (zwykle $\psi_0=1$).`, r`To proces liniowy z $\psi_j=0$ dla $j\lt0$ — zależy tylko od teraźniejszych i przeszłych szoków (przyczynowy).`],
    [r`Szereg rozumiemy jako granicę w $L^2$: $E\big(X_t-\sum_{j=0}^n\psi_je_{t-j}\big)^2\to0$.`, null],
    [r`<b>Własności</b> (Wykład 4, Tw. 1.1): słabo stacjonarny, $EX_t=0$, $\gamma(h)=\sigma^2\sum_{j=0}^\infty\psi_j\psi_{j+|h|}$, $\mathrm{Var}X_t=\sigma^2\sum\psi_j^2$.`, null],
    [r`<b>Przykład:</b> przyczynowy AR(1): $X_t=\sum_{j\ge0}\phi^je_{t-j}$, $|\phi|\lt1$.`, null]
  ]),
  parts: [
    P('Definicja i sens', r`
      ${DEF('Wykład 4, Def. 1.2', r`$X_t=\sum_{j=0}^\infty\psi_je_{t-j}$, $\{e_t\}\sim WN(0,\sigma^2)$, $\sum_{j=0}^\infty|\psi_j|\lt\infty$.`)}
      <p><b>Po ludzku:</b> dzisiejsza wartość to ważona suma <b>wszystkich</b> dotychczasowych szoków; dawne szoki mają (zwykle) coraz mniejsze wagi. MA(q) to szczególny przypadek, gdy wagi po $q$ są zerowe.</p>
      <p><b>Dlaczego $\sum|\psi_j|\lt\infty$?</b> Sumujemy nieskończenie wiele losowych składników — trzeba zagwarantować, że suma ma sens. Warunek ten daje: zbieżność w $L^2$ (bo $\sum\psi_j^2\le(\max|\psi_j|)\sum|\psi_j|\lt\infty$), zbieżność prawie na pewno i możliwość zamiany kolejności sum w rachunkach kowariancji. Do samej zbieżności w $L^2$ wystarcza słabsze $\sum\psi_j^2\lt\infty$ (tak jest w dekompozycji Wolda).</p>`),
    P('Zbieżność w L² — co to znaczy', r`
      <p>Sumy częściowe $S_n=\sum_{j=0}^n\psi_je_{t-j}$. Dla $m\gt n$: $E(S_m-S_n)^2=\mathrm{Var}\big(\sum_{j=n+1}^m\psi_je_{t-j}\big)=\sigma^2\sum_{j=n+1}^m\psi_j^2\to0$ (K8, ogon zbieżnego szeregu). Ciąg Cauchy’ego w $L^2$ ⇒ ma granicę (zupełność $L^2$). Tę granicę nazywamy $X_t$.</p>`),
    P('ACVF — wyprowadzenie', r`
      ${STEPS([
        [r`$EX_t=\sum\psi_jEe_{t-j}=0$`, r`zamiana $E$ z sumą (zbieżność w $L^2$ ⇒ zbieżność średnich)`],
        [r`$\gamma(h)=\sum_j\sum_k\psi_j\psi_k\mathrm{Cov}(e_{t+h-j},e_{t-k})$`, r`K6`],
        [r`$=\sigma^2\sum_{k\ge0}\psi_k\psi_{k+h}$`, r`przeżywa $j=k+h$`]
      ])}
      ${EX('AR(1) jako MA(∞)', r`$\psi_j=\phi^j$: $\gamma(h)=\sigma^2\sum_k\phi^k\phi^{k+h}=\frac{\sigma^2\phi^h}{1-\phi^2}$.`)}
      ${KEY(r`MA(∞) to „wspólny język”: każdy przyczynowy ARMA i (z dekompozycji Wolda) prawie każdy stacjonarny proces daje się tak zapisać. Wzór $\gamma(h)=\sigma^2\sum\psi_j\psi_{j+h}$ jest uniwersalny.`)}`, { viz: 'powerSeries' })
  ],
  cards: [[r`Warunek na wagi MA(∞)?`, r`$\sum|\psi_j|\lt\infty$`], [r`$\gamma(h)$ MA(∞)?`, r`$\sigma^2\sum_j\psi_j\psi_{j+h}$`]],
  links: [['w4/l1', '🎓 Kraina 4 · Proces liniowy i MA(∞)']]
});

/* ---------------- 11 ---------------- */
Topic({
  id: 'z11', group: 'zag', no: 11,
  title: 'ARMA(p,q): stacjonarność, przyczynowość, odwracalność, ACF, PACF; dowody dla p = q = 1',
  short: 'Tw. 3.1 + ARMA(1,1): ψ, γ(0), γ(h), ρ(h) z dowodami.',
  ask: r`Procesy ARMA(p,q) — definicja, warunek stacjonarności, przyczynowość (causality) i odwracalność (invertibility), autokorelacja i częściowa autokorelacja. Dowody dla p=1 i q=1.`,
  need: [
    r`Wszystko z pytania 5 zerówki (definicja, warunki).`,
    r`ACVF: $\gamma(h)=\sigma^2\sum\psi_j\psi_{j+h}$; dla $h\gt q$: $\gamma(h)=\sum\phi_i\gamma(h-i)$.`,
    r`ARMA(1,1): $\psi_j=(\phi+\theta)\phi^{j-1}$, $\gamma(0)=\sigma^2\frac{1+2\phi\theta+\theta^2}{1-\phi^2}$, $\rho(h)=\frac{(\phi+\theta)(1+\phi\theta)}{1+2\phi\theta+\theta^2}\phi^{h-1}$ — z dowodem.`,
    r`ACF i PACF ARMA obie wygasają.`
  ],
  answer: ANS([
    [r`Definicja i warunki — jak w pytaniu 5 zerówki: $\Phi(B)X_t=\Theta(B)e_t$; przyczynowy ⇔ $\Phi(z)\ne0$ dla $|z|\le1$; odwracalny ⇔ $\Theta(z)\ne0$ dla $|z|\le1$.`, null],
    [r`<b>ARMA(1,1)</b> $X_t=\phi X_{t-1}+e_t+\theta e_{t-1}$, $|\phi|\lt1$: $\Psi(z)=\frac{1+\theta z}{1-\phi z}=1+(\phi+\theta)\sum_{j\ge1}\phi^{j-1}z^j$ ⇒ $\psi_0=1$, $\psi_j=(\phi+\theta)\phi^{j-1}$.`, null],
    [r`$\gamma(0)=\sigma^2\big(1+(\phi+\theta)^2\sum_{j\ge1}\phi^{2j-2}\big)=\sigma^2\frac{1+2\phi\theta+\theta^2}{1-\phi^2}$.`, null],
    [r`$\gamma(h)=\sigma^2\frac{(\phi+\theta)(1+\phi\theta)}{1-\phi^2}\phi^{h-1}$, $h\ge1$; $\rho(h)=\frac{(\phi+\theta)(1+\phi\theta)}{1+2\phi\theta+\theta^2}\phi^{h-1}$. Dla $h\ge2$: $\rho(h)=\phi\rho(h-1)$, ale $\rho(1)\ne\phi$.`, null],
    [r`<b>PACF</b> ARMA wygasa (bo część MA czyni proces AR(∞)); ACF wygasa od opóźnienia $q$ (dla $h\gt q$ spełnia rekurencję AR).`, null]
  ]),
  parts: [].concat(PARTS('e5'), [
    P('ACVF ogólnego ARMA — dwie metody', r`
      <p><b>Metoda 1 (przez ψ):</b> policz $\psi_j$ z rekurencji $\psi_k=\theta_k+\sum_{i=1}^{\min(p,k)}\phi_i\psi_{k-i}$, potem $\gamma(h)=\sigma^2\sum_j\psi_j\psi_{j+h}$.</p>
      <p><b>Metoda 2 (rekurencja):</b> pomnóż równanie przez $X_{t-h}$ i weź $E$: $\gamma(h)-\sum_i\phi_i\gamma(h-i)=\sigma^2\sum_{j=h}^q\theta_j\psi_{j-h}$ ($\theta_0=1$). Dla $h\gt q$ prawa strona $=0$ (Wykład 6, Uwaga 4.1): $\gamma(h)=\sum_{i=1}^p\phi_i\gamma(h-i)$.</p>`),
    P('Dowód momentów ARMA(1,1)', r`
      ${STEPS([
        [r`$\frac{1}{1-\phi z}=\sum_{k\ge0}\phi^kz^k$`, r`szereg geometryczny, $|\phi z|\lt1$`],
        [r`$\Psi(z)=(1+\theta z)\sum_k\phi^kz^k=\sum_k\phi^kz^k+\theta\sum_k\phi^kz^{k+1}$`, null],
        [r`współczynnik przy $z^j$, $j\ge1$: $\phi^j+\theta\phi^{j-1}=(\phi+\theta)\phi^{j-1}$`, r`$\psi_0=1$`],
        [r`$\frac{\gamma(0)}{\sigma^2}=\sum\psi_j^2=1+a^2\sum_{j\ge1}\phi^{2(j-1)}=1+\frac{a^2}{1-\phi^2}$, $a=\phi+\theta$`, r`wzór MA(∞)`],
        [r`$=\frac{1-\phi^2+\phi^2+2\phi\theta+\theta^2}{1-\phi^2}=\frac{1+2\phi\theta+\theta^2}{1-\phi^2}$`, null],
        [r`$\frac{\gamma(h)}{\sigma^2}=\psi_0\psi_h+\sum_{j\ge1}\psi_j\psi_{j+h}=a\phi^{h-1}+a^2\sum_{j\ge1}\phi^{j-1}\phi^{j+h-1}$`, r`wyodrębniamy $j=0$, bo $\psi_0=1$ nie pasuje do wzoru`],
        [r`$=a\phi^{h-1}+\frac{a^2\phi^h}{1-\phi^2}=\frac{a\phi^{h-1}(1-\phi^2+a\phi)}{1-\phi^2}=\frac{a(1+\phi\theta)}{1-\phi^2}\phi^{h-1}$`, r`$1-\phi^2+\phi^2+\phi\theta=1+\phi\theta$`]
      ])}
      ${EX('φ = 0.5, θ = 0.4', r`$a=0.9$. $\rho(1)=\frac{0.9\cdot1.2}{1+0.4+0.16}=\frac{1.08}{1.56}\approx0.692$, $\rho(2)=0.5\cdot0.692=0.346$, $\rho(3)=0.173$. Porównaj z AR(1) $\phi=0.5$: $\rho(1)=0.5$ — część MA podbiła pierwszą korelację.`)}
      ${WARN(r`Dla $\phi=-\theta$ (wspólny pierwiastek): $a=0$, $\psi_j=0$ dla $j\ge1$ — to biały szum. Dlatego w definicji wykluczamy wspólne pierwiastki.`)}`),
    P('Przyczynowość i odwracalność ARMA(1,1) — dowód', r`
      <p>$\Phi(z)=1-\phi z$, pierwiastek $1/\phi$; $\Theta(z)=1+\theta z$, pierwiastek $-1/\theta$.</p>
      <ul><li>Przyczynowy ⇔ $|1/\phi|\gt1$ ⇔ $|\phi|\lt1$; wtedy $\psi_j$ jak wyżej, $\sum|\psi_j|=1+\frac{|\phi+\theta|}{1-|\phi|}\lt\infty$.</li>
      <li>Odwracalny ⇔ $|\theta|\lt1$; wtedy $\Pi(z)=\frac{1-\phi z}{1+\theta z}=1-(\phi+\theta)\sum_{j\ge1}(-\theta)^{j-1}z^j$, czyli $\pi_j=-(\phi+\theta)(-\theta)^{j-1}$.</li></ul>`),
    P('ACF i PACF ARMA — rozpoznawanie', r`
      <table class="t"><tr><th>Model</th><th>ACF</th><th>PACF</th></tr><tr><td>AR(p)</td><td>wygasa</td><td>urwana po $p$</td></tr><tr><td>MA(q)</td><td>urwana po $q$</td><td>wygasa</td></tr><tr><td>ARMA(p,q)</td><td>wygasa (od $q-p$)</td><td>wygasa (od $p-q$)</td></tr></table>
      <p>Gdy oba wykresy wygasają — ARMA; rzędy wybieramy kryteriami informacyjnymi (AIC/BIC) i diagnostyką reszt.</p>`, { viz: 'pacf' })
  ]),
  pit: (TOPICS.find(t => t.id === 'e5') || {}).pit,
  cards: [
    [r`$\psi_j$ ARMA(1,1)?`, r`$(\phi+\theta)\phi^{j-1}$`],
    [r`$\gamma(0)$ ARMA(1,1)?`, r`$\sigma^2\frac{1+2\phi\theta+\theta^2}{1-\phi^2}$`],
    [r`Od kiedy ACF ARMA(1,1) spełnia $\rho(h)=\phi\rho(h-1)$?`, r`Od $h=2$.`]
  ],
  links: [['w6/l4', '🎓 Kraina 6 · ARMA'], ['w6/l5', '🎓 Kraina 6 · ARMA(1,1)'], ['w6/l6', '🎓 Kraina 6 · Reakcja na zakłócenie']]
});

/* ---------------- 12 ---------------- */
Topic({
  id: 'z12', group: 'zag', no: 12,
  title: 'Prognozowanie: najlepsze predyktory liniowe, Durbin–Levinson (PACF), algorytm innowacyjny',
  short: 'Dwa algorytmy rekurencyjne liczenia prognoz krok po kroku.',
  ask: r`Prognozowanie: najlepsze predyktory liniowe, algorytm Durbina-Levinsona (związek z PACF), Algorytm Innowacyjny.`,
  note: BEYOND,
  need: [
    r`Definicja najlepszego predyktora liniowego i równania normalne (pytanie 4 zerówki).`,
    r`Durbin–Levinson: rekurencja na $\phi_{nn}$, $\phi_{nj}$, $v_n$; $\phi_{nn}=\alpha(n)$ — PACF.`,
    r`Algorytm innowacyjny: prognoza jako kombinacja innowacji $X_j-\hat X_j$; rekurencje na $\theta_{nj}$, $v_n$; działa też dla niestacjonarnych; wygodny dla MA.`
  ],
  answer: ANS([
    [r`<b>Predyktor:</b> $\hat X_{n+1}=P_nX_{n+1}=\phi_{n1}X_n+\dots+\phi_{nn}X_1$ (proces scentrowany), $\Gamma_n\boldsymbol\phi_n=\boldsymbol\gamma_n$, MSE $v_n=\gamma(0)-\boldsymbol\phi_n^\top\boldsymbol\gamma_n$.`, null],
    [r`<b>Durbin–Levinson</b> (stacjonarny, $\gamma(0)\gt0$, $\gamma(h)\to0$): $v_0=\gamma(0)$, $\phi_{11}=\rho(1)$; dla $n\ge2$: $\phi_{nn}=\Big[\gamma(n)-\sum_{j=1}^{n-1}\phi_{n-1,j}\gamma(n-j)\Big]v_{n-1}^{-1}$; $\phi_{nj}=\phi_{n-1,j}-\phi_{nn}\phi_{n-1,n-j}$, $j=1..n-1$; $v_n=v_{n-1}(1-\phi_{nn}^2)$.`, null],
    [r`<b>Związek z PACF:</b> $\alpha(n)=\phi_{nn}$ — ostatni współczynnik predyktora z $n$ obserwacji. Algorytm liczy PACF (teoretyczną z $\gamma$ lub próbkową z $\hat\gamma$).`, null],
    [r`<b>Algorytm innowacyjny</b> ($\kappa(i,j)=E X_iX_j$, macierz nieosobliwa): $\hat X_1=0$, $\hat X_{n+1}=\sum_{j=1}^n\theta_{nj}(X_{n+1-j}-\hat X_{n+1-j})$; $v_0=\kappa(1,1)$, $\theta_{n,n-k}=v_k^{-1}\Big(\kappa(n+1,k+1)-\sum_{j=0}^{k-1}\theta_{k,k-j}\theta_{n,n-j}v_j\Big)$, $k=0,..,n-1$; $v_n=\kappa(n+1,n+1)-\sum_{j=0}^{n-1}\theta_{n,n-j}^2v_j$.`, null],
    [r`Innowacje $U_j=X_j-\hat X_j$ są nieskorelowane, $\mathrm{Var}U_{j}=v_{j-1}$. Algorytm nie wymaga stacjonarności; dla MA(q) $\theta_{nj}=0$ dla $j\gt q$ — bardzo prosty.`, null]
  ]),
  parts: [].concat(PARTS('e4'), [
    P('Durbin–Levinson — skąd rekurencja (idea dowodu)', r`
      <p>Problem: rozwiązywanie $\Gamma_n\boldsymbol\phi_n=\boldsymbol\gamma_n$ od zera dla każdego $n$ kosztuje $O(n^3)$. D–L wykorzystuje strukturę Toeplitza $\Gamma_n$ i buduje rozwiązanie dla $n$ z rozwiązania dla $n-1$ w $O(n)$.</p>
      ${STEPS([
        [r`$P_nX_{n+1}=P_{n-1}'X_{n+1}+a\,(X_1-P_{n-1}'X_1)$`, r`$P'_{n-1}$ — rzut na $X_2..X_n$; dokładamy nową zmienną $X_1$ „oczyszczoną” z tego, co już mamy (innowacja wstecz)`],
        [r`$a=\frac{\mathrm{Cov}(X_{n+1},X_1-P'_{n-1}X_1)}{\mathrm{Var}(X_1-P'_{n-1}X_1)}$`, r`regresja na jedną zmienną: $\mathrm{Cov}/\mathrm{Var}$`],
        [r`ze stacjonarności (symetria w czasie) $P'_{n-1}X_1=\sum_j\phi_{n-1,j}X_{j+1}$ i $\mathrm{Var}=v_{n-1}$`, r`predykcja „wstecz” ma te same współczynniki co „w przód”`],
        [r`$a=\big[\gamma(n)-\sum_j\phi_{n-1,j}\gamma(n-j)\big]/v_{n-1}=\phi_{nn}$`, r`współczynnik przy $X_1$ — to jest ostatni współczynnik`],
        [r`$\phi_{nj}=\phi_{n-1,j}-\phi_{nn}\phi_{n-1,n-j}$`, r`rozpisanie $P'_{n-1}X_{n+1}-aP'_{n-1}X_1$`],
        [r`$v_n=v_{n-1}-a^2v_{n-1}=v_{n-1}(1-\phi_{nn}^2)$`, r`dołożenie zmiennej zmniejsza błąd o „wyjaśnioną” część`]
      ])}
      <p><b>Związek z PACF</b>: $a$ to korelacja $X_{n+1}$ i $X_1$ po oczyszczeniu z $X_2..X_n$ (bo $\mathrm{Var}$ obu reszt $=v_{n-1}$) — dokładnie definicja $\alpha(n)$.</p>
      ${EX('AR(1)', r`$\phi_{11}=\rho(1)=\phi$, $v_1=\gamma(0)(1-\phi^2)=\sigma^2$. $\phi_{22}=\frac{\gamma(2)-\phi\gamma(1)}{v_1}=\frac{\gamma(0)(\phi^2-\phi^2)}{\sigma^2}=0$ ⇒ $\phi_{21}=\phi$, $v_2=\sigma^2$. I tak dalej: $\phi_{nn}=0$ dla $n\ge2$.`)}
      ${EX('MA(1), θ = 0.5 (liczbowo)', r`$\rho(1)=0.4$, $\rho(2)=0$. $\phi_{11}=0.4$, $v_1=\gamma(0)\cdot0.84$. $\phi_{22}=\frac{0-0.4\cdot0.4}{0.84}=-0.1905$ — zgadza się z $\alpha(2)$ z Wykładu 6.`)}`),
    P('Algorytm innowacyjny — wyprowadzenie', r`
      <p><b>Pomysł:</b> zamiast regresji na skorelowane $X_1..X_n$ użyj ich <b>innowacji</b> $U_j=X_j-\hat X_j$ — są nieskorelowane i rozpinają tę samą przestrzeń. Regresja na nieskorelowane zmienne to po prostu suma rzutów na każdą z osobna.</p>
      ${STEPS([
        [r`$\hat X_{n+1}=\sum_{j=1}^n\theta_{nj}U_{n+1-j}$`, r`$U$ rozpinają tę samą przestrzeń co $X_1..X_n$`],
        [r`$\theta_{n,n-k}=\frac{\mathrm{Cov}(X_{n+1},U_{k+1})}{v_k}$`, r`współczynnik przy nieskorelowanym regresorze: Cov/Var; $\mathrm{Var}\,U_{k+1}=v_k$`],
        [r`$U_{k+1}=X_{k+1}-\sum_{j=0}^{k-1}\theta_{k,k-j}U_{j+1}$`, r`definicja innowacji i wzór na $\hat X_{k+1}$`],
        [r`$\mathrm{Cov}(X_{n+1},U_{k+1})=\kappa(n+1,k+1)-\sum_{j=0}^{k-1}\theta_{k,k-j}\theta_{n,n-j}v_j$`, r`$\mathrm{Cov}(X_{n+1},U_{j+1})=\theta_{n,n-j}v_j$ z poprzedniej linijki`],
        [r`$v_n=E(X_{n+1}-\hat X_{n+1})^2=\kappa(n+1,n+1)-\sum_{j}\theta_{n,n-j}^2v_j$`, r`Pitagoras: $\mathrm{Var}X=\mathrm{Var}\hat X+\mathrm{Var}(\text{błąd})$`]
      ])}
      ${EX('MA(1)', r`$\kappa(i,i)=\sigma^2(1+\theta^2)$, $\kappa(i,i+1)=\theta\sigma^2$, reszta 0. Wtedy $\theta_{nj}=0$ dla $j\ge2$, $\theta_{n1}=\theta\sigma^2/v_{n-1}$, $v_n=\sigma^2(1+\theta^2)-\theta_{n1}^2v_{n-1}$; prognoza $\hat X_{n+1}=\theta_{n1}(X_n-\hat X_n)$. Dla dużych $n$ (odwracalny): $v_n\to\sigma^2$, $\theta_{n1}\to\theta$.`)}
      <table class="t"><tr><th></th><th>Durbin–Levinson</th><th>Innowacyjny</th></tr><tr><td>wynik</td><td>współczynniki przy $X$</td><td>współczynniki przy innowacjach</td></tr><tr><td>wymaga stacjonarności</td><td>tak</td><td>nie</td></tr><tr><td>naturalny dla</td><td>AR (urywa się po $p$)</td><td>MA (urywa się po $q$), ARMA</td></tr><tr><td>daje PACF</td><td>tak</td><td>nie</td></tr></table>`),
    P('Prognozy na h kroków', r`
      <p>Z algorytmu innowacyjnego: $P_nX_{n+h}=\sum_{j=h}^{n+h-1}\theta_{n+h-1,j}(X_{n+h-j}-\hat X_{n+h-j})$, MSE $=\kappa(n+h,n+h)-\sum_{j=h}^{n+h-1}\theta_{n+h-1,j}^2v_{n+h-j-1}$. Dla przyczynowego ARMA przy dużym $n$: MSE $\approx\sigma^2\sum_{j=0}^{h-1}\psi_j^2$, przedział $\hat X_{n+h}\pm1.96\sqrt{\text{MSE}}$.</p>`)
  ]),
  cards: [
    [r`$\phi_{nn}$ w D–L to…?`, r`PACF $\alpha(n)$`],
    [r`$v_n$ w D–L?`, r`$v_{n-1}(1-\phi_{nn}^2)$`],
    [r`Główna zaleta algorytmu innowacyjnego?`, r`Nie wymaga stacjonarności; prosty dla MA.`]
  ],
  links: [['w6/l1', '🎓 Kraina 6 · Najlepszy predyktor'], ['w6/l3', '🎓 Kraina 6 · PACF ogólnie']]
});

/* ---------------- 13 ---------------- */
Topic({
  id: 'z13', group: 'zag', no: 13,
  title: 'Dekompozycja Wolda',
  short: 'Każdy stacjonarny proces = MA(∞) w innowacjach + część deterministyczna.',
  ask: r`Dekompozycja Wolda.`,
  note: BEYOND,
  need: [
    r`Treść twierdzenia z wszystkimi warunkami ($\psi_0=1$, $\sum\psi_j^2\lt\infty$, $Z_t=X_t-P_{t-1}X_t$, $V_t$ deterministyczny, $\mathrm{Cov}(Z_s,V_t)=0$).`,
    r`Pojęcia: proces deterministyczny, czysto niedeterministyczny, innowacje.`,
    r`Znaczenie: uzasadnienie modeli MA(∞)/ARMA.`
  ],
  answer: ANS([
    [r`<b>Tw. (Wold).</b> Jeśli $\{X_t\}$ jest słabo stacjonarny, $EX_t=0$, i $\sigma^2=E(X_{t+1}-P_tX_{t+1})^2\gt0$ (niedeterministyczny), to $X_t=\sum_{j=0}^\infty\psi_jZ_{t-j}+V_t$, gdzie:`, r`$P_t$ — rzut na domknięcie przestrzeni rozpiętej przez $\{X_s, s\le t\}$ (najlepszy predyktor liniowy z całej przeszłości).`],
    [r`(1) $\psi_0=1$, $\sum_{j\ge0}\psi_j^2\lt\infty$; (2) $Z_t=X_t-P_{t-1}X_t\sim WN(0,\sigma^2)$ — innowacje; (3) $\mathrm{Cov}(Z_s,V_t)=0$ dla wszystkich $s,t$; (4) $Z_t$ należy do przestrzeni przeszłości $X$ do chwili $t$; (5) $V_t$ jest deterministyczny (doskonale prognozowalny z odległej przeszłości); (6) $\psi_j=E[X_tZ_{t-j}]/\sigma^2$.`, null],
    [r`Jeśli $V_t=0$, proces jest <b>czysto niedeterministyczny</b> — wtedy jest MA(∞) w swoich innowacjach. Przykłady: przyczynowe ARMA (np. AR(1): $\psi_j=\phi^j$, $Z_t=e_t$).`, null]
  ]),
  parts: [
    P('Pojęcia wstępne', r`
      <ul>
        <li><b>Innowacja</b> $Z_t=X_t-P_{t-1}X_t$ — to, czego nie dało się liniowo przewidzieć z przeszłości. Innowacje są nieskorelowane (błąd prognozy jest prostopadły do przeszłości, a wcześniejsze innowacje są w przeszłości).</li>
        <li><b>Deterministyczny</b>: $\sigma^2=0$ — przyszłość doskonale przewidywalna liniowo z przeszłości. Przykład: $V_t=A\cos(\omega t)+B\sin(\omega t)$ ($A,B$ losowe, ale stałe w czasie): $V_t=2\cos\omega\,V_{t-1}-V_{t-2}$ — dwie wartości wyznaczają resztę.</li>
        <li><b>Czysto niedeterministyczny</b>: $V_t=0$.</li>
      </ul>`),
    P('Treść, interpretacja i szkic dowodu', r`
      <p><b>Interpretacja:</b> każdy stacjonarny proces rozkłada się na (a) „losową” część — liniowy filtr nieskorelowanych szoków — i (b) część „zegarową”, doskonale przewidywalną. W praktyce dla danych ekonomicznych po usunięciu sezonowości i trendu $V_t=0$.</p>
      ${STEPS([
        [r`$Z_t$ — nieskorelowane, $\mathrm{Var}=\sigma^2$`, r`$Z_s$ dla $s\lt t$ leży w przeszłości, a $Z_t$ jest do niej prostopadłe`],
        [r`$\psi_j=\mathrm{Cov}(X_t,Z_{t-j})/\sigma^2$`, r`rzut $X_t$ na ortogonalny układ $\{Z_{t-j}\}$ — współczynnik Fouriera; ze stacjonarności nie zależy od $t$`],
        [r`$\psi_0=\mathrm{Cov}(X_t,Z_t)/\sigma^2=\mathrm{Var}(Z_t)/\sigma^2=1$`, r`$X_t=P_{t-1}X_t+Z_t$ i $P_{t-1}X_t\perp Z_t$`],
        [r`$\sum\psi_j^2\sigma^2\le\mathrm{Var}X_t\lt\infty$`, r`nierówność Bessela`],
        [r`$V_t=X_t-\sum\psi_jZ_{t-j}$ jest prostopadłe do wszystkich $Z$ i leży w „nieskończenie odległej przeszłości” ⇒ deterministyczne`, null]
      ])}
      ${KEY(r`Wold uzasadnia całą klasę modeli liniowych: skoro każdy (czysto niedeterministyczny) stacjonarny proces to MA(∞), to ARMA — który przybliża MA(∞) ilorazem dwóch wielomianów $\Theta/\Phi$ małą liczbą parametrów — jest naturalnym wyborem.`)}
      ${WARN(r`W Woldzie warunek to $\sum\psi_j^2\lt\infty$ (nie $\sum|\psi_j|$), a $Z_t$ to tylko biały szum, nie iid. Wold mówi o <b>liniowej</b> strukturze; proces może mieć nieliniowe zależności (np. ARCH).`)}`)
  ],
  cards: [[r`Innowacja Wolda?`, r`$Z_t=X_t-P_{t-1}X_t$`], [r`Warunek na $\psi_j$ w Woldzie?`, r`$\psi_0=1$, $\sum\psi_j^2\lt\infty$`], [r`Przykład procesu deterministycznego?`, r`$A\cos\omega t+B\sin\omega t$`]],
  links: [['w5/l3', '🎓 Kraina 5 · AR(1) jako MA(∞)']]
});

/* ---------------- 14 ---------------- */
Topic({
  id: 'z14', group: 'zag', no: 14,
  title: 'Równania Yule’a–Walkera',
  short: 'Wyprowadzenie, postać macierzowa, równanie wariancji, zastosowania.',
  ask: r`Równania Yule-Walkera.`,
  need: [
    r`Wyprowadzenie: mnożymy AR(p) przez $X_{t-k}$, bierzemy $E$, przyczynowość ⇒ $E[e_tX_{t-k}]=0$.`,
    r`$\gamma(k)=\sum_{j=1}^p\phi_j\gamma(k-j)$, $k\ge1$; $\gamma(0)=\sum\phi_j\gamma(j)+\sigma^2$.`,
    r`Macierzowo $R_p\boldsymbol\phi=\boldsymbol\rho_p$ (lub $\Gamma_p\boldsymbol\phi=\boldsymbol\gamma_p$), $\sigma^2=\gamma(0)-\boldsymbol\phi^\top\boldsymbol\gamma_p$.`,
    r`Zastosowania: ACF z parametrów, parametry z ACF (estymator YW), PACF.`
  ],
  answer: ANS([
    [r`Niech $X_t=\sum_{j=1}^p\phi_jX_{t-j}+e_t$ — przyczynowy, wycentrowany AR(p). Mnożymy przez $X_{t-k}$, $k\ge1$, bierzemy $E$: $E[X_tX_{t-k}]=\sum_j\phi_jE[X_{t-j}X_{t-k}]+E[e_tX_{t-k}]$.`, null],
    [r`Z przyczynowości $X_{t-k}=\sum_{i\ge0}\psi_ie_{t-k-i}$ zawiera tylko szoki sprzed $t$ ⇒ $E[e_tX_{t-k}]=0$. Stąd $\gamma(k)=\sum_{j=1}^p\phi_j\gamma(k-j)$, $k\ge1$ i $\rho(k)=\sum_{j=1}^p\phi_j\rho(k-j)$.`, null],
    [r`Dla $k=0$: $E[e_tX_t]=\sigma^2$ ⇒ $\gamma(0)=\sum_{j=1}^p\phi_j\gamma(j)+\sigma^2$.`, null],
    [r`Dla $k=1..p$ — układ $R_p\boldsymbol\phi=\boldsymbol\rho_p$, $R_p=[\rho(i-j)]_{i,j=1}^p$, $\boldsymbol\rho_p=(\rho(1),..,\rho(p))^\top$. Jeśli $R_p$ odwracalna: $\boldsymbol\phi=R_p^{-1}\boldsymbol\rho_p$; estymator YW: $\hat{\boldsymbol\phi}=\hat R_p^{-1}\hat{\boldsymbol\rho}_p$, $\hat\sigma^2=\hat\gamma(0)(1-\hat{\boldsymbol\phi}^\top\hat{\boldsymbol\rho}_p)$.`, null]
  ]),
  parts: [
    P('Wyprowadzenie krok po kroku', r`
      ${STEPS([
        [r`$X_tX_{t-k}=\sum_j\phi_jX_{t-j}X_{t-k}+e_tX_{t-k}$`, r`mnożymy obie strony równania przez $X_{t-k}$`],
        [r`$E[X_tX_{t-k}]=\gamma(k)$`, r`$EX=0$, więc $E[XY]=\mathrm{Cov}$; stacjonarność — liczy się odstęp $k$`],
        [r`$E[X_{t-j}X_{t-k}]=\gamma(k-j)$`, r`odstęp $(t-j)-(t-k)=k-j$`],
        [r`$E[e_tX_{t-k}]=\sum_i\psi_iE[e_te_{t-k-i}]=0$, $k\ge1$`, r`$t\ne t-k-i$ dla $k\ge1,i\ge0$ — biały szum`],
        [r`$\gamma(k)=\sum_{j=1}^p\phi_j\gamma(k-j)$`, null]
      ])}
      <p>Rozpisane dla $p=2$: $\rho(1)=\phi_1+\phi_2\rho(1)$, $\rho(2)=\phi_1\rho(1)+\phi_2$. Rozwiązanie: $\phi_1=\frac{\rho(1)(1-\rho(2))}{1-\rho(1)^2}$, $\phi_2=\frac{\rho(2)-\rho(1)^2}{1-\rho(1)^2}$ — zauważ: $\phi_2=\alpha(2)$!</p>`),
    P('Trzy zastosowania', r`
      <ol>
        <li><b>Parametry → ACF</b>: znając $\phi$, rozwiązujesz układ na $\rho(1..p)$, dalej rekurencja. AR(2): $\rho(1)=\frac{\phi_1}{1-\phi_2}$, $\rho(2)=\phi_1\rho(1)+\phi_2$.</li>
        <li><b>ACF → parametry</b>: estymator Yule’a–Walkera (zagadnienie 15).</li>
        <li><b>PACF</b>: rozwiązując układ rzędu $k$ dla $k=1,2,\dots$ i biorąc ostatnią współrzędną dostajesz $\alpha(k)$; dla AR(p) przy $k\gt p$ wychodzi 0.</li>
      </ol>
      ${EX('Liczbowo: estymacja AR(2)', r`$\hat\rho(1)=0.6$, $\hat\rho(2)=0.2$. $\hat\phi_2=\frac{0.2-0.36}{1-0.36}=-0.25$, $\hat\phi_1=\frac{0.6\cdot0.8}{0.64}=0.75$. Sprawdzenie: $0.75+(-0.25)(0.6)=0.6$ ✓; $0.75\cdot0.6-0.25=0.2$ ✓. Jeśli $\hat\gamma(0)=2$: $\hat\sigma^2=2(1-0.75\cdot0.6+0.25\cdot0.2)=2\cdot0.6=1.2$.`)}`, { viz: 'yuleWalker' })
  ],
  cards: [[r`YW dla $k\ge1$?`, r`$\gamma(k)=\sum\phi_j\gamma(k-j)$`], [r`YW dla $k=0$?`, r`$\gamma(0)=\sum\phi_j\gamma(j)+\sigma^2$`], [r`Skąd $E[e_tX_{t-k}]=0$?`, r`Z przyczynowości.`]],
  links: [['w5/l5', '🎓 Kraina 5 · Równania Yule’a–Walkera']]
});

/* ---------------- 15 ---------------- */
Topic({
  id: 'z15', group: 'zag', no: 15,
  title: 'Estymacja ARMA: YW, Burg, innowacje, Hannan–Rissanen, MNW, MNK',
  short: 'Która metoda do którego modelu + MNW ze szczegółami.',
  ask: r`Estymacja parametrów modeli ARMA(p,q). Estymacja wstępna: metoda Yule-Walkera (dowód), Algorytm Burg'a, Algorytm Innowacji (dowód), Algorytm Hannan-Rissanen — która metoda dla jakiego modelu? Estymacja właściwa: Metoda Największej Wiarygodności ze szczegółami oraz Metoda Najmniejszych Kwadratów (bez szczegółów, tylko wymienić).`,
  note: BEYOND,
  need: [
    r`YW: $\hat{\boldsymbol\phi}=\hat\Gamma_p^{-1}\hat{\boldsymbol\gamma}_p$, $\hat\sigma^2=\hat\gamma(0)-\hat{\boldsymbol\phi}^\top\hat{\boldsymbol\gamma}_p$ + dowód + asymptotyka $N(\boldsymbol\phi,\sigma^2\Gamma_p^{-1}/n)$ — dla AR.`,
    r`Burg — dla AR, minimalizuje błędy prognozy w przód i wstecz.`,
    r`Innowacje: $\hat\theta_{mj}$ z algorytmu innowacyjnego dla $\hat\gamma$ — dla MA (i ARMA) + dowód.`,
    r`Hannan–Rissanen: długi AR → reszty → regresja MNK — dla ARMA.`,
    r`MNW: gaussowska wiarygodność w postaci innowacyjnej, $\hat\sigma^2=S/n$, zredukowana log-wiarygodność, optymalizacja numeryczna, asymptotyczna normalność.`,
    r`MNK: minimalizacja $S(\phi,\theta)$ (warunkowa lub bezwarunkowa suma kwadratów).`
  ],
  answer: ANS([
    [r`<b>Schemat:</b> estymacja wstępna (szybka, daje punkt startowy) → MNW (dokładna, numeryczna). <b>Wybór:</b> AR(p) → YW lub Burg; MA(q) → innowacje; ARMA(p,q) → innowacje lub Hannan–Rissanen; potem MNW dla wszystkich.`, null],
    [r`<b>Yule–Walker:</b> z równań YW ($\Gamma_p\boldsymbol\phi=\boldsymbol\gamma_p$, $\sigma^2=\gamma(0)-\boldsymbol\phi^\top\boldsymbol\gamma_p$) — metoda momentów: zastępujemy $\gamma$ przez $\hat\gamma$: $\hat{\boldsymbol\phi}=\hat\Gamma_p^{-1}\hat{\boldsymbol\gamma}_p$, $\hat\sigma^2=\hat\gamma(0)-\hat{\boldsymbol\phi}^\top\hat{\boldsymbol\gamma}_p$. Model zawsze przyczynowy; $\sqrt n(\hat{\boldsymbol\phi}-\boldsymbol\phi)\to N(0,\sigma^2\Gamma_p^{-1})$.`, null],
    [r`<b>Burg:</b> rekurencyjnie (jak D–L) wyznacza $\hat\phi_{kk}$ minimalizując sumę kwadratów błędów prognozy w przód i wstecz; dla AR, lepszy niż YW przy krótkich szeregach i pierwiastkach blisko koła; model przyczynowy.`, null],
    [r`<b>Innowacje:</b> algorytm innowacyjny dla $\hat\gamma$ daje $\hat\theta_{m1},..,\hat\theta_{mq}$, $\hat v_m$; dla $m\to\infty$ ($m=o(n^{1/3})$) $\hat\theta_{mj}\to\theta_j$, $\hat v_m\to\sigma^2$ (MA(q)). Dla ARMA: $\psi_j$ z innowacji, potem $\phi$ z $\psi_{q+1..q+p}$.`, null],
    [r`<b>Hannan–Rissanen:</b> (1) dopasuj długi AR(m) metodą YW, reszty $\hat e_t$; (2) regresja MNK $X_t$ na $X_{t-1..t-p}$ i $\hat e_{t-1..t-q}$ ⇒ $\hat\phi,\hat\theta$; dla ARMA.`, null],
    [r`<b>MNW:</b> przy założeniu gaussowskim $L(\boldsymbol\phi,\boldsymbol\theta,\sigma^2)=(2\pi\sigma^2)^{-n/2}(r_0\cdots r_{n-1})^{-1/2}\exp\Big(-\frac{1}{2\sigma^2}\sum_{j=1}^n\frac{(X_j-\hat X_j)^2}{r_{j-1}}\Big)$, $r_j=v_j/\sigma^2$ (z alg. innowacyjnego). $\hat\sigma^2=S(\hat{\boldsymbol\phi},\hat{\boldsymbol\theta})/n$, gdzie $S=\sum(X_j-\hat X_j)^2/r_{j-1}$, a $(\hat{\boldsymbol\phi},\hat{\boldsymbol\theta})$ minimalizują $\ell=\ln(S/n)+\frac1n\sum\ln r_{j-1}$ numerycznie (start z estymacji wstępnej). Asymptotycznie $\hat\beta\approx N(\beta,V(\beta)/n)$.`, null],
    [r`<b>MNK:</b> minimalizacja $S(\boldsymbol\phi,\boldsymbol\theta)$ (lub warunkowej sumy kwadratów reszt) — wymieniamy.`, null]
  ]),
  parts: [
    P('Mapa metod — co, kiedy i dlaczego', r`
      <table class="t"><tr><th>Metoda</th><th>Model</th><th>Idea</th><th>Zalety / wady</th></tr>
      <tr><td>Yule–Walker</td><td>AR(p)</td><td>metoda momentów: $\hat\gamma$ w równania YW</td><td>prosta, zawsze przyczynowa; dla MA/ARMA nieefektywna (równania nieliniowe)</td></tr>
      <tr><td>Burg</td><td>AR(p)</td><td>min. błędy w przód + wstecz</td><td>lepsza dla krótkich szeregów; przyczynowa</td></tr>
      <tr><td>Innowacje</td><td>MA(q), ARMA</td><td>alg. innowacyjny na $\hat\gamma$</td><td>naturalna dla MA</td></tr>
      <tr><td>Hannan–Rissanen</td><td>ARMA(p,q)</td><td>długi AR → reszty → MNK</td><td>tylko regresje liniowe</td></tr>
      <tr><td>MNW</td><td>wszystkie</td><td>max wiarygodności</td><td>efektywna; numeryczna, wymaga startu</td></tr>
      <tr><td>MNK</td><td>wszystkie</td><td>min suma kwadratów</td><td>asymptotycznie jak MNW</td></tr></table>`),
    P('Yule–Walker — dowód i własności', r`
      <p><b>„Dowód” metody</b> = wyprowadzenie równań, które estymator rozwiązuje (zagadnienie 14):</p>
      ${STEPS([
        [r`$\gamma(k)=\sum_j\phi_j\gamma(k-j)$, $k=1..p$ ⇔ $\Gamma_p\boldsymbol\phi=\boldsymbol\gamma_p$`, r`mnożenie przez $X_{t-k}$, $E$, przyczynowość`],
        [r`$\sigma^2=\gamma(0)-\boldsymbol\phi^\top\boldsymbol\gamma_p$`, r`$k=0$`],
        [r`$\hat\Gamma_p\hat{\boldsymbol\phi}=\hat{\boldsymbol\gamma}_p$`, r`metoda momentów: teoretyczne momenty → próbkowe`],
        [r`$\hat{\boldsymbol\phi}=\hat\Gamma_p^{-1}\hat{\boldsymbol\gamma}_p=\hat R_p^{-1}\hat{\boldsymbol\rho}_p$`, r`$\hat\Gamma_p$ odwracalna, gdy $\hat\gamma(0)\gt0$ (bo $\hat\gamma$ z dzieleniem przez $n$ daje macierz dodatnio określoną)`]
      ])}
      <p><b>Własności:</b> (a) dopasowany model jest zawsze przyczynowy; (b) $\hat{\boldsymbol\phi}\approx N(\boldsymbol\phi,\frac{\sigma^2}{n}\Gamma_p^{-1})$ — taka sama asymptotyka jak MNW dla AR; (c) $\hat\sigma^2\to\sigma^2$ w prawdopodobieństwie; (d) przy dopasowaniu AR(m) z $m\gt p$: $\hat\phi_{mm}\approx N(0,1/n)$ — uzasadnienie pasma PACF.</p>
      ${EX('AR(1)', r`$\hat\phi=\hat\rho(1)$, $\hat\sigma^2=\hat\gamma(0)(1-\hat\rho(1)^2)$, $\mathrm{Var}\hat\phi\approx\frac{1-\phi^2}{n}$. Np. $n=100$, $\hat\rho(1)=0.7$: $\hat\phi=0.7\pm1.96\sqrt{0.51/100}=0.7\pm0.14$.`)}`, { viz: 'yuleWalker' }),
    P('Burg — idea', r`
      <p>Dla każdego rzędu $k$ mamy błędy prognozy w przód $u_k(t)$ i wstecz $v_k(t)$. Rekurencje (jak w D–L): $u_k(t)=u_{k-1}(t)-\phi_{kk}v_{k-1}(t-1)$, $v_k(t)=v_{k-1}(t-1)-\phi_{kk}u_{k-1}(t)$. Burg wybiera $\phi_{kk}$ minimalizując $\sum_t[u_k(t)^2+v_k(t)^2]$:</p>
      $$\hat\phi_{kk}=\frac{2\sum_tu_{k-1}(t)v_{k-1}(t-1)}{\sum_t\big[u_{k-1}(t)^2+v_{k-1}(t-1)^2\big]},\quad|\hat\phi_{kk}|\le1.$$
      <p>Liczy z danych bezpośrednio (nie z $\hat\gamma$), więc mniej obciążony przy małym $n$.</p>`),
    P('Algorytm innowacji jako estymator — z dowodem', r`
      <p><b>Dowód rekurencji</b> — patrz wyprowadzenie w zagadnieniu 12 (rzuty na nieskorelowane innowacje): $\theta_{n,n-k}=\big(\kappa(n+1,k+1)-\sum_{j\lt k}\theta_{k,k-j}\theta_{n,n-j}v_j\big)/v_k$, $v_n=\kappa(n+1,n+1)-\sum\theta_{n,n-j}^2v_j$.</p>
      <p><b>Dlaczego daje $\theta$ dla MA?</b> Dla odwracalnego MA(q) przy $n\to\infty$ innowacje $X_n-\hat X_n\to e_n$ i $\hat X_{n+1}\to\sum_{j=1}^q\theta_je_{n+1-j}$, więc $\theta_{nj}\to\theta_j$, $v_n\to\sigma^2$. Estymator: wstaw $\hat\gamma$ w miejsce $\kappa$, weź $m$ duże (rośnie z $n$, wolniej niż $n^{1/3}$), $\hat\theta_j=\hat\theta_{mj}$.</p>
      <p><b>Dla ARMA(p,q):</b> $\hat\theta_{mj}$ estymują $\psi_j$. Z $\psi_k=\theta_k+\sum\phi_i\psi_{k-i}$ dla $k=q+1..q+p$ (gdzie $\theta_k=0$) wyznaczasz $\phi$, potem $\theta_j=\psi_j-\sum\phi_i\psi_{j-i}$.</p>`),
    P('Hannan–Rissanen', r`
      <ol><li>Dopasuj AR(m) z dużym $m$ (np. YW), policz reszty $\hat e_t=X_t-\sum_{j=1}^m\hat\phi_{mj}X_{t-j}$ — przybliżenie nieobserwowanych szoków.</li>
      <li>Regresja liniowa MNK: $X_t=\sum_{i=1}^p\phi_iX_{t-i}+\sum_{j=1}^q\theta_j\hat e_{t-j}+\text{błąd}$ — teraz wszystko jest „obserwowane”, więc to zwykła regresja.</li>
      <li>(opcjonalnie) krok korekcyjny poprawiający efektywność.</li></ol>`),
    P('MNW — ze szczegółami', r`
      <p><b>Założenie:</b> $\{X_t\}$ gaussowski przyczynowy ARMA(p,q), średnia 0. Wektor $\mathbf X_n\sim N(0,\Gamma_n)$, $\Gamma_n=\Gamma_n(\boldsymbol\phi,\boldsymbol\theta,\sigma^2)$.</p>
      ${STEPS([
        [r`$L=(2\pi)^{-n/2}(\det\Gamma_n)^{-1/2}\exp\big(-\tfrac12\mathbf X_n^\top\Gamma_n^{-1}\mathbf X_n\big)$`, r`gęstość wielowymiarowego rozkładu normalnego`],
        [r`$\mathbf X_n=C_n\mathbf U_n$, $U_j=X_j-\hat X_j$ nieskorelowane, $\mathrm{Var}U_j=v_{j-1}$`, r`alg. innowacyjny: $C_n$ dolnotrójkątna z jedynkami na przekątnej`],
        [r`$\det\Gamma_n=v_0v_1\cdots v_{n-1}$, $\ \mathbf X^\top\Gamma_n^{-1}\mathbf X=\sum_j\frac{U_j^2}{v_{j-1}}$`, r`$\Gamma_n=C_nDC_n^\top$, $D=\mathrm{diag}(v_j)$, $\det C_n=1$`],
        [r`$L=(2\pi\sigma^2)^{-n/2}(r_0\cdots r_{n-1})^{-1/2}\exp\Big(-\frac{S(\boldsymbol\phi,\boldsymbol\theta)}{2\sigma^2}\Big)$`, r`$r_j=v_j/\sigma^2$ nie zależy od $\sigma^2$; $S=\sum(X_j-\hat X_j)^2/r_{j-1}$`],
        [r`$\partial\ln L/\partial\sigma^2=0\Rightarrow\hat\sigma^2=S(\hat{\boldsymbol\phi},\hat{\boldsymbol\theta})/n$`, r`maksymalizacja po $\sigma^2$ w sposób jawny`],
        [r`$(\hat{\boldsymbol\phi},\hat{\boldsymbol\theta})=\arg\min\ \ell=\ln\big(n^{-1}S\big)+n^{-1}\sum_{j=1}^n\ln r_{j-1}$`, r`zredukowana log-wiarygodność; minimalizacja numeryczna (np. quasi-Newton), start z YW/H–R/innowacji, z ograniczeniem do obszaru przyczynowego i odwracalnego`]
      ])}
      <p><b>Asymptotyka:</b> $\hat{\boldsymbol\beta}=(\hat{\boldsymbol\phi},\hat{\boldsymbol\theta})\approx N(\boldsymbol\beta,n^{-1}V(\boldsymbol\beta))$. Przykłady: AR(p): $V=\sigma^2\Gamma_p^{-1}$; AR(1): $1-\phi^2$; MA(1): $1-\theta^2$; ARMA(1,1): $V=\frac{1+\phi\theta}{(\phi+\theta)^2}\begin{bmatrix}(1-\phi^2)(1+\phi\theta)&-(1-\theta^2)(1-\phi^2)\\-(1-\theta^2)(1-\phi^2)&(1-\theta^2)(1+\phi\theta)\end{bmatrix}$. Błędy standardowe → testy istotności $t=\hat\beta_i/\mathrm{se}$.</p>
      ${NOTE(r`Nawet gdy szum nie jest gaussowski, estymator „gaussowskiej MNW” jest zgodny i ma tę samą asymptotykę (quasi-MNW).`)}
      <p><b>MNK</b> (tylko wymienić): minimalizuje $S(\boldsymbol\phi,\boldsymbol\theta)$ (bez członu $\sum\ln r_j$) albo warunkową sumę kwadratów $\sum\hat e_t^2$ przy $e_0=\dots=0$. Asymptotycznie równoważna MNW.</p>`)
  ],
  pit: r`<ul><li>YW dla MA — nie (równania nieliniowe, nieefektywny).</li><li>Brak informacji, że MNW wymaga startu z estymacji wstępnej.</li></ul>`,
  cards: [
    [r`AR → jaka estymacja wstępna?`, r`Yule–Walker lub Burg`],
    [r`MA → ?`, r`Algorytm innowacji`],
    [r`ARMA → ?`, r`Innowacje lub Hannan–Rissanen`],
    [r`$\hat\sigma^2$ w MNW?`, r`$S(\hat\phi,\hat\theta)/n$`],
    [r`Asymptotyczna wariancja $\hat\phi$ w AR(1)?`, r`$(1-\phi^2)/n$`]
  ],
  links: [['w5/l5', '🎓 Kraina 5 · Yule–Walker']]
});

/* ---------------- 16 ---------------- */
Topic({
  id: 'z16', group: 'zag', no: 16,
  title: 'Sezonowe ARMA, ARIMA, SARIMA — definicje',
  short: 'Różnicowanie w modelu, wielomiany sezonowe, model lotniczy.',
  ask: r`Sezonowe modele ARMA (definicje) oraz niestacjonarne modele ARIMA i SARIMA (definicje).`,
  note: BEYOND,
  need: [
    r`ARIMA(p,d,q): $Y_t=(1-B)^dX_t$ jest przyczynowym ARMA(p,q): $\Phi(B)(1-B)^dX_t=\Theta(B)e_t$.`,
    r`Sezonowy ARMA$(P,Q)_s$: $\Phi_s(B^s)X_t=\Theta_s(B^s)e_t$.`,
    r`SARIMA$(p,d,q)\times(P,D,Q)_s$: $\Phi(B)\Phi_s(B^s)(1-B)^d(1-B^s)^DX_t=\Theta(B)\Theta_s(B^s)e_t$.`,
    r`Przykład: model lotniczy $(0,1,1)\times(0,1,1)_{12}$.`
  ],
  answer: ANS([
    [r`<b>ARIMA(p,d,q)</b>, $d\in\mathbb N$: $X_t$ jest procesem ARIMA, jeśli $Y_t=(1-B)^dX_t$ jest przyczynowym ARMA(p,q). Równanie: $\Phi(B)(1-B)^dX_t=\Theta(B)e_t$, $e\sim WN(0,\sigma^2)$, $\Phi(z)\ne0$ dla $|z|\le1$. Dla $d\ge1$ niestacjonarny (wielomian AR $\Phi(z)(1-z)^d$ ma pierwiastek $z=1$ krotności $d$).`, null],
    [r`<b>Sezonowy ARMA$(P,Q)_s$</b>: $\Phi_s(B^s)X_t=\Theta_s(B^s)e_t$, $\Phi_s(z)=1-\Phi_1z-\dots-\Phi_Pz^P$, $\Theta_s(z)=1+\Theta_1z+\dots+\Theta_Qz^Q$ — zależność tylko między obserwacjami odległymi o wielokrotność okresu $s$.`, null],
    [r`<b>SARIMA$(p,d,q)\times(P,D,Q)_s$</b>: $X_t$ taki, że $Y_t=(1-B)^d(1-B^s)^DX_t$ jest przyczynowym ARMA: $\Phi(B)\Phi_s(B^s)Y_t=\Theta(B)\Theta_s(B^s)e_t$.`, null],
    [r`<b>Przykład</b> (model lotniczy): $(1-B)(1-B^{12})X_t=(1+\theta B)(1+\Theta B^{12})e_t$.`, null]
  ]),
  parts: [
    P('ARIMA — po co i jak', r`
      <p>Wiele szeregów (ceny, PKB) ma <b>trend stochastyczny</b> — zachowuje się jak błądzenie losowe. Nie jest stacjonarne, ale po $d$-krotnym różnicowaniu jest. ARIMA wbudowuje różnicowanie w model: „I” = <i>integrated</i> (zcałkowany — odwrotność różnicowania to sumowanie).</p>
      <ul><li>ARIMA(0,1,0): $X_t-X_{t-1}=e_t$ — błądzenie losowe.</li><li>ARIMA(0,1,0) ze stałą: błądzenie z dryfem.</li><li>ARIMA(0,1,1): $\nabla X_t=e_t+\theta e_{t-1}$ — prognoza = wygładzanie wykładnicze z $\alpha=1+\theta$.</li><li>ARIMA(1,1,0): $(1-\phi B)(1-B)X_t=e_t$.</li></ul>
      ${HOW(r`Jak dobrać $d$: wykres (trend?), ACF wygasająca bardzo powoli ⇒ różnicuj; testy pierwiastka jednostkowego (ADF, KPSS). Zwykle $d\le2$. Przeróżnicowanie objawia się $\hat\rho(1)\approx-0.5$ i $\hat\theta\approx-1$.`)}
      <p><b>Prognoza:</b> prognozujesz $Y$ (ARMA), potem sumujesz z powrotem; przedziały ufności rosną bez ograniczeń (jak $\sqrt h$ dla $d=1$).</p>`),
    P('Sezonowe ARMA', r`
      <p>Okres $s$ (12 — miesięczne, 4 — kwartalne). Sezonowy AR(1)$_{12}$: $X_t=\Phi X_{t-12}+e_t$ — styczeń zależy od zeszłego stycznia. ACF: $\rho(12k)=\Phi^k$, zero gdzie indziej. Sezonowy MA(1)$_{12}$: $X_t=e_t+\Theta e_{t-12}$ — ACF niezerowa tylko w $h=12$.</p>
      <p>Warunki: przyczynowość ⇔ pierwiastki $\Phi_s$ poza kołem; odwracalność ⇔ pierwiastki $\Theta_s$ poza kołem.</p>
      <p><b>Mnożenie wielomianów</b> (multiplicative seasonal): $(1-\phi B)(1-\Phi B^{12})X_t=e_t$, czyli $X_t=\phi X_{t-1}+\Phi X_{t-12}-\phi\Phi X_{t-13}+e_t$ — interakcja krótkiej i sezonowej pamięci.</p>`),
    P('SARIMA i identyfikacja', r`
      $$\Phi(B)\Phi_s(B^s)(1-B)^d(1-B^s)^DX_t=\Theta(B)\Theta_s(B^s)e_t$$
      <ol><li>Transformacja (log/Box–Cox) dla stabilizacji wariancji.</li><li>Dobór $D$ (zwykle 0/1) i $d$ (0/1/2) — aż szereg wygląda stacjonarnie.</li><li>ACF/PACF $Y_t$: opóźnienia $1,2,\dots$ → $p,q$; opóźnienia $s,2s,\dots$ → $P,Q$.</li><li>Estymacja MNW, diagnostyka, AIC/BIC.</li></ol>
      ${EX('Model lotniczy (0,1,1)×(0,1,1)₁₂', r`$Y_t=\nabla\nabla_{12}X_t=(1+\theta B)(1+\Theta B^{12})e_t=e_t+\theta e_{t-1}+\Theta e_{t-12}+\theta\Theta e_{t-13}$ — MA(13) z 2 parametrami. ACF $Y$: niezerowe tylko w $h=1,11,12,13$. Klasyczny dla danych o liczbie pasażerów lotniczych (po logarytmie).`)}`, { viz: 'seasonalDiff' })
  ],
  cards: [[r`Równanie ARIMA(p,d,q)?`, r`$\Phi(B)(1-B)^dX_t=\Theta(B)e_t$`], [r`Równanie SARIMA?`, r`$\Phi(B)\Phi_s(B^s)\nabla^d\nabla_s^DX_t=\Theta(B)\Theta_s(B^s)e_t$`], [r`ACF sezonowego MA(1)₁₂?`, r`Niezerowa tylko w $h=12$.`]],
  links: [['w2/l4', '🎓 Kraina 2 · Różnicowanie'], ['w2/l6', '🎓 Kraina 2 · Przykład: wino']]
});

/* ---------------- 17 ---------------- */
Topic({
  id: 'z17', group: 'zag', no: 17,
  title: 'Diagnostyka modelu: reszty, testy losowości, normalność, kryteria informacyjne, trafność prognoz',
  short: 'Wykresy, Ljung–Box, punkty zwrotne, QQ, Jarque–Bera, AIC/BIC, RMSE/MAPE.',
  ask: r`Diagnostyka. Diagnostyka reszt modelu: wykresy (jakie i jak je interpretować), jak powinna zachowywać się funkcja ACF, jakie testy formalne losowości reszt wykonujemy (opis testu, hipoteza zerowa oraz statystyka testowa), weryfikacja normalności reszt (wykresy oraz test — jaki?). Kryteria informacyjne, analiza istotności współczynników i kryteria oceniające dokładność prognoz.`,
  need: [
    r`Reszty: wykres w czasie, ACF (i PACF) reszt w paśmie $\pm1.96/\sqrt n$, histogram, QQ-plot, ACF kwadratów reszt.`,
    r`Testy losowości: Box–Pierce, Ljung–Box ($H_0$, statystyka, rozkład $\chi^2_{h-p-q}$), McLeod–Li, punkty zwrotne ($E T$, $\mathrm{Var}T$), znaków różnic, rang.`,
    r`Normalność: QQ-plot, histogram; Jarque–Bera / Shapiro–Wilk.`,
    r`AIC, AICC, BIC — wzory i interpretacja.`,
    r`Istotność: $t=\hat\beta/\mathrm{se}(\hat\beta)$, $|t|\gt1.96$.`,
    r`Prognozy: ME, MAE, MSE, RMSE, MAPE na zbiorze testowym.`
  ],
  answer: ANS([
    [r`<b>Cel:</b> jeśli model jest dobry, reszty $\hat e_t$ (lub standaryzowane $\hat W_t=(X_t-\hat X_t)/\sqrt{\hat r_{t-1}}$) powinny zachowywać się jak biały szum (iid, przy MNW — gaussowski).`, null],
    [r`<b>Wykresy:</b> (1) reszty w czasie — brak trendu, stała wariancja, brak skupisk; (2) ACF reszt — wszystkie $\hat\rho(h)$, $h\ge1$, w paśmie $\pm1.96/\sqrt n$ (dopuszczalnie ~5% poza); (3) histogram i QQ-plot — normalność; (4) ACF kwadratów reszt — brak efektu ARCH.`, null],
    [r`<b>Ljung–Box:</b> $H_0:\rho(1)=\dots=\rho(h)=0$ (reszty nieskorelowane) vs $H_1$: któryś $\ne0$. $Q_{LB}=n(n+2)\sum_{j=1}^h\frac{\hat\rho^2(j)}{n-j}\sim\chi^2_{h-p-q}$ przy $H_0$; odrzucamy, gdy $Q\gt\chi^2_{1-\alpha}(h-p-q)$. Box–Pierce: $Q_{BP}=n\sum\hat\rho^2(j)$ (gorszy w małych próbach). McLeod–Li — to samo dla kwadratów reszt.`, null],
    [r`<b>Test punktów zwrotnych:</b> $H_0$: iid. $T$ — liczba punktów zwrotnych (lokalnych maksimów/minimów); $ET=\frac{2(n-2)}3$, $\mathrm{Var}T=\frac{16n-29}{90}$; $Z=\frac{T-ET}{\sqrt{\mathrm{Var}T}}\approx N(0,1)$, odrzucamy gdy $|Z|\gt1.96$. Też: test znaków różnic, test rang.`, null],
    [r`<b>Normalność:</b> QQ-plot (punkty na prostej), histogram; test Jarque–Bera $JB=\frac n6\big(S^2+\frac{(K-3)^2}4\big)\sim\chi^2_2$ ($S$ — skośność, $K$ — kurtoza) lub Shapiro–Wilk; $H_0$: rozkład normalny.`, null],
    [r`<b>Kryteria informacyjne</b> (mniejsze = lepsze): $AIC=-2\ln L+2(p+q+1)$; $AICC=-2\ln L+\frac{2(p+q+1)n}{n-p-q-2}$; $BIC=-2\ln L+(p+q+1)\ln n$. Kompromis: dopasowanie vs liczba parametrów; BIC karze mocniej (wybiera mniejsze modele).`, null],
    [r`<b>Istotność:</b> $t_i=\hat\beta_i/\mathrm{se}(\hat\beta_i)$, $\mathrm{se}$ z asymptotycznej macierzy kowariancji MNW; $|t_i|\gt1.96$ ⇒ istotny na 5%. Nieistotny ostatni współczynnik ⇒ rozważ niższy rząd.`, null],
    [r`<b>Dokładność prognoz</b> (na danych nieużytych do estymacji): $ME=\frac1m\sum e_i$, $MAE=\frac1m\sum|e_i|$, $MSE=\frac1m\sum e_i^2$, $RMSE=\sqrt{MSE}$, $MAPE=\frac{100\%}m\sum|e_i/X_i|$, gdzie $e_i$ — błąd prognozy.`, null]
  ]),
  parts: [
    P('Wykresy reszt — co i jak czytać', r`
      <table class="t"><tr><th>Wykres</th><th>Dobrze</th><th>Źle → co zrobić</th></tr>
      <tr><td>reszty w czasie</td><td>losowy pas wokół 0, stała szerokość</td><td>trend → źle usunięty trend; rosnąca szerokość → transformacja; skupiska → ARCH</td></tr>
      <tr><td>ACF reszt</td><td>słupki w paśmie $\pm1.96/\sqrt n$</td><td>słupek w $h=1$ → za mały $q$ lub $p$; słupek w $h=12$ → pominięta sezonowość</td></tr>
      <tr><td>PACF reszt</td><td>w paśmie</td><td>wskazuje brakujące rzędy AR</td></tr>
      <tr><td>histogram</td><td>symetryczny dzwon</td><td>skośność, grube ogony</td></tr>
      <tr><td>QQ-plot</td><td>punkty na prostej</td><td>„S” na końcach → grube ogony; wygięcie → skośność</td></tr>
      <tr><td>ACF kwadratów</td><td>w paśmie</td><td>istotne → efekt ARCH/GARCH</td></tr></table>`, { viz: 'acfBands' }),
    P('Testy portmanteau: Box–Pierce i Ljung–Box', r`
      <p><b>Dlaczego test łączny?</b> Przy 20 opóźnieniach i pasmach 95% średnio 1 słupek wyskoczy przypadkiem. Test łączny sprawdza wszystkie naraz z kontrolowanym poziomem $\alpha$, a także wykrywa wiele małych korelacji, które osobno mieszczą się w paśmie.</p>
      ${STEPS([
        [r`$H_0:\rho(1)=\dots=\rho(h)=0$`, r`brak autokorelacji do rzędu $h$ (nie dowodzi niezależności!)`],
        [r`$Q_{BP}=n\sum_{j=1}^h\hat\rho^2(j)$`, r`pod $H_0$: $\sqrt n\hat\rho(j)\approx N(0,1)$ niezależne ⇒ suma kwadratów $\approx\chi^2_h$`],
        [r`$Q_{LB}=n(n+2)\sum_{j=1}^h\frac{\hat\rho^2(j)}{n-j}$`, r`korekta: $\mathrm{Var}\hat\rho(j)\approx\frac{n-j}{n(n+2)}$ — lepsze przybliżenie w małych próbach`],
        [r`stopnie swobody $h-p-q$ dla reszt ARMA(p,q)`, r`estymacja parametrów „zużywa” stopnie swobody`],
        [r`odrzuć $H_0$, gdy $Q\gt\chi^2_{1-\alpha}(h-p-q)$ (p-wartość $\lt\alpha$)`, null]
      ])}
      ${EX('Wykład 3, Przykład 5.2 (w stylu)', r`$n=100$, $h=3$, $\hat\rho=(0.15,-0.10,0.08)$. $Q_{BP}=100(0.0225+0.01+0.0064)=3.89$. $Q_{LB}=100\cdot102\big(\frac{0.0225}{99}+\frac{0.01}{98}+\frac{0.0064}{97}\big)=10200(0.000227+0.000102+0.000066)=4.03$. $\chi^2_{0.95}(3)=7.81$ ⇒ brak podstaw do odrzucenia $H_0$.`)}`, { viz: 'ljungBox' }),
    P('Test punktów zwrotnych i inne testy losowości', r`
      ${THM('Wykład 3, Tw. 4.1', r`Dla $n$ obserwacji iid o rozkładzie ciągłym liczba punktów zwrotnych $T$ ma $ET=\frac{2(n-2)}{3}$, $\mathrm{Var}T=\frac{16n-29}{90}$.`)}
      <p><b>Skąd $\frac23$?</b> Dla trzech kolejnych iid wartości jest $3!=6$ równie prawdopodobnych uporządkowań; w 4 z nich środkowa jest największa lub najmniejsza ⇒ $P(\text{punkt zwrotny})=\frac46=\frac23$. Punktów kandydujących $n-2$ ⇒ $ET=\frac{2(n-2)}3$.</p>
      <p>Statystyka $Z=\frac{T-ET}{\sqrt{\mathrm{Var}T}}\approx N(0,1)$. Za dużo punktów ⇒ ujemna korelacja (szarpanie); za mało ⇒ dodatnia (gładkie przebiegi).</p>
      ${EX('n = 200', r`$ET=132$, $\mathrm{Var}T=\frac{3171}{90}\approx35.2$, $\sigma_T\approx5.94$. Przedział 95%: $132\pm11.6$, czyli $[120.4;\ 143.6]$. Zaobserwowano $T=110$ ⇒ $Z\approx-3.7$ ⇒ odrzucamy losowość (dodatnia zależność).`)}
      <ul><li><b>Test znaków różnic:</b> $S$ = liczba $t$ z $X_t\gt X_{t-1}$; $ES=\frac{n-1}2$, $\mathrm{Var}S=\frac{n+1}{12}$ — wykrywa trend.</li><li><b>Test rang:</b> $P$ = liczba par $(i\lt j)$ z $X_j\gt X_i$; $EP=\frac{n(n-1)}4$ — wykrywa trend monotoniczny.</li><li><b>McLeod–Li:</b> Ljung–Box dla $\hat e_t^2$ — nieliniowa zależność (ARCH).</li></ul>`, { viz: 'turningPoints' }),
    P('Normalność reszt', r`
      <p><b>QQ-plot:</b> uporządkowane reszty vs kwantyle $N(0,1)$; przy normalności — prosta.</p>
      <p><b>Jarque–Bera:</b> $JB=\frac n6\Big(\hat S^2+\frac{(\hat K-3)^2}{4}\Big)$, $\hat S=\frac{\frac1n\sum(\hat e-\bar e)^3}{\hat\sigma^3}$, $\hat K=\frac{\frac1n\sum(\hat e-\bar e)^4}{\hat\sigma^4}$. $H_0$: normalność (skośność 0, kurtoza 3). Pod $H_0$: $JB\approx\chi^2_2$; odrzucamy, gdy $JB\gt5.99$ (5%).</p>
      <p><b>Shapiro–Wilk:</b> $W=\frac{(\sum a_i\hat e_{(i)})^2}{\sum(\hat e_i-\bar e)^2}$, małe $W$ ⇒ odrzucamy normalność; mocny dla małych prób. Alternatywy: Kołmogorow–Smirnow (Lilliefors), Anderson–Darling.</p>
      ${NOTE(r`Brak normalności nie psuje estymatorów (quasi-MNW), ale psuje przedziały prognoz oparte na $\pm1.96$.`)}`),
    P('Kryteria informacyjne', r`
      <p>Większy model zawsze lepiej dopasowuje (wyższe $\ln L$), ale przeucza się. Kryteria dodają karę za liczbę parametrów $k=p+q+1$:</p>
      <table class="t"><tr><th>Kryterium</th><th>Wzór</th><th>Cecha</th></tr>
      <tr><td>AIC</td><td>$-2\ln L+2k$</td><td>dobre prognozy; asymptotycznie przeszacowuje rząd</td></tr>
      <tr><td>AICC</td><td>$-2\ln L+\frac{2kn}{n-k-1}$</td><td>korekta AIC dla małych $n$</td></tr>
      <tr><td>BIC</td><td>$-2\ln L+k\ln n$</td><td>zgodne (wybiera prawdziwy rząd przy $n\to\infty$); mniejsze modele</td></tr></table>
      <p>Porównujemy modele na <b>tych samych danych</b> (te same $d$, $D$, transformacja). Wybieramy najmniejszą wartość.</p>`),
    P('Istotność współczynników i trafność prognoz', r`
      <p><b>Istotność:</b> $H_0:\beta_i=0$. $t_i=\frac{\hat\beta_i}{\mathrm{se}(\hat\beta_i)}\approx N(0,1)$; $|t_i|\gt1.96$ ⇒ istotny. Przedział $\hat\beta_i\pm1.96\,\mathrm{se}$ nie zawiera 0 ⇔ istotny. Nieistotny najwyższy współczynnik ⇒ usuń, przeestymuj.</p>
      <p><b>Trafność prognoz:</b> podziel dane: uczące (estymacja) i testowe (ostatnie $m$ obserwacji). Błędy $e_i=X_{n+i}-\hat X_{n+i}$:</p>
      <table class="t"><tr><th>Miara</th><th>Wzór</th><th>Uwagi</th></tr>
      <tr><td>ME</td><td>$\frac1m\sum e_i$</td><td>obciążenie (systematyczne niedoszacowanie / przeszacowanie)</td></tr>
      <tr><td>MAE</td><td>$\frac1m\sum|e_i|$</td><td>w jednostkach danych, odporna</td></tr>
      <tr><td>MSE / RMSE</td><td>$\frac1m\sum e_i^2$ / $\sqrt{MSE}$</td><td>karze duże błędy</td></tr>
      <tr><td>MAPE</td><td>$\frac{100\%}m\sum\big|\frac{e_i}{X_i}\big|$</td><td>bezwymiarowa; zła gdy $X_i\approx0$</td></tr>
      <tr><td>Theil U</td><td>RMSE modelu / RMSE prognozy naiwnej</td><td>$\lt1$ — lepszy niż naiwna</td></tr></table>`)
  ],
  pit: r`<ul><li>Stopnie swobody Ljunga–Boxa dla reszt: $h-p-q$, nie $h$.</li><li>„Nie odrzucamy $H_0$” ≠ „reszty są niezależne”.</li><li>Porównywanie AIC modeli z różnym $d$.</li></ul>`,
  cards: [
    [r`Statystyka Ljunga–Boxa?`, r`$n(n+2)\sum_{j=1}^h\hat\rho^2(j)/(n-j)$`],
    [r`$ET$ w teście punktów zwrotnych?`, r`$2(n-2)/3$`],
    [r`$\mathrm{Var}T$?`, r`$(16n-29)/90$`],
    [r`Test normalności?`, r`Jarque–Bera ($\chi^2_2$) lub Shapiro–Wilk + QQ-plot`],
    [r`AIC?`, r`$-2\ln L+2(p+q+1)$`]
  ],
  links: [['w3/l5', '🎓 Kraina 3 · Box–Pierce, Ljung–Box'], ['w3/l6', '🎓 Kraina 3 · Punkty zwrotne'], ['w0/l7', '🎓 Kraina 0 · Testowanie hipotez']]
});

/* ---------------- 18 ---------------- */
Topic({
  id: 'z18', group: 'zag', no: 18,
  title: 'Modele ARCH(p) i GARCH(p,q) — definicja, zastosowanie',
  short: 'Warunkowa wariancja, stacjonarność, GARCH(1,1) jako ARCH(∞).',
  ask: r`Modele ARCH(p) i GARCH(p,q) — definicja, zastosowanie.`,
  note: BEYOND,
  need: [
    r`ARCH(p) — jak w pytaniu 6 zerówki.`,
    r`GARCH(p,q): $\sigma_t^2=\alpha_0+\sum_{i=1}^p\alpha_iX_{t-i}^2+\sum_{j=1}^q\beta_j\sigma_{t-j}^2$, $\alpha_0\gt0$, $\alpha_i,\beta_j\ge0$; stacjonarność $\sum\alpha_i+\sum\beta_j\lt1$.`,
    r`$\mathrm{Var}X_t=\alpha_0/(1-\sum\alpha_i-\sum\beta_j)$; GARCH(1,1) = ARCH(∞); $X_t^2$ ma strukturę ARMA.`,
    r`Zastosowania: zmienność finansowa, VaR, opcje; persystencja $\alpha+\beta$.`
  ],
  answer: ANS([
    [r`<b>ARCH(p):</b> $X_t=\sigma_te_t$, $e_t$ iid$(0,1)$, $\sigma_t^2=\alpha_0+\sum_{i=1}^p\alpha_iX_{t-i}^2$, $\alpha_0\gt0$, $\alpha_i\ge0$.`, null],
    [r`<b>GARCH(p,q)</b> (Bollerslev): $X_t=\sigma_te_t$, $\sigma_t^2=\alpha_0+\sum_{i=1}^p\alpha_iX_{t-i}^2+\sum_{j=1}^q\beta_j\sigma_{t-j}^2$, $\alpha_0\gt0$, $\alpha_i,\beta_j\ge0$. (Uwaga: w części literatury role $p$ i $q$ są zamienione.)`, null],
    [r`<b>Własności:</b> $E(X_t\mid\mathcal F_{t-1})=0$, $\mathrm{Var}(X_t\mid\mathcal F_{t-1})=\sigma_t^2$; $X_t$ — biały szum; słabo stacjonarny ⇔ $\sum\alpha_i+\sum\beta_j\lt1$, wtedy $\mathrm{Var}X_t=\frac{\alpha_0}{1-\sum\alpha_i-\sum\beta_j}$; $X_t^2$ spełnia równanie ARMA$(\max(p,q),q)$; grube ogony.`, null],
    [r`<b>GARCH(1,1)</b>: $\sigma_t^2=\alpha_0+\alpha_1X_{t-1}^2+\beta_1\sigma_{t-1}^2=\frac{\alpha_0}{1-\beta_1}+\alpha_1\sum_{j\ge1}\beta_1^{j-1}X_{t-j}^2$ — ARCH(∞) z geometrycznie malejącymi wagami; 3 parametry zamiast wielu.`, null],
    [r`<b>Zastosowanie:</b> dzienne/tygodniowe stopy zwrotu akcji, indeksów, walut, surowców — skupiska zmienności, grube ogony; prognoza zmienności, Value at Risk, wycena opcji, alokacja portfela.`, null]
  ]),
  parts: [].concat(PARTS('e6'), [
    P('GARCH(p,q) — definicja i własności', r`
      $$\sigma_t^2=\alpha_0+\sum_{i=1}^p\alpha_iX_{t-i}^2+\sum_{j=1}^q\beta_j\sigma_{t-j}^2$$
      <p><b>Po co $\beta$?</b> W ARCH, żeby uchwycić długą pamięć zmienności, potrzeba wielu opóźnień. GARCH dodaje „autoregresję” samej wariancji — jak ARMA vs AR: mniej parametrów, ta sama pamięć.</p>
      ${STEPS([
        [r`$EX_t^2=E\sigma_t^2=\alpha_0+\sum\alpha_iEX^2+\sum\beta_jE\sigma^2$`, r`przy stacjonarności wszystkie równe $v$`],
        [r`$v=\frac{\alpha_0}{1-\sum\alpha_i-\sum\beta_j}$`, r`dodatnie i skończone ⇔ $\sum\alpha_i+\sum\beta_j\lt1$`],
        [r`$X_t^2=\alpha_0+\sum_i(\alpha_i+\beta_i)X_{t-i}^2+v_t-\sum_j\beta_jv_{t-j}$, $v_t=X_t^2-\sigma_t^2$`, r`podstaw $\sigma_{t-j}^2=X_{t-j}^2-v_{t-j}$; $v_t$ — różnica martyngałowa ⇒ $X_t^2$ to ARMA`]
      ])}
      ${EX('GARCH(1,1), typowe wartości', r`$\alpha_0=0.00001$, $\alpha_1=0.08$, $\beta_1=0.90$: persystencja $\alpha_1+\beta_1=0.98$ — szoki zmienności wygasają wolno (połowiczny zanik $\ln0.5/\ln0.98\approx34$ dni). $\mathrm{Var}X_t=\frac{0.00001}{0.02}=0.0005$, odch. std. dzienne $\approx2.2\%$.`)}
      ${KEY(r`$\alpha_1+\beta_1=1$ — IGARCH (zintegrowany): szoki zmienności trwałe, wariancja bezwarunkowa nieskończona.`)}
      <p><b>Rozszerzenia</b> (warto wymienić): EGARCH, GJR-GARCH (efekt dźwigni — spadki zwiększają zmienność bardziej niż wzrosty), GARCH-M (zmienność w równaniu średniej), rozkład $t$-Studenta dla $e_t$.</p>
      <p><b>Estymacja:</b> MNW warunkowa: $\ell=-\frac12\sum_t\big(\ln\sigma_t^2+\frac{X_t^2}{\sigma_t^2}\big)$ (dla $e\sim N(0,1)$), $\sigma_t^2$ liczone rekurencyjnie.</p>`)
  ]),
  pit: (TOPICS.find(t => t.id === 'e6') || {}).pit,
  cards: [
    [r`Równanie GARCH(1,1)?`, r`$\sigma_t^2=\alpha_0+\alpha_1X_{t-1}^2+\beta_1\sigma_{t-1}^2$`],
    [r`Warunek stacjonarności GARCH?`, r`$\sum\alpha_i+\sum\beta_j\lt1$`],
    [r`Wariancja bezwarunkowa GARCH(1,1)?`, r`$\alpha_0/(1-\alpha_1-\beta_1)$`],
    [r`Jaki model spełnia $X_t^2$ w GARCH?`, r`ARMA`]
  ],
  links: []
});
