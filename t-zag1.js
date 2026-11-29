'use strict';
/* =========================================================
   LISTA ZAGADNIEŃ — punkty 1–9
   ========================================================= */
const PARTS = id => (TOPICS.find(t => t.id === id) || { parts: [] }).parts;

/* ---------------- 1 ---------------- */
Topic({
  id: 'z1', group: 'zag', no: 1,
  title: 'Pojęcie szeregu czasowego i podstawowe przykłady',
  short: 'Biały szum, iid, błądzenie losowe (z dryfem), model z trendem — z momentami.',
  ask: r`Pojęcie szeregu czasowego. Przykłady szeregów czasowych: white noise, iid, random walk, random walk with drift, model z trendem itd.`,
  need: [
    r`Szereg czasowy = ciąg obserwacji uporządkowany w czasie = realizacja procesu stochastycznego $\{X_t\}$.`,
    r`Różnica: proces (model, rodzina zmiennych losowych) vs realizacja (jeden zaobserwowany ciąg liczb).`,
    r`Definicje: szum iid, biały szum $WN(0,\sigma^2)$, błądzenie losowe, błądzenie z dryfem, model z trendem liniowym (+ sezonowość).`,
    r`Dla każdego: $EX_t$, $\mathrm{Var}X_t$, $\mathrm{Cov}(X_t,X_{t+h})$ i czy jest stacjonarny.`
  ],
  answer: ANS([
    [r`<b>Szereg czasowy</b> to zbiór obserwacji $x_t$, z których każda jest zarejestrowana w określonej chwili $t$ (ciąg uporządkowany w czasie). Model: <b>proces stochastyczny</b> $\{X_t\}_{t\in T}$ — rodzina zmiennych losowych na wspólnej przestrzeni probabilistycznej; obserwowany szereg $x_1,\dots,x_n$ to (fragment) jednej <b>realizacji</b> procesu.`, r`$T=\mathbb Z$ lub $\mathbb N$ — czas dyskretny.`],
    [r`<b>Szum iid</b> $IID(0,\sigma^2)$: $X_t$ niezależne, o jednakowym rozkładzie, $EX_t=0$. $\gamma(0)=\sigma^2$, $\gamma(h)=0$ dla $h\ne0$.`, null],
    [r`<b>Biały szum</b> $WN(0,\sigma^2)$: $X_t$ nieskorelowane, $EX_t=0$, $\mathrm{Var}X_t=\sigma^2$. Każdy $IID(0,\sigma^2)$ jest $WN(0,\sigma^2)$, odwrotnie nie.`, null],
    [r`<b>Błądzenie losowe</b>: $X_0=0$, $X_t=U_1+\dots+U_t$, $U_j\sim IID(0,\sigma^2)$. $EX_t=0$, $\mathrm{Var}X_t=t\sigma^2$, $\mathrm{Cov}(X_t,X_{t+h})=t\sigma^2$ ($h\ge0$) — niestacjonarne.`, null],
    [r`<b>Błądzenie z dryfem</b>: $X_0=\delta$, $X_t=\delta+X_{t-1}+U_t$, $\delta\ne0$. $X_t=\delta(t+1)+\sum_{j=1}^tU_j$, $EX_t=\delta(t+1)$, $\mathrm{Var}X_t=t\sigma^2$ — niestacjonarne; $\nabla X_t=\delta+U_t$ stacjonarne.`, null],
    [r`<b>Model z trendem liniowym</b>: $X_t=\alpha+\beta t+U_t$. $EX_t=\alpha+\beta t$ (zależy od $t$), $\mathrm{Var}X_t=\sigma^2$ — niestacjonarny. Ogólniej model dekompozycji $X_t=m_t+s_t+U_t$ (trend + sezonowość + szum).`, null]
  ]),
  parts: [
    P('Szereg czasowy, proces, realizacja', r`
      <p><b>Szereg czasowy</b> — ciąg obserwacji $x_1,x_2,\dots,x_n$ zbieranych w kolejnych chwilach (np. dzienna temperatura, miesięczna sprzedaż, kurs akcji). Kluczowe: <b>kolejność ma znaczenie</b>, a sąsiednie obserwacje zwykle są zależne — inaczej niż w klasycznej próbie iid.</p>
      <p><b>Proces stochastyczny</b> $\{X_t\}_{t\in T}$ — dla każdej chwili $t$ zmienna losowa $X_t$ (wszystkie na tej samej przestrzeni $(\Omega,\mathcal F,P)$). Dla ustalonego $\omega\in\Omega$ dostajemy ciąg liczb $t\mapsto X_t(\omega)$ — <b>realizację</b> (trajektorię).</p>
      ${INT(r`Proces = „maszyna losująca całe wykresy”. My widzimy <b>jeden</b> wylosowany wykres. Statystyka szeregów czasowych to sztuka wnioskowania o maszynie z jednego jej wydruku — dlatego potrzebujemy stacjonarności (wtedy różne fragmenty jednego wykresu „zastępują” wiele niezależnych prób).`)}
      <p><b>Cele analizy:</b> opis (wykres, składowe), wyjaśnienie (model), prognoza, kontrola/sterowanie.</p>`, { viz: 'realizations', read: r`<p>Każda linia to inna realizacja tego samego procesu. Średnia z wielu realizacji w danej chwili $t$ przybliża $EX_t$; rozrzut — $\mathrm{Var}X_t$.</p>` }),
    P('Szum iid i biały szum — różnica', r`
      <table class="t"><tr><th></th><th>$IID(0,\sigma^2)$</th><th>$WN(0,\sigma^2)$</th></tr>
      <tr><td>średnia</td><td>0</td><td>0</td></tr>
      <tr><td>wariancja</td><td>$\sigma^2$ (jeśli istnieje)</td><td>$\sigma^2$</td></tr>
      <tr><td>zależność</td><td><b>niezależne</b></td><td>tylko <b>nieskorelowane</b></td></tr>
      <tr><td>rozkłady</td><td>identyczne</td><td>mogą być różne</td></tr>
      <tr><td>stacjonarność</td><td>ściśle (i słabo, gdy $\sigma^2\lt\infty$)</td><td>słabo</td></tr></table>
      <p><b>ACVF obu:</b> $\gamma(0)=\sigma^2$, $\gamma(h)=0$ dla $h\ne0$; ACF $\rho(h)=\mathbb 1\{h=0\}$.</p>
      ${EX('WN, który nie jest iid', r`(a) $X_t$ niezależne, naprzemiennie $N(0,1)$ i $U(-\sqrt3,\sqrt3)$. (b) Proces ARCH(1) — nieskorelowany, ale $X_t^2$ zależy od $X_{t-1}^2$. (c) $X_t=Z\cdot\varepsilon_t$ itp.`)}
      ${KEY(r`Biały szum to „klocek”, z którego budujemy wszystkie modele (MA, AR, ARMA). Celem modelowania jest dojść do reszt, które są białym szumem.`)}`),
    P('Błądzenie losowe — momenty krok po kroku', r`
      ${DEF('Wykład 1, Przykład 1.5', r`$X_0=0$, $X_t=U_1+\dots+U_t$ dla $t\gt0$, $\{U_t\}$ iid, $EU_t=0$, $\mathrm{Var}U_t=\sigma^2$. Równoważnie $X_t=X_{t-1}+U_t$.`)}
      ${STEPS([
        [r`$EX_t=\sum_{j=1}^tEU_j=0$`, r`liniowość $E$`],
        [r`$\mathrm{Var}X_t=\sum_{j=1}^t\mathrm{Var}U_j=t\sigma^2$`, r`K8 — $U_j$ niezależne, więc nieskorelowane`],
        [r`$\mathrm{Cov}(X_t,X_{t+h})=\mathrm{Cov}\big(\sum_{i=1}^tU_i,\sum_{k=1}^{t+h}U_k\big)=\sum_{i=1}^t\sum_{k=1}^{t+h}\mathrm{Cov}(U_i,U_k)$`, r`K6`],
        [r`$=\sum_{i=1}^t\sigma^2=t\sigma^2\quad(h\ge0)$`, r`niezerowe tylko pary $i=k$; wspólnych indeksów jest $t$ (od 1 do $t$)`]
      ])}
      <p>$\mathrm{Var}X_t=t\sigma^2$ zależy od $t$ ⇒ <b>nie jest słabo stacjonarne</b> (Wykład 1, Tw. 3.2). Korelacja $\mathrm{Corr}(X_t,X_{t+h})=\frac{t\sigma^2}{\sqrt{t\sigma^2(t+h)\sigma^2}}=\sqrt{\frac{t}{t+h}}\to1$ — bardzo silna pamięć. Przyrosty $\nabla X_t=U_t$ są iid — stacjonarne.</p>`, { viz: 'rwFan', read: r`<p>Obwiednia $\pm1.96\sigma\sqrt t$ rozszerza się jak pierwiastek z czasu — wariancja rośnie liniowo. To wizualny dowód braku stacjonarności.</p>` }),
    P('Błądzenie z dryfem i model z trendem', r`
      ${DEF('Wykład 1, Przykład 1.6', r`$X_0=\delta$, $X_t=\delta+X_{t-1}+U_t$, $\delta\in\mathbb R\setminus\{0\}$.`)}
      <p>Rozwijamy rekurencję: $X_1=\delta+\delta+U_1=2\delta+U_1$, $X_2=3\delta+U_1+U_2$, …, $X_t=\delta(t+1)+\sum_{j=1}^tU_j$.</p>
      <p>$EX_t=\delta(t+1)$ (rośnie liniowo), $\mathrm{Var}X_t=t\sigma^2$. Dwa powody niestacjonarności. Różnicowanie: $\nabla X_t=X_t-X_{t-1}=\delta+U_t$ — stała średnia $\delta$, wariancja $\sigma^2$, nieskorelowane ⇒ stacjonarne (Tw. 3.3).</p>
      ${DEF('Wykład 1, Przykład 1.7', r`$X_t=\alpha+\beta t+U_t$ ($X_0=\alpha$), $U_t$ iid, $\alpha,\beta\ne0$.`)}
      <p>$EX_t=\alpha+\beta t$, $\mathrm{Var}X_t=\sigma^2$, $\mathrm{Cov}(X_t,X_{t+h})=0$ dla $h\ne0$. Niestacjonarny tylko przez średnią. <b>Różnica z dryfem:</b> tu odchylenia od prostej nie kumulują się (trend deterministyczny), w błądzeniu z dryfem się kumulują (trend stochastyczny). Różnicowanie: $\nabla X_t=\beta+U_t-U_{t-1}$ — stacjonarne (MA(1) nieodwracalne, $\theta=-1$). Lepiej tu odjąć trend MNK.</p>`, { viz: 'basicModels', read: r`<p>Szum oscyluje wokół 0 w stałym pasie. Błądzenie „wędruje”. Dryf — wędruje z nachyleniem. Trend — trzyma się prostej w stałym pasie.</p>` }),
    P('Inne przykłady: sezonowość, MA, AR', r`
      <ul>
        <li><b>Model dekompozycji</b>: $X_t=m_t+s_t+U_t$, $s_{t+d}=s_t$, $\sum_{j=1}^ds_j=0$ (zagadnienie 6).</li>
        <li><b>Harmoniczny</b>: $X_t=A\cos(\omega t)+B\sin(\omega t)$, $A,B$ nieskorelowane, $EA=EB=0$, $\mathrm{Var}=\sigma^2$: $\gamma(h)=\sigma^2\cos(\omega h)$ — stacjonarny, ale deterministyczny po zaobserwowaniu dwóch wartości.</li>
        <li><b>MA(1)</b> $X_t=e_t+\theta e_{t-1}$, <b>AR(1)</b> $X_t=\phi X_{t-1}+e_t$ — zagadnienia 4, 5.</li>
      </ul>`)
  ],
  pit: r`<ul><li>Mylenie białego szumu z iid.</li><li>Pisanie, że błądzenie ma stałą wariancję.</li><li>Brak rozróżnienia: proces vs realizacja.</li></ul>`,
  cards: [
    [r`$\mathrm{Var}$ błądzenia losowego?`, r`$t\sigma^2$`],
    [r`$EX_t$ błądzenia z dryfem ($X_0=\delta$)?`, r`$\delta(t+1)$`],
    [r`Czy WN ⇒ iid?`, r`Nie (tylko nieskorelowany).`],
    [r`$\mathrm{Cov}(X_t,X_{t+h})$ błądzenia?`, r`$t\sigma^2$ dla $h\ge0$ (ogólnie $\min(t,t+h)\sigma^2$)`]
  ],
  links: [['w1/l1', '🎓 Kraina 1 · Szereg czasowy'], ['w1/l4', '🎓 Kraina 1 · Najprostsze modele'], ['w1/l7', '🎓 Kraina 1 · Szum, błądzenie, różnicowanie']]
});

/* ---------------- 2 ---------------- */
Topic({
  id: 'z2', group: 'zag', no: 2,
  title: 'Stacjonarność słaba i ścisła — definicje, przykłady, uzasadnienia',
  short: 'Cztery kombinacje (jest/nie jest × słabo/ściśle) z dowodami.',
  ask: r`Definicja procesu słabo i ściśle stacjonarnego oraz przykłady szeregów, które są/nie są słabo/ściśle stacjonarne. Uzasadnij, że proces jest/nie jest stacjonarny.`,
  need: [
    r`Obie definicje i związek (ścisła + $EX_t^2\lt\infty$ ⇒ słaba; gaussowski: słaba ⇒ ścisła).`,
    r`Po jednym przykładzie z każdej z czterech kategorii, z uzasadnieniem.`,
    r`Szablon uzasadniania: liczysz $EX_t$, $\mathrm{Var}X_t$, $\mathrm{Cov}(X_t,X_{t+h})$.`
  ],
  answer: ANS([
    [r`<b>Ścisła:</b> $\forall n,\ \forall t_1..t_n,\ \forall h$: $(X_{t_1},\dots,X_{t_n})\overset d=(X_{t_1+h},\dots,X_{t_n+h})$. <b>Słaba:</b> $EX_t^2\lt\infty$, $EX_t=\mu$, $\mathrm{Cov}(X_t,X_{t+h})=\gamma(h)$.`, null],
    [r`<b>Słabo i ściśle:</b> $X_t=u_t$, $u_t$ iid $N(0,1)$ — iid ⇒ ściśle; $Eu_t^2=1$ ⇒ słabo. Też $X_t=0.5X_{t-1}+u_t$ z normalnym szumem.`, null],
    [r`<b>Ściśle, nie słabo:</b> $X_t=0.5X_{t-1}+u_t$ (albo $X_t=u_t$), gdzie $u_t$ iid, $u_t=\pm2^k$ z prawd. $\frac12\cdot\frac1{2^k}$ (rzuty monetą do orła) — ściśle, bo to stały przepis na ciągu iid; nie słabo, bo $Eu_t^2=\sum_k4^k2^{-k}=2+4+8+\dots=\infty$.`, null],
    [r`<b>Słabo, nie ściśle:</b> $X_t$ niezależne; dla parzystych $t$: $\pm1$ (moneta), dla nieparzystych: $-2,0,2$ z prawd. $\frac18,\frac34,\frac18$. Średnia 0, wariancja 1, kowariancje 0 ⇒ $WN(0,1)$; ale $P(X_0=0)=0\ne\frac34=P(X_1=0)$.`, null],
    [r`<b>Ani słabo, ani ściśle:</b> błądzenie losowe $X_t=X_{t-1}+u_t$ ($\mathrm{Var}X_t=t\sigma^2$, więc i rozkład $X_t$ zmienia się w czasie); model z trendem $X_t=1+2t+u_t$ ($EX_t=1+2t$).`, null]
  ]),
  parts: [].concat(PARTS('e1'), [
    P('Cztery kategorie — tabela przykładów', r`
      <table class="t"><tr><th></th><th>słabo ✅</th><th>słabo ❌</th></tr>
      <tr><td><b>ściśle ✅</b></td><td>$X_t=u_t$ lub $X_t=0.5X_{t-1}+u_t$, $u_t$ iid $N(0,1)$</td><td>te same wzory, ale $u_t=\pm2^k$ z prawd. $\frac12\cdot2^{-k}$ (brak wariancji)</td></tr>
      <tr><td><b>ściśle ❌</b></td><td>niezależne na zmianę: $\pm1$ / $\{-2,0,2\}$</td><td>$X_t=X_{t-1}+u_t$; $X_t=1+2t+u_t$; $X_t=t\,u_t$</td></tr></table>
      ${EX('Dowód: MA(1) z iid N(0,σ²) jest ściśle stacjonarny', r`$(X_{t_1+h},\dots,X_{t_n+h})$ to ta sama funkcja liniowa wektora $(e_{t_1+h-1},e_{t_1+h},\dots)$, co $(X_{t_1},\dots,X_{t_n})$ wektora $(e_{t_1-1},e_{t_1},\dots)$. Oba wektory szumów są iid o tym samym rozkładzie ⇒ obrazy mają ten sam rozkład. Ogólnie: <b>funkcja (mierzalna) skończonego okna ciągu iid jest ściśle stacjonarna</b>.`)}`)
  ]),
  pit: r`<ul><li>Uzasadnienie „nie jest stacjonarny, bo wykres rośnie” — trzeba policzyć moment.</li><li>Zapominanie, że słaba wymaga skończonego drugiego momentu.</li></ul>`,
  cards: [
    [r`Przykład: ściśle, nie słabo?`, r`$X_t=0.5X_{t-1}+u_t$ z szumem iid bez wariancji ($u_t=\pm2^k$, $Eu_t^2=2+4+8+\dots=\infty$)`],
    [r`Przykład: słabo, nie ściśle?`, r`Niezależne na zmianę: $\pm1$ i $\{-2,0,2\}$ (prawd. $\frac18,\frac34,\frac18$)`],
    [r`Przykład: ani to, ani to?`, r`Błądzenie losowe $X_t=X_{t-1}+u_t$`]
  ],
  links: [['w1/l5', '🎓 Kraina 1 · Stacjonarność']]
});

/* ---------------- 3 ---------------- */
Topic({
  id: 'z3', group: 'zag', no: 3,
  title: 'ACVF, ACF, PACF — teoria, własności, estymatory i ich własności',
  short: 'Tw. 3.1 z dowodami, estymatory próbkowe, Var średniej, Bartlett.',
  ask: r`Definicja oraz własności teoretycznych funkcji autokowariancji, autokorelacji i częściowej autokorelacji oraz ich estymatory. Własności estymatorów.`,
  need: [
    r`Definicje $\gamma(h)$, $\rho(h)$, $\alpha(k)$.`,
    r`Własności $\gamma$ (Tw. 3.1): $\gamma(0)\ge0$, parzystość, $|\gamma(h)|\le\gamma(0)$, nieujemna określoność — z dowodami.`,
    r`Estymatory: $\bar X$, $\hat\gamma(h)$ (dzielenie przez $n$!), $\hat\rho(h)$, $\hat\alpha(k)$.`,
    r`Własności: $\bar X$ nieobciążony, $\mathrm{Var}\bar X=\frac1n\sum_{|h|\lt n}(1-\frac{|h|}{n})\gamma(h)$, $n\mathrm{Var}\bar X\to\sum\gamma(h)$; $\hat\gamma$ obciążony, ale $\hat\Gamma_n$ nieujemnie określona; asymptotyczna normalność $\hat\rho$ (Bartlett): iid ⇒ $\hat\rho(h)\approx N(0,1/n)$; $\hat\alpha(k)\approx N(0,1/n)$ dla AR(p), $k\gt p$.`
  ],
  answer: ANS([
    [r`<b>ACVF:</b> dla słabo stacjonarnego $\{X_t\}$: $\gamma(h)=\mathrm{Cov}(X_t,X_{t+h})=E[(X_t-\mu)(X_{t+h}-\mu)]$. <b>ACF:</b> $\rho(h)=\gamma(h)/\gamma(0)$. <b>PACF:</b> $\alpha(1)=\rho(1)$, $\alpha(k)=\mathrm{Corr}(X_t-P_{k-1}X_t,\ X_{t-k}-P_{k-1}X_{t-k})=\phi_{kk}$.`, null],
    [r`<b>Własności $\gamma$:</b> (1) $\gamma(0)=\mathrm{Var}X_t\ge0$; (2) $\gamma(h)=\gamma(-h)$; (3) $|\gamma(h)|\le\gamma(0)$; (4) $\sum_{i,j}a_ia_j\gamma(i-j)\ge0$ dla każdych $a\in\mathbb R^n$. Analogicznie $\rho(0)=1$, $\rho(-h)=\rho(h)$, $|\rho(h)|\le1$. PACF: $|\alpha(k)|\le1$; dla AR(p) $\alpha(k)=0$, $k\gt p$.`, null],
    [r`<b>Estymatory:</b> $\bar X=\frac1n\sum X_t$; $\hat\gamma(h)=\frac1n\sum_{t=1}^{n-|h|}(X_{t+|h|}-\bar X)(X_t-\bar X)$; $\hat\rho(h)=\hat\gamma(h)/\hat\gamma(0)$; $\hat\alpha(k)=\hat\phi_{kk}$ z układu $\hat R_k\hat{\boldsymbol\phi}_k=\hat{\boldsymbol\rho}_k$ (Durbin–Levinson).`, null],
    [r`<b>Własności:</b> $E\bar X=\mu$; $\mathrm{Var}\bar X=\frac1n\sum_{|h|\lt n}\big(1-\frac{|h|}n\big)\gamma(h)$; jeśli $\sum|\gamma(h)|\lt\infty$, to $n\mathrm{Var}\bar X\to\sum_h\gamma(h)$ i $\bar X$ zgodny. $\hat\gamma(h)$ obciążony (dzielimy przez $n$), ale macierz $\hat\Gamma_n$ jest nieujemnie określona. Dla dużych $n$: $\hat{\boldsymbol\rho}_k\approx N(\boldsymbol\rho_k,W/n)$ (wzór Bartletta); dla iid: $\hat\rho(h)\approx N(0,1/n)$ ⇒ pasmo $\pm1.96/\sqrt n$. Dla AR(p): $\hat\alpha(k)\approx N(0,1/n)$, $k\gt p$.`, null]
  ]),
  parts: [
    P('Teoretyczna ACVF i ACF — definicje i interpretacja', r`
      ${DEF('Wykład 3, Def. 1.1–1.2', r`$\gamma(h)=\mathrm{Cov}(X_t,X_{t+h})$, $\rho(h)=\frac{\gamma(h)}{\gamma(0)}=\mathrm{Corr}(X_t,X_{t+h})$, $h\in\mathbb Z$.`)}
      <p><b>Dlaczego to jest funkcja jednej zmiennej $h$?</b> Bo przy słabej stacjonarności kowariancja nie zależy od $t$ — to jest dokładnie warunek (3). Bez stacjonarności mielibyśmy funkcję dwóch zmiennych $\gamma(s,t)$.</p>
      <p><b>Dlaczego $\rho(h)$ to zwykła korelacja Pearsona?</b> $\mathrm{Corr}(X_t,X_{t+h})=\frac{\mathrm{Cov}}{\sqrt{\mathrm{Var}X_t\mathrm{Var}X_{t+h}}}=\frac{\gamma(h)}{\sqrt{\gamma(0)\gamma(0)}}=\frac{\gamma(h)}{\gamma(0)}$.</p>
      ${KEY(r`ACF = „odcisk palca” modelu: biały szum — tylko $\rho(0)$; MA(q) — urwana po $q$; AR — wygasa.`)}`),
    P('Twierdzenie 3.1 — cztery własności z dowodami', r`
      ${THM('Wykład 1, Tw. 3.1', r`(1) $\gamma(0)\ge0$; (2) $\gamma(h)=\gamma(-h)$; (3) $|\gamma(h)|\le\gamma(0)$; (4) $\Gamma_n=[\gamma(i-j)]_{i,j=1}^n$ jest nieujemnie (dodatnio pół-) określona.`)}
      ${STEPS([
        [r`(1) $\gamma(0)=\mathrm{Cov}(X_t,X_t)=\mathrm{Var}X_t\ge0$`, r`K1 i wariancja to średnia kwadratu, więc $\ge0$`],
        [r`(2) $\gamma(h)=\mathrm{Cov}(X_t,X_{t+h})=\mathrm{Cov}(X_{t+h},X_t)$`, r`K2`],
        [r`$=\mathrm{Cov}(X_s,X_{s-h})=\gamma(-h)$`, r`podstawiamy $s=t+h$; ze stacjonarności liczy się tylko odstęp $-h$`],
        [r`(3) $|\gamma(h)|=|E[UV]|$, $U=X_t-\mu$, $V=X_{t+h}-\mu$`, r`definicja`],
        [r`$\le\sqrt{EU^2}\sqrt{EV^2}=\sqrt{\gamma(0)}\sqrt{\gamma(0)}=\gamma(0)$`, r`nierówność Cauchy’ego–Schwarza $|E[UV]|\le\sqrt{EU^2EV^2}$; $EU^2=\mathrm{Var}X_t=\gamma(0)$`],
        [r`(4) $\mathbf a^\top\Gamma_n\mathbf a=\sum_i\sum_ja_ia_j\gamma(i-j)=\sum_i\sum_ja_ia_j\mathrm{Cov}(X_i,X_j)$`, r`$\gamma(i-j)=\mathrm{Cov}(X_i,X_j)$ ze stacjonarności`],
        [r`$=\mathrm{Var}\big(\sum_ia_iX_i\big)\ge0$`, r`K7 odczytana od prawej do lewej`]
      ])}
      ${INT(r`(4) mówi: wariancja <b>każdej</b> kombinacji liniowej musi wyjść nieujemna. Dlatego nie każda funkcja może być ACVF — np. $\gamma(0)=1$, $\gamma(\pm1)=0.9$, reszta 0, nie jest (dla $a=(1,-1,1)$: $3-4\cdot0.9\lt0$).`)}`, { viz: 'cauchySchwarz' }),
    P('PACF — definicja i własności', r`
      <p>Definicja jak w pytaniu 2 z zerówki: $\alpha(k)=\mathrm{Corr}(X_t-P_{k-1}X_t,\ X_{t-k}-P_{k-1}X_{t-k})$, równoważnie $\alpha(k)=\phi_{kk}$ z układu $R_k\boldsymbol\phi_k=\boldsymbol\rho_k$.</p>
      <ul>
        <li>$\alpha(1)=\rho(1)$, $\alpha(2)=\frac{\rho(2)-\rho(1)^2}{1-\rho(1)^2}$.</li>
        <li>$|\alpha(k)|\le1$ — to korelacja.</li>
        <li>Wyznaczona przez ACF (jest jej funkcją).</li>
        <li>AR(p): $\alpha(p)=\phi_p$, $\alpha(k)=0$ dla $k\gt p$. MA(q): wygasa (nigdy dokładnie 0 dla $\theta\ne0$).</li>
      </ul>`, { viz: 'pacfResid', read: r`<p>PACF(2) to korelacja reszt po usunięciu liniowego wpływu $X_{t-1}$ z obu końców.</p>` }),
    P('Estymatory próbkowe — wzory i dlaczego dzielimy przez n', r`
      ${DEF('Wykład 3, Def. 2.1–2.3', r`$\bar X_n=\frac1n\sum_{t=1}^nX_t$; $\ \hat\gamma(h)=\frac1n\sum_{t=1}^{n-|h|}(X_{t+|h|}-\bar X_n)(X_t-\bar X_n)$, $|h|\lt n$; $\ \hat\rho(h)=\hat\gamma(h)/\hat\gamma(0)$.`)}
      <p><b>Skąd taki wzór?</b> Zastępujemy $E$ średnią po czasie: bierzemy wszystkie pary odległe o $h$ — jest ich $n-|h|$ — mnożymy odchylenia od średniej i sumujemy.</p>
      <p><b>Dlaczego $\frac1n$, a nie $\frac1{n-|h|}$?</b></p>
      <ul>
        <li>Z $\frac1n$ macierz $\hat\Gamma_n=[\hat\gamma(i-j)]$ jest <b>zawsze nieujemnie określona</b> (jak prawdziwa ACVF) — wtedy np. Yule–Walker daje model przyczynowy, a predyktory mają sens.</li>
        <li>Z $\frac1{n-|h|}$ ta własność może się popsuć, a dla dużych $h$ (mało par) estymator ma ogromną wariancję.</li>
        <li>Cena: obciążenie $\approx-\frac{|h|}{n}\gamma(h)$ — znikome dla $h\ll n$. Stąd reguła: patrzymy na $h\le n/4$.</li>
      </ul>
      <p><b>PACF próbkowa:</b> $\hat\alpha(k)=\hat\phi_{kk}$ z $\hat R_k\hat{\boldsymbol\phi}_k=\hat{\boldsymbol\rho}_k$ — w praktyce rekurencją Durbina–Levinsona.</p>`, { viz: 'acfScatter', read: r`<p>Każdy słupek $\hat\rho(h)$ to korelacja chmury punktów $(X_t,X_{t+h})$.</p>` }),
    P('Własności średniej z próby (Tw. 3.1, Wykład 3) — z dowodem', r`
      ${THM('Wykład 3, Tw. 3.1', r`$E\bar X_n=\mu$, $\ \mathrm{Var}\bar X_n=\frac1n\sum_{|h|\lt n}\big(1-\frac{|h|}{n}\big)\gamma(h)$. Jeśli $\sum_h|\gamma(h)|\lt\infty$, to $n\mathrm{Var}\bar X_n\to\sum_{h=-\infty}^\infty\gamma(h)$.`)}
      ${STEPS([
        [r`$\mathrm{Var}\bar X_n=\frac1{n^2}\mathrm{Var}\big(\sum_tX_t\big)=\frac1{n^2}\sum_{t=1}^n\sum_{s=1}^n\gamma(t-s)$`, r`K9 (stała $\frac1n$ wychodzi w kwadracie) i K7`],
        [r`Liczba par $(t,s)$ z $t-s=h$ to $n-|h|$`, r`na przekątnej macierzy $n\times n$ odległej o $h$ od głównej jest $n-|h|$ pól`],
        [r`$=\frac1{n^2}\sum_{|h|\lt n}(n-|h|)\gamma(h)=\frac1n\sum_{|h|\lt n}\big(1-\frac{|h|}n\big)\gamma(h)$`, r`grupujemy po przekątnych`],
        [r`$n\mathrm{Var}\bar X_n=\sum_h a_{n,h}$, $a_{n,h}=(1-\frac{|h|}n)\gamma(h)\mathbb 1\{|h|\lt n\}$`, null],
        [r`$a_{n,h}\to\gamma(h)$, $|a_{n,h}|\le|\gamma(h)|$, $\sum|\gamma(h)|\lt\infty$`, r`twierdzenie Lebesgue’a o zbieżności zmajoryzowanej pozwala zamienić granicę z sumą`],
        [r`$n\mathrm{Var}\bar X_n\to\sum_h\gamma(h)$`, null]
      ])}
      ${EX('AR(1), φ = 0.8', r`$\sum_h\gamma(h)=\frac{\sigma^2}{1-\phi^2}\cdot\frac{1+\phi}{1-\phi}=\frac{\sigma^2}{(1-\phi)^2}=25\sigma^2$, a dla iid byłoby $\sigma^2/(1-\phi^2)\approx2.78\sigma^2$. Średnia z próby jest ~9 razy mniej dokładna, niż gdyby dane były niezależne — <b>efektywna liczebność</b> ≈ $n/9$.`)}`, { viz: 'varMean' }),
    P('Asymptotyka ACF: Bartlett i pasma ufności', r`
      <p>Dla dużych $n$: $\hat{\boldsymbol\rho}_k=(\hat\rho(1),..,\hat\rho(k))\approx N_k(\boldsymbol\rho_k,\frac1nW)$, $w_{ij}$ — wzór Bartletta (Wykład 3, Def. 3.1).</p>
      <table class="t"><tr><th>Przypadek</th><th>$\mathrm{Var}\hat\rho(h)$</th><th>Pasmo 95%</th></tr>
      <tr><td>iid</td><td>$\frac1n$, niezależne dla różnych $h$</td><td>$\pm\frac{1.96}{\sqrt n}$</td></tr>
      <tr><td>MA(q), $h\gt q$</td><td>$\frac1n\big(1+2\sum_{j=1}^q\rho(j)^2\big)$</td><td>$\pm1.96\sqrt{\frac{1+2\sum_{j\le q}\hat\rho(j)^2}{n}}$</td></tr>
      <tr><td>PACF dla AR(p), $k\gt p$</td><td>$\frac1n$</td><td>$\pm\frac{1.96}{\sqrt n}$</td></tr></table>
      ${WARN(r`Pasmo jest dla <b>jednego</b> opóźnienia. Przy 20 słupkach ok. 1 wyjdzie poza pasmo przez przypadek. Test łączny: Ljung–Box (zagadnienie 17).`)}`, { viz: 'acfBands' })
  ],
  pit: r`<ul><li>Wzór $\hat\gamma$ z $\frac1{n-h}$ — na wykładzie jest $\frac1n$ i warto umieć powiedzieć dlaczego.</li><li>„$\hat\gamma$ jest nieobciążony” — nie jest.</li><li>Pomijanie, że $\mathrm{Var}\bar X$ przy zależnych danych to nie $\sigma^2/n$.</li></ul>`,
  cards: [
    [r`Cztery własności $\gamma$?`, r`$\gamma(0)\ge0$; $\gamma(h)=\gamma(-h)$; $|\gamma(h)|\le\gamma(0)$; nieujemna określoność.`],
    [r`Dlaczego $\hat\gamma$ dzieli przez $n$?`, r`Żeby $\hat\Gamma_n$ była nieujemnie określona.`],
    [r`$\lim n\mathrm{Var}\bar X$?`, r`$\sum_h\gamma(h)$`],
    [r`Rozkład $\hat\rho(h)$ dla iid?`, r`$\approx N(0,1/n)$`]
  ],
  links: [['w3/l1', '🎓 Kraina 3 · ACVF i ACF'], ['w3/l2', '🎓 Kraina 3 · Estymatory'], ['w3/l3', '🎓 Kraina 3 · Wariancja średniej'], ['w3/l4', '🎓 Kraina 3 · Bartlett'], ['w6/l3', '🎓 Kraina 6 · PACF']]
});

/* ---------------- 4 ---------------- */
Topic({
  id: 'z4', group: 'zag', no: 4,
  title: 'Proces MA(1) — definicja, stacjonarność, ACVF i ACF',
  short: 'Pełny dowód stacjonarności i wyliczenie γ(h).',
  ask: r`Proces MA(1) — definicja, dowód stacjonarności, obliczenie funkcji autokowariancji i autokorelacji.`,
  need: [r`Definicja $X_t=e_t+\theta e_{t-1}$.`, r`Dowód 3 warunków stacjonarności z dwuliniowością.`, r`$\gamma(0)=\sigma^2(1+\theta^2)$, $\gamma(\pm1)=\theta\sigma^2$, reszta 0; $\rho(1)=\theta/(1+\theta^2)$.`, r`Odwracalność $|\theta|\lt1$ (bonus).`],
  answer: (TOPICS.find(t => t.id === 'e3') || {}).answer,
  parts: [].concat(PARTS('e3'), [
    P('Odwracalność MA(1) (bonus na egzaminie)', r`
      <p>$X_t=(1+\theta B)e_t$. Jeśli $|\theta|\lt1$: $\frac{1}{1+\theta z}=\sum_{j\ge0}(-\theta)^jz^j$, więc $e_t=\sum_{j\ge0}(-\theta)^jX_{t-j}$ — szok odtwarzamy z obserwacji. Równoważnie $X_t=e_t-\sum_{j\ge1}(-\theta)^jX_{t-j}$ — AR(∞).</p>
      <p>Wykład 4, Przykład 3.2: $\Theta(z)=1+\theta z$, pierwiastek $-1/\theta$, $|{-1/\theta}|\gt1\iff|\theta|\lt1$.</p>`, { viz: 'maTwins', read: r`<p>MA(1) z $\theta$ i $1/\theta$ — inne trajektorie, ta sama ACF. Odwracalność wybiera $|\theta|\lt1$.</p>` })
  ]),
  pit: (TOPICS.find(t => t.id === 'e3') || {}).pit,
  cards: (TOPICS.find(t => t.id === 'e3') || {}).cards,
  links: [['w4/l2', '🎓 Kraina 4 · MA(q)'], ['w4/l4', '🎓 Kraina 4 · Odwracalność']]
});

/* ---------------- 5 ---------------- */
Topic({
  id: 'z5', group: 'zag', no: 5,
  title: 'Proces AR(1) — stacjonarność z dowodem, ACVF, ACF, postać Wolda',
  short: 'Dowód |φ|<1 w obie strony, dwie metody liczenia γ(h).',
  ask: r`Proces AR(1) — definicja, warunek stacjonarności (z dowodem), obliczenie funkcji autokowariancji i autokorelacji, własności, postać Wolda.`,
  need: [
    r`Definicja $X_t=\phi X_{t-1}+e_t$, $e_t\sim WN(0,\sigma^2)$.`,
    r`Dowód: $|\phi|\lt1$ ⇒ $X_t=\sum\phi^je_{t-j}$ jest jedynym stacjonarnym rozwiązaniem; $|\phi|=1$ ⇒ brak rozwiązania stacjonarnego; $|\phi|\gt1$ ⇒ rozwiązanie nieprzyczynowe.`,
    r`$\gamma(h)=\frac{\sigma^2\phi^{|h|}}{1-\phi^2}$ dwiema metodami (MA(∞) i rekurencja), $\rho(h)=\phi^{|h|}$.`,
    r`Własności: wygasanie ACF, znak, PACF, prognoza, średnia ze stałą.`,
    r`Postać Wolda: $X_t=\sum_{j\ge0}\phi^je_{t-j}$, $e_t=X_t-P_{t-1}X_t$ — innowacje.`
  ],
  answer: ANS([
    [r`<b>Def.</b> $X_t=\phi X_{t-1}+e_t$, $\{e_t\}\sim WN(0,\sigma^2)$, $\sigma^2\gt0$; AR(1) = stacjonarne rozwiązanie. Operatorowo $(1-\phi B)X_t=e_t$.`, null],
    [r`<b>Tw.</b> Dla $|\phi|\lt1$ jedynym stacjonarnym rozwiązaniem jest $X_t=\sum_{j=0}^\infty\phi^je_{t-j}$ (przyczynowe). Dla $|\phi|=1$ brak stacjonarnego rozwiązania.`, null],
    [r`<b>Dowód (istnienie):</b> $\sum|\phi|^j=\frac1{1-|\phi|}\lt\infty$, więc szereg zbieżny w $L^2$ i stacjonarny (filtr sumowalny białego szumu). Spełnia równanie: $\phi X_{t-1}+e_t=\phi\sum_j\phi^je_{t-1-j}+e_t=\sum_{j\ge1}\phi^je_{t-j}+e_t=X_t$.`, null],
    [r`<b>(Jednoznaczność):</b> jeśli $Y_t$ stacjonarne rozwiązanie, to iterując $k$ razy: $Y_t=\sum_{j=0}^{k-1}\phi^je_{t-j}+\phi^kY_{t-k}$. Stąd $E\big(Y_t-\sum_{j\lt k}\phi^je_{t-j}\big)^2=\phi^{2k}EY_{t-k}^2=\phi^{2k}(\gamma_Y(0)+\mu^2)\to0$, więc $Y_t=\sum_{j\ge0}\phi^je_{t-j}$.`, null],
    [r`<b>($|\phi|=1$):</b> $Y_t-\phi^kY_{t-k}=\sum_{j=0}^{k-1}\phi^je_{t-j}$; prawa strona ma wariancję $k\sigma^2\to\infty$, lewa $\le(2\sqrt{\gamma(0)})^2=4\gamma(0)$ — sprzeczność.`, null],
    [r`<b>ACVF:</b> $\gamma(h)=\sigma^2\sum_j\phi^j\phi^{j+h}=\sigma^2\phi^h\sum_j\phi^{2j}=\frac{\sigma^2\phi^{|h|}}{1-\phi^2}$; <b>ACF:</b> $\rho(h)=\phi^{|h|}$.`, null],
    [r`<b>Postać Wolda:</b> $X_t=\sum_{j\ge0}\psi_je_{t-j}$, $\psi_j=\phi^j$, część deterministyczna $=0$; $e_t=X_t-\phi X_{t-1}=X_t-P_{t-1}X_t$ to innowacje (błędy prognozy na 1 krok).`, null]
  ]),
  parts: [
    P('Definicja i intuicja', r`
      <p>$X_t=\phi X_{t-1}+e_t$: dziś = ułamek $\phi$ wczoraj + nowy szok. Ze stałą: $X_t=c+\phi X_{t-1}+e_t$, $\mu=\frac{c}{1-\phi}$.</p>
      ${INT(r`To „gumka”: $|\phi|\lt1$ ciągnie proces z powrotem do średniej (mean reversion). Im $\phi$ bliżej 1, tym słabiej ciągnie i tym dłuższe wychylenia.`)}`, { viz: 'ar1' }),
    P('Dowód warunku stacjonarności — pełny', r`
      <p><b>Krok 1: rozwinięcie rekurencji.</b></p>
      ${STEPS([
        [r`$X_t=e_t+\phi X_{t-1}$`, null],
        [r`$=e_t+\phi(e_{t-1}+\phi X_{t-2})=e_t+\phi e_{t-1}+\phi^2X_{t-2}$`, r`wstawiamy równanie dla $X_{t-1}$`],
        [r`$=\sum_{j=0}^{k-1}\phi^je_{t-j}+\phi^kX_{t-k}$`, r`po $k$ podstawieniach (indukcja)`]
      ])}
      <p><b>Krok 2 ($|\phi|\lt1$, jednoznaczność).</b> Jeśli $X$ stacjonarne, $EX_{t-k}^2=c$ stałe, więc $E\big(X_t-\sum_{j\lt k}\phi^je_{t-j}\big)^2=\phi^{2k}c\xrightarrow{k\to\infty}0$. Sumy częściowe zbiegają w $L^2$ do $X_t$: $X_t=\sum_{j\ge0}\phi^je_{t-j}$.</p>
      <p><b>Krok 3 ($|\phi|\lt1$, istnienie).</b> Zdefiniuj $X_t:=\sum_{j\ge0}\phi^je_{t-j}$. Wagi bezwzględnie sumowalne ⇒ (Wykład 4, Tw. 1.1) szereg zbieżny w $L^2$, $X_t$ słabo stacjonarny, $EX_t=0$. Sprawdzenie równania — jak w odpowiedzi.</p>
      <p><b>Krok 4 ($\phi=\pm1$, brak).</b> Załóżmy stacjonarne rozwiązanie. Wtedy $X_t-\phi^kX_{t-k}=\sum_{j=0}^{k-1}\phi^je_{t-j}$.</p>
      ${STEPS([
        [r`$\mathrm{Var}\big(\sum_{j=0}^{k-1}\phi^je_{t-j}\big)=\sigma^2\sum_{j\lt k}\phi^{2j}=k\sigma^2$`, r`K8, $\phi^2=1$`],
        [r`$\mathrm{Var}(X_t-\phi^kX_{t-k})=2\gamma(0)\mp2\gamma(k)\le4\gamma(0)$`, r`K7 i $|\gamma(k)|\le\gamma(0)$`],
        [r`$k\sigma^2\le4\gamma(0)$ dla każdego $k$ — sprzeczność`, r`lewa strona rośnie do nieskończoności`]
      ])}
      <p><b>Krok 5 ($|\phi|\gt1$).</b> Przepisz: $X_{t}=\phi^{-1}X_{t+1}-\phi^{-1}e_{t+1}$, iteruj do przodu: $X_t=-\sum_{j\ge1}\phi^{-j}e_{t+j}$ — stacjonarne, ale zależy od <b>przyszłości</b> (nieprzyczynowe). W modelowaniu odrzucamy.</p>
      ${KEY(r`Warunek w języku wielomianu: pierwiastek $\Phi(z)=1-\phi z$, $z_0=1/\phi$, leży poza kołem jednostkowym ⇔ $|\phi|\lt1$.`)}`),
    P('ACVF i ACF — metoda 1: przez MA(∞)', r`
      ${STEPS([
        [r`$\gamma(h)=\mathrm{Cov}\big(\sum_j\phi^je_{t+h-j},\sum_k\phi^ke_{t-k}\big)=\sum_j\sum_k\phi^j\phi^k\mathrm{Cov}(e_{t+h-j},e_{t-k})$`, r`K6`],
        [r`niezerowe tylko dla $t+h-j=t-k$, czyli $j=k+h$`, r`biały szum`],
        [r`$=\sigma^2\sum_{k\ge0}\phi^{k+h}\phi^k=\sigma^2\phi^h\sum_{k\ge0}(\phi^2)^k$`, r`$h\ge0$`],
        [r`$=\dfrac{\sigma^2\phi^h}{1-\phi^2}$`, r`szereg geometryczny $\sum q^k=\frac1{1-q}$ dla $|q|\lt1$, $q=\phi^2$`]
      ])}`),
    P('ACVF i ACF — metoda 2: rekurencja (Yule–Walker)', r`
      ${STEPS([
        [r`$E[X_tX_{t-h}]=\phi E[X_{t-1}X_{t-h}]+E[e_tX_{t-h}]$`, r`mnożymy równanie przez $X_{t-h}$ i bierzemy $E$`],
        [r`$\gamma(h)=\phi\gamma(h-1)$, $h\ge1$`, r`$E[e_tX_{t-h}]=0$ — przyczynowość`],
        [r`$\gamma(0)=\phi\gamma(1)+\sigma^2$`, r`dla $h=0$: $E[e_tX_t]=\sigma^2$`],
        [r`$\gamma(1)=\phi\gamma(0)\Rightarrow\gamma(0)=\phi^2\gamma(0)+\sigma^2\Rightarrow\gamma(0)=\frac{\sigma^2}{1-\phi^2}$`, null],
        [r`$\gamma(h)=\phi^h\gamma(0)$, $\rho(h)=\phi^{|h|}$`, r`iterujemy rekurencję; parzystość dla $h\lt0$`]
      ])}`),
    P('Własności AR(1)', r`
      <ul>
        <li>$\mathrm{Var}X_t=\frac{\sigma^2}{1-\phi^2}\gt\sigma^2$ i $\to\infty$ gdy $|\phi|\to1$.</li>
        <li>ACF wygasa geometrycznie; $\phi\gt0$ — dodatnia, monotoniczna; $\phi\lt0$ — naprzemienne znaki.</li>
        <li>PACF: $\alpha(1)=\phi$, $\alpha(k)=0$ dla $k\ge2$.</li>
        <li>Prognoza: $P_nX_{n+h}=\phi^hX_n$, MSE $=\sigma^2\frac{1-\phi^{2h}}{1-\phi^2}$.</li>
        <li>Reakcja na impuls $\psi_j=\phi^j$; czas połowicznego zaniku $\ln0.5/\ln|\phi|$ (dla $\phi=0.8$: ~3.1 kroku).</li>
        <li>$\phi=0$ — biały szum; $\phi=1$ — błądzenie losowe (pierwiastek jednostkowy).</li>
      </ul>`),
    P('Postać Wolda AR(1)', r`
      <p><b>Dekompozycja Wolda</b> (zagadnienie 13): każdy stacjonarny proces = MA(∞) w innowacjach + część deterministyczna. Dla AR(1):</p>
      $$X_t=\sum_{j=0}^\infty\phi^je_{t-j},\quad\psi_j=\phi^j,\ \psi_0=1,\ \sum\psi_j^2=\frac1{1-\phi^2}\lt\infty,\ V_t=0.$$
      <p><b>Dlaczego $e_t$ to innowacje Wolda?</b> Najlepszy predyktor liniowy $X_t$ z całej przeszłości to $\phi X_{t-1}$ (błąd $e_t$ jest nieskorelowany z przeszłością). Zatem $X_t-P_{t-1}X_t=e_t$ — dokładnie innowacja.</p>`)
  ],
  pit: r`<ul><li>Dowód tylko w jedną stronę (bez $|\phi|=1$).</li><li>Zapomnienie, że do rekurencji potrzebna jest przyczynowość ($E[e_tX_{t-h}]=0$).</li></ul>`,
  cards: [
    [r`$\gamma(0)$ AR(1)?`, r`$\sigma^2/(1-\phi^2)$`],
    [r`Postać Wolda AR(1)?`, r`$X_t=\sum_{j\ge0}\phi^je_{t-j}$`],
    [r`Średnia AR(1) ze stałą $c$?`, r`$c/(1-\phi)$`],
    [r`Dlaczego $\phi=1$ nie daje stacjonarności?`, r`$\mathrm{Var}$ sumy $k$ szoków $=k\sigma^2$ rośnie, a byłaby ograniczona przez $4\gamma(0)$.`]
  ],
  links: [['w5/l3', '🎓 Kraina 5 · Proces AR(1)'], ['w5/l2', '🎓 Kraina 5 · Przyczynowość']]
});

/* ---------------- 6 ---------------- */
Topic({
  id: 'z6', group: 'zag', no: 6,
  title: 'Dekompozycja: trend, sezonowość, składnik losowy; eliminacja i estymacja',
  short: 'Modele addytywny/multiplikatywny, Box–Cox, MNK, filtry, różnicowanie, dummy, Fourier, HP.',
  ask: r`Dekompozycja szeregu czasowego na trend, sezonowość oraz składnik losowy. Metody eliminacji/estymacji trendu i sezonowości.`,
  need: [
    r`Model addytywny $X_t=m_t+s_t+U_t$ ($\sum_{j=1}^ds_j=0$) i multiplikatywny $X_t=m_ts_tU_t$; kiedy który; log / Box–Cox.`,
    r`Estymacja trendu: MNK (wielomian, $\hat\beta=(T^\top T)^{-1}T^\top X$), filtry symetryczne (prosta MA, $2\times d$, Spencer), wygładzanie wykładnicze, HP.`,
    r`Eliminacja trendu: różnicowanie $\nabla^k$ (twierdzenie o wielomianach z dowodem).`,
    r`Sezonowość: zmienne zero-jedynkowe, Fourier, metoda klasyczna (średnie odchyleń), różnicowanie sezonowe $\nabla_d$.`,
    r`Różnica sezonowość vs cykl.`
  ],
  answer: ANS([
    [r`<b>Model addytywny</b>: $X_t=m_t+s_t+U_t$, $m_t$ — trend, $s_t$ — sezonowość o okresie $d$ ($s_{t+d}=s_t$, $\sum_{j=1}^ds_j=0$), $U_t$ — stacjonarny szum, $EU_t=0$. Gdy amplituda wahań stała. <b>Multiplikatywny</b>: $X_t=m_ts_tU_t$, $\frac1d\sum s_j=1$, $EU_t=1$ — gdy wahania rosną z poziomem; logarytm sprowadza do addytywnego. Ogólnie Box–Cox $f_\lambda(x)=\frac{x^\lambda-1}{\lambda}$ ($\lambda\ne0$), $\ln x$ ($\lambda=0$).`, null],
    [r`<b>Trend parametrycznie (MNK)</b>: $m_t=\beta_0+\beta_1t+\dots+\beta_kt^k$, $\hat\beta=(T^\top T)^{-1}T^\top X$; dla liniowego $\hat\beta_1=\frac{\sum(t-\bar t)(X_t-\bar X)}{\sum(t-\bar t)^2}$, $\hat\beta_0=\bar X-\hat\beta_1\bar t$.`, null],
    [r`<b>Trend nieparametrycznie</b>: filtr symetryczny $\hat m_t=\sum_{j=-q}^qa_jX_{t+j}$, $a_j=a_{-j}$, $\sum a_j=1$ (prosta średnia ruchoma $a_j=\frac1{2q+1}$; $2\times12$: wagi $\frac1{24}[1,2,\dots,2,1]$; Spencer 15-punktowy); wygładzanie wykładnicze $\hat m_t=\alpha X_t+(1-\alpha)\hat m_{t-1}$; filtr HP $\min\sum(Y_t-m_t)^2+\lambda\sum(\nabla^2m_{t+1})^2$.`, null],
    [r`<b>Eliminacja przez różnicowanie</b>: $\nabla=1-B$; jeśli $m_t$ wielomian stopnia $k$, to $\nabla^km_t=k!c_k$, $\nabla^{k+1}m_t=0$. Sezonowość: $\nabla_dX_t=X_t-X_{t-d}$ usuwa $s_t$ okresu $d$.`, null],
    [r`<b>Sezonowość</b>: zmienne zero-jedynkowe $X_t=\beta_0+\beta_1t+\sum_{j=1}^{d-1}\gamma_jD_{j,t}+U_t$; Fourier $s_t=\sum_{k=1}^K[\alpha_k\cos\frac{2\pi kt}d+\beta_k\sin\frac{2\pi kt}d]$ (dla dużego $d$); metoda klasyczna: trend filtrem $2\times d$, $w_k$ = średnia odchyleń $X-\hat m$ w sezonie $k$, $\hat s_k=w_k-\frac1d\sum w_i$.`, null]
  ]),
  parts: [
    P('Modele dekompozycji i wybór między nimi', r`
      ${DEF('Wykład 2, Def. 1.1–1.2', r`Addytywny: $X_t=m_t+s_t+U_t$, $\sum_{j=1}^ds_j=0$, $EU_t=0$. Multiplikatywny: $X_t=m_t\cdot s_t\cdot U_t$, $\frac1d\sum s_j=1$, $EU_t=1$.`)}
      <p><b>Dlaczego warunek $\sum s_j=0$?</b> Bez niego rozkład nie byłby jednoznaczny: mógłbyś dodać $c$ do wszystkich $s_j$ i odjąć od $m_t$ — ten sam $X_t$. Warunek mówi: sezonowość „w roku się znosi”, a poziom należy do trendu.</p>
      <p><b>Jak wybrać:</b> narysuj szereg. Wahania sezonowe stałej wysokości → addytywny. Rosną razem z trendem (np. sprzedaż wina, pasażerowie lotniczy) → multiplikatywny / logarytm: $\ln X_t=\ln m_t+\ln s_t+\ln U_t$.</p>`, { viz: 'decomp' }),
    P('Box–Cox', r`
      $$f_\lambda(x)=\begin{cases}\frac{x^\lambda-1}{\lambda},&\lambda\ne0\\ \ln x,&\lambda=0\end{cases}$$
      <p>Rodzina transformacji stabilizujących wariancję (dla $x\gt0$). $\lambda=1$ — bez zmian (przesunięcie), $\lambda=0.5$ — pierwiastek, $\lambda=0$ — log. Ciągłość w $\lambda=0$: $\lim_{\lambda\to0}\frac{x^\lambda-1}\lambda=\ln x$ (reguła de l’Hospitala). Wybierasz $\lambda$ tak, by wahania nie zależały od poziomu.</p>`, { viz: 'boxcox' }),
    P('Trend: MNK — wyprowadzenie', r`
      <p>Macierzowo $X=T\beta+U$; minimalizujemy $S(\beta)=(X-T\beta)^\top(X-T\beta)$.</p>
      ${STEPS([
        [r`$S(\beta)=X^\top X-2\beta^\top T^\top X+\beta^\top T^\top T\beta$`, r`wymnożenie`],
        [r`$\nabla S=-2T^\top X+2T^\top T\beta=0$`, r`pochodna formy kwadratowej`],
        [r`$\hat\beta=(T^\top T)^{-1}T^\top X$`, r`równania normalne; $T^\top T$ odwracalna, bo kolumny $1,t,t^2,\dots$ liniowo niezależne`]
      ])}
      <p>Liniowy: $\bar t=\frac{n+1}2$, $\sum(t-\bar t)^2=\frac{n(n^2-1)}{12}$. Reszty $\hat U_t=X_t-\hat m_t$ analizujemy dalej (ACF, model ARMA). <b>Zaleta:</b> prosta, daje prognozę trendu. <b>Wada:</b> wymaga znanej postaci; wielomian wysokiego stopnia „wariuje” na końcach.</p>`, { viz: 'olsTrend' }),
    P('Trend: filtry i wygładzanie', r`
      ${DEF('Wykład 2, Def. 3.1', r`Liniowy filtr symetryczny o promieniu $q$: $\hat m_t=\sum_{j=-q}^qa_jX_{t+j}$, $a_j=a_{-j}$, $\sum a_j=1$.`)}
      <ul>
        <li><b>Prosta średnia ruchoma</b> $a_j=\frac1{2q+1}$: przepuszcza trend liniowy bez zniekształceń (bo symetryczny i $\sum a_j=1$: $\sum a_j(\beta_0+\beta_1(t+j))=\beta_0+\beta_1t+\beta_1\sum ja_j=\beta_0+\beta_1t$), a szum tłumi: $\mathrm{Var}=\frac{\sigma^2}{2q+1}$.</li>
        <li><b>$2\times d$</b> (dla parzystego $d=2k$): $\hat m_t=\frac1d(\frac12X_{t-k}+X_{t-k+1}+\dots+X_{t+k-1}+\frac12X_{t+k})$ — obejmuje dokładnie jeden pełny okres, więc <b>sezonowość się znosi</b> ($\sum s_j=0$), zostaje trend.</li>
        <li><b>Spencer</b> 15-punktowy: $\frac1{320}[74,67,46,21,3,-5,-6,-3]$ — przepuszcza wielomiany do stopnia 3.</li>
        <li><b>Wygładzanie wykładnicze</b>: $\hat m_t=\alpha X_t+(1-\alpha)\hat m_{t-1}$, czyli $\hat m_t=\alpha\sum_{j=0}^{t-2}(1-\alpha)^jX_{t-j}+(1-\alpha)^{t-1}X_1$ — wagi maleją geometrycznie; jednostronne (można liczyć na bieżąco).</li>
        <li><b>HP</b>: $\min_m\{\sum(Y_t-m_t)^2+\lambda\sum(\nabla^2m_{t+1})^2\}$; $\lambda\to0$: $m=Y$; $\lambda\to\infty$: prosta MNK. Standard: 100 (roczne), 1600 (kwartalne), 14400 (miesięczne).</li>
      </ul>`, { viz: 'maFilter' }),
    P('Różnicowanie — twierdzenie z dowodem', r`
      ${THM('Wykład 2, Tw. 5.2', r`Jeśli $m_t=\sum_{i=0}^kc_it^i$, $c_k\ne0$, to $\nabla^km_t=k!\,c_k$ i $\nabla^{k+1}m_t=0$.`)}
      ${STEPS([
        [r`Lemat: $\nabla t^m=t^m-(t-1)^m=mt^{m-1}+Q_{m-2}(t)$`, r`dwumian Newtona: $(t-1)^m=t^m-mt^{m-1}+\binom m2t^{m-2}-\dots$; $t^m$ się skraca`],
        [r`$k=1$: $\nabla(c_1t+c_0)=c_1$, $\nabla^2=0$`, r`baza indukcji`],
        [r`$\nabla m_t=kc_kt^{k-1}+(\text{st.}\le k-2)$`, r`lemat dla każdego składnika — stopień spada o 1, współczynnik wiodący $kc_k$`],
        [r`$\nabla^km_t=\nabla^{k-1}(\nabla m_t)=(k-1)!\cdot kc_k=k!c_k$`, r`założenie indukcyjne dla wielomianu stopnia $k-1$`],
        [r`$\nabla^{k+1}m_t=\nabla(k!c_k)=0$`, r`różnica stałej`]
      ])}
      <p>Dla szumu: $\nabla U_t=U_t-U_{t-1}$ — stacjonarny (MA(1)), ale wariancja się podwaja: $2\sigma^2$. <b>Nie różnicuj za dużo</b> — każde zbędne $\nabla$ dodaje nieodwracalny czynnik MA.</p>
      <p><b>Sezonowe:</b> $\nabla_dX_t=X_t-X_{t-d}$: $\nabla_ds_t=s_t-s_{t-d}=0$; trend liniowy zamienia się w stałą $\beta_1d$.</p>`, { viz: 'differencing' }),
    P('Sezonowość: dummy, Fourier, metoda klasyczna', r`
      <p><b>Zmienne zero-jedynkowe</b>: $D_{j,t}=1$ gdy $t$ jest w sezonie $j$. Model $X_t=\beta_0+\beta_1t+\sum_{j=1}^{d-1}\gamma_jD_{j,t}+U_t$ — sezon $d$ to kategoria referencyjna (inaczej idealna współliniowość ze stałą, bo $\sum_jD_{j,t}=1$). $\gamma_j$ — o ile sezon $j$ różni się od referencyjnego.</p>
      <p><b>Fourier</b>: $s_t=\sum_{k=1}^K[\alpha_k\cos\frac{2\pi kt}{d}+\beta_k\sin\frac{2\pi kt}{d}]$, $K\le\lfloor d/2\rfloor$ — zamiast $d-1$ parametrów mamy $2K$. Dla $d=52$ czy $365$ ogromna oszczędność. Mało harmonicznych = gładki wzorzec.</p>
      <p><b>Metoda klasyczna (Brockwell–Davis)</b>: (1) trend wstępny filtrem $2\times d$; (2) dla każdego sezonu $k$: $w_k$ = średnia z $X_{k+jd}-\hat m_{k+jd}$; (3) $\hat s_k=w_k-\frac1d\sum_iw_i$ (żeby suma była 0); (4) odsezonowany $X_t-\hat s_t$, z niego trend ponownie (MNK lub filtr); (5) reszty $\hat U_t$.</p>
      <table class="t"><tr><th>Cecha</th><th>Sezonowość</th><th>Cykl</th></tr><tr><td>okres</td><td>stały, ≤ 1 rok</td><td>zmienny, 2–10+ lat</td></tr><tr><td>regularność</td><td>wysoka</td><td>niska</td></tr><tr><td>przyczyna</td><td>kalendarz, przyroda</td><td>koniunktura</td></tr><tr><td>narzędzia</td><td>dummy, Fourier</td><td>filtr HP, pasmowe</td></tr></table>`, { viz: 'fourier' }),
    P('Przykład z wykładu: wino australijskie', r`
      <p>Sprzedaż wina: trend rosnący, wahania sezonowe rosną z poziomem ⇒ multiplikatywny. Kroki: $\ln X_t$ (wahania wyrównane) → $\nabla_{12}$ (usuwa sezonowość) → ew. $\nabla$ (resztki trendu) → szereg wygląda stacjonarnie → model ARMA dla reszt.</p>`, { viz: 'seasonalDiff' })
  ],
  pit: r`<ul><li>Wszystkie $d$ zmiennych zero-jedynkowych + stała — współliniowość.</li><li>Nadmierne różnicowanie.</li><li>Filtr $d$-punktowy dla parzystego $d$ (niesymetryczny) — trzeba $2\times d$.</li></ul>`,
  cards: [
    [r`Kiedy model multiplikatywny?`, r`Gdy wahania rosną proporcjonalnie do poziomu.`],
    [r`$\nabla^k$ wielomianu stopnia $k$?`, r`$k!c_k$`],
    [r`Wagi filtru $2\times12$?`, r`$\frac1{24}[1,2,\dots,2,1]$ (13 wag)`],
    [r`Dlaczego $\sum s_j=0$?`, r`Jednoznaczność rozkładu: poziom należy do trendu.`]
  ],
  links: [['w2/l1', '🎓 Kraina 2 · Modele dekompozycji'], ['w2/l2', '🎓 Kraina 2 · MNK'], ['w2/l3', '🎓 Kraina 2 · Filtry'], ['w2/l4', '🎓 Kraina 2 · Różnicowanie'], ['w2/l5', '🎓 Kraina 2 · Sezonowość, HP']]
});

/* ---------------- 7 ---------------- */
Topic({
  id: 'z7', group: 'zag', no: 7,
  title: 'Procesy q-zależne, q-skorelowane i liniowe',
  short: 'Trzy definicje, zależności między nimi i przykłady.',
  ask: r`Definicja procesu: q-zależnego, q-skorelowanego i liniowego.`,
  note: r`Definicje q-zależności i q-skorelowania nie występują wprost w tekście wykładów 1–6; podano je w standardowej wersji (Brockwell &amp; Davis, rozdz. 2).`,
  need: [
    r`<b>q-zależny</b>: zmienne odległe o więcej niż $q$ są niezależne.`,
    r`<b>q-skorelowany</b>: $\gamma(h)=0$ dla $|h|\gt q$.`,
    r`<b>Liniowy</b>: $X_t=\sum_{j=-\infty}^\infty\psi_je_{t-j}$, $\sum|\psi_j|\lt\infty$, $e\sim WN$.`,
    r`Związki: q-zależny (+ $EX^2\lt\infty$) ⇒ q-skorelowany; MA(q) z iid ⇒ q-zależny; MA(q) z WN ⇒ q-skorelowany; stacjonarny q-skorelowany ⇒ MA(q).`
  ],
  answer: ANS([
    [r`<b>q-zależny</b>: ściśle stacjonarny $\{X_t\}$ jest q-zależny, jeśli dla każdego $t$ zbiory $\{X_s: s\le t\}$ i $\{X_s: s\ge t+q+1\}$ są niezależne (w szczególności $X_s$ i $X_t$ niezależne, gdy $|t-s|\gt q$). Ciąg iid = 0-zależny.`, null],
    [r`<b>q-skorelowany</b>: słabo stacjonarny $\{X_t\}$ jest q-skorelowany, jeśli $\gamma(h)=0$ dla $|h|\gt q$. Biały szum = 0-skorelowany.`, null],
    [r`<b>Liniowy</b> (Wykład 4, Def. 1.1): $X_t=\sum_{j=-\infty}^{\infty}\psi_je_{t-j}$, $\{e_t\}\sim WN(0,\sigma^2)$, $\sum_j|\psi_j|\lt\infty$. Jest słabo stacjonarny, $\gamma(h)=\sigma^2\sum_j\psi_j\psi_{j+h}$. Gdy $\psi_j=0$ dla $j\lt0$ — MA(∞) (przyczynowy).`, null],
    [r`<b>Związki</b>: q-zależny z $EX_t^2\lt\infty$ ⇒ q-skorelowany (niezależne ⇒ nieskorelowane), odwrotnie nie. MA(q) z szumem iid jest q-zależny; MA(q) z WN jest q-skorelowany. Każdy stacjonarny q-skorelowany proces o średniej 0 da się przedstawić jako MA(q).`, null]
  ]),
  parts: [
    P('q-zależność — co to znaczy', r`
      <p>„Pamięć” procesu kończy się po $q$ krokach w najmocniejszym sensie: obserwacje odległe o więcej niż $q$ są <b>niezależne</b>.</p>
      ${EX('MA(1) z iid', r`$X_t=e_t+\theta e_{t-1}$, $e$ iid. $X_t$ zależy od $(e_t,e_{t-1})$, $X_{t+2}$ od $(e_{t+2},e_{t+1})$ — rozłączne zbiory niezależnych zmiennych ⇒ niezależne. Więc MA(1) z iid jest 1-zależny. Ogólnie MA(q) z iid jest q-zależny.`)}
      ${KEY(r`Znaczenie: dla procesów q-zależnych działa centralne twierdzenie graniczne (CTG dla ciągów m-zależnych). Na tym opiera się asymptotyczna normalność $\bar X$ i $\hat\rho$.`)}`),
    P('q-skorelowanie — co to znaczy', r`
      <p>Słabsze: tylko <b>kowariancje</b> zerują się po $q$: $\gamma(h)=0$ dla $|h|\gt q$ ⇒ ACF urwana po $q$.</p>
      ${EX('q-skorelowany, ale nie q-zależny', r`MA(1) z białym szumem, który nie jest iid (np. $e_t$ z ARCH) — kowariancje zerowe po 1, ale zależności przez wariancję pozostają. Albo sam ARCH: 0-skorelowany, nie 0-zależny.`)}
      ${THM('Brockwell–Davis, Prop. 2.1.1', r`Jeśli $\{X_t\}$ jest stacjonarny, $EX_t=0$ i q-skorelowany, to istnieje biały szum $\{e_t\}$ i $\theta_1..\theta_q$, takie że $X_t=e_t+\theta_1e_{t-1}+\dots+\theta_qe_{t-q}$.`)}
      <p>Czyli: <b>ACF urwana po $q$ ⇔ MA(q)</b>. To uzasadnia identyfikację rzędu MA z wykresu ACF.</p>`),
    P('Proces liniowy', r`
      ${DEF('Wykład 4, Def. 1.1', r`$X_t=\sum_{j=-\infty}^\infty\psi_jU_{t-j}$, $\{U_t\}\sim WN(0,\sigma^2)$, $\sum_j|\psi_j|\lt\infty$.`)}
      <table class="t"><tr><th>Element</th><th>Rola</th></tr>
      <tr><td>$\psi_j$</td><td>waga szoku sprzed $j$ kroków ($j\lt0$ — z przyszłości)</td></tr>
      <tr><td>$\sum|\psi_j|\lt\infty$</td><td>gwarantuje zbieżność szeregu (w $L^2$ i prawie na pewno) i stacjonarność</td></tr></table>
      ${THM('Wykład 4, Tw. 1.1 (wersja dla szumu)', r`Proces liniowy jest słabo stacjonarny, $EX_t=0$, $\gamma(h)=\sigma^2\sum_{j}\psi_j\psi_{j+h}$.`)}
      ${STEPS([
        [r`$\gamma(h)=\mathrm{Cov}\big(\sum_j\psi_jU_{t+h-j},\sum_k\psi_kU_{t-k}\big)=\sum_j\sum_k\psi_j\psi_k\mathrm{Cov}(U_{t+h-j},U_{t-k})$`, r`K6 (zamiana sumy nieskończonej z $\mathrm{Cov}$ dozwolona dzięki $\sum|\psi_j|\lt\infty$)`],
        [r`$=\sigma^2\sum_k\psi_{k+h}\psi_k$`, r`przeżywa tylko $j=k+h$`]
      ])}
      <p>Szczególne przypadki: MA(q) ($\psi_j\ne0$ tylko dla $0\le j\le q$) — q-skorelowany; MA(∞)/przyczynowy ($\psi_j=0$ dla $j\lt0$); AR(1): $\psi_j=\phi^j$; ARMA: $\Psi=\Theta/\Phi$.</p>`)
  ],
  pit: r`<ul><li>Mylenie q-zależności (niezależność) z q-skorelowaniem (zerowe kowariancje).</li><li>Brak warunku $\sum|\psi_j|\lt\infty$ w definicji procesu liniowego.</li></ul>`,
  cards: [
    [r`q-zależny ⇒ q-skorelowany?`, r`Tak (przy $EX^2\lt\infty$).`],
    [r`q-skorelowany ⇒ q-zależny?`, r`Nie.`],
    [r`ACVF procesu liniowego?`, r`$\sigma^2\sum_j\psi_j\psi_{j+h}$`]
  ],
  links: [['w4/l1', '🎓 Kraina 4 · Proces liniowy i MA(∞)']]
});

/* ---------------- 8 ---------------- */
Topic({
  id: 'z8', group: 'zag', no: 8,
  title: 'Procesy MA(q) — własności, ACVF, ACF, PACF; dowody dla q = 1',
  short: 'Ogólne wzory Tw. 2.1–2.2 + pełne dowody dla MA(1).',
  ask: r`Procesy MA(q) — definicja, własności, autokowariancja i autokorelacja oraz częściowa autokorelacja. Dowody wzorów dla q=1.`,
  need: [
    r`Def.: $X_t=e_t+\theta_1e_{t-1}+\dots+\theta_qe_{t-q}=\Theta(B)e_t$, $\theta_q\ne0$.`,
    r`Własności: zawsze stacjonarny; $EX_t=0$; $\mathrm{Var}=\sigma^2\sum_{j=0}^q\theta_j^2$; q-skorelowany; odwracalny ⇔ $\Theta(z)\ne0$ dla $|z|\le1$.`,
    r`$\gamma(h)=\sigma^2\sum_{j=0}^{q-|h|}\theta_j\theta_{j+|h|}$ dla $|h|\le q$, $0$ dalej; ACF urwana po $q$; PACF wygasa.`,
    r`Dowody dla $q=1$ (jak w pytaniu 3 zerówki).`
  ],
  answer: ANS([
    [r`<b>Def.</b> $X_t=e_t+\theta_1e_{t-1}+\dots+\theta_qe_{t-q}$, $\{e_t\}\sim WN(0,\sigma^2)$, $\theta_q\ne0$; $X_t=\Theta(B)e_t$, $\Theta(z)=1+\theta_1z+\dots+\theta_qz^q$, $\theta_0:=1$.`, null],
    [r`<b>Tw. 2.1:</b> MA(q) jest słabo stacjonarny dla dowolnych $\theta_j$; $EX_t=0$, $\mathrm{Var}X_t=\sigma^2\sum_{j=0}^q\theta_j^2$.`, null],
    [r`<b>Tw. 2.2:</b> $\gamma(h)=\sigma^2\sum_{j=0}^{q-|h|}\theta_j\theta_{j+|h|}$ dla $|h|\le q$, $\gamma(h)=0$ dla $|h|\gt q$; $\rho(h)=\frac{\sum_{j=0}^{q-|h|}\theta_j\theta_{j+|h|}}{\sum_{j=0}^q\theta_j^2}$. ACF urywa się po $q$.`, null],
    [r`<b>PACF</b> nie urywa się — wygasa (wykładniczo / tłumione oscylacje). Dla MA(1): $\alpha(k)=-\frac{(-\theta)^k(1-\theta^2)}{1-\theta^{2(k+1)}}$.`, null],
    [r`<b>Odwracalność</b> (Wykład 4, Tw. 3.1): ⇔ pierwiastki $\Theta$ poza kołem jednostkowym; MA(1): $|\theta|\lt1$.`, null],
    [r`<b>Dowody dla q=1</b> — jak w pytaniu 3: $EX_t=0$; $\mathrm{Cov}(X_t,X_{t+h})$ rozpisane na 4 wyrazy, niezerowe tylko przy równych indeksach: $\gamma(0)=\sigma^2(1+\theta^2)$, $\gamma(\pm1)=\theta\sigma^2$, $\gamma(h)=0$ dla $|h|\ge2$.`, null]
  ]),
  parts: [
    P('Dowód ogólnych wzorów (Tw. 2.1, 2.2)', r`
      ${STEPS([
        [r`$EX_t=\sum_{j=0}^q\theta_jEe_{t-j}=0$`, r`liniowość $E$`],
        [r`$\gamma(h)=\mathrm{Cov}\big(\sum_{j=0}^q\theta_je_{t+h-j},\ \sum_{k=0}^q\theta_ke_{t-k}\big)=\sum_{j=0}^q\sum_{k=0}^q\theta_j\theta_k\mathrm{Cov}(e_{t+h-j},e_{t-k})$`, r`K6, $h\ge0$`],
        [r`$\mathrm{Cov}(e_{t+h-j},e_{t-k})=\sigma^2$ ⇔ $j=k+h$`, r`biały szum`],
        [r`$\gamma(h)=\sigma^2\sum_{k}\theta_{k+h}\theta_k$, gdzie $0\le k$ i $k+h\le q$`, r`każdy $k$ ma co najwyżej jednego partnera $j=k+h$, który musi mieścić się w $0..q$`],
        [r`$=\sigma^2\sum_{k=0}^{q-h}\theta_k\theta_{k+h}$; $\ h\gt q$: zbiór pusty ⇒ $0$`, null]
      ])}
      ${EX('MA(2): θ₁ = 0.5, θ₂ = 0.3', r`$\sum\theta_j^2=1+0.25+0.09=1.34$. $\rho(1)=\frac{1\cdot0.5+0.5\cdot0.3}{1.34}=\frac{0.65}{1.34}\approx0.485$, $\rho(2)=\frac{1\cdot0.3}{1.34}\approx0.224$, $\rho(3)=0$.`)}`, { viz: 'doubleSum' }),
    P('Własności MA(q) — zestawienie', r`
      <ul>
        <li><b>Zawsze stacjonarny</b> (skończona kombinacja WN) — w odróżnieniu od AR.</li>
        <li><b>q-skorelowany</b>: ACF $=0$ dla $|h|\gt q$. Z iid — q-zależny.</li>
        <li><b>Nieidentyfikowalność</b>: ta sama ACF dla $2^q$ zestawów (odwrócenie pierwiastków); wybieramy odwracalny.</li>
        <li><b>Odwracalny</b> ⇔ $\Theta(z)\ne0$, $|z|\le1$; wtedy AR(∞): $e_t=\sum\pi_jX_{t-j}$.</li>
        <li><b>PACF</b> wygasa, bo odwracalny MA = AR(∞).</li>
        <li><b>Prognoza</b> na $h\gt q$ kroków = średnia.</li>
      </ul>`),
    P('Identyfikacja rzędu q z ACF — w praktyce', r`
      ${HOW(r`<ol><li>Policz $\hat\rho(h)$.</li><li>Dla kandydata $q$ narysuj pasmo Bartletta $\pm1.96\sqrt{(1+2\sum_{j=1}^q\hat\rho(j)^2)/n}$ dla $h\gt q$.</li><li>$q$ = najmniejsze, przy którym wszystkie $\hat\rho(h)$, $h\gt q$, mieszczą się w paśmie.</li><li>PACF powinna wygasać.</li></ol>`)}`, { viz: 'cutoff' })
  ].concat(PARTS('e3')),
  pit: (TOPICS.find(t => t.id === 'e3') || {}).pit,
  cards: [
    [r`$\gamma(h)$ MA(q) dla $|h|\le q$?`, r`$\sigma^2\sum_{j=0}^{q-|h|}\theta_j\theta_{j+|h|}$`],
    [r`$\mathrm{Var}X_t$ MA(q)?`, r`$\sigma^2\sum_{j=0}^q\theta_j^2$ ($\theta_0=1$)`],
    [r`ACF MA(q) dla $|h|\gt q$?`, r`$0$ — urywa się`],
    [r`PACF MA(q)?`, r`Wygasa, nie urywa się.`],
    [r`Warunek odwracalności MA(q)?`, r`$\Theta(z)\ne0$ dla $|z|\le1$`]
  ],
  links: [['w4/l2', '🎓 Kraina 4 · MA(q)'], ['w4/l3', '🎓 Kraina 4 · Urywanie ACF w praktyce'], ['w4/l4', '🎓 Kraina 4 · Odwracalność']]
});

/* ---------------- 9 ---------------- */
Topic({
  id: 'z9', group: 'zag', no: 9,
  title: 'Procesy AR(p) — własności, ACVF, ACF, PACF; dowody dla p = 1',
  short: 'Yule–Walker, AR(2), urywanie PACF + pełne dowody AR(1).',
  ask: r`Procesy AR(p) — definicja, własności, autokowariancja i autokorelacja oraz częściowa autokorelacja. Dowody wzorów dla p=1.`,
  need: [
    r`Definicja, warunek przyczynowości (pierwiastki $\Phi$ poza kołem), postać MA(∞).`,
    r`Yule–Walker dla $\gamma$, $\rho$; AR(2): trójkąt, ACF jako tłumiona sinusoida.`,
    r`PACF: $\alpha(p)=\phi_p$, $\alpha(k)=0$, $k\gt p$.`,
    r`Dowody dla $p=1$: stacjonarność, $\gamma$, $\rho$, PACF.`
  ],
  answer: (TOPICS.find(t => t.id === 'e2') || {}).answer,
  parts: [].concat(PARTS('e2'), [
    P('AR(2) — trójkąt przyczynowości i kształt ACF', r`
      <p>$\Phi(z)=1-\phi_1z-\phi_2z^2$. Pierwiastki poza kołem ⇔ $\phi_1+\phi_2\lt1$, $\phi_2-\phi_1\lt1$, $|\phi_2|\lt1$.</p>
      <p>ACF: $\rho(h)=\phi_1\rho(h-1)+\phi_2\rho(h-2)$, $h\ge2$; start $\rho(0)=1$, $\rho(1)=\frac{\phi_1}{1-\phi_2}$ (z $h=1$: $\rho(1)=\phi_1+\phi_2\rho(1)$).</p>
      <p>Równanie charakterystyczne $\lambda^2-\phi_1\lambda-\phi_2=0$, $\Delta=\phi_1^2+4\phi_2$:</p>
      <ul><li>$\Delta\gt0$: $\rho(h)=C_1\lambda_1^h+C_2\lambda_2^h$ — mieszanka wykładnicza;</li><li>$\Delta=0$: $(C_1+C_2h)\lambda^h$;</li><li>$\Delta\lt0$: $\rho(h)=r^h(A\cos h\omega+B\sin h\omega)$, $r=\sqrt{-\phi_2}$ — <b>tłumione oscylacje</b> (cykl pseudo-okresowy $2\pi/\omega$).</li></ul>
      ${EX('φ₁ = 1, φ₂ = −0.5', r`Trójkąt: $0.5\lt1$ ✓, $-1.5\lt1$ ✓, $0.5\lt1$ ✓. $\Delta=1-2=-1\lt0$ ⇒ oscylacje, $r=\sqrt{0.5}\approx0.707$. $\rho(1)=\frac1{1.5}=0.667$, $\rho(2)=0.667-0.5=0.167$, $\rho(3)=0.167-0.333=-0.167$, $\rho(4)=-0.167-0.083=-0.25$ …`)}`, { viz: 'ar2Triangle' })
  ], PARTS('z5')),
  pit: (TOPICS.find(t => t.id === 'e2') || {}).pit,
  cards: [].concat((TOPICS.find(t => t.id === 'e2') || {}).cards || [], (TOPICS.find(t => t.id === 'z5') || {}).cards || []),
  links: [['w5/l1', '🎓 Kraina 5 · AR(p)'], ['w5/l4', '🎓 Kraina 5 · AR(2)'], ['w5/l5', '🎓 Kraina 5 · Yule–Walker'], ['w6/l3', '🎓 Kraina 6 · PACF']]
});
