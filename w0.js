'use strict';
/* =========================================================
   KRAINA 0 — Niezbędnik matematyczny
   Wszystkie narzędzia, których używają dowody w krainach 1–6.
   ========================================================= */
World({
  id: 'w0', num: 0, icon: '🧰', title: 'Niezbędnik matematyczny', sub: 'Narzędzia używane w każdym dowodzie: kowariancja, sumy, szeregi, liczby zespolone, funkcje analityczne, testy',
  lessons: [
    /* ---------------- L1 ---------------- */
    { id: 'l1', title: 'Wartość oczekiwana, wariancja, kowariancja', steps: [
      { t: 'text', title: 'Po co ta kraina?', html: r`
        <p>W każdym dowodzie z wykładów powtarza się kilka tych samych „ruchów”: wyciągnięcie sumy przed kowariancję, zamiana $\mathrm{Cov}(X_s,X_t)$ na $\gamma(t-s)$, zwinięcie podwójnej sumy do jednej, suma szeregu geometrycznego, pierwiastek wielomianu poza kołem jednostkowym… Tutaj każdy z tych ruchów jest wyjaśniony <b>raz, porządnie</b>. W dalszych krainach przy takim ruchu zobaczysz podkreślone pojęcie — ${G('kliknij je', 'Dwuliniowość kowariancji')}, a wyskoczy przypomnienie.</p>` +
        KEY(r`Jeśli coś w dowodzie z dalszych krain wydaje się „magią” — prawie na pewno jest to jedna z reguł z tej krainy.`) },
      { t: 'text', title: 'Wartość oczekiwana i jej liniowość', html:
        DEF('Wartość oczekiwana', r`$E[X]$ — „średnia wartość”, jaką przyjęłaby zmienna $X$, gdybyśmy losowali ją nieskończenie wiele razy. Dla rozkładu dyskretnego $E[X]=\sum_x x\,P(X=x)$, dla ciągłego $E[X]=\int x f(x)\,dx$.`) +
        r`<h3>Reguła 1: liniowość</h3>
        $$E[aX+bY+c]=a\,E[X]+b\,E[Y]+c\qquad\text{oraz}\qquad E\Big[\sum_{i=1}^n a_iX_i\Big]=\sum_{i=1}^na_iE[X_i].$$
        <p><b>Dlaczego?</b> Całka (i suma) jest liniowa: „średnia z sumy = suma średnich”. <b>Ważne:</b> liniowość działa <b>zawsze</b> — zmienne nie muszą być niezależne!</p>
        <h3>Reguła 2: wartość oczekiwana stałej</h3><p>$E[c]=c$ — stała „nie jest losowa”, jej średnia to ona sama.</p>
        <h3>Reguła 3: iloczyn — tylko przy niezależności</h3>
        <p>$E[XY]=E[X]E[Y]$ <b>tylko</b> gdy $X,Y$ są niezależne (lub przynajmniej nieskorelowane). W ogólności nie!</p>` +
        EX(r`$E[3X_1-2X_2+5]$ przy $E X_1=1$, $E X_2=4$: $\ =3\cdot1-2\cdot4+5=0$. Nie potrzebujemy nic wiedzieć o zależności $X_1,X_2$.`) },
      { t: 'text', title: 'Wariancja i kowariancja — definicje', html:
        DEF('Wariancja', r`$\mathrm{Var}(X)=E\big[(X-E X)^2\big]=E[X^2]-(E X)^2.$ Mierzy rozrzut wokół średniej.`) +
        DEF('Kowariancja', r`$\mathrm{Cov}(X,Y)=E\big[(X-E X)(Y-E Y)\big]=E[XY]-E[X]E[Y].$ Mierzy, czy $X$ i $Y$ „chodzą razem”: dodatnia — gdy jedna powyżej średniej, druga zwykle też; ujemna — odwrotnie; zero — brak <i>liniowej</i> zależności.`) +
        r`<p><b>Skąd druga postać?</b> Rozpisujemy iloczyn i używamy liniowości $E$ (oznaczmy $\mu_X=EX$, $\mu_Y=EY$ — to stałe):</p>` +
        STEPS([
          [r`$E[(X-\mu_X)(Y-\mu_Y)]=E[XY-\mu_YX-\mu_XY+\mu_X\mu_Y]$`, 'wymnożenie nawiasów'],
          [r`$=E[XY]-\mu_YE[X]-\mu_XE[Y]+\mu_X\mu_Y$`, 'liniowość $E$; stałe wychodzą przed $E$'],
          [r`$=E[XY]-\mu_X\mu_Y-\mu_X\mu_Y+\mu_X\mu_Y=E[XY]-\mu_X\mu_Y$`, '$E[X]=\\mu_X$, $E[Y]=\\mu_Y$']
        ]) +
        KEY(r`Dla zmiennych o średniej zero (procesy „wycentrowane”) po prostu $\mathrm{Cov}(X,Y)=E[XY]$ i $\mathrm{Var}(X)=E[X^2]$. Dlatego w dowodach często piszemy $E[X_tX_{t-h}]$ zamiast $\mathrm{Cov}$.`) },
      { t: 'text', title: 'Reguły kowariancji — ściągawka z uzasadnieniami', html: r`
        <table class="t" data-nok><tr><th>Reguła</th><th>Wzór</th><th>Dlaczego</th></tr>
        <tr><td><b>K1</b> kowariancja z samą sobą</td><td>$\mathrm{Cov}(X,X)=\mathrm{Var}(X)$</td><td>w definicji $(X-\mu)(X-\mu)=(X-\mu)^2$</td></tr>
        <tr><td><b>K2</b> symetria</td><td>$\mathrm{Cov}(X,Y)=\mathrm{Cov}(Y,X)$</td><td>$(X-\mu_X)(Y-\mu_Y)=(Y-\mu_Y)(X-\mu_X)$ — mnożenie liczb jest przemienne</td></tr>
        <tr><td><b>K3</b> stałe nie mają kowariancji</td><td>$\mathrm{Cov}(X+c,\,Y+d)=\mathrm{Cov}(X,Y)$, $\ \mathrm{Cov}(c,Y)=0$</td><td>$X+c-E[X+c]=X-EX$ — stała znika po odjęciu średniej</td></tr>
        <tr><td><b>K4</b> wyciąganie liczby</td><td>$\mathrm{Cov}(aX,\,bY)=ab\,\mathrm{Cov}(X,Y)$</td><td>$E[(aX-a\mu_X)(bY-b\mu_Y)]=ab\,E[(X-\mu_X)(Y-\mu_Y)]$</td></tr>
        <tr><td><b>K5</b> addytywność</td><td>$\mathrm{Cov}(X+Z,\,Y)=\mathrm{Cov}(X,Y)+\mathrm{Cov}(Z,Y)$</td><td>wymnożenie nawiasu i liniowość $E$</td></tr>
        <tr><td><b>K6</b> ${G('dwuliniowość', 'Dwuliniowość kowariancji')} (K4+K5 razem)</td><td>$\mathrm{Cov}\Big(\sum_ia_iX_i,\ \sum_kb_kY_k\Big)=\sum_i\sum_ka_ib_k\,\mathrm{Cov}(X_i,Y_k)$</td><td>stosujemy K4 i K5 po kolei do każdego składnika (dowód niżej)</td></tr>
        <tr><td><b>K7</b> wariancja sumy</td><td>$\mathrm{Var}\Big(\sum_ia_iX_i\Big)=\sum_i\sum_ka_ia_k\,\mathrm{Cov}(X_i,X_k)$</td><td>K1 + K6: $\mathrm{Var}(S)=\mathrm{Cov}(S,S)$</td></tr>
        <tr><td><b>K8</b> nieskorelowane</td><td>$\mathrm{Var}\Big(\sum_ia_iX_i\Big)=\sum_ia_i^2\mathrm{Var}(X_i)$</td><td>w K7 znikają wyrazy $i\ne k$, bo $\mathrm{Cov}(X_i,X_k)=0$</td></tr>
        <tr><td><b>K9</b> skalowanie wariancji</td><td>$\mathrm{Var}(aX+c)=a^2\mathrm{Var}(X)$</td><td>K1, K3, K4: $\mathrm{Cov}(aX,aX)=a^2\mathrm{Cov}(X,X)$</td></tr></table>` },
      { t: 'proof', title: 'Dowód dwuliniowości (K6) i wariancji sumy (K7)',
        statement: r`$\mathrm{Cov}\Big(\sum_{i=1}^n a_iX_i,\ \sum_{k=1}^m b_kY_k\Big)=\sum_{i=1}^n\sum_{k=1}^m a_ib_k\,\mathrm{Cov}(X_i,Y_k)$.`,
        idea: r`Przejdźmy na zmienne wycentrowane, żeby kowariancja była po prostu $E[\cdot\,\cdot]$. Wtedy to tylko wymnożenie dwóch sum i liniowość $E$.`,
        steps: [
          [r`Oznaczmy $\tilde X_i=X_i-EX_i$, $\tilde Y_k=Y_k-EY_k$. Wtedy $\ \sum a_iX_i-E\big[\sum a_iX_i\big]=\sum a_i\tilde X_i$.`, r`Liniowość $E$: $E[\sum a_iX_i]=\sum a_iE X_i$, więc odejmując dostajemy sumę odchyleń.`],
          [r`$$\mathrm{Cov}\Big(\sum_ia_iX_i,\sum_kb_kY_k\Big)=E\Big[\Big(\sum_ia_i\tilde X_i\Big)\Big(\sum_kb_k\tilde Y_k\Big)\Big].$$`, r`Definicja kowariancji: wartość oczekiwana iloczynu odchyleń od średnich.`],
          [r`$$=E\Big[\sum_i\sum_ka_ib_k\tilde X_i\tilde Y_k\Big].$$`, r`Iloczyn dwóch sum to suma <b>wszystkich par</b>: $(a_1+a_2)(b_1+b_2)=a_1b_1+a_1b_2+a_2b_1+a_2b_2$. Każdy wyraz pierwszej sumy mnożymy z każdym wyrazem drugiej.`],
          [r`$$=\sum_i\sum_ka_ib_k\,E[\tilde X_i\tilde Y_k]=\sum_i\sum_ka_ib_k\,\mathrm{Cov}(X_i,Y_k).$$`, r`Liniowość $E$ (liczby $a_ib_k$ wychodzą przed $E$), a $E[\tilde X_i\tilde Y_k]$ to z definicji $\mathrm{Cov}(X_i,Y_k)$.`],
          [r`<b>K7:</b> $\ \mathrm{Var}\big(\sum a_iX_i\big)=\mathrm{Cov}\big(\sum a_iX_i,\sum a_kX_k\big)=\sum_i\sum_ka_ia_k\mathrm{Cov}(X_i,X_k).$`, r`K1 (wariancja = kowariancja z samą sobą) i K6 z $b=a$, $Y=X$. Indeks w drugiej sumie nazywamy inną literą ($k$), bo to <b>niezależne</b> sumowanie — dzięki temu widać wszystkie pary $(i,k)$.`]
        ],
        end: r`Te dwa wzory to <b>najczęstszy ruch w całym kursie</b>. Za każdym razem, gdy widzisz $\mathrm{Cov}(\sum\ldots,\sum\ldots)$ zamienione na podwójną sumę — to jest K6.` },
      { t: 'viz', title: 'Nierówność Cauchy’ego–Schwarza na obrazku', viz: 'cauchySchwarz', html: r`<p>Używamy jej do pokazania $|\gamma(h)|\le\gamma(0)$ i $|\rho(h)|\le1$.</p>`,
        read: r`<p><b>Lewy wykres:</b> chmura punktów $(U,V)$. Gdy korelacja bliska ±1, punkty układają się wzdłuż prostej; przy 0 — okrągła chmura.</p>
        <p><b>Prawy wykres:</b> dla każdej liczby $t$ liczymy $f(t)=E[(V-tU)^2]$ — średni kwadrat odległości $V$ od „$t$ razy $U$”. To parabola w zmiennej $t$ (bo $t$ występuje w kwadracie). Jest <b>zawsze nad osią</b>, bo średnia z kwadratów nie może być ujemna.</p>
        <p><b>Dlaczego z tego wynika nierówność:</b> parabola $At^2+Bt+C$ z $A>0$ jest nieujemna wszędzie ⇔ ma co najwyżej jedno miejsce zerowe ⇔ wyróżnik $B^2-4AC\le0$. Tu $A=E U^2$, $B=-2E[UV]$, $C=E V^2$, więc $4E[UV]^2\le4E U^2E V^2$. Gdy przesuniesz suwak do ±1, parabola <b>dotknie zera</b> — wtedy $V$ jest dokładnie liniową funkcją $U$ i nierówność staje się równością.</p>` },
      { t: 'text', title: 'Nieskorelowane ≠ niezależne', html:
        DEF('Niezależność', r`$X,Y$ niezależne, gdy $P(X\in A,Y\in B)=P(X\in A)P(Y\in B)$ dla wszystkich zbiorów — znajomość $X$ <b>nic</b> nie mówi o $Y$.`) +
        DEF('Nieskorelowanie', r`$\mathrm{Cov}(X,Y)=0$ — brak <b>liniowej</b> zależności.`) +
        r`<p>Niezależność ⇒ nieskorelowanie (bo wtedy $E[XY]=E X\,E Y$, więc $\mathrm{Cov}=0$). Odwrotnie <b>nie</b>.</p>` +
        EX(r`$X\sim N(0,1)$, $Y=X^2$. $Y$ jest w pełni wyznaczone przez $X$ (skrajna zależność!), a jednak $\mathrm{Cov}(X,X^2)=E[X^3]-E[X]E[X^2]=0-0=0$ (rozkład symetryczny, nieparzyste momenty zerowe). Zależność jest, ale nie liniowa.`) +
        KEY(r`Biały szum wymaga tylko <b>nieskorelowania</b>, iid szum — <b>niezależności</b>. W dowodach dla WN wolno używać wyłącznie $\mathrm{Cov}(e_s,e_t)=0$ dla $s\ne t$, nie $E[e_se_t^2]=\ldots$ itp.`) },
      { t: 'quiz', q: r`$\mathrm{Var}(X)=4$, $\mathrm{Var}(Y)=9$, $\mathrm{Cov}(X,Y)=-2$. Ile wynosi $\mathrm{Var}(X-Y)$?`,
        o: ['17', '13', '9', '5'], a: 0,
        why: r`K7 z $a=(1,-1)$: $\mathrm{Var}(X)+\mathrm{Var}(Y)-2\mathrm{Cov}(X,Y)=4+9-2(-2)=17$. Cztery pary: $(X,X)$, $(Y,Y)$ ze współczynnikiem $(+1)(+1)$ i $(-1)(-1)$, oraz $(X,Y)$, $(Y,X)$ ze współczynnikiem $(1)(-1)$ każda.` },
      { t: 'num', q: r`$\mathrm{Cov}(2X+3,\ -Y+7)$ przy $\mathrm{Cov}(X,Y)=5$. Ile wynosi?`, a: -10, tol: 0.001, why: r`K3: stałe 3 i 7 znikają. K4: $\mathrm{Cov}(2X,-Y)=2\cdot(-1)\cdot5=-10$.` }
    ] },
    /* ---------------- L2 ---------------- */
    { id: 'l2', title: 'Od kowariancji do autokowariancji', steps: [
      { t: 'text', title: 'Kowariancja dwóch chwil vs funkcja jednej zmiennej', html: r`
        <p>Dla dowolnego procesu kowariancja między chwilami $s$ i $t$ to <b>funkcja dwóch argumentów</b>:</p>
        $$\kappa(s,t)=\mathrm{Cov}(X_s,X_t).$$
        <p>Na przykład dla błądzenia losowego $\kappa(s,t)=\sigma^2\min(s,t)$ — zależy od tego, <i>gdzie</i> jesteśmy w czasie.</p>
        <p><b>Słaba stacjonarność</b> (warunek 3) mówi: $\kappa(s,t)$ zależy <b>tylko od różnicy</b> $t-s$. Wtedy definiujemy funkcję jednej zmiennej:</p>
        $$\gamma(h):=\mathrm{Cov}(X_t,X_{t+h})\quad\text{(to samo dla każdego }t\text{)},$$
        <p>i <b>każdą</b> kowariancję zamieniamy na $\gamma$ od różnicy indeksów:</p>
        $$\boxed{\ \mathrm{Cov}(X_a,X_b)=\gamma(b-a)=\gamma(a-b)\ }$$
        <p>(dwie postacie są równe, bo $\gamma$ jest symetryczna: $\gamma(-h)=\gamma(h)$).</p>` +
        KEY(r`<b>Przepis:</b> masz $\mathrm{Cov}(X_{\text{coś}},X_{\text{coś innego}})$? Odejmij indeksy. Wynik (lub jego minus — bez znaczenia) wstaw do $\gamma$. Tylko tyle — i wolno to robić <b>wyłącznie</b> dla procesu słabo stacjonarnego.`) },
      { t: 'text', title: 'Ćwiczymy zamianę indeksów', html: STEPS([
          [r`$\mathrm{Cov}(X_t,X_{t-1})$`, r`różnica $(t-1)-t=-1$ ⇒ $\gamma(-1)=\gamma(1)$`],
          [r`$\mathrm{Cov}(X_{t-2},X_{t-1})$`, r`$(t-1)-(t-2)=1$ ⇒ $\gamma(1)$ — ten sam odstęp co wyżej, choć inne chwile!`],
          [r`$\mathrm{Cov}(X_{t+h-j},X_{t-k})$`, r`$(t-k)-(t+h-j)=j-k-h$ ⇒ $\gamma(j-k-h)=\gamma(h+k-j)$`],
          [r`$\mathrm{Cov}(X_{t-j},X_{t-k})$`, r`$\gamma(k-j)$ — dlatego w regresji AR pojawia się $\gamma(k-j)$`],
          [r`$\mathrm{Cov}(X_i,X_j)$ dla $i,j\in\{1..n\}$`, r`$\gamma(i-j)$ — tak powstaje macierz $\Gamma_n=[\gamma(i-j)]$`],
          [r`$\mathrm{Var}(X_{t-5})$`, r`$\mathrm{Cov}(X_{t-5},X_{t-5})=\gamma(0)$ — wariancja nie zależy od chwili`]
        ]) +
        WARN(r`To samo dotyczy białego szumu: $\mathrm{Cov}(e_a,e_b)=\sigma^2$ gdy $a=b$, i $0$ gdy $a\ne b$. Krótko: $\mathrm{Cov}(e_a,e_b)=\sigma^2\cdot\mathbb 1\{a=b\}$, gdzie $\mathbb 1\{\cdot\}$ (${G('indykator', 'Indykator (funkcja wskaźnikowa)')}) to 1, gdy warunek prawdziwy, i 0 w przeciwnym razie.`) },
      { t: 'text', title: 'Zwijanie podwójnej sumy — najważniejszy trik', html: r`
        <p>Typowa sytuacja (proces liniowy, MA, AR w postaci MA(∞)):</p>
        $$\mathrm{Cov}\Big(\sum_j\psi_je_{t+h-j},\ \sum_k\psi_ke_{t-k}\Big)\overset{\text{dwuliniowość}}{=}\sum_j\sum_k\psi_j\psi_k\,\mathrm{Cov}(e_{t+h-j},e_{t-k}).$$
        <p>Teraz <b>prawie wszystkie</b> wyrazy są zerowe, bo $\mathrm{Cov}(e_a,e_b)=0$ gdy $a\ne b$. Przeżywają tylko pary, w których <b>moment czasu jest ten sam</b>:</p>
        $$t+h-j=t-k\iff k=j-h.$$
        <p>Czyli dla każdego $j$ zostaje <b>co najwyżej jeden</b> $k$ (mianowicie $k=j-h$, o ile taki indeks w ogóle występuje w sumie). Druga suma znika:</p>
        $$\sum_j\sum_k\psi_j\psi_k\,\sigma^2\mathbb 1\{k=j-h\}=\sigma^2\sum_j\psi_j\psi_{j-h}.$$` +
        INT(r`Wyobraź sobie tabelkę: wiersze to $j$, kolumny to $k$, w kratce wartość $\psi_j\psi_k\mathrm{Cov}(\ldots)$. Niezerowe są tylko kratki na <b>jednej ukośnej linii</b> (przekątnej przesuniętej o $h$). Podwójna suma po całej tabelce = pojedyncza suma po tej przekątnej. Zobacz to na następnym kroku.`) },
      { t: 'viz', title: 'Tabelka podwójnej sumy', viz: 'doubleSum', html: r`<p>Proces MA(q): $X_t=\sum_{j=0}^q\theta_je_{t-j}$ ($\theta_0=1$). Liczymy $\gamma(h)=\mathrm{Cov}(X_{t+h},X_t)$.</p>`,
        read: r`<p>Każda kratka $(j,k)$ odpowiada parze: szok $e_{t+h-j}$ (z rozwinięcia $X_{t+h}$) i szok $e_{t-k}$ (z rozwinięcia $X_t$). Nad kolumnami i obok wierszy widzisz, <b>którego momentu czasu</b> dotyczy dany szok.</p>
        <p><b>Dlaczego świecą tylko niektóre kratki:</b> kowariancja dwóch różnych szoków białego szumu wynosi 0. Świeci tylko tam, gdzie oba szoki to <b>ten sam</b> $e$ — wtedy kowariancja to $\mathrm{Var}(e)=\sigma^2$.</p>
        <p><b>Co charakterystyczne:</b> świecąca przekątna przesuwa się w prawo-w górę o jedną kratkę z każdym zwiększeniem $h$. Przy $h=0$ to główna przekątna ($q+1$ kratek → wariancja $\sigma^2\sum\theta_j^2$). Przy $h=q$ zostaje <b>jedna</b> kratka w rogu ($\theta_q\theta_0$). Przy $h>q$ przekątna wyjeżdża z tabelki — <b>nic nie świeci, $\gamma(h)=0$</b>. Tak dosłownie wygląda „urywanie się ACF po $q$”.</p>` },
      { t: 'quiz', q: r`W sumie $\sum_{j=0}^{3}\sum_{k=0}^{3}\theta_j\theta_k\mathrm{Cov}(e_{t+1-j},e_{t-k})$ (biały szum) niezerowe są wyrazy z:`,
        o: [r`$k=j-1$, czyli pary $(1,0),(2,1),(3,2)$`, r`$k=j$`, r`$k=j+1$`, r`wszystkie 16 wyrazów`], a: 0,
        why: r`$t+1-j=t-k\iff k=j-1$. Warunek $0\le k\le3$ wyklucza $j=0$. Wynik: $\sigma^2(\theta_1\theta_0+\theta_2\theta_1+\theta_3\theta_2)=\gamma(1)$ dla MA(3).` }
    ] },
    /* ---------------- L3 ---------------- */
    { id: 'l3', title: 'Sumy, szeregi i szereg geometryczny', steps: [
      { t: 'text', title: 'Sumy skończone, których używamy', html: r`
        $$\sum_{t=1}^nt=\frac{n(n+1)}2,\qquad\sum_{t=1}^nt^2=\frac{n(n+1)(2n+1)}6.$$
        <p><b>Skąd pierwsza?</b> Zapisz sumę dwa razy, raz od przodu, raz od tyłu: $(1+n)+(2+(n-1))+\dots$ — $n$ par, każda równa $n+1$. To podwójna suma, więc dzielimy przez 2.</p>
        <p><b>Druga</b> — indukcją: dla $n=1$: $1=\frac{1\cdot2\cdot3}6$ ✓; krok: $\frac{n(n+1)(2n+1)}6+(n+1)^2=\frac{(n+1)(n+2)(2n+3)}6$ (wymnóż i sprawdź).</p>` +
        DEF('Suma geometryczna skończona', r`Dla $q\ne1$: $\displaystyle\sum_{j=0}^{m-1}q^j=1+q+\dots+q^{m-1}=\frac{1-q^m}{1-q}.$`) +
        r`<p><b>Dowód:</b> niech $S=1+q+\dots+q^{m-1}$. Wtedy $qS=q+q^2+\dots+q^m$. Odejmujemy: $S-qS=1-q^m$ (wszystkie środkowe się skracają), więc $S(1-q)=1-q^m$.</p>` },
      { t: 'text', title: 'Szereg nieskończony i szereg geometryczny', html:
        DEF('Szereg (suma nieskończona)', r`$\sum_{j=0}^\infty a_j$ to <b>granica</b> sum częściowych $S_m=\sum_{j=0}^{m}a_j$ przy $m\to\infty$. Jeśli granica istnieje i jest skończona — szereg jest <b>zbieżny</b>.`) +
        DEF('Szereg geometryczny', r`Dla $|q|\lt1$: $\displaystyle\sum_{j=0}^\infty q^j=\frac1{1-q}.$ Dla $|q|\ge1$ szereg jest rozbieżny.`) +
        r`<p><b>Dlaczego:</b> $S_m=\frac{1-q^{m+1}}{1-q}$. Jeśli $|q|\lt1$, to $q^{m+1}\to0$ (mnożymy wciąż przez liczbę mniejszą od 1 co do modułu), więc $S_m\to\frac1{1-q}$. Jeśli $|q|\ge1$, wyrazy $q^j$ nie maleją do 0, więc suma nie może się ustabilizować.</p>
        <p><b>Warianty, które pojawiają się w dowodach:</b></p>` +
        STEPS([
          [r`$\sum_{j=0}^\infty\phi^{2j}=\frac1{1-\phi^2}$`, r`$q=\phi^2$; wariancja AR(1)`],
          [r`$\sum_{j=0}^\infty|\phi|^j=\frac1{1-|\phi|}$`, r`$q=|\phi|$; sumowalność $\psi_j=\phi^j$`],
          [r`$\sum_{j=1}^\infty\phi^{j-1}=\frac1{1-\phi}$`, r`zmiana indeksu $i=j-1$`],
          [r`$\frac1{1-\phi z}=\sum_{j=0}^\infty\phi^jz^j$ dla $|\phi z|\lt1$`, r`$q=\phi z$; odwracanie $1-\phi B$`],
          [r`$\frac1{1+\theta z}=\sum_{j=0}^\infty(-\theta)^jz^j$ dla $|\theta z|\lt1$`, r`$q=-\theta z$; odwracanie MA(1)`]
        ]) },
      { t: 'text', title: r`Zbieżność bezwzględna i dlaczego $\sum|\psi_j|\lt\infty$`, html:
        DEF('Bezwzględna sumowalność', r`$\sum_j|a_j|\lt\infty$ — suma <b>wartości bezwzględnych</b> jest skończona.`) +
        r`<p><b>Po co wartości bezwzględne?</b> Szereg $1-\frac12+\frac13-\frac14+\dots$ jest zbieżny, ale $1+\frac12+\frac13+\dots$ — nie. Zbieżność „bez modułów” może wynikać z przypadkowego znoszenia się plusów i minusów; wtedy przestawienie wyrazów zmienia sumę! Przy bezwzględnej zbieżności:</p>
        <ul><li>kolejność sumowania nie ma znaczenia — wolno zamieniać $\sum_j\sum_k$ na $\sum_k\sum_j$;</li>
        <li>wolno wymnażać szeregi (iloczyn dwóch bezwzględnie zbieżnych jest bezwzględnie zbieżny);</li>
        <li>$\sum a_j^2\le\big(\sum|a_j|\big)^2\lt\infty$ — bo $(\sum|a_j|)^2=\sum_j\sum_k|a_j||a_k|$ zawiera wszystkie $a_j^2$ (na przekątnej) plus nieujemne wyrazy mieszane.</li></ul>` +
        KEY(r`W szeregach czasowych $\sum|\psi_j|\lt\infty$ znaczy: <b>stare szoki muszą być zapominane dostatecznie szybko</b>. Wtedy $X_t=\sum\psi_je_{t-j}$ ma sens (skończona wariancja $\sigma^2\sum\psi_j^2$) i wolno na nim robić wszystkie operacje na sumach.`) },
      { t: 'num', q: r`Oblicz $\sum_{j=0}^\infty0.6^{2j}$.`, a: 1.5625, tol: 0.001, why: r`$q=0.36$: $\frac1{1-0.36}=\frac1{0.64}=1.5625$.` },
      { t: 'quiz', q: r`Który ciąg <b>nie</b> jest bezwzględnie sumowalny?`,
        o: [r`$a_j=1/(j+1)$`, r`$a_j=(-0.9)^j$`, r`$a_j=1/(j+1)^2$`, r`$a_j=0.5^j\cos j$`], a: 0,
        why: r`$\sum\frac1{j+1}$ to szereg harmoniczny — rozbieżny (rośnie jak $\ln m$). Pozostałe: geometryczny, $\sum1/j^2=\pi^2/6$, a $|0.5^j\cos j|\le0.5^j$.` }
    ] },
    /* ---------------- L4 ---------------- */
    { id: 'l4', title: 'Liczby zespolone i pierwiastki wielomianów', steps: [
      { t: 'text', title: 'Po co nam liczby zespolone?', html: r`
        <p>Warunki przyczynowości i odwracalności mówią o pierwiastkach wielomianów $\Phi(z)$, $\Theta(z)$. Nawet wielomian o rzeczywistych współczynnikach może nie mieć pierwiastków rzeczywistych (np. $1+z^2$). Żeby <b>zawsze</b> móc mówić o pierwiastkach, rozszerzamy liczby do zespolonych.</p>` +
        DEF('Liczba zespolona', r`$z=a+bi$, gdzie $a,b\in\mathbb R$, a $i^2=-1$. $a=\mathrm{Re}\,z$ (część rzeczywista), $b=\mathrm{Im}\,z$ (urojona). Rysujemy ją jako punkt $(a,b)$ na płaszczyźnie.`) +
        DEF('Moduł', r`$|z|=\sqrt{a^2+b^2}$ — <b>odległość punktu od zera</b>. Dla liczby rzeczywistej to zwykła wartość bezwzględna.`) +
        DEF('Sprzężenie', r`$\bar z=a-bi$ (odbicie względem osi poziomej). $z\bar z=a^2+b^2=|z|^2$.`) +
        DEF(r`Koło jednostkowe`, r`$\{z\in\mathbb C:|z|\le1\}$ — wszystkie punkty w odległości $\le1$ od zera (koło o promieniu 1 z brzegiem). „Poza kołem jednostkowym” = $|z|>1$.`) },
      { t: 'text', title: 'Postać wykładnicza i potęgi', html: r`
        <p>Każdą liczbę zespoloną $\ne0$ można zapisać przez <b>odległość od zera</b> $r=|z|$ i <b>kąt</b> $\omega$ (mierzony od dodatniej półosi rzeczywistej):</p>
        $$z=r(\cos\omega+i\sin\omega)=re^{i\omega}\qquad(\text{wzór Eulera: }e^{i\omega}=\cos\omega+i\sin\omega).$$
        <p><b>Dlaczego to wygodne:</b> mnożenie zamienia się w „mnożymy moduły, dodajemy kąty”: $r_1e^{i\omega_1}\cdot r_2e^{i\omega_2}=r_1r_2e^{i(\omega_1+\omega_2)}$. Stąd potęgi:</p>
        $$z^h=r^he^{ih\omega}=r^h\big(\cos h\omega+i\sin h\omega\big).$$
        <p>Gdy $r\lt1$: $r^h\to0$ — potęgi <b>maleją</b>. Gdy $r>1$: <b>rosną</b>. Kąt $h\omega$ sprawia, że punkt się <b>kręci</b> — stąd oscylacje.</p>` },
      { t: 'viz', title: 'Spirala potęg', viz: 'complexPowers',
        read: r`<p><b>Lewy wykres:</b> kolejne potęgi $\lambda^0=1$ (żółta kropka), $\lambda^1,\lambda^2,\dots$ Każda następna jest obrócona o kąt $\omega$ i ma moduł pomnożony przez $r$. Dlatego tworzą <b>spiralę</b>: do środka gdy $r\lt1$, na zewnątrz gdy $r>1$.</p>
        <p><b>Prawy wykres:</b> rzut tej spirali na oś poziomą: $\mathrm{Re}(\lambda^h)=r^h\cos(h\omega)$. Widać <b>cosinusa</b> (od kręcenia) w <b>kurczącej się obwiedni</b> $\pm r^h$ (od modułu).</p>
        <p><b>Co charakterystyczne:</b> $\omega=0$ — brak kręcenia, czysty zanik wykładniczy (jak ACF AR(1) z $\phi>0$). $\omega=\pi$ — obrót o pół okręgu w każdym kroku: znak zmienia się co krok (jak AR(1) z $\phi\lt0$). Pośrednie $\omega$ — tłumione fale o okresie $2\pi/\omega$ (AR(2) z pierwiastkami zespolonymi).</p>` },
      { t: 'text', title: 'Pierwiastki wielomianu', html:
        THM('Zasadnicze twierdzenie algebry', r`Wielomian stopnia $p\ge1$ o współczynnikach zespolonych ma dokładnie $p$ pierwiastków zespolonych (licząc z krotnościami): $\ \Phi(z)=c\,(z-z_1)(z-z_2)\cdots(z-z_p)$.`) +
        r`<p>Jeśli współczynniki są <b>rzeczywiste</b>, pierwiastki zespolone występują w <b>parach sprzężonych</b> $z,\bar z$ (ten sam moduł!).</p>
        <h3>Wielomian kwadratowy $c_0+c_1z+c_2z^2$</h3>
        <p>$\Delta=c_1^2-4c_2c_0$. Gdy $\Delta\ge0$: $z_{1,2}=\frac{-c_1\pm\sqrt\Delta}{2c_2}$ (rzeczywiste). Gdy $\Delta\lt0$: $z_{1,2}=\frac{-c_1\pm i\sqrt{-\Delta}}{2c_2}$ (sprzężone).</p>
        <p><b>Wzory Viète’a</b> (przydatne do szybkiej oceny): $z_1z_2=\frac{c_0}{c_2}$, $z_1+z_2=-\frac{c_1}{c_2}$.</p>` +
        EX(r`$\Phi(z)=1-z+0.5z^2$: $\Delta=1-2=-1\lt0$, $z_{1,2}=\frac{1\pm i}{1}=1\pm i$. Moduł $|1\pm i|=\sqrt2\approx1.41>1$ ⇒ oba poza kołem jednostkowym ⇒ AR(2) $X_t=X_{t-1}-0.5X_{t-2}+e_t$ jest przyczynowy.`) +
        KEY(r`„Pierwiastki poza kołem jednostkowym” = <b>każdy</b> pierwiastek ma moduł większy niż 1. Wystarczy jeden pierwiastek z $|z|\le1$, by warunek nie zachodził.`) },
      { t: 'num', q: r`Oblicz moduł liczby $z=0.6+0.8i$.`, a: 1, tol: 0.001, why: r`$\sqrt{0.36+0.64}=1$ — leży dokładnie na okręgu jednostkowym.` },
      { t: 'quiz', q: r`$\Theta(z)=1+0.25z^2$. Gdzie leżą pierwiastki?`,
        o: [r`$z=\pm2i$, $|z|=2$ — poza kołem`, r`$z=\pm0.5$ — w kole`, r`$z=\pm0.5i$ — w kole`, r`brak pierwiastków`], a: 0,
        why: r`$0.25z^2=-1\Rightarrow z^2=-4\Rightarrow z=\pm2i$. Moduł 2 > 1. (Pierwiastków rzeczywistych brak — ale zespolone są zawsze.)` }
    ] },
    /* ---------------- L5 ---------------- */
    { id: 'l5', title: 'Szeregi potęgowe i funkcje analityczne — po ludzku', steps: [
      { t: 'text', title: 'Szereg potęgowy = „nieskończony wielomian”', html:
        DEF('Szereg potęgowy', r`$\displaystyle f(z)=\sum_{j=0}^\infty a_jz^j=a_0+a_1z+a_2z^2+\dots$`) +
        r`<p>Wielomian, który się nie kończy. Dla jednych $z$ ta suma jest skończona, dla innych „wybucha”. Kluczowy fakt:</p>` +
        THM('Koło zbieżności', r`Dla każdego szeregu potęgowego istnieje liczba $R\in[0,\infty]$ (<b>promień zbieżności</b>) taka, że szereg jest <b>bezwzględnie zbieżny</b> dla $|z|\lt R$ i rozbieżny dla $|z|>R$.`) +
        r`<p>Czyli obszar zbieżności to zawsze <b>koło</b> wokół zera. Przykład: $\sum z^j=\frac1{1-z}$ ma $R=1$ — zbieżny w kole jednostkowym, a przy $z=1$ funkcja $\frac1{1-z}$ ma „dziurę” (dzielenie przez zero).</p>
        <p><b>Ważna konsekwencja:</b> jeśli $|z_0|\lt R$, to $\sum|a_j||z_0|^j\lt\infty$. W szczególności, gdy $R>1$, możemy wziąć $z_0=r$ z $1\lt r\lt R$ i dostać $\sum|a_j|\le\sum|a_j|r^j\lt\infty$ (bo $r^j\ge1$). <b>Czyli $R>1$ ⇒ współczynniki są bezwzględnie sumowalne.</b> Ten ruch pojawia się w każdym dowodzie przyczynowości/odwracalności.</p>` },
      { t: 'text', title: 'Funkcja analityczna — co to i po co?', html:
        DEF('Funkcja analityczna (po ludzku)', r`Funkcja jest <b>analityczna</b> w kole $|z|\lt R$, jeśli w tym kole <b>da się ją zapisać jako szereg potęgowy</b> $\sum a_jz^j$ (zbieżny w całym tym kole). Innymi słowy: lokalnie zachowuje się jak „nieskończony wielomian” — jest gładka, bez skoków, dziur ani nieskończoności.`) +
        r`<p><b>Jak rozpoznać, czy funkcja jest analityczna w danym kole?</b> Dla funkcji, które nas interesują (ilorazy wielomianów, np. $\frac1{\Phi(z)}$, $\frac{\Theta(z)}{\Phi(z)}$) reguła jest prosta:</p>` +
        KEY(r`Funkcja wymierna $\frac{P(z)}{Q(z)}$ jest analityczna wszędzie tam, gdzie <b>mianownik $Q(z)\ne0$</b>. Jej szereg potęgowy wokół 0 zbiega w kole, którego promień = <b>odległość od zera do najbliższego pierwiastka mianownika</b>.`) +
        r`<h3>Po co to w szeregach czasowych?</h3>
        <ol><li>Mamy równanie $\Phi(B)X_t=e_t$ i chcemy „podzielić przez $\Phi(B)$”, żeby dostać $X_t=\frac1{\Phi(B)}e_t=\sum\psi_je_{t-j}$.</li>
        <li>„Dzielenie przez operator” ma sens, gdy $\frac1{\Phi(z)}$ da się zapisać jako szereg potęgowy $\sum\psi_jz^j$ — wtedy podstawiamy $B$ za $z$.</li>
        <li>Żeby nowy filtr dawał <b>skończoną</b> wariancję, potrzeba $\sum|\psi_j|\lt\infty$ — a to zachodzi, gdy szereg zbiega także w $z=1$ i trochę dalej, czyli promień $R>1$.</li>
        <li>$R$ = odległość do najbliższego pierwiastka $\Phi$. Więc $R>1\iff$ <b>wszystkie pierwiastki $\Phi$ mają moduł $>1$</b>.</li></ol>
        <p>To jest cała logika warunku „pierwiastki poza kołem jednostkowym”!</p>` },
      { t: 'viz', title: 'Zobacz związek pierwiastka i współczynników', viz: 'powerSeries',
        read: r`<p>Bierzemy najprostszą funkcję z jednym pierwiastkiem mianownika w punkcie $a$: $\frac1{1-z/a}$. Jej szereg to $\sum(z/a)^j$, czyli współczynniki $c_j=a^{-j}$ (szereg geometryczny z $q=z/a$).</p>
        <p><b>Górny lewy:</b> współczynniki $c_j$. Gdy $|a|>1$ maleją geometrycznie (tym szybciej, im dalej $a$ od koła). Gdy $a\lt0$, znaki się przeplatają. Gdy $|a|\le1$ — rosną lub stoją w miejscu.</p>
        <p><b>Górny prawy:</b> położenie pierwiastka względem koła jednostkowego (zielony = poza, czerwony = w środku lub na brzegu).</p>
        <p><b>Dolny:</b> sumy częściowe $\sum|c_j|$. Jeśli się <b>wypłaszczają</b> — współczynniki są sumowalne (dobry filtr). Jeśli rosną bez końca — nie da się zbudować filtra.</p>
        <p><b>Wniosek:</b> dokładnie w tym miejscu, w którym pierwiastek przechodzi przez okrąg $|a|=1$, zmienia się zachowanie. Dla AR(1): $\Phi(z)=1-\phi z$ ma pierwiastek $a=1/\phi$, więc $\psi_j=\phi^j$ — to dokładnie ten obrazek.</p>` },
      { t: 'text', title: 'Mnożenie szeregów = składanie filtrów', html: r`
        <p>Iloczyn dwóch szeregów potęgowych liczy się „jak wielomiany”, zbierając wyrazy przy tej samej potędze (${G('splot', 'Splot (konwolucja)')}):</p>
        $$\Big(\sum_ja_jz^j\Big)\Big(\sum_kb_kz^k\Big)=\sum_m\Big(\sum_{j=0}^ma_jb_{m-j}\Big)z^m.$$
        <p>Operatory $B$ mnożą się identycznie, bo $B^jB^k=B^{j+k}$ (przesunąć o $j$, potem o $k$ = przesunąć o $j+k$). Dlatego:</p>
        $$\Phi(z)\Psi(z)=1\quad\Longrightarrow\quad\Phi(B)\Psi(B)=1\quad\Longrightarrow\quad\Phi(B)\big(\Psi(B)e_t\big)=e_t.$$
        <p>Tożsamość dla liczb $z$ przenosi się na tożsamość dla operatorów — o ile szeregi są bezwzględnie zbieżne (żeby sumy w $L^2$ miały sens).</p>
        <h3>Porównywanie współczynników</h3>
        <p>Dwa szeregi potęgowe są równe (w kole zbieżności) ⇔ mają <b>te same współczynniki</b>. Przykład: z $\Phi(z)\Psi(z)=\Theta(z)$ porównujemy współczynniki przy $z^k$ i dostajemy rekurencję na $\psi_k$.</p>` },
      { t: 'quiz', q: r`Funkcja $\frac{1}{(1-0.5z)(1+0.8z)}$ — jaki jest promień zbieżności jej szeregu potęgowego wokół 0?`,
        o: [r`$1.25$`, r`$2$`, r`$0.5$`, r`$0.8$`], a: 0,
        why: r`Pierwiastki mianownika: $z=2$ i $z=-1.25$. Najbliższy zera ma moduł 1.25. $R=1.25>1$, więc współczynniki są bezwzględnie sumowalne — to byłby przyczynowy AR(2).` }
    ] },
    /* ---------------- L6 ---------------- */
    { id: 'l6', title: 'Zbieżność w L² i zamiana granicy z sumą', steps: [
      { t: 'text', title: 'Co znaczy, że szereg zmiennych losowych zbiega?', html: r`
        <p>$X_t=\sum_{j=0}^\infty\psi_je_{t-j}$ to suma <b>nieskończenie wielu zmiennych losowych</b>. Co to w ogóle znaczy?</p>` +
        DEF('Zbieżność w $L^2$ (średniokwadratowa)', r`Ciąg $S_m$ zbiega do $X$ w $L^2$, gdy $E\big[(S_m-X)^2\big]\to0$ — średni kwadrat błędu dąży do zera.`) +
        r`<p>Dla $S_m=\sum_{j=0}^m\psi_je_{t-j}$ (sumy częściowe):</p>` +
        STEPS([
          [r`$E[(S_M-S_m)^2]=\mathrm{Var}\Big(\sum_{j=m+1}^M\psi_je_{t-j}\Big)$`, r`różnica sum częściowych to „ogon” od $m+1$ do $M$; średnia 0`],
          [r`$=\sigma^2\sum_{j=m+1}^M\psi_j^2$`, r`K8: szoki nieskorelowane, więc wariancja sumy = suma wariancji`],
          [r`$\to0$ gdy $m,M\to\infty$`, r`bo $\sum\psi_j^2\lt\infty$ — ogony zbieżnego szeregu dążą do zera`]
        ]) +
        r`<p>Ciąg, w którym wyrazy stają się dowolnie bliskie sobie, ma granicę (to tzw. <b>zupełność</b> przestrzeni $L^2$). Więc $X_t$ istnieje i $\mathrm{Var}(X_t)=\sigma^2\sum\psi_j^2$.</p>` +
        KEY(r`W praktyce: dla bezwzględnie sumowalnych współczynników nieskończone sumy zmiennych losowych zachowują się „jak skończone”: wolno wyciągać $E$ i $\mathrm{Cov}$ do środka sumy, zamieniać kolejność sum, składać filtry.`) },
      { t: 'text', title: 'Kiedy wolno zamienić granicę z sumą?', html: r`
        <p>Pytanie: czy $\lim_n\sum_ha_{n,h}=\sum_h\lim_na_{n,h}$? <b>Nie zawsze!</b></p>` +
        EX(r`$a_{n,h}=1$ gdy $h=n$, inaczej 0. Dla każdego ustalonego $h$: $a_{n,h}\to0$ (bo $n$ w końcu przekroczy $h$). Więc $\sum_h\lim_na_{n,h}=0$. Ale $\sum_ha_{n,h}=1$ dla każdego $n$, więc $\lim_n\sum_h=1$. <b>Różne wyniki!</b> „Masa” uciekła do nieskończoności.`) +
        THM('Lebesgue’a o zbieżności zmajoryzowanej (wersja dla sum)', r`Jeśli (1) $a_{n,h}\to b_h$ dla każdego $h$, (2) istnieje ciąg $c_h$ niezależny od $n$, z $|a_{n,h}|\le c_h$ (<b>majoranta</b>), oraz (3) $\sum_hc_h\lt\infty$, to $\lim_n\sum_ha_{n,h}=\sum_hb_h$.`) +
        INT(r`Majoranta to „sufit”, którego żaden $a_{n,h}$ nie przebija. Skoro pod tym sufitem jest skończona „ilość miejsca” ($\sum c_h\lt\infty$), masa nie ma gdzie uciec do nieskończoności. W przykładzie wyżej najmniejsza majoranta to $c_h=1$ dla wszystkich $h$ — jej suma jest nieskończona, więc twierdzenie nie działa.`) +
        NOTE(r`W oryginale twierdzenie mówi o całkach względem miary. Suma to całka względem <b>miary liczącej</b> na $\mathbb Z$ (każdy punkt waży 1) — dlatego można go użyć do szeregów. Używamy go w Krainie 3 (wariancja średniej).`) },
      { t: 'quiz', q: r`Mamy $a_{n,h}=(1-|h|/n)\gamma(h)$ dla $|h|\lt n$ (0 dla $|h|\ge n$). Jaka jest dobra majoranta?`,
        o: [r`$c_h=|\gamma(h)|$`, r`$c_h=\gamma(h)$`, r`$c_h=1$`, r`$c_h=n|\gamma(h)|$`], a: 0,
        why: r`$0\le1-|h|/n\le1$, więc $|a_{n,h}|\le|\gamma(h)|$; nie zależy od $n$ i przy założeniu $\sum|\gamma(h)|\lt\infty$ jest sumowalna. $\gamma(h)$ bez modułu może być ujemne (nie jest „sufitem”), a $n|\gamma(h)|$ zależy od $n$.` }
    ] },
    /* ---------------- L7 ---------------- */
    { id: 'l7', title: 'Testowanie hipotez w pigułce', steps: [
      { t: 'text', title: 'Słownik testowania', html: r`
        <table class="t">
        <tr><td><b>Hipoteza zerowa $H_0$</b></td><td>„nic ciekawego się nie dzieje”, np. $\rho(1)=\dots=\rho(h)=0$ (brak autokorelacji)</td></tr>
        <tr><td><b>Hipoteza alternatywna $H_1$</b></td><td>to, co chcemy wykryć, np. „któraś $\rho(j)\ne0$”</td></tr>
        <tr><td><b>Statystyka testowa</b></td><td>liczba policzona z danych, np. $Q_{LB}$; jej rozkład <b>przy prawdziwej $H_0$</b> znamy (dokładnie lub w przybliżeniu)</td></tr>
        <tr><td><b>Poziom istotności $\alpha$</b></td><td>akceptowane ryzyko fałszywego alarmu (odrzucenia prawdziwej $H_0$), zwykle 5%</td></tr>
        <tr><td><b>Wartość krytyczna</b></td><td>próg; jeśli statystyka go przekracza — odrzucamy $H_0$. Np. $\chi^2_{0.95}(3)=7.815$: przy $H_0$ tylko 5% prób daje więcej</td></tr>
        <tr><td><b>p-wartość</b></td><td>prawdopodobieństwo (przy $H_0$) wyniku co najmniej tak skrajnego jak nasz. Odrzucamy, gdy $p\lt\alpha$</td></tr></table>` +
        WARN(r`<b>Nieodrzucenie $H_0$ ≠ udowodnienie $H_0$.</b> „Brak podstaw do odrzucenia” znaczy tylko: dane nie są sprzeczne z $H_0$. Może po prostu próba jest za mała, żeby coś wykryć.`) },
      { t: 'text', title: 'Skąd 1.96 i skąd χ²?', html: r`
        <p><b>1.96:</b> dla $Z\sim N(0,1)$: $P(|Z|\le1.96)=0.95$. Jeśli $\hat\rho(h)\approx N(0,\frac1n)$, to $\sqrt n\hat\rho(h)\approx N(0,1)$, więc $P\big(|\hat\rho(h)|\le\frac{1.96}{\sqrt n}\big)\approx0.95$. Stąd pasmo $\pm1.96/\sqrt n$.</p>
        <p><b>χ²:</b> rozkład chi-kwadrat z $h$ stopniami swobody to z definicji rozkład sumy $Z_1^2+\dots+Z_h^2$ dla niezależnych $Z_i\sim N(0,1)$. Jeśli $\sqrt n\hat\rho(j)\approx N(0,1)$ niezależnie, to $n\sum_{j=1}^h\hat\rho^2(j)\approx\chi^2_h$ — to jest statystyka Boxa–Pierce’a.</p>
        <p><b>Rozkład asymptotyczny</b> („$\dot\sim$”): obowiązuje w przybliżeniu, coraz dokładniej gdy $n\to\infty$.</p>` },
      { t: 'quiz', q: r`Test daje p-wartość 0.21 przy $\alpha=0.05$. Wniosek:`,
        o: ['Brak podstaw do odrzucenia H₀', 'Przyjmujemy H₀ jako udowodnioną', 'Odrzucamy H₀', 'Odrzucamy H₁'], a: 0,
        why: r`$0.21>0.05$ — nie odrzucamy. Ale nie „udowadniamy” $H_0$ — to subtelna, często sprawdzana różnica.` }
    ] }
  ]
});

Gloss('Liniowość wartości oczekiwanej', r`$E[\sum a_iX_i+c]=\sum a_iE[X_i]+c$ — zawsze, bez założeń o zależności.`, 'w0/l1/1');
Gloss('Kowariancja', r`$\mathrm{Cov}(X,Y)=E[(X-EX)(Y-EY)]=E[XY]-EX\,EY$. Dla zmiennych o średniej 0: $E[XY]$.`, 'w0/l1/2');
Gloss('Dwuliniowość kowariancji', r`$\mathrm{Cov}(\sum_ia_iX_i,\sum_kb_kY_k)=\sum_i\sum_ka_ib_k\mathrm{Cov}(X_i,Y_k)$. Sumy i stałe „wychodzą” z kowariancji; stałe dodawane znikają.`, 'w0/l1/3');
Gloss('Wariancja sumy', r`$\mathrm{Var}(\sum a_iX_i)=\sum_i\sum_ka_ia_k\mathrm{Cov}(X_i,X_k)$; dla nieskorelowanych $=\sum a_i^2\mathrm{Var}X_i$.`, 'w0/l1/3');
Gloss('Nieskorelowanie', r`$\mathrm{Cov}(X,Y)=0$. Słabsze od niezależności (np. $X$ i $X^2$ dla $X\sim N(0,1)$).`, 'w0/l1/6');
Gloss('Indykator (funkcja wskaźnikowa)', r`$\mathbb 1\{A\}=1$ gdy warunek $A$ prawdziwy, $0$ gdy fałszywy. Np. $\mathrm{Cov}(e_a,e_b)=\sigma^2\mathbb 1\{a=b\}$.`, 'w0/l2/1');
Gloss('Zamiana kowariancji na autokowariancję', r`Dla procesu słabo stacjonarnego $\mathrm{Cov}(X_a,X_b)=\gamma(b-a)=\gamma(a-b)$ — odejmij indeksy.`, 'w0/l2/0');
Gloss('Zwijanie podwójnej sumy', r`W $\sum_j\sum_k c_{jk}\mathrm{Cov}(e_{\cdot},e_{\cdot})$ przeżywają tylko pary o tym samym momencie czasu — zostaje jedna suma po „przekątnej”.`, 'w0/l2/2');
Gloss('Szereg geometryczny', r`$\sum_{j\ge0}q^j=\frac1{1-q}$ dla $|q|\lt1$; skończony: $\sum_{j=0}^{m-1}q^j=\frac{1-q^m}{1-q}$.`, 'w0/l3/1');
Gloss('Liczba zespolona', r`$z=a+bi$, $i^2=-1$; moduł $|z|=\sqrt{a^2+b^2}$ = odległość od zera.`, 'w0/l4/0');
Gloss('Postać wykładnicza', r`$z=re^{i\omega}=r(\cos\omega+i\sin\omega)$; $z^h=r^he^{ih\omega}$.`, 'w0/l4/1');
Gloss('Zasadnicze twierdzenie algebry', r`Wielomian stopnia $p$ ma dokładnie $p$ pierwiastków zespolonych (z krotnościami).`, 'w0/l4/3');
Gloss('Szereg potęgowy', r`$\sum a_jz^j$ — „nieskończony wielomian”; zbieżny w kole $|z|\lt R$ (promień zbieżności).`, 'w0/l5/0');
Gloss('Promień zbieżności', r`$R$ taki, że $\sum a_jz^j$ zbiega bezwzględnie dla $|z|\lt R$. Dla $P/Q$: odległość do najbliższego pierwiastka $Q$.`, 'w0/l5/0');
Gloss('Funkcja analityczna', r`Funkcja, którą w danym kole da się zapisać jako zbieżny szereg potęgowy (lokalnie „nieskończony wielomian”). Iloraz wielomianów jest analityczny tam, gdzie mianownik ≠ 0. Służy do odwracania $\Phi(B)$, $\Theta(B)$.`, 'w0/l5/1');
Gloss('Splot (konwolucja)', r`Współczynniki iloczynu szeregów: $c_m=\sum_{j=0}^ma_jb_{m-j}$. Odpowiada składaniu filtrów.`, 'w0/l5/3');
Gloss('Zbieżność w L²', r`$E[(S_m-X)^2]\to0$. Dla $\sum\psi_je_{t-j}$ zachodzi, gdy $\sum\psi_j^2\lt\infty$.`, 'w0/l6/0');
Gloss('Majoranta', r`Ciąg/funkcja $c_h\ge|a_{n,h}|$ dla wszystkich $n$ — „sufit” w twierdzeniu Lebesgue’a.`, 'w0/l6/1');
Gloss('Hipoteza zerowa', r`$H_0$ — założenie „nic się nie dzieje”; test sprawdza, czy dane są z nią sprzeczne.`, 'w0/l7/0');
Gloss('p-wartość', r`Prawdopodobieństwo (przy $H_0$) wyniku co najmniej tak skrajnego jak zaobserwowany. Odrzucamy $H_0$, gdy $p\lt\alpha$.`, 'w0/l7/0');
Gloss('Wartość krytyczna', r`Próg statystyki testowej; jej przekroczenie ⇒ odrzucenie $H_0$. Np. $\chi^2_{0.95}(3)=7.815$, $z_{0.975}=1.96$.`, 'w0/l7/0');
