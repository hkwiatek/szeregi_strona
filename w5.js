'use strict';
/* =========================================================
   KRAINA 5 — Wykład 5: Procesy AR(p)
   ========================================================= */
World({
  id: 'w5', num: 5, icon: '🔁', title: 'Wieża Autoregresji', sub: 'Wykład 5: równanie AR(p), przyczynowość, AR(1), AR(2), Yule–Walker',
  lessons: [
    /* ---------------- L1 ---------------- */
    { id: 'l1', title: 'Równanie AR(p), średnia, operator', steps: [
      { t: 'text', title: 'Dziś zależy od wczoraj', html:
        r`<p>Procesy AR: bieżąca wartość jest liniowo związana z wartościami z poprzednich okresów i losowym zakłóceniem.</p>` +
        DEF('1.1 Równanie AR(p)', r`$X_t=c+\phi_1X_{t-1}+\dots+\phi_pX_{t-p}+e_t$, $\ c,\phi_i\in\mathbb R$, $\phi_p\ne0$, $\{e_t\}\sim WN(0,\sigma^2)$, $\sigma^2>0$. <b>Słabo stacjonarne rozwiązanie</b> tego równania nazywamy procesem AR(p).`) +
        INT(r`MA pamięta przeszłe <i>szoki</i>; AR pamięta przeszłe <i>wartości</i>, a przez nie pośrednio wszystkie dawne szoki (dlatego AR to MA(∞)).`) +
        WARN(r`<b>Uwaga 1.1:</b> samo równanie nie przesądza, czy rozwiązanie jest stacjonarne ani przyczynowe. Nie zakładamy też z góry, że $e_t$ jest nieskorelowane z przeszłymi $X$ — to wyniknie z przyczynowości (lekcja 2).`) },
      { t: 'proof', title: 'Średnia procesu AR(p) i centrowanie',
        statement: r`Jeśli proces stacjonarny i $1-\phi_1-\dots-\phi_p\ne0$: $\ \mu=\frac c{1-\phi_1-\dots-\phi_p}$; $\ Y_t=X_t-\mu$ spełnia $Y_t=\phi_1Y_{t-1}+\dots+\phi_pY_{t-p}+e_t$.`,
        steps: [
          [r`$E X_t=c+\phi_1E X_{t-1}+\dots+\phi_pE X_{t-p}+E e_t$.`, r`Liniowość $E$ po obu stronach równania.`],
          [r`$\mu=c+\phi_1\mu+\dots+\phi_p\mu$.`, r`Stacjonarność: każde $E X_s=\mu$. $E e_t=0$.`],
          [r`$\mu(1-\phi_1-\dots-\phi_p)=c\Rightarrow\mu=\frac c{1-\sum\phi_i}$.`, r`Dzielenie wymaga $1-\sum\phi_i\ne0$.`],
          [r`Od równania odejmij tożsamość $\mu=c+\sum\phi_i\mu$: $\ X_t-\mu=\sum\phi_i(X_{t-i}-\mu)+e_t$.`, r`Stała $c$ znika. Dalej rozważamy procesy wycentrowane: $X_t=\sum\phi_jX_{t-j}+e_t$.`]
        ],
        end: r`$c$ to <b>nie</b> średnia: $X_t=2+0.5X_{t-1}+e_t$ ma $\mu=4$.` },
      { t: 'text', title: 'Zapis operatorowy', html: r`
        <p>Przenosimy wszystkie $X$ na lewo: $X_t-\phi_1X_{t-1}-\dots-\phi_pX_{t-p}=e_t$. Ponieważ $X_{t-k}=B^kX_t$:</p>
        $$\Phi(B)X_t=e_t,\qquad\Phi(B)=1-\phi_1B-\dots-\phi_pB^p.$$` +
        DEF('2.2 Wielomian charakterystyczny', r`$\Phi(z)=1-\phi_1z-\dots-\phi_pz^p$, $z\in\mathbb C$.`) +
        r`<p><b>Plan:</b> jeśli $\Phi(B)$ da się „odwrócić” filtrem $\Psi(B)=1/\Phi(B)$ o sumowalnych współczynnikach, to $X_t=\Psi(B)e_t$ — proces liniowy, o którym wiemy wszystko (Kraina 4).</p>` },
      { t: 'num', q: r`$X_t=3+0.4X_{t-1}+0.2X_{t-2}+e_t$. $E X_t$?`, a: 7.5, tol: 0.001, why: r`$3/0.4$.` }
    ] },
    /* ---------------- L2 ---------------- */
    { id: 'l2', title: 'Przyczynowość i jej kryterium', steps: [
      { t: 'text', title: 'Co to znaczy przyczynowy?', html:
        r`<p>W przeciwieństwie do MA(q) (zawsze stacjonarny), równanie AR(p) <b>nie dla wszystkich parametrów</b> ma rozwiązanie stacjonarne i przyczynowe.</p>` +
        DEF('2.1 Przyczynowość', r`Rozwiązanie AR(p) jest przyczynowe, jeśli $X_t=\sum_{j=0}^\infty\psi_je_{t-j}$, $\psi_0=1$, $\sum|\psi_j|\lt\infty$.`) +
        r`<p>Bieżąca wartość zależy od bieżącej i przeszłych innowacji; nie występują przyszłe $e_{t+1},e_{t+2},\dots$</p>` +
        NOTE(r`<b>Uwaga 2.1:</b> każdy proces przyczynowy jest słabo stacjonarny — to MA(∞) z sumowalnymi wagami, a Tw. 1.1 z Krainy 4 mówi: jeśli $X_t=\sum_j\psi_je_{t-j}$ i $\sum_j|\psi_j|\lt\infty$, to $X_t$ jest słabo stacjonarny, $EX_t=0$, $\gamma(h)=\sigma^2\sum_j\psi_j\psi_{j+h}$.`) +
        KEY(r`<b>Konsekwencja używana w każdym rachunku:</b> dla przyczynowego AR i $k\ge1$: $\ \mathrm{Cov}(e_t,X_{t-k})=0$. Bo $X_{t-k}=\sum_j\psi_je_{t-k-j}$ zawiera tylko szoki z chwil $\le t-k\lt t$, a te są nieskorelowane z $e_t$. Formalnie: $\mathrm{Cov}(e_t,\sum_j\psi_je_{t-k-j})=\sum_j\psi_j\mathrm{Cov}(e_t,e_{t-k-j})=0$, bo $t\ne t-k-j$.`) },
      { t: 'proof', title: 'Tw. 2.1: kryterium przyczynowości AR(p)',
        statement: r`$\Phi(B)X_t=e_t$ ma <b>jednoznaczne</b> rozwiązanie słabo stacjonarne i przyczynowe $\iff\Phi(z)\ne0$ dla $|z|\le1$ (wszystkie pierwiastki $|z_i|>1$).`,
        idea: r`Jak przy odwracalności MA: $\Psi=1/\Phi$ jest ${G('analityczna', 'Funkcja analityczna')} w kole większym niż jednostkowe ⇒ współczynniki sumowalne ⇒ budujemy rozwiązanie. Do tego jednoznaczność. Konieczność — porównanie współczynników filtrów.`,
        steps: [
          [r`<b>I. Dostateczność.</b> $\Phi(z)\ne0$ dla $|z|\le1$; pierwiastków skończenie wiele ⇒ $\exists\varepsilon>0$: $\Phi(z)\ne0$ dla $|z|\lt1+\varepsilon$.`, r`Margines między okręgiem a najbliższym pierwiastkiem.`],
          [r`$\Psi(z)=\frac1{\Phi(z)}$ analityczna w $|z|\lt1+\varepsilon$ ⇒ $\Psi(z)=\sum_{j\ge0}\psi_jz^j$.`, r`Iloraz wielomianów jest analityczny tam, gdzie mianownik $\ne0$; rozwija się w szereg potęgowy w całym kole.`],
          [r`$\psi_0=\Psi(0)=\frac1{\Phi(0)}=1$.`, r`Podstawiamy $z=0$: w szeregu zostaje $\psi_0$; $\Phi(0)=1$ (wyraz wolny wielomianu).`],
          [r`Promień zbieżności $R\ge1+\varepsilon$. Weź $1\lt r\lt1+\varepsilon$: $\sum|\psi_j|r^j\lt\infty$.`, r`Bezwzględna zbieżność wewnątrz koła.`],
          [r`$r^j\ge1$ ⇒ $\sum|\psi_j|\le\sum|\psi_j|r^j\lt\infty$.`, r`Każdy wyraz po lewej $\le$ odpowiedni po prawej.`],
          [r`Definiujemy $X_t:=\sum_{j\ge0}\psi_je_{t-j}$. Zbieżny w $L^2$, bo $\sum\psi_j^2\le(\sum|\psi_j|)^2\lt\infty$.`, r`Kraina 0, lekcja 6.`],
          [r`$E X_t=0$, $\mathrm{Var}X_t=\sigma^2\sum\psi_j^2\lt\infty$, $\gamma(h)=\sigma^2\sum_j\psi_j\psi_{j+h}$ — zależy tylko od $h$.`, r`Tw. 1.1 z Krainy 4 (filtr o sumowalnych wagach $\sum|\psi_j|\lt\infty$ zastosowany do białego szumu daje proces słabo stacjonarny z $\gamma(h)=\sigma^2\sum_j\psi_j\psi_{j+h}$). Proces słabo stacjonarny i — z definicji — przyczynowy.`],
          [r`Czy spełnia równanie? $\Phi(z)\Psi(z)=1\Rightarrow\Phi(B)\Psi(B)=1\Rightarrow\Phi(B)X_t=\Phi(B)\Psi(B)e_t=e_t$ ✓.`, r`Tożsamość szeregów ↔ tożsamość filtrów.`],
          [r`<b>Jednoznaczność.</b> $X_t$, $\tilde X_t$ — dwa stacjonarne rozwiązania z tym samym szumem; $D_t=X_t-\tilde X_t$: $\ \Phi(B)D_t=e_t-e_t=0$.`, r`Odejmujemy równania.`],
          [r`$D_t=\Psi(B)\Phi(B)D_t=\Psi(B)0=0$ w $L^2$ ⇒ $X_t=\tilde X_t$ z prawdopodobieństwem 1.`, r`$\Psi(B)\Phi(B)=1$; $D_t$ stacjonarny (ograniczone drugie momenty), a $\Psi$ sumowalny — wolno zastosować filtr.`],
          [r`<b>II. Konieczność.</b> Niech $X_t=\Psi(B)e_t$, $\sum|\psi_j|\lt\infty$, spełnia równanie. Wtedy $e_t=\Phi(B)\Psi(B)e_t=\sum_jc_je_{t-j}$, $\Phi(z)\Psi(z)=\sum_jc_jz^j$.`, null],
          [r`$0=\mathrm{Var}\Big(\sum_j(c_j-\mathbb 1\{j=0\})e_{t-j}\Big)=\sigma^2\sum_j(c_j-\mathbb 1\{j=0\})^2\Rightarrow c_0=1,c_j=0$.`, r`Ten sam trik co przy MA: filtr dający 0 na białym szumie ma zerowe współczynniki.`],
          [r`$\Phi(z)\Psi(z)=1$ na $|z|\le1$ (ciągłość $\Psi$ na brzegu).`, r`Sumowalność ⇒ zbieżność jednostajna na domkniętym kole.`],
          [r`Gdyby $\Phi(z_0)=0$, $|z_0|\le1$: $1=\Phi(z_0)\Psi(z_0)=0$ — sprzeczność.`, null]
        ] },
      { t: 'text', title: 'Uwagi 2.2 i 2.3', html:
        r`<p><b>Uwaga 2.2 (stacjonarność ≠ przyczynowość):</b> warunek pierwiastków zapewnia rozwiązanie stacjonarne <b>i przyczynowe</b>, ale nie jest konieczny dla dowolnego stacjonarnego. Dla $X_t=\phi X_{t-1}+e_t$, $|\phi|>1$, istnieje $X_t=-\sum_{j=1}^\infty\phi^{-j}e_{t+j}$.</p>` +
        STEPS([
          [r`$\phi X_{t-1}=-\sum_{j\ge1}\phi\cdot\phi^{-j}e_{t-1+j}=-\sum_{j\ge1}\phi^{-(j-1)}e_{t+(j-1)}$`, r`wstawiamy wzór z $t-1$ zamiast $t$`],
          [r`$=-\sum_{i\ge0}\phi^{-i}e_{t+i}=-e_t-\sum_{i\ge1}\phi^{-i}e_{t+i}=-e_t+X_t$`, r`$i=j-1$; wyraz $i=0$ wydzielony; reszta to dokładnie $X_t$`],
          [r`$\Rightarrow X_t=\phi X_{t-1}+e_t$ ✓`, r`spełnia równanie; $\sum|\phi|^{-j}\lt\infty$ ⇒ stacjonarny`]
        ]) +
        r`<p>Ale zależy od <b>przyszłych</b> innowacji — nieprzyczynowy i bezużyteczny do prognoz.</p>
        <p><b>Uwaga 2.3:</b> w MA(q) warunek „pierwiastki poza kołem” daje <b>odwracalność</b> (szoki z obserwacji); w AR(p) analogiczny warunek daje <b>przyczynowość</b> (obserwacje z szoków).</p>` },
      { t: 'quiz', q: r`$\Phi(z)=1-1.5z+0.5z^2$. Przyczynowy?`, o: ['Nie — pierwiastek z = 1', 'Tak', 'Tak — bo |φ₂|<1', 'Nie — oba w kole'], a: 0,
        why: r`$\Phi(1)=0$; pierwiastki 1 i 2. To „zintegrowany AR(1)”: $\nabla X_t=0.5\nabla X_{t-1}+e_t$ — wymaga różnicowania.` }
    ] },
    /* ---------------- L3 ---------------- */
    { id: 'l3', title: 'AR(1) od A do Z', steps: [
      { t: 'proof', title: 'Przyczynowość i reprezentacja MA(∞)',
        statement: r`$X_t=\phi X_{t-1}+e_t$ przyczynowy $\iff|\phi|\lt1$; wtedy $X_t=\sum_{j\ge0}\phi^je_{t-j}$.`,
        steps: [
          [r`$\Phi(z)=1-\phi z$; dla $\phi\ne0$: $z_0=1/\phi$; $|z_0|>1\iff|\phi|\lt1$.`, r`$\phi=0$: biały szum — przyczynowy.`],
          [r`$X_t=e_t+\phi X_{t-1}=e_t+\phi(e_{t-1}+\phi X_{t-2})=e_t+\phi e_{t-1}+\phi^2X_{t-2}$.`, r`Wstawiamy równanie dla $X_{t-1}$.`],
          [r`Po $k$ krokach: $X_t=\sum_{j=0}^{k-1}\phi^je_{t-j}+\phi^kX_{t-k}$.`, r`Indukcja.`],
          [r`$E\big[(\phi^kX_{t-k})^2\big]=\phi^{2k}\gamma(0)\to0$.`, r`Dla stacjonarnego $X$ wariancja stała; $|\phi|\lt1$ ⇒ $\phi^{2k}\to0$. Reszta znika w $L^2$.`],
          [r`$X_t=\sum_{j\ge0}\phi^je_{t-j}$, $\psi_j=\phi^j$, $\sum|\phi|^j=\frac1{1-|\phi|}\lt\infty$.`, r`Albo: $\frac1{1-\phi z}=\sum\phi^jz^j$ (szereg geometryczny).`]
        ] },
      { t: 'proof', title: 'Wariancja, autokowariancja, ACF AR(1)',
        statement: r`$\gamma(0)=\frac{\sigma^2}{1-\phi^2}$, $\gamma(h)=\frac{\sigma^2\phi^{|h|}}{1-\phi^2}$, $\rho(h)=\phi^{|h|}$.`,
        steps: [
          [r`$\gamma(0)=\mathrm{Var}\Big(\sum_j\phi^je_{t-j}\Big)=\sum_j(\phi^j)^2\sigma^2$.`, r`K8: szoki nieskorelowane — wariancja sumy = suma (współczynnik²·σ²).`],
          [r`$=\sigma^2\sum_j(\phi^2)^j=\frac{\sigma^2}{1-\phi^2}$.`, r`Szereg geometryczny $q=\phi^2\lt1$.`],
          [r`Dla $h\ge1$: $\mathrm{Cov}(X_t,X_{t-h})=\mathrm{Cov}(\phi X_{t-1}+e_t,\ X_{t-h})$.`, r`Wstawiamy równanie za $X_t$. (Dla wycentrowanego procesu to $E[X_tX_{t-h}]$ — „mnożymy przez $X_{t-h}$ i bierzemy $E$”.)`],
          [r`$=\phi\,\mathrm{Cov}(X_{t-1},X_{t-h})+\mathrm{Cov}(e_t,X_{t-h})$.`, r`K4 + K5.`],
          [r`$=\phi\gamma(h-1)+0$.`, r`$(t-h)-(t-1)=-(h-1)$ ⇒ $\gamma(h-1)$. Drugi wyraz 0 <b>z przyczynowości</b> (lekcja 2): $X_{t-h}$ zbudowane z szoków sprzed $t$.`],
          [r`$\gamma(h)=\phi\gamma(h-1)=\phi^2\gamma(h-2)=\dots=\phi^h\gamma(0)$.`, r`Rekurencja $h$ razy.`],
          [r`$\gamma(h)=\frac{\sigma^2\phi^{|h|}}{1-\phi^2}$, $\rho(h)=\frac{\gamma(h)}{\gamma(0)}=\phi^{|h|}$.`, r`Symetria daje $|h|$.`]
        ],
        end: r`$0\lt\phi\lt1$: ACF dodatnia, geometrycznie maleje. $-1\lt\phi\lt0$: zmienia znak co krok, moduł maleje. $\phi=0$: biały szum. <b>ACF AR nie urywa się — gaśnie.</b>` },
      { t: 'viz', title: 'Laboratorium AR(1)', viz: 'ar1',
        read: r`<p><b>Górny:</b> realizacja startująca z $X_0=0$. <b>Lewy dolny:</b> teoretyczna ACF $\phi^h$ (słupki) i próbkowa (kropki). <b>Prawy dolny:</b> pierwiastek $\Phi$: $z=1/\phi$.</p>
        <ul><li><b>φ bliskie 1 (np. 0.95):</b> realizacja „płynie” długimi falami — wartości długo pamiętają przeszłość; ACF maleje bardzo powoli ($0.95^{10}\approx0.6$). Pierwiastek blisko okręgu.</li>
        <li><b>φ ujemne:</b> realizacja zygzakuje (każdy krok „odbija” w przeciwną stronę), ACF zmienia znak.</li>
        <li><b>φ=1:</b> pierwiastek <b>na</b> okręgu — błądzenie losowe, wariancja rośnie liniowo, teoretyczna ACF nie istnieje.</li>
        <li><b>|φ|>1:</b> pierwiastek <b>w środku</b> koła — wartości eksplodują wykładniczo (każdy krok mnoży poprzednią wartość przez liczbę >1).</li></ul>
        <p>Związek: im bliżej okręgu pierwiastek $1/\phi$, tym wolniej gasną $\psi_j=\phi^j$ i ACF.</p>` },
      { t: 'num', q: r`AR(1), $\phi=-0.5$, $\sigma^2=3$. $\gamma(0)$?`, a: 4, tol: 0.001, why: r`$3/0.75$.` },
      { t: 'num', q: r`AR(1), $\phi=0.8$. $\rho(3)$?`, a: 0.512, tol: 0.001, why: r`$0.8^3$.` }
    ] },
    /* ---------------- L4 ---------------- */
    { id: 'l4', title: 'AR(2): trójkąt i oscylacje', steps: [
      { t: 'text', title: 'Warunki przyczynowości AR(2)', html: r`<p>$X_t=\phi_1X_{t-1}+\phi_2X_{t-2}+e_t$, $\Phi(z)=1-\phi_1z-\phi_2z^2$. Pierwiastki poza kołem jednostkowym $\iff$</p>
        $$\phi_1+\phi_2\lt1,\qquad\phi_2-\phi_1\lt1,\qquad|\phi_2|\lt1\qquad\big(\text{równoważnie: }-1\lt\phi_2\lt1,\ \phi_2-1\lt\phi_1\lt1-\phi_2\big).$$
        <p>Wnętrze <b>trójkąta przyczynowości</b> o wierzchołkach $(-2,-1)$, $(2,-1)$, $(0,1)$.</p>` +
        INT(r`<b>Skąd te nierówności.</b> Niech $\lambda=1/z$ — odwrotności pierwiastków $\Phi$. Wtedy $\Phi(1/\lambda)=0\iff\lambda^2-\phi_1\lambda-\phi_2=0$ (pomnóż przez $\lambda^2$). Warunek $|z|>1\iff|\lambda|\lt1$. Z Viète’a $\lambda_1\lambda_2=-\phi_2$.
        <ul><li><b>Pierwiastki rzeczywiste:</b> parabola $g(\lambda)=\lambda^2-\phi_1\lambda-\phi_2$ (ramiona w górę) ma oba zera w $(-1,1)$ ⇔ $g(1)>0$, $g(-1)>0$ i wierzchołek w $(-1,1)$. $g(1)=1-\phi_1-\phi_2>0$ i $g(-1)=1+\phi_1-\phi_2>0$ — dwa pierwsze warunki.</li>
        <li><b>Zespolone:</b> $|\lambda_1|^2=\lambda_1\bar\lambda_1=\lambda_1\lambda_2=-\phi_2\lt1$ — trzeci warunek.</li></ul>`) },
      { t: 'proof', title: 'ACF procesu AR(2)',
        statement: r`$\rho(h)=\phi_1\rho(h-1)+\phi_2\rho(h-2)$ ($h\ge2$), $\rho(1)=\frac{\phi_1}{1-\phi_2}$; postać zależy od $\Delta=\phi_1^2+4\phi_2$.`,
        steps: [
          [r`Dla $h\ge1$: $\gamma(h)=\mathrm{Cov}(\phi_1X_{t-1}+\phi_2X_{t-2}+e_t,\ X_{t-h})=\phi_1\gamma(h-1)+\phi_2\gamma(h-2)+0$.`, r`Jak w AR(1): K4, K5, zamiana na $\gamma$ ($(t-h)-(t-1)=-(h-1)$, $(t-h)-(t-2)=-(h-2)$), $\mathrm{Cov}(e_t,X_{t-h})=0$ z przyczynowości.`],
          [r`Dzieląc przez $\gamma(0)$: $\rho(h)=\phi_1\rho(h-1)+\phi_2\rho(h-2)$.`, null],
          [r`$h=1$: $\rho(1)=\phi_1\rho(0)+\phi_2\rho(-1)=\phi_1+\phi_2\rho(1)\Rightarrow\rho(1)=\frac{\phi_1}{1-\phi_2}$.`, r`$\rho(0)=1$, $\rho(-1)=\rho(1)$ (symetria).`],
          [r`Szukamy $\rho(h)=\lambda^h$: $\lambda^h=\phi_1\lambda^{h-1}+\phi_2\lambda^{h-2}\iff\lambda^2-\phi_1\lambda-\phi_2=0$.`, r`Standardowa metoda dla liniowych równań różnicowych (jak dla Fibonacciego); dzielimy przez $\lambda^{h-2}$. Te same $\lambda$ co odwrotności pierwiastków $\Phi$!`],
          [r`$\Delta>0$: $\rho(h)=C_1\lambda_1^h+C_2\lambda_2^h$.`, r`Dwa różne rzeczywiste rozwiązania; kombinacja liniowa też jest rozwiązaniem (równanie liniowe). $C_1,C_2$ z $\rho(0)=1$, $\rho(1)=\frac{\phi_1}{1-\phi_2}$.`],
          [r`$\Delta=0$: $\rho(h)=(C_1+C_2h)\lambda^h$.`, r`Pierwiastek podwójny — drugie rozwiązanie $h\lambda^h$.`],
          [r`$\Delta\lt0$: $\lambda_{1,2}=re^{\pm i\omega}$, $r=\sqrt{-\phi_2}$.`, r`Sprzężone; $r^2=\lambda_1\lambda_2=-\phi_2$; $\lambda_1+\lambda_2=2r\cos\omega=\phi_1$.`],
          [r`$\rho(h)=r^h\big(A\cos(h\omega)+B\sin(h\omega)\big)$.`, r`$\lambda^h=r^he^{ih\omega}$ (${G('postać wykładnicza', 'Postać wykładnicza')}); rzeczywista kombinacja $C\lambda_1^h+\bar C\lambda_2^h$ daje cos i sin.`]
        ],
        end: r`$\Delta\lt0$: <b>tłumione oscylacje</b> — sygnał cyklicznego charakteru zależności. <b>Uwaga 3.1:</b> ACF AR(2) nie jest obcięta po 2 opóźnieniach; gaśnie stopniowo.` },
      { t: 'viz', title: 'Potęgi zespolone — skąd oscylacje', viz: 'complexPowers',
        read: r`<p>To dokładnie mechanizm z dowodu: $\rho(h)$ to kombinacja $\lambda_1^h$ i $\lambda_2^h$. Dla zespolonego $\lambda=re^{i\omega}$ potęgi kręcą się (kąt rośnie o $\omega$ co krok) i kurczą ($r\lt1$). Rzut na oś rzeczywistą to tłumiony cosinus — kształt ACF.</p>
        <p>Dla AR(2): $r=\sqrt{-\phi_2}$, więc <b>$\phi_2$ decyduje o tempie tłumienia</b>, a $\cos\omega=\frac{\phi_1}{2r}$ — <b>$\phi_1$ (razem z $\phi_2$) o okresie</b> oscylacji.</p>` },
      { t: 'viz', title: 'Trójkąt przyczynowości', viz: 'ar2Triangle',
        read: r`<p><b>Lewy górny:</b> płaszczyzna parametrów. Turkusowy trójkąt = obszar przyczynowości; fioletowa parabola $\phi_1^2+4\phi_2=0$ dzieli go na część z pierwiastkami rzeczywistymi (nad) i zespolonymi (pod). Żółta kropka — Twoje parametry (klikaj/przeciągaj).</p>
        <p><b>Prawy górny:</b> teoretyczna ACF. <b>Lewy dolny:</b> realizacja. <b>Prawy dolny:</b> pierwiastki $\Phi$.</p>
        <ul><li><b>Nad parabolą, $\phi_1>0$:</b> ACF dodatnia, gaśnie wykładniczo (jak AR(1)).</li>
        <li><b>Nad parabolą, $\phi_1\lt0$:</b> zmienia znak.</li>
        <li><b>Pod parabolą:</b> ACF faluje — realizacja ma widoczne „pseudo-cykle”. Im niżej (bliżej $\phi_2=-1$), tym słabsze tłumienie — pierwiastki bliżej okręgu, fale dłużej żyją.</li>
        <li><b>Przy krawędzi trójkąta:</b> pierwiastek zbliża się do okręgu, ACF gaśnie bardzo wolno. <b>Poza trójkątem:</b> pierwiastek w kole, realizacja eksploduje.</li></ul>` },
      { t: 'num', q: r`AR(2): $\phi_1=0.5$, $\phi_2=0.3$. $\rho(1)$?`, a: 0.7143, tol: 0.002, why: r`$0.5/0.7$.` },
      { t: 'num', q: r`Ten sam: $\rho(2)$?`, a: 0.6571, tol: 0.002, why: r`$0.5\cdot0.714+0.3$.` },
      { t: 'quiz', q: r`Który punkt: przyczynowy z oscylującą ACF?`, o: ['(1.0, −0.6)', '(0.5, 0.3)', '(1.2, 0.5)', '(0.3, −1.2)'], a: 0, why: r`$\Delta=1-2.4\lt0$ i w trójkącie.` }
    ] },
    /* ---------------- L5 ---------------- */
    { id: 'l5', title: 'Równania Yule’a–Walkera', steps: [
      { t: 'proof', title: 'Wyprowadzenie',
        statement: r`Przyczynowy, wycentrowany AR(p): $\rho(k)=\sum_{j=1}^p\phi_j\rho(k-j)$ ($k\ge1$); $\ \gamma(0)=\sum_{j=1}^p\phi_j\gamma(j)+\sigma^2$.`,
        steps: [
          [r`$k\ge1$: $\ E[X_tX_{t-k}]=\sum_{j=1}^p\phi_jE[X_{t-j}X_{t-k}]+E[e_tX_{t-k}]$.`, r`Mnożymy równanie przez $X_{t-k}$ i bierzemy $E$ (liniowość). Proces wycentrowany, więc $E[\cdot\,\cdot]=\mathrm{Cov}$.`],
          [r`$\gamma(k)=\sum_j\phi_j\gamma(k-j)+0$.`, r`$E[X_{t-j}X_{t-k}]=\gamma((t-k)-(t-j))=\gamma(j-k)=\gamma(k-j)$; $E[e_tX_{t-k}]=0$ z przyczynowości.`],
          [r`$\rho(k)=\sum_j\phi_j\rho(k-j)$.`, r`Dzielenie przez $\gamma(0)$.`],
          [r`$k=1..p$: $\begin{cases}\rho(1)=\phi_1+\phi_2\rho(1)+\dots+\phi_p\rho(p-1)\\\rho(2)=\phi_1\rho(1)+\phi_2+\dots+\phi_p\rho(p-2)\\\ \vdots\\\rho(p)=\phi_1\rho(p-1)+\dots+\phi_p\end{cases}$`, r`W wierszu $k$ współczynnik przy $\phi_j$ to $\rho(k-j)$; dla $j=k$ to $\rho(0)=1$; ujemne argumenty zamieniamy symetrią.`],
          [r`$R_p\boldsymbol\phi=\boldsymbol\rho_p$, $\ R_p=[\rho(i-j)]_{i,j=1}^p$ (jedynki na przekątnej), $\boldsymbol\rho_p=(\rho(1),\dots,\rho(p))^T$.`, null],
          [r`Wariancja: mnożymy przez $X_t$: $\gamma(0)=\sum_j\phi_j\gamma(j)+E[e_tX_t]$.`, null],
          [r`$E[e_tX_t]=E\big[e_t(\sum_j\phi_jX_{t-j}+e_t)\big]=\sum_j\phi_jE[e_tX_{t-j}]+E[e_t^2]=0+\sigma^2$.`, r`Wstawiamy równanie za $X_t$; przeszłość nieskorelowana z $e_t$.`],
          [r`$\gamma(0)=\sum_j\phi_j\gamma(j)+\sigma^2$.`, null]
        ],
        end: r`<b>Estymator Yule’a–Walkera:</b> $\hat{\boldsymbol\phi}=\hat R_p^{-1}\hat{\boldsymbol\rho}_p$ (próbkowe $\hat\rho$ zamiast teoretycznych); $\hat\sigma^2=\hat\gamma(0)(1-\sum\hat\phi_j\hat\rho(j))$. Odwracalność $\hat R_p$ zapewnia m.in. dzielnik $n$ w $\hat\gamma$ (Kraina 3).` },
      { t: 'calc', title: 'Przykład: YW dla AR(2)', statement: r`$\hat\rho(1)=0.6$, $\hat\rho(2)=0.5$, $\hat\gamma(0)=2$.`,
        steps: [
          [r`$\begin{cases}0.6=\phi_1+0.6\phi_2\\0.5=0.6\phi_1+\phi_2\end{cases}$`, r`$R_2\phi=\rho_2$.`],
          [r`$\phi_1=0.6-0.6\phi_2$; $0.5=0.36-0.36\phi_2+\phi_2\Rightarrow0.64\phi_2=0.14\Rightarrow\hat\phi_2=0.21875$.`, null],
          [r`$\hat\phi_1=0.6-0.13125=0.46875$.`, null],
          [r`$\hat\sigma^2=2(1-0.46875\cdot0.6-0.21875\cdot0.5)=2(1-0.28125-0.109375)=1.21875$.`, null]
        ] },
      { t: 'viz', title: 'YW na żywych danych', viz: 'yuleWalker',
        read: r`<p><b>Lewy:</b> próbkowa i teoretyczna ACF. <b>Prawy:</b> przestrzeń $(\phi_1,\phi_2)$ z trójkątem; turkusowa kropka — prawdziwe parametry, żółta — oszacowanie z jednej próby; fioletowa chmura — oszacowania z 300 powtórzeń.</p>
        <p><b>Co widać:</b> chmura jest wycentrowana wokół prawdy (estymator zgodny) i kurczy się jak $1/\sqrt n$. Chmura jest <b>eliptyczna i pochylona</b> — oszacowania $\hat\phi_1$ i $\hat\phi_2$ są ujemnie skorelowane: gdy próba „zawyży” jeden, zwykle zaniży drugi (oba tłumaczą tę samą korelację). Oszacowania prawie zawsze lądują w trójkącie — YW z dzielnikiem $n$ daje zawsze model przyczynowy.</p>` },
      { t: 'num', q: r`AR(1) z YW: $\hat\rho(1)=0.7$, $\hat\gamma(0)=5$. $\hat\sigma^2$?`, a: 2.55, tol: 0.01, why: r`$5(1-0.49)$.` }
    ] }
  ]
});

Gloss('Proces AR(p)', r`Stacjonarne rozwiązanie $X_t=c+\sum\phi_iX_{t-i}+e_t$.`, 'w5/l1/0');
Gloss('Wielomian charakterystyczny Φ', r`$\Phi(z)=1-\phi_1z-\dots-\phi_pz^p$.`, 'w5/l1/2');
Gloss('Średnia procesu AR', r`$\mu=c/(1-\sum\phi_i)$.`, 'w5/l1/1');
Gloss('Przyczynowość (kauzalność)', r`$X_t=\sum_{j\ge0}\psi_je_{t-j}$, $\sum|\psi_j|\lt\infty$; ⇒ $\mathrm{Cov}(e_t,X_{t-k})=0$ dla $k\ge1$. Dla AR ⇔ pierwiastki $\Phi$ poza kołem.`, 'w5/l2/0');
Gloss('Rozwiązanie nieprzyczynowe', r`Np. $X_t=-\sum_{j\ge1}\phi^{-j}e_{t+j}$ dla $|\phi|>1$ — zależy od przyszłości.`, 'w5/l2/2');
Gloss('Pierwiastek jednostkowy', r`Pierwiastek $\Phi$ na $|z|=1$ — niestacjonarność typu błądzenia.`, 'w5/l2/3');
Gloss('Proces AR(1)', r`$\psi_j=\phi^j$, $\gamma(0)=\frac{\sigma^2}{1-\phi^2}$, $\rho(h)=\phi^{|h|}$.`, 'w5/l3/0');
Gloss('Trójkąt przyczynowości AR(2)', r`$\phi_1+\phi_2\lt1$, $\phi_2-\phi_1\lt1$, $|\phi_2|\lt1$.`, 'w5/l4/0');
Gloss('Tłumione oscylacje', r`$\rho(h)=r^h(A\cos h\omega+B\sin h\omega)$; AR(2) z $\phi_1^2+4\phi_2\lt0$, $r=\sqrt{-\phi_2}$.`, 'w5/l4/1');
Gloss('Równania Yule’a–Walkera', r`$R_p\phi=\rho_p$; $\gamma(0)=\sum\phi_j\gamma(j)+\sigma^2$.`, 'w5/l5/0');
Gloss('Estymator Yule’a–Walkera', r`$\hat\phi=\hat R_p^{-1}\hat\rho_p$.`, 'w5/l5/0');
