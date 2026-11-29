'use strict';
/* =========================================================
   KRAINA 6 — Wykład 6: PACF i ARMA(p,q)
   ========================================================= */
World({
  id: 'w6', num: 6, icon: '👑', title: 'Zamek ARMA', sub: 'Wykład 6: predyktor liniowy, PACF (teoria i praktyka), ARMA(p,q), ARMA(1,1), reakcja na impuls',
  lessons: [
    /* ---------------- L1 ---------------- */
    { id: 'l1', title: 'Najlepszy predyktor liniowy', steps: [
      { t: 'text', title: 'Motywacja', html: r`
        <p>AR(1) $X_t=0.8X_{t-1}+e_t$ ma $\rho(h)=0.8^{|h|}$, więc $\rho(2)=0.64$, choć w równaniu nie ma $X_{t-2}$. $X_{t-2}$ pomaga opisać $X_t$, bo jest skorelowane z obserwacją pośrednią:</p>
        $$X_{t-2}\longrightarrow X_{t-1}\longrightarrow X_t.$$
        <p>(Schemat to przekazywanie zależności liniowej w modelu, nie przyczynowość eksperymentalna.)</p>
        <p><b>Pytanie:</b> jeśli znamy $X_{t-1}$, czy $X_{t-2}$ wnosi coś <b>dodatkowego</b> o $X_t$? ACF mierzy korelację dwóch obserwacji. <b>PACF</b> mierzy ich korelację po usunięciu z obu liniowego wpływu obserwacji pośrednich.</p>
        <p><b>Założenia:</b> rzeczywisty, wycentrowany, słabo stacjonarny proces, $\gamma(0)>0$; w żadnym skończonym ciągu $(X_t,\dots,X_{t-k})$ żadnej obserwacji nie da się dokładnie odtworzyć jako kombinacji liniowej pozostałych. Wtedy współczynniki regresji są jednoznaczne, a wariancje reszt dodatnie.</p>` },
      { t: 'proof', title: 'Definicja 2.1 i równania normalne',
        statement: r`$\hat Y=\sum_{j=1}^ma^*_jZ_j$ minimalizuje $Q(a)=E\big(Y-\sum a_jZ_j\big)^2$ (zmienne wycentrowane, $L^2$). Reszta $U=Y-\hat Y$. Wtedy $\sum_ja^*_j\mathrm{Cov}(Z_j,Z_i)=\mathrm{Cov}(Y,Z_i)$, równoważnie $\mathrm{Cov}(U,Z_i)=0$.`,
        steps: [
          [r`$\frac{\partial Q}{\partial a_i}=E\Big[2\Big(Y-\sum_ja_jZ_j\Big)\cdot(-Z_i)\Big]=-2E\Big[Z_i\Big(Y-\sum_ja_jZ_j\Big)\Big]$.`, r`Pochodna kwadratu: $2\cdot(\ldots)\cdot$ (pochodna środka); środek zależy od $a_i$ przez $-a_iZ_i$. Różniczkujemy pod $E$ (funkcja kwadratowa).`],
          [r`$=0\iff E[Z_iY]=\sum_ja_jE[Z_iZ_j]$.`, r`Liniowość $E$.`],
          [r`$\sum_ja^*_j\mathrm{Cov}(Z_j,Z_i)=\mathrm{Cov}(Y,Z_i)$, $i=1..m$ — <b>równania normalne</b>.`, r`Wycentrowane: $E[\cdot\,\cdot]=\mathrm{Cov}$.`],
          [r`Równoważnie: $\mathrm{Cov}\big(Y-\sum a^*_jZ_j,\ Z_i\big)=\mathrm{Cov}(U,Z_i)=0$.`, r`Przenosimy na jedną stronę (K5). Reszta nieskorelowana z każdą zmienną objaśniającą.`],
          [r`Macierz kowariancji $Z$ dodatnio określona ⇒ $Q$ ściśle wypukła ⇒ jedno minimum.`, r`Hesjan $Q$ to $2\,\mathrm{Cov}(Z)$.`],
          [r`$m=1$: $a^*_1\mathrm{Var}(Z_1)=\mathrm{Cov}(Y,Z_1)\Rightarrow\hat Y=\frac{\mathrm{Cov}(Y,Z_1)}{\mathrm{Var}(Z_1)}Z_1$.`, r`Użyjemy tego, przybliżając $X_t$ i $X_{t-2}$ przez $X_{t-1}$.`]
        ],
        end: r`„Najlepsze” odnosi się do kryterium: najmniejszy oczekiwany kwadrat błędu spośród kombinacji liniowych.` },
      { t: 'quiz', q: r`$\mathrm{Var}Z=4$, $\mathrm{Cov}(Y,Z)=2$. Najlepsze przybliżenie liniowe:`, o: [r`$0.5Z$`, r`$2Z$`, r`$4Z$`, r`$0.25Z$`], a: 0, why: r`$2/4$.` }
    ] },
    /* ---------------- L2 ---------------- */
    { id: 'l2', title: 'PACF dla opóźnienia 2', steps: [
      { t: 'proof', title: 'Usunięcie wpływu obserwacji pośredniej',
        statement: r`Najlepsze liniowe przybliżenia: $\hat X_t=\rho(1)X_{t-1}$ i $\hat X_{t-2}=\rho(1)X_{t-1}$. Reszty $U_t=X_t-\rho(1)X_{t-1}$, $V_t=X_{t-2}-\rho(1)X_{t-1}$ są nieskorelowane z $X_{t-1}$. $\alpha(2):=\mathrm{Corr}(U_t,V_t)$.`,
        steps: [
          [r`$Q(a)=E[(X_t-aX_{t-1})^2]=E X_t^2-2aE[X_tX_{t-1}]+a^2E X_{t-1}^2=\gamma(0)-2a\gamma(1)+a^2\gamma(0)$.`, r`Wymnożenie kwadratu; liniowość $E$; wycentrowany: $E X_t^2=\gamma(0)$, $E[X_tX_{t-1}]=\gamma(1)$.`],
          [r`$Q'(a)=-2\gamma(1)+2a\gamma(0)=0\Rightarrow a=\frac{\gamma(1)}{\gamma(0)}=\rho(1)$; $Q''=2\gamma(0)>0$ ⇒ minimum.`, null],
          [r`Dla $X_{t-2}$: $b=\frac{\mathrm{Cov}(X_{t-2},X_{t-1})}{\mathrm{Var}X_{t-1}}=\frac{\gamma(1)}{\gamma(0)}=\rho(1)$.`, r`$X_{t-2}$ i $X_{t-1}$ dzieli 1 krok. Środek ma <b>tę samą</b> kowariancję z oboma końcami — stąd równe współczynniki (to nie znaczy, że $X_t=X_{t-2}$; i nie prognozujemy — tylko odejmujemy to, co wyjaśnia środek).`],
          [r`$\mathrm{Cov}(U_t,X_{t-1})=\mathrm{Cov}(X_t,X_{t-1})-\rho(1)\mathrm{Var}X_{t-1}=\gamma(1)-\frac{\gamma(1)}{\gamma(0)}\gamma(0)=0$; analogicznie dla $V_t$.`, r`K4, K5. Reszta „oczyszczona” z wpływu $X_{t-1}$.`]
        ] },
      { t: 'proof', title: 'Stwierdzenie 2.1: wzór na α(2)',
        statement: r`$\alpha(1)=\rho(1)$, $\ \alpha(2)=\dfrac{\rho(2)-\rho(1)^2}{1-\rho(1)^2}$.`,
        steps: [
          [r`$\alpha(1)=\mathrm{Corr}(X_t,X_{t-1})=\rho(1)$.`, r`Brak obserwacji pośrednich.`],
          [r`$r:=\rho(1)$. $\ \mathrm{Cov}(U_t,V_t)=\mathrm{Cov}(X_t-rX_{t-1},\ X_{t-2}-rX_{t-1})$.`, null],
          [r`$=\mathrm{Cov}(X_t,X_{t-2})-r\mathrm{Cov}(X_t,X_{t-1})-r\mathrm{Cov}(X_{t-1},X_{t-2})+r^2\mathrm{Var}X_{t-1}$.`, r`Dwuliniowość — 4 pary: $(X_t,X_{t-2})$ ze wsp. $1\cdot1$; $(X_t,X_{t-1})$: $1\cdot(-r)$; $(X_{t-1},X_{t-2})$: $(-r)\cdot1$; $(X_{t-1},X_{t-1})$: $(-r)(-r)$.`],
          [r`$=\gamma(2)-r\gamma(1)-r\gamma(1)+r^2\gamma(0)=\gamma(2)-2r\gamma(1)+r^2\gamma(0)$.`, r`Odstępy 2, 1, 1, 0.`],
          [r`$=\gamma(0)\rho(2)-2r\cdot r\gamma(0)+r^2\gamma(0)=\gamma(0)(\rho(2)-r^2)$.`, r`$\gamma(1)=r\gamma(0)$, $\gamma(2)=\rho(2)\gamma(0)$.`],
          [r`$\mathrm{Var}U_t=\mathrm{Var}X_t+r^2\mathrm{Var}X_{t-1}-2r\mathrm{Cov}(X_t,X_{t-1})=\gamma(0)+r^2\gamma(0)-2r^2\gamma(0)=\gamma(0)(1-r^2)$.`, r`K7 dla $X_t-rX_{t-1}$.`],
          [r`$\mathrm{Var}V_t=\gamma(0)(1-r^2)$ — identycznie.`, r`Ta sama struktura: oba końce mają tę samą wariancję i kowariancję ze środkiem.`],
          [r`$\sqrt{\mathrm{Var}U_t\mathrm{Var}V_t}=\gamma(0)(1-r^2)$.`, r`Dodatnie z założenia o braku dokładnej liniowej zależności.`],
          [r`$\alpha(2)=\frac{\gamma(0)(\rho(2)-r^2)}{\gamma(0)(1-r^2)}=\frac{\rho(2)-\rho(1)^2}{1-\rho(1)^2}$.`, null]
        ] },
      { t: 'calc', title: 'Przykłady 2.1 i 2.2', statement: r`AR(1) z $\phi=0.8$; MA(1) $X_t=e_t+0.5e_{t-1}$.`,
        steps: [
          [r`AR(1): $\alpha(2)=\frac{0.64-0.8^2}{1-0.8^2}=0$.`, r`$\rho(2)=0.64$ w pełni wyjaśnione przez $X_{t-1}$ — nie trzeba drugiego opóźnienia.`],
          [r`MA(1): $\rho(1)=0.4$, $\rho(2)=0$; $\alpha(2)=\frac{0-0.16}{0.84}=-\frac4{21}\approx-0.1905$.`, r`Brak korelacji dwóch obserwacji nie oznacza braku korelacji reszt po usunięciu wspólnego składnika: $X_{t-1}=e_{t-1}+0.5e_{t-2}$ zawiera $e_{t-1}$ (wspólny z $X_t$) i $e_{t-2}$ (wspólny z $X_{t-2}$). Odjęcie go od obu końców sztucznie je wiąże.`]
        ] },
      { t: 'viz', title: 'Zobacz reszty', viz: 'pacfResid',
        read: r`<p><b>Lewy:</b> chmura $(X_{t-2},X_t)$ — jej korelacja to $\hat\rho(2)$. <b>Prawy:</b> chmura reszt $(V_t,U_t)$ po odjęciu $\hat\rho(1)X_{t-1}$ od obu końców — jej korelacja to $\hat\alpha(2)$.</p>
        <p><b>AR(1):</b> lewa chmura wyraźnie ukośna (0.64), prawa okrągła (≈0) — cała zależność szła przez środek. <b>MA(1):</b> odwrotnie — lewa okrągła (0), prawa lekko ukośna w dół (≈−0.19).</p>
        <p>To dokładnie definicja PACF w formie obrazka.</p>` },
      { t: 'num', q: r`$\rho(1)=0.5$, $\rho(2)=0.4$. $\alpha(2)$?`, a: 0.2, tol: 0.001, why: r`$0.15/0.75$.` }
    ] },
    /* ---------------- L3 ---------------- */
    { id: 'l3', title: 'PACF ogólnie; urywanie dla AR(p)', steps: [
      { t: 'text', title: 'Definicja ogólna', html:
        r`<p>$P_{k-1}Y$ — najlepszy predyktor liniowy $Y$ na podstawie obserwacji pośrednich $X_{t-1},\dots,X_{t-k+1}$ (indeks $k-1$ = liczba użytych obserwacji; współczynniki osobno dla każdej $Y$). $P_0Y=0$.</p>` +
        DEF('2.2 PACF', r`$\alpha(k)=\mathrm{Corr}\big(X_t-P_{k-1}X_t,\ X_{t-k}-P_{k-1}X_{t-k}\big)$, $k\ge1$.`) +
        r`<p><b>Równoważnie:</b> rozwiąż $\min_{a}E\big(X_t-\sum_{j=1}^ka_jX_{t-j}\big)^2$; rozwiązanie $(\phi_{k1},\dots,\phi_{kk})$ spełnia układ normalny</p>
        $$R_k\begin{pmatrix}\phi_{k1}\\\vdots\\\phi_{kk}\end{pmatrix}=\begin{pmatrix}\rho(1)\\\vdots\\\rho(k)\end{pmatrix},\qquad R_k=[\rho(i-j)]_{i,j=1}^k.$$
        <p>(Równania normalne z lekcji 1 z $Y=X_t$, $Z_j=X_{t-j}$: $\mathrm{Cov}(X_{t-j},X_{t-i})=\gamma(i-j)$, $\mathrm{Cov}(X_t,X_{t-i})=\gamma(i)$; dzielimy przez $\gamma(0)$. To układ Yule’a–Walkera rzędu $k$.)</p>` +
        THM('Stwierdzenie 2.2', r`$\alpha(k)=\phi_{kk}$ — PACF to <b>ostatni współczynnik</b> regresji na $k$ opóźnieniach.`) +
        r`<p><b>Uzasadnienie:</b> po usunięciu wpływu $k-1$ zmiennych pośrednich współczynnik przy ostatniej zmiennej to $\frac{\mathrm{Cov}(U,V)}{\mathrm{Var}V}$, gdzie $U=X_t-P_{k-1}X_t$, $V=X_{t-k}-P_{k-1}X_{t-k}$. Ze stacjonarności i symetrii kowariancji regresje obu końców na zmienne pośrednie mają tę samą minimalną wariancję błędu: $\mathrm{Var}U=\mathrm{Var}V$. Więc $\frac{\mathrm{Cov}(U,V)}{\mathrm{Var}V}=\frac{\mathrm{Cov}(U,V)}{\sqrt{\mathrm{Var}U\mathrm{Var}V}}=\mathrm{Corr}(U,V)$.</p>
        <p>Pierwszy indeks w $\phi_{kj}$ — liczba opóźnień, drugi — który współczynnik. Współczynniki dla różnych $k$ mogą się zmieniać; PACF bierze z każdej regresji <b>ostatni</b>. W praktyce liczy się je rekurencyjnie ${G('algorytmem Durbina–Levinsona', 'Algorytm Durbina–Levinsona')}.</p>` },
      { t: 'proof', title: 'Tw. 2.1: PACF AR(p) urywa się po p',
        statement: r`Przyczynowy AR(p), $\sigma^2>0$, $\phi_p\ne0$: $\alpha(p)=\phi_p\ne0$, $\alpha(k)=0$ dla $k>p$.`,
        steps: [
          [r`$k\ge p$; wektor $(\phi_1,\dots,\phi_p,0,\dots,0)$ długości $k$. Błąd: $X_t-\sum_{j=1}^p\phi_jX_{t-j}=e_t$.`, r`Równanie AR(p).`],
          [r`$\mathrm{Cov}(e_t,X_{t-j})=0$ dla $j=1..k$.`, r`Przyczynowość: przeszłe obserwacje zawierają tylko szoki sprzed $t$.`],
          [r`Reszta nieskorelowana z wszystkimi regresorami ⇒ wektor spełnia równania normalne.`, r`Równania normalne ⇔ $\mathrm{Cov}(U,Z_i)=0$ (lekcja 1).`],
          [r`Rozwiązanie jednoznaczne ⇒ to jest $(\phi_{k1},\dots,\phi_{kk})$.`, r`$R_k$ dodatnio określona (założenie o braku dokładnej liniowej zależności).`],
          [r`Ostatni współczynnik: $\phi_{pp}=\phi_p$; dla $k>p$: $\phi_{kk}=0$.`, null]
        ],
        end: r`<b>Lustro:</b> ACF urywa się dla MA(q), PACF — dla AR(p).` },
      { t: 'text', title: 'Tablica identyfikacji', html: r`<table class="t"><tr><th>Model</th><th>ACF</th><th>PACF</th></tr>
        <tr><td>Biały szum</td><td>0 dla $h\ge1$</td><td>0 dla $h\ge1$</td></tr>
        <tr><td><b>AR(p)</b></td><td>gaśnie (geometrycznie / falami)</td><td><b>urywa się po p</b></td></tr>
        <tr><td><b>MA(q)</b></td><td><b>urywa się po q</b></td><td>gaśnie</td></tr>
        <tr><td>ARMA(p,q)</td><td>gaśnie (od $h>q$ jak AR)</td><td>gaśnie</td></tr></table>
        <p><b>Dlaczego PACF MA gaśnie?</b> Odwracalny MA to AR(∞) ($e_t=\sum\pi_jX_{t-j}$) — nieskończenie wiele niezerowych „współczynników AR”, więc żaden $\phi_{kk}$ nie musi być zerem.</p>` },
      { t: 'text', title: 'Jak sprawdzić urywanie PACF w praktyce', html:
        HOW(r`<ol><li>Narysuj próbkową PACF $\hat\alpha(h)$ z pasmem $\pm1.96/\sqrt n$.</li>
        <li><b>Dlaczego to pasmo:</b> dla AR(p) przy $h>p$ próbkowe $\hat\alpha(h)$ mają w przybliżeniu rozkład $N(0,\frac1n)$ (wynik Quenouille’a) — <b>stałe</b> pasmo, bez poprawki Bartletta.</li>
        <li>Znajdź ostatni słupek wyraźnie poza pasmem, za którym (prawie) wszystko jest w paśmie → kandydat $\hat p$.</li>
        <li>Sprawdź kształt ACF: dla AR powinna <b>gasnąć</b>, nie urywać się.</li>
        <li>Dopasuj AR($\hat p$) (np. Yule–Walker), sprawdź reszty (ACF reszt, Ljung–Box).</li></ol>`) +
        WARN(r`Jeśli <b>obie</b> funkcje gasną stopniowo — to ARMA; wtedy żadna nie daje rzędu bezpośrednio, a porównuje się kilka małych modeli (np. ARMA(1,1), (2,1), (1,2)).`) },
      { t: 'viz', title: 'Odczytaj rząd AR z PACF', viz: 'cutoff', opts: { kind: 'ar2', mode: 'pacf' },
        read: r`<p>Próbkowa PACF z pasmem $\pm1.96/\sqrt n$ (stałym) i tabelą decyzji. Dla <b>AR(2)</b>: słupki przy $h=1,2$ poza pasmem, dalej w paśmie → $\hat p=2$. Przełącz na <b>ACF</b> — tam ten sam proces gaśnie stopniowo. Wybierz <b>MA(1)</b> i PACF: słupki maleją co do modułu i zmieniają znak — gaśnięcie, nie urywanie. <b>ARMA(1,1)</b>: obie gasną.</p>` },
      { t: 'viz', title: 'Porównaj ACF i PACF', viz: 'pacf',
        read: r`<p>Cztery panele: teoretyczna ACF i PACF (górne) oraz próbkowe z $n=500$ (dolne).</p>
        <ul><li><b>AR(1):</b> ACF $0.7^h$ maleje geometrycznie; PACF: jeden słupek $\alpha(1)=0.7$, potem dokładnie 0.</li>
        <li><b>AR(2) osc.:</b> ACF faluje (pierwiastki zespolone), PACF: dwa słupki, potem 0.</li>
        <li><b>MA(1):</b> ACF: jeden słupek $\rho(1)=\frac{0.8}{1.64}\approx0.49$; PACF gaśnie naprzemiennie (bo $\theta>0$).</li>
        <li><b>ARMA(1,1):</b> ACF od $h=2$ maleje jak $\phi^{h-1}$, ale $\rho(1)\ne\phi$; PACF gaśnie.</li></ul>
        <p>Próbkowe wersje trzymają się teoretycznych w granicach pasma — dlatego „urwanie” w praktyce oznacza „wejście w pasmo”.</p>` },
      { t: 'quiz', q: r`ACF gaśnie powoli; PACF: istotne $h=1,2$, potem w paśmie. Model?`, o: ['AR(2)', 'MA(2)', 'ARMA(1,1)', 'biały szum'], a: 0, why: r`PACF urywa się po 2.` },
      { t: 'quiz', q: r`ACF: istotne tylko $h=1$; PACF gaśnie naprzemiennie. Model?`, o: ['MA(1)', 'AR(1)', 'AR(2)', 'ARMA(2,2)'], a: 0, why: r`ACF urywa się po 1.` }
    ] },
    /* ---------------- L4 ---------------- */
    { id: 'l4', title: 'Procesy ARMA(p,q)', steps: [
      { t: 'text', title: 'Definicja', html:
        r`<p>AR opisuje zależność od przeszłych wartości, MA — od bieżącego i przeszłych zakłóceń. ARMA łączy oba.</p>` +
        DEF('3.1 ARMA(p,q)', r`$X_t=c+\sum_{i=1}^p\phi_iX_{t-i}+e_t+\sum_{j=1}^q\theta_je_{t-j}$, $\{e_t\}\sim WN(0,\sigma^2)$, $\sigma^2>0$. Słabo stacjonarne rozwiązanie = proces ARMA. Dla rzeczywistego rzędu $(p,q)$: niezerowe ostatnie współczynniki oraz <b>brak wspólnych pierwiastków</b> $\Phi(z)=1-\sum\phi_iz^i$ i $\Theta(z)=1+\sum\theta_jz^j$.`) +
        r`<p>$q=0$ → AR, $p=0$ → MA. Gdy $\Phi(1)\ne0$: $\mu=\frac c{1-\sum\phi_i}$ (rachunek jak dla AR; $E$ części MA to 0). Stała $c$ zwykle <b>nie</b> jest średnią. Dla $Y_t=X_t-\mu$: $\Phi(B)Y_t=\Theta(B)e_t$.</p>` +
        INT(r`ARMA bywa bardzo <b>oszczędna</b>: ARMA(1,1) z 2 parametrami może zastąpić AR czy MA wysokiego rzędu.`) +
        WARN(r`<b>Wspólne pierwiastki:</b> $(1-0.8B)X_t=(1-0.8B)e_t$ po skróceniu to $X_t=e_t$. Parametry nieidentyfikowalne — stąd założenie.`) },
      { t: 'proof', title: 'Tw. 3.1: przyczynowość i odwracalność ARMA',
        statement: r`(Bez wspólnych pierwiastków.) 1. Jednoznaczne stacjonarne rozwiązanie przyczynowe $\iff\Phi(z)\ne0$ dla $|z|\le1$; wtedy $X_t=\sum\psi_je_{t-j}$, $\Psi=\Theta/\Phi$. 2. Odwracalny $\iff\Theta(z)\ne0$ dla $|z|\le1$; wtedy $e_t=\sum\pi_jX_{t-j}$, $\Pi=\Phi/\Theta$.`,
        idea: r`Dwie własności pomocnicze: (A) funkcja wymierna bez osobliwości w $|z|\lt R$, $R>1$ ma bezwzględnie sumowalne współczynniki; (B) $\sum c_je_{t-j}=0$ w $L^2$ z sumowalnymi $c_j$ ⇒ wszystkie $c_j=0$. Reszta to algebra filtrów + argument „wspólny pierwiastek”.`,
        steps: [
          [r`<b>(A)</b> $A(z)=\sum a_jz^j$ analityczna w $|z|\lt R$, $R>1$; dla $1\lt r\lt R$: $\sum|a_j|\le\sum|a_j|r^j\lt\infty$.`, r`Kraina 0, lekcja 5.`],
          [r`<b>(B)</b> $0=\mathrm{Var}\big(\sum c_je_{t-j}\big)=\sigma^2\sum c_j^2\Rightarrow c_j=0$.`, r`K8 i $\sigma^2>0$. Pozwala porównywać współczynniki filtrów dających ten sam wynik na szumie.`],
          [r`<b>1(⇐)</b> $\Phi\ne0$ na $|z|\le1$ ⇒ $\exists R>1$: $\Phi\ne0$ w $|z|\lt R$ ⇒ $\Psi=\Theta/\Phi=\sum\psi_jz^j$, $\sum|\psi_j|\lt\infty$ (A), $\psi_0=\frac{\Theta(0)}{\Phi(0)}=1$.`, r`Jedyne „dziury” $\Theta/\Phi$ to pierwiastki mianownika.`],
          [r`$X_t:=\sum\psi_je_{t-j}$: zbieżny w $L^2$, $EX_t=0$, $\gamma(h)=\sigma^2\sum\psi_j\psi_{j+h}$ ⇒ stacjonarny, przyczynowy.`, r`Kraina 4.`],
          [r`$\Phi(z)\Psi(z)=\Theta(z)\Rightarrow\Phi(B)X_t=\Phi(B)\Psi(B)e_t=\Theta(B)e_t$ ✓.`, r`Rozwiązuje równanie.`],
          [r`Jednoznaczność: $D_t=X_t-\tilde X_t$, $\Phi(B)D_t=0$; $H=1/\Phi$ sumowalne (A) ⇒ $D_t=H(B)\Phi(B)D_t=0$.`, r`Drugie momenty $D_t$ ograniczone + sumowalność ⇒ filtrowanie w $L^2$ ma sens.`],
          [r`<b>1(⇒)</b> $X_t=\Psi(B)e_t$ ⇒ $[\Phi(B)\Psi(B)-\Theta(B)]e_t=0$ ⇒ (B) ⇒ $\Phi(z)\Psi(z)=\Theta(z)$ na $|z|\le1$.`, r`Współczynniki $\Phi\Psi-\Theta$ sumowalne; na brzegu z bezwzględnej zbieżności $\Psi$.`],
          [r`Gdyby $\Phi(z_0)=0$, $|z_0|\le1$: $\Theta(z_0)=\Phi(z_0)\Psi(z_0)=0$ — <b>wspólny pierwiastek</b>, sprzeczność. Więc $\Phi\ne0$ i $\Psi=\Theta/\Phi$.`, r`Tu kluczowe jest założenie o braku wspólnych pierwiastków.`],
          [r`<b>2(⇐)</b> $\Theta\ne0$ na $|z|\le1$ ⇒ $G=1/\Theta$ sumowalne (A). $G(B)\Phi(B)X_t=G(B)\Theta(B)e_t=e_t$, czyli $e_t=\Pi(B)X_t$, $\Pi=\Phi/\Theta$, $\sum|\pi_j|\lt\infty$.`, r`Iloczyn sumowalnego szeregu i wielomianu jest sumowalny.`],
          [r`<b>2(⇒)</b> $e_t=\Pi(B)X_t$. Stosujemy $\Pi(B)$ do równania: $\Pi\Phi(B)X_t=\Pi\Theta(B)e_t$; zamiana kolejności filtrów: $\Phi(B)\Pi(B)X_t=\Theta(B)\Pi(B)e_t$, czyli $\Phi(B)e_t=\Theta(B)\Pi(B)e_t$.`, r`$B^iB^j=B^jB^i$; $\Phi,\Theta$ skończone, $\Pi$ sumowalny — przy stacjonarności składanie i przestawianie filtrów ma sens w $L^2$.`],
          [r`$[\Phi(B)-\Theta(B)\Pi(B)]e_t=0$ ⇒ (B) ⇒ $\Phi=\Theta\Pi$ na $|z|\le1$. Pierwiastek $\Theta$ w kole byłby wspólny ⇒ sprzeczność ⇒ $\Pi=\Phi/\Theta$.`, null]
        ],
        end: r`<b>Przyczynowość ↔ $\Phi$, odwracalność ↔ $\Theta$.</b>` },
      { t: 'proof', title: 'Jak liczyć ψⱼ (rozdział 3.2)',
        statement: r`$\psi_0=1$, $\ \psi_k=\theta_k+\sum_{i=1}^{\min(p,k)}\phi_i\psi_{k-i}$ ($k\ge1$; $\theta_k=0$ dla $k>q$). Potem $\gamma(h)=\sigma^2\sum_j\psi_j\psi_{j+h}$.`,
        steps: [
          [r`$\Phi(z)\Psi(z)=\Theta(z)$, czyli $\big(1-\sum_i\phi_iz^i\big)\big(\sum_j\psi_jz^j\big)=1+\sum_k\theta_kz^k$.`, r`Z $\Psi=\Theta/\Phi$.`],
          [r`Współczynnik przy $z^k$ po lewej: $\psi_k-\sum_{i=1}^{\min(p,k)}\phi_i\psi_{k-i}$.`, r`${G('Splot', 'Splot (konwolucja)')}: $z^k$ powstaje z $z^0\cdot z^k$ (daje $\psi_k$) i z $(-\phi_iz^i)(\psi_{k-i}z^{k-i})$.`],
          [r`Porównanie z prawą: $k=0$: $\psi_0=1$; $k\ge1$: $\psi_k-\sum\phi_i\psi_{k-i}=\theta_k$.`, r`Równe szeregi potęgowe mają równe współczynniki.`]
        ],
        end: r`$\psi_j$ opisuje zmianę $X_{t+j}$ po zwiększeniu jednego zakłócenia $e_t$ o 1 (reszta bez zmian) — <b>reakcja na impuls</b> (lekcja 6).` },
      { t: 'num', q: r`ARMA(1,1): $\phi=0.5$, $\theta=0.3$. $\psi_2$?`, a: 0.4, tol: 0.001, why: r`$\psi_1=0.3+0.5=0.8$, $\psi_2=0.5\cdot0.8$.` },
      { t: 'quiz', q: r`$(1-0.5B)X_t=(1+0.4B)e_t$:`, o: ['przyczynowy i odwracalny', 'tylko przyczynowy', 'tylko odwracalny', 'żaden'], a: 0, why: r`Pierwiastki 2 i −2.5.` }
    ] },
    /* ---------------- L5 ---------------- */
    { id: 'l5', title: 'ARMA(1,1) w szczegółach', steps: [
      { t: 'proof', title: 'Reprezentacja MA(∞)',
        statement: r`$X_t=\phi X_{t-1}+e_t+\theta e_{t-1}$, $|\phi|\lt1$: $\psi_0=1$, $\psi_j=(\phi+\theta)\phi^{j-1}$ ($j\ge1$). Jeśli $\phi+\theta\ne0$, nie redukuje się do szumu; odwracalność wymaga $|\theta|\lt1$.`,
        steps: [
          [r`$\Psi(z)=\frac{1+\theta z}{1-\phi z}=(1+\theta z)\sum_{k\ge0}\phi^kz^k$.`, r`Szereg geometryczny dla $|\phi z|\lt1$.`],
          [r`$=\sum_{k\ge0}\phi^kz^k+\sum_{k\ge0}\theta\phi^kz^{k+1}$.`, r`Wymnożenie.`],
          [r`W drugiej $j=k+1$: $\ =1+\sum_{j\ge1}\phi^jz^j+\sum_{j\ge1}\theta\phi^{j-1}z^j=1+\sum_{j\ge1}(\phi^j+\theta\phi^{j-1})z^j$.`, r`Wydzielamy $j=0$ (tylko z pierwszej sumy).`],
          [r`$=1+(\phi+\theta)\sum_{j\ge1}\phi^{j-1}z^j$.`, r`$\phi^j=\phi\cdot\phi^{j-1}$.`]
        ],
        end: r`$\phi$ steruje tempem zaniku, $\phi+\theta$ — początkową siłą i znakiem reakcji.` },
      { t: 'proof', title: 'Stwierdzenie 4.1: momenty ARMA(1,1)',
        statement: r`$\gamma(0)=\sigma^2\frac{1+2\phi\theta+\theta^2}{1-\phi^2}$; $\gamma(h)=\sigma^2\frac{(\phi+\theta)(1+\phi\theta)}{1-\phi^2}\phi^{h-1}$; $\rho(h)=\frac{(\phi+\theta)(1+\phi\theta)}{1+2\phi\theta+\theta^2}\phi^{h-1}$ ($h\ge1$). Dla $\phi=0$: $\rho(1)$ jak w MA(1), dalsze 0.`,
        steps: [
          [r`$a:=\phi+\theta$. $\ \frac{\gamma(0)}{\sigma^2}=\sum_j\psi_j^2=1+\sum_{j\ge1}a^2\phi^{2j-2}$.`, r`$\gamma(0)=\sigma^2\sum\psi_j^2$; $\psi_0^2=1$, $\psi_j^2=a^2\phi^{2(j-1)}$.`],
          [r`$=1+\frac{a^2}{1-\phi^2}=\frac{1-\phi^2+\phi^2+2\phi\theta+\theta^2}{1-\phi^2}=\frac{1+2\phi\theta+\theta^2}{1-\phi^2}$.`, r`$\sum_{i\ge0}(\phi^2)^i=\frac1{1-\phi^2}$; $a^2$ rozpisane.`],
          [r`$h\ge1$: $\frac{\gamma(h)}{\sigma^2}=\psi_0\psi_h+\sum_{j\ge1}\psi_j\psi_{j+h}=a\phi^{h-1}+a^2\sum_{j\ge1}\phi^{j-1}\phi^{j+h-1}$.`, r`Wydzielamy $j=0$, bo $\psi_0=1$ nie pasuje do wzoru ogólnego.`],
          [r`$\sum_{j\ge1}\phi^{2j+h-2}=\phi^h\sum_{i\ge0}\phi^{2i}=\frac{\phi^h}{1-\phi^2}$.`, r`$i=j-1$: $2j+h-2=2i+h$.`],
          [r`$\frac{\gamma(h)}{\sigma^2}=a\phi^{h-1}\Big(1+\frac{a\phi}{1-\phi^2}\Big)=a\phi^{h-1}\frac{1-\phi^2+\phi^2+\phi\theta}{1-\phi^2}=\frac{a(1+\phi\theta)}{1-\phi^2}\phi^{h-1}$.`, r`Wyciągamy $a\phi^{h-1}$; $a\phi=\phi^2+\phi\theta$.`],
          [r`$\rho(h)=\gamma(h)/\gamma(0)$.`, null]
        ],
        end: r`<b>Uwaga 4.1:</b> dla ARMA(p,q) biorąc kowariancję równania z $X_{t-h}$: $\gamma(h)=\sum\phi_i\gamma(h-i)$ dla $h>q$ (zakłócenia $e_t..e_{t-q}$ nieskorelowane z $X_{t-h}$). Dla ARMA(1,1) $\rho(h)=\phi\rho(h-1)$ od $h\ge2$; <b>nie wolno</b> wnioskować $\rho(1)=\phi$.` },
      { t: 'num', q: r`$\phi=\theta=0.5$, $\sigma^2=1$. $\gamma(0)$?`, a: 2.3333, tol: 0.005, why: r`$1.75/0.75$.` },
      { t: 'num', q: r`Ten sam: $\rho(1)$?`, a: 0.7143, tol: 0.002, why: r`$\frac{1\cdot1.25}{1.75}$ — a $\phi=0.5$.` }
    ] },
    /* ---------------- L6 ---------------- */
    { id: 'l6', title: 'Reakcja na pojedyncze zakłócenie', steps: [
      { t: 'text', title: 'Dwa przebiegi', html: r`
        <p>$X_t$ — odchylenie zapotrzebowania na energię od średniej, $e_t$ — niespodziewana zmiana (przykład modelowy, nie dopasowanie). Porównujemy dwa przebiegi: identyczne do $t-1$; w chwili $t$ w drugim $e^*_t=e_t+1$ (<b>impuls jednostkowy</b>), $e^*_s=e_s$ dla $s\ne t$.</p>
        $$\Delta_j=X^*_{t+j}-X_{t+j},\quad j=0,1,2,\dots$$
        <p>Wspólne zakłócenia redukują się przy odejmowaniu. Dla procesu przyczynowego $X_s=\sum_\ell\psi_\ell e_{s-\ell}$: w $X_{t+j}$ zakłócenie $e_t$ stoi przy $\psi_\ell$ z $t+j-\ell=t\iff\ell=j$. Zatem $\Delta_j=\psi_j$ (dla impulsu $d$: $d\psi_j$).</p>` },
      { t: 'calc', title: 'Modele A, B, C', statement: r`A: $X_s=0.8X_{s-1}+e_s$. B: $X_s=0.8X_{s-1}+e_s-0.75e_{s-1}$. C: $X_s=0.8X_{s-1}+e_s-0.8e_{s-1}$.`,
        steps: [
          [r`<b>A:</b> $\Delta_0=(0.8X_{t-1}+e_t+1)-(0.8X_{t-1}+e_t)=1$.`, r`W chwili $t$ przeszłe wartości jeszcze identyczne.`],
          [r`$\Delta_1=(0.8X^*_t+e_{t+1})-(0.8X_t+e_{t+1})=0.8\Delta_0=0.8$; $\Delta_2=0.64$; $\psi_j=0.8^j$.`, r`Zakłócenia już wspólne, ale $X^*_t\ne X_t$. Ślad przenosi się przez wcześniejszą wartość; maleje, ale dla żadnego skończonego $j$ nie jest zerem.`],
          [r`<b>B:</b> $\Delta_0=1$; $\Delta_1=0.8\Delta_0-0.75(e^*_t-e_t)=0.8-0.75=0.05$.`, r`Dwie drogi: przez $X_t$ (+0.8) i przez część MA ze zmienionym $e_t$ (−0.75). Przeciwne znaki — prawie się znoszą.`],
          [r`$\Delta_2=0.8\Delta_1=0.04$; $\psi_0=1$, $\psi_j=0.05\cdot0.8^{j-1}$.`, r`W $t+2$ zakłócenia $e_{t+2},e_{t+1}$ niezmienione — zostaje tylko wpływ wcześniejszej różnicy.`],
          [r`<b>C:</b> $\Delta_1=0.8-0.8=0$, dalej $\Delta_j=0.8\Delta_{j-1}=0$.`, r`$(1-0.8B)X_s=(1-0.8B)e_s$; $(1-0.8B)^{-1}=\sum0.8^jB^j$ sumowalny ⇒ $X_s=e_s$ — biały szum, wspólny czynnik, minimalna reprezentacja ARMA(0,0).`]
        ],
        end: r`<table class="t"><tr><th>j</th><th>A (θ=0)</th><th>B (θ=−0.75)</th><th>C (θ=−0.8)</th></tr><tr><td>0</td><td>1</td><td>1</td><td>1</td></tr><tr><td>1</td><td>0.8</td><td>0.05</td><td>0</td></tr><tr><td>2</td><td>0.64</td><td>0.04</td><td>0</td></tr><tr><td>3</td><td>0.512</td><td>0.032</td><td>0</td></tr><tr><td>4</td><td>0.4096</td><td>0.0256</td><td>0</td></tr></table>Ogólnie ARMA(1,1): $\psi_1=\phi+\theta$, $\psi_{j+1}=\phi\psi_j$ ($j\ge1$). Sam $\phi$ nie wystarcza do oceny siły reakcji.` },
      { t: 'viz', title: 'Puść impuls', viz: 'impulse',
        read: r`<p><b>Lewy:</b> dwa przebiegi tego samego modelu — szary bez zmian, żółty z zakłóceniem zwiększonym o 3 w $t=25$ (czerwona linia). Do $t=24$ pokrywają się idealnie. <b>Prawy:</b> ich różnica podzielona przez 3, czyli $\psi_j$.</p>
        <p>To <b>nie</b> jest wykres całego szeregu — tylko zmiana wywołana jednym zakłóceniem. <b>A:</b> żółty długo „odkleja się” od szarego, różnica gaśnie jak $0.8^j$. <b>B:</b> już po 1 kroku przebiegi prawie się schodzą (0.05). <b>C:</b> różnią się wyłącznie w chwili impulsu — biały szum.</p>
        <p>Ustaw $\theta>0$: $\psi_1=\phi+\theta>\phi$ — reakcja po 1 kroku silniejsza niż w czystym AR. $\phi\lt0$: reakcja zmienia znak co krok.</p>` },
      { t: 'quiz', q: r`ARMA(1,1), $\phi=0.6$, $\theta=-0.6$:`, o: ['biały szum', 'AR(1)', 'MA(1)', 'błądzenie'], a: 0, why: r`$\phi+\theta=0$.` },
      { t: 'text', title: '🏆 Koniec kursu', html: r`<ol><li><b>Stacjonarność</b> — warunek wnioskowania z jednej realizacji.</li>
        <li><b>Transformacje</b> — log, MNK, filtry, $\nabla$, $\nabla_d$.</li><li><b>ACF próbkowa + testy</b>.</li>
        <li><b>MA(q)</b> — ACF urywa się; odwracalność ↔ $\Theta$.</li><li><b>AR(p)</b> — PACF urywa się; przyczynowość ↔ $\Phi$; Yule–Walker.</li>
        <li><b>ARMA</b> — obie gasną; $\Psi=\Theta/\Phi$; reakcja na impuls.</li></ol>
        <p>Sprawdź się: <a href="#/game">🕵️ Detektyw</a>, <a href="#/exam">📝 Egzamin</a>.</p>` }
    ] }
  ]
});

Gloss('Najlepszy predyktor liniowy', r`Minimalizuje $E(Y-\sum a_jZ_j)^2$; reszta nieskorelowana z $Z_j$ (równania normalne).`, 'w6/l1/1');
Gloss('Częściowa autokorelacja (PACF)', r`$\alpha(k)$ — korelacja $X_t$ i $X_{t-k}$ po usunięciu liniowego wpływu obserwacji pośrednich; $=\phi_{kk}$.`, 'w6/l3/0');
Gloss('PACF dla opóźnienia 2', r`$\alpha(2)=\frac{\rho(2)-\rho(1)^2}{1-\rho(1)^2}$.`, 'w6/l2/1');
Gloss('Algorytm Durbina–Levinsona', r`Rekurencja na $\phi_{kk}$: $\phi_{kk}=\frac{\rho(k)-\sum_{j\lt k}\phi_{k-1,j}\rho(k-j)}{1-\sum_{j\lt k}\phi_{k-1,j}\rho(j)}$, $\phi_{kj}=\phi_{k-1,j}-\phi_{kk}\phi_{k-1,k-j}$.`, 'w6/l3/0');
Gloss('Identyfikacja modelu (Box–Jenkins)', r`AR(p): PACF urywa się; MA(q): ACF urywa się; ARMA: obie gasną.`, 'w6/l3/2');
Gloss('Urywanie się PACF', r`Dla AR(p): $\hat\alpha(h)\approx N(0,1/n)$ dla $h>p$ — ostatni słupek poza $\pm1.96/\sqrt n$ wyznacza $\hat p$.`, 'w6/l3/3');
Gloss('Proces ARMA(p,q)', r`$\Phi(B)X_t=\Theta(B)e_t$ bez wspólnych pierwiastków; przyczynowy ↔ $\Phi$, odwracalny ↔ $\Theta$.`, 'w6/l4/0');
Gloss('Wspólne pierwiastki', r`Wspólny czynnik $\Phi$ i $\Theta$ się skraca — model niższego rzędu.`, 'w6/l4/0');
Gloss('Współczynniki ψⱼ', r`$\psi_0=1$, $\psi_k=\theta_k+\sum_{i\le\min(p,k)}\phi_i\psi_{k-i}$.`, 'w6/l4/2');
Gloss('Proces ARMA(1,1)', r`$\psi_j=(\phi+\theta)\phi^{j-1}$; $\rho(h)=\phi\rho(h-1)$ od $h\ge2$.`, 'w6/l5/0');
Gloss('Reakcja na impuls', r`$\psi_j=X^*_{t+j}-X_{t+j}$ po zwiększeniu $e_t$ o 1.`, 'w6/l6/0');
