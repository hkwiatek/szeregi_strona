'use strict';
/* =========================================================
   KRAINA 4 — Wykład 4: Procesy MA(q)
   ========================================================= */
World({
  id: 'w4', num: 4, icon: '🌊', title: 'Morze Średnich Ruchomych', sub: 'Wykład 4: proces liniowy, MA(∞), MA(q), urywanie ACF (w teorii i w praktyce), odwracalność',
  lessons: [
    /* ---------------- L1 ---------------- */
    { id: 'l1', title: 'Proces liniowy i MA(∞)', steps: [
      { t: 'text', title: 'Szereg jako filtr białego szumu', html: r`
        <p>Po stacjonarności i ACF budujemy <b>parametryczne modele</b> części losowej. Ważna klasa: procesy liniowe, w szczególności średniej ruchomej (MA). Pomysł: wartość dziś to ważona suma „szoków” — bieżącego i dawnych.</p>` +
        DEF('1.1 Proces liniowy', r`$\{U_t\}\sim WN(0,\sigma^2)$. $\{X_t\}$ jest liniowy, jeśli $$X_t=\sum_{j=-\infty}^\infty\psi_jU_{t-j},\qquad\sum_{j=-\infty}^\infty|\psi_j|\lt\infty.$$ Operatorowo: $X_t=\psi(B)U_t$, $\psi(B)=\sum_j\psi_jB^j$ (bo $B^jU_t=U_{t-j}$).`) +
        DEF('1.2 MA(∞)', r`Proces liniowy z $\psi_j=0$ dla $j\lt0$: $X_t=\sum_{j=0}^\infty\psi_jU_{t-j}$ — tylko bieżące i przeszłe szoki.`) +
        INT(r`$\psi_j$ = „jak mocno szok sprzed $j$ kroków działa dziś”. Warunek ${G('$\\sum|\\psi_j|<\\infty$', 'Bezwzględna sumowalność')}: stare szoki zapominane dostatecznie szybko. Kontrprzykład: błądzenie losowe to $\psi_j=1$ dla wszystkich $j\ge0$ — warunek nie zachodzi (i proces nie jest stacjonarny).`) },
      { t: 'proof', title: 'Tw. 1.1: filtrowanie zachowuje stacjonarność',
        statement: r`$\{Y_t\}$ słabo stacjonarny, $EY_t=0$, ACVF $\gamma_Y$; $\sum|\psi_j|\lt\infty$ ⇒ $X_t=\sum_j\psi_jY_{t-j}$ słabo stacjonarny, $EX_t=0$, $$\gamma_X(h)=\sum_j\sum_k\psi_j\psi_k\gamma_Y(h+k-j);\qquad\text{dla }Y=U\sim WN:\ \gamma_X(h)=\sigma^2\sum_j\psi_j\psi_{j+h}.$$`,
        idea: r`Szereg ma sens w $L^2$; potem ${G('dwuliniowość', 'Dwuliniowość kowariancji')} wyciąga sumy z kowariancji, a ${G('zamiana na γ', 'Zamiana kowariancji na autokowariancję')} usuwa $t$.`,
        steps: [
          [r`<b>Istnienie:</b> $\big\|\psi_jY_{t-j}\big\|_{L^2}=\sqrt{E(\psi_jY_{t-j})^2}=|\psi_j|\sqrt{\gamma_Y(0)}$, a $\sum_j|\psi_j|\sqrt{\gamma_Y(0)}\lt\infty$.`, r`Suma „długości” składników skończona ⇒ szereg zbiega w $L^2$ (Kraina 0, lekcja 6). Na takim szeregu wolno wyciągać $E$ i $\mathrm{Cov}$ wyraz po wyrazie.`],
          [r`$E[X_t]=\sum_j\psi_jE[Y_{t-j}]=\sum_j\psi_j\cdot0=0$.`, r`Liniowość $E$ (uzasadniona zbieżnością w $L^2$).`],
          [r`$\gamma_X(h)=\mathrm{Cov}(X_{t+h},X_t)=\mathrm{Cov}\Big(\sum_j\psi_jY_{t+h-j},\ \sum_k\psi_kY_{t-k}\Big)$.`, r`Definicja + rozpisanie $X_{t+h}$ (każde $t$ zamienione na $t+h$) i $X_t$. Drugi indeks inną literą — to dwie niezależne sumy.`],
          [r`$=\sum_j\sum_k\psi_j\psi_k\,\mathrm{Cov}(Y_{t+h-j},Y_{t-k})$.`, r`Dwuliniowość (K6).`],
          [r`$=\sum_j\sum_k\psi_j\psi_k\,\gamma_Y(h+k-j)$.`, r`Odejmujemy indeksy: $(t+h-j)-(t-k)=h+k-j$. $t$ znika — wynik zależy tylko od $h$ ⇒ warunek 3.`],
          [r`Zbieżność: $|\gamma_Y(r)|\le\gamma_Y(0)$ ⇒ $\sum_{j,k}|\psi_j\psi_k\gamma_Y(\cdot)|\le\gamma_Y(0)\big(\sum_j|\psi_j|\big)^2\lt\infty$.`, r`Ograniczoność ACVF + iloczyn dwóch skończonych sum. Szereg bezwzględnie zbieżny — kolejność sumowania obojętna.`],
          [r`<b>Biały szum:</b> $\gamma_U(r)=\sigma^2\mathbb 1\{r=0\}$, więc $\gamma_X(h)=\sigma^2\sum_j\sum_k\psi_j\psi_k\mathbb 1\{h+k-j=0\}$.`, null],
          [r`$h+k-j=0\iff k=j-h$; dla każdego $j$ jeden $k$: $\ \gamma_X(h)=\sigma^2\sum_j\psi_j\psi_{j-h}=\sigma^2\sum_i\psi_{i+h}\psi_i$.`, r`${G('Zwijanie podwójnej sumy', 'Zwijanie podwójnej sumy')}. Na koniec zmiana indeksu $i=j-h$ (suma po wszystkich liczbach całkowitych).`]
        ],
        end: r`<b>Narzędzie:</b> znając $\psi_j$, ACVF dostajemy „za darmo”: $\gamma(h)=\sigma^2\sum_j\psi_j\psi_{j+h}$. Użyjemy dla MA, AR, ARMA.` },
      { t: 'quiz', q: r`Który ciąg nie definiuje procesu liniowego?`, o: [r`$\psi_j=1$, $j\ge0$`, r`$\psi_j=0.5^j$`, r`$\psi_0=1,\psi_1=0.3$`, r`$\psi_j=(-0.9)^j$`], a: 0, why: r`$\sum|\psi_j|=\infty$.` }
    ] },
    /* ---------------- L2 ---------------- */
    { id: 'l2', title: 'MA(q): momenty i ACF — rozpisane do końca', steps: [
      { t: 'text', title: 'Definicja', html:
        DEF('1.3 MA(q)', r`$X_t=\mu+e_t+\theta_1e_{t-1}+\dots+\theta_qe_{t-q}$, $\ e_t\sim WN(0,\sigma^2)$, $\theta_q\ne0$. Operatorowo (dla $\mu=0$): $X_t=\Theta(B)e_t$, $\Theta(B)=1+\theta_1B+\dots+\theta_qB^q$.`) +
        r`<p>Konwencja: $\theta_0:=1$, wtedy $X_t=\mu+\sum_{j=0}^q\theta_je_{t-j}$. Uwaga 1.1: to MA(∞) z $\psi_0=1$, $\psi_j=\theta_j$ ($1\le j\le q$), $\psi_j=0$ ($j>q$). Stała $\mu$ zmienia średnią, nie autokowariancję (reguła K3).</p>` +
        INT(r`MA(q) ma <b>pamięć dokładnie q kroków</b>: szok $e_t$ wpływa na $X_t,\dots,X_{t+q}$ i znika bez śladu.`) },
      { t: 'proof', title: 'Tw. 2.1: wartość oczekiwana i wariancja MA(q)',
        statement: r`Każdy MA(q) ($q\lt\infty$) jest słabo stacjonarny niezależnie od $\theta$; $E X_t=\mu$; $\gamma(0)=\sigma^2(1+\theta_1^2+\dots+\theta_q^2)$.`,
        steps: [
          [r`$E[X_t]=E\Big[\mu+\sum_{j=0}^q\theta_je_{t-j}\Big]=\mu+\sum_{j=0}^q\theta_jE[e_{t-j}]=\mu$.`, r`Liniowość $E$; $E e_s=0$ dla każdego $s$ (definicja WN). Nie zależy od $t$.`],
          [r`$\mathrm{Var}(X_t)=\mathrm{Cov}(X_t,X_t)$.`, r`K1: wariancja to kowariancja zmiennej z samą sobą.`],
          [r`$=\mathrm{Cov}\Big(\mu+\sum_{i=0}^q\theta_ie_{t-i},\ \mu+\sum_{k=0}^q\theta_ke_{t-k}\Big)$.`, r`Wstawiamy definicję $X_t$ <b>dwa razy</b>, z różnymi literami indeksów ($i$ i $k$), bo to dwie osobne sumy.`],
          [r`$=\mathrm{Cov}\Big(\sum_{i=0}^q\theta_ie_{t-i},\ \sum_{k=0}^q\theta_ke_{t-k}\Big)$.`, r`K3: stała $\mu$ nie wpływa na kowariancję.`],
          [r`$=\sum_{i=0}^q\sum_{k=0}^q\theta_i\theta_k\,\mathrm{Cov}(e_{t-i},e_{t-k})$.`, r`K6: ${G('dwuliniowość', 'Dwuliniowość kowariancji')} — wyciągamy sumy i współczynniki.`],
          [r`$\mathrm{Cov}(e_{t-i},e_{t-k})=\begin{cases}\sigma^2,&t-i=t-k\iff i=k\\0,&i\ne k\end{cases}$`, r`<b>Własność białego szumu:</b> różne chwile są nieskorelowane; ta sama chwila daje wariancję $\sigma^2$. Warunek $t-i=t-k$ upraszcza się do $i=k$ ($t$ się skraca).`],
          [r`$=\sum_{i=0}^q\theta_i\theta_i\sigma^2=\sigma^2\sum_{i=0}^q\theta_i^2$.`, r`Z podwójnej sumy zostaje tylko „przekątna” $i=k$ — dla każdego $i$ jeden wyraz.`],
          [r`$=\sigma^2(1+\theta_1^2+\dots+\theta_q^2)$.`, r`$\theta_0=1$. Skończone, nie zależy od $t$.`]
        ],
        end: r`Stałość kowariancji przy przesunięciach — następne twierdzenie. Wniosek: MA(q) jest stacjonarny <b>dla dowolnych</b> $\theta$ (inaczej niż AR!).` },
      { t: 'proof', title: 'Tw. 2.2: autokowariancja i ACF MA(q)',
        statement: r`Dla $h\ge0$: $\gamma(h)=\sigma^2\sum_{j=0}^{q-h}\theta_j\theta_{j+h}$ gdy $0\le h\le q$, $\ \gamma(h)=0$ gdy $h>q$; $\ \rho(h)=\frac{\sum_{j=0}^{q-h}\theta_j\theta_{j+h}}{1+\theta_1^2+\dots+\theta_q^2}$ ($h\le q$), $\rho(h)=0$ ($h>q$).`,
        idea: r`Ten sam rachunek co dla wariancji, ale $X_{t+h}$ zamiast drugiego $X_t$. Przeżywają pary szoków z <b>tej samej chwili</b>.`,
        steps: [
          [r`$\gamma(h)=\mathrm{Cov}(X_{t+h},X_t)=\mathrm{Cov}\Big(\sum_{j=0}^q\theta_je_{t+h-j},\ \sum_{k=0}^q\theta_ke_{t-k}\Big)$.`, r`$X_{t+h}=\mu+\sum_j\theta_je_{(t+h)-j}$; $\mu$ znika (K3).`],
          [r`$=\sum_{j=0}^q\sum_{k=0}^q\theta_j\theta_k\,\mathrm{Cov}(e_{t+h-j},e_{t-k})$.`, r`K6.`],
          [r`$\mathrm{Cov}(e_{t+h-j},e_{t-k})\ne0\iff t+h-j=t-k\iff k=j-h$.`, r`Własność WN. Szok $e_{t+h-j}$ (z $X_{t+h}$) musi być <b>tym samym</b> szokiem co $e_{t-k}$ (z $X_t$).`],
          [r`Ograniczenia: $k=j-h\ge0\Rightarrow j\ge h$; $\ j\le q$. Więc $j\in\{h,\dots,q\}$.`, r`Indeks $k$ w sumie biegnie od 0 do $q$.`],
          [r`$\gamma(h)=\sigma^2\sum_{j=h}^q\theta_j\theta_{j-h}=\sigma^2\sum_{i=0}^{q-h}\theta_{i+h}\theta_i$.`, r`Zmiana indeksu $i=j-h$: gdy $j=h$, $i=0$; gdy $j=q$, $i=q-h$.`],
          [r`$h>q$: zbiór $\{h,\dots,q\}$ pusty ⇒ $\gamma(h)=0$.`, r`$X_t$ zależy od $e_t..e_{t-q}$, a $X_{t+h}$ od $e_{t+h}..e_{t+h-q}$. Dla $h>q$ najstarszy szok $X_{t+h}$ ($e_{t+h-q}$) jest nowszy niż najnowszy szok $X_t$ ($e_t$) — <b>brak wspólnych szoków</b>.`],
          [r`$\rho(h)=\gamma(h)/\gamma(0)$; $\gamma(-h)=\gamma(h)$.`, r`Dzielimy przez wariancję z Tw. 2.1: $\gamma(0)=\mathrm{Var}X_t=\sigma^2\sum_{j=0}^q\theta_j^2$ (z $\theta_0=1$).`]
        ],
        end: r`<b>Uwaga 2.1:</b> ACF MA(q) <b>urywa się</b> (zeruje) dla $h>q$ — podstawowe kryterium identyfikacji rzędu $q$ z próbkowej ACF. Następna lekcja: jak to robić w praktyce.` },
      { t: 'viz', title: 'Tabelka szoków', viz: 'doubleSum', opts: { q: 2, h: 1 },
        read: r`<p>To rachunek z dowodu Tw. 2.2 ($\gamma(h)=\sigma^2\sum_{j=0}^{q-|h|}\theta_j\theta_{j+|h|}$ dla $|h|\le q$, $0$ dla $|h|>q$) w formie tabelki. Kratka $(j,k)$ = składnik $\theta_j\theta_k\mathrm{Cov}(e_{t+h-j},e_{t-k})$. Świeci, gdy oba szoki są z tej samej chwili.</p>
        <p>Zwiększaj $h$: świecąca przekątna przesuwa się, ubywa jej kratek ($q+1-h$ kratek), a przy $h>q$ znika — $\gamma(h)=0$. Zwiększaj $q$: przekątna dłuższa, ACF „żyje” dłużej.</p>` },
      { t: 'viz', title: 'Laboratorium MA(q)', viz: 'maProcess',
        read: r`<p><b>Górny:</b> realizacja procesu. <b>Lewy dolny:</b> teoretyczna ACF (słupki, z wzoru Tw. 2.2: $\rho(h)=\sum_{j=0}^{q-h}\theta_j\theta_{j+h}\big/\sum_{j=0}^q\theta_j^2$ dla $h\le q$, $0$ dalej) i próbkowa (kropki, z symulacji $n=400$) oraz pasmo $\pm1.96/\sqrt n$. <b>Prawy dolny:</b> pierwiastki $\Theta(z)$ na tle koła jednostkowego.</p>
        <p><b>Co charakterystyczne:</b> teoretyczne słupki są niezerowe tylko dla $h\le q$, potem dokładnie 0. Kropki próbkowe przy $h>q$ <b>nie są</b> zerami — losowo skaczą wokół zera w obrębie pasma. To główna trudność praktyczna (następna lekcja).</p>
        <p>Przy $\theta_1>0$ realizacja jest gładsza (sąsiednie wartości dzielą szok z tym samym znakiem ⇒ $\rho(1)>0$); przy $\theta_1\lt0$ — bardziej poszarpana ($\rho(1)\lt0$).</p>
        <p><b>Pierwiastki:</b> wpływają na odwracalność (lekcja 4), <b>nie</b> na stacjonarność — MA jest stacjonarny zawsze.</p>` },
      { t: 'num', q: r`MA(1): $X_t=e_t+0.5e_{t-1}$. $\rho(1)$?`, a: 0.4, tol: 0.001, why: r`$\frac{\theta}{1+\theta^2}=\frac{0.5}{1.25}$.` },
      { t: 'quiz', q: r`Największe możliwe $|\rho(1)|$ w MA(1)?`, o: ['0.5', '1', '0.25', 'dowolnie bliskie 1'], a: 0,
        why: r`$f(\theta)=\frac\theta{1+\theta^2}$, $f'(\theta)=\frac{1-\theta^2}{(1+\theta^2)^2}=0\iff\theta=\pm1$, $f(\pm1)=\pm\frac12$. Próbkowa ACF z jednym słupkiem 0.8 to <b>nie</b> MA(1).` }
    ] },
    /* ---------------- L3 ---------------- */
    { id: 'l3', title: 'Co znaczy „ACF urywa się po q” — i jak to sprawdzić?', steps: [
      { t: 'text', title: 'Teoria vs praktyka', html: r`
        <p><b>W teorii:</b> „ACF urywa się po $q$” znaczy $\rho(q)\ne0$ oraz $\rho(h)=0$ <b>dokładnie</b> dla wszystkich $h>q$.</p>
        <p><b>W praktyce</b> mamy tylko próbkową $\hat\rho(h)$, która <b>nigdy</b> nie jest dokładnie zerem — nawet gdy prawdziwe $\rho(h)=0$, $\hat\rho(h)$ losowo waha się wokół zera. Pytanie brzmi więc: <i>czy odchylenie od zera jest większe, niż można by przypisać przypadkowi?</i> Odpowiada na to pasmo ufności.</p>` +
        DEF('Urywanie się (praktycznie)', r`Próbkowa ACF „urywa się po $q$”, jeśli $\hat\rho(q)$ wyraźnie wychodzi poza pasmo, a <b>wszystkie</b> (lub prawie wszystkie — ok. 5% wyjątków to norma) $\hat\rho(h)$ dla $h>q$ leżą w paśmie.`) +
        r`<h3>Które pasmo?</h3>
        <ul><li><b>Pasmo iid $\pm1.96/\sqrt n$</b> — poprawne, gdy proces jest białym szumem. Dobre do pytania „czy jest jakakolwiek zależność?”.</li>
        <li><b>Pasmo Bartletta dla MA</b>: jeśli proces to MA($q$), to dla $h>q$ (Kraina 3): $$\mathrm{Var}\,\hat\rho(h)\approx\frac1n\Big(1+2\sum_{j=1}^q\rho^2(j)\Big).$$ Przy sprawdzaniu, czy $\hat\rho(h)$ jest istotne, zakładamy roboczo MA($h-1$) i wstawiamy próbkowe wartości: $$\pm1.96\sqrt{\frac1n\Big(1+2\sum_{j=1}^{h-1}\hat\rho^2(j)\Big)}.$$ To pasmo <b>rośnie</b> z $h$ — im więcej dużych korelacji wcześniej, tym większa niepewność dalszych.</li></ul>` +
        INT(r`Dlaczego szersze? Nawet gdy $\rho(h)=0$, estymator $\hat\rho(h)$ „dziedziczy” losowość z zależności między obserwacjami. Gdy dane są skorelowane, mamy de facto mniej niezależnej informacji, więc każdy estymator jest mniej dokładny (por. wariancja średniej w Krainie 3).`) },
      { t: 'text', title: 'Procedura krok po kroku', html:
        HOW(r`<ol>
        <li><b>Upewnij się, że szereg jest stacjonarny</b> (Kraina 2). Bardzo wolno gasnąca ACF = najpierw różnicuj/usuń trend.</li>
        <li><b>Narysuj próbkową ACF</b> do opóźnienia ok. $n/4$ (ale nie więcej niż ~40) z pasmem.</li>
        <li><b>Idź od $h=1$ w górę</b> i znajdź <b>ostatnie</b> opóźnienie, którego słupek wyraźnie wychodzi poza pasmo, takie, że <b>za nim</b> wszystko jest w paśmie (dopuszczając pojedynczy, niewielki wyskok daleko — ok. 5% fałszywych alarmów).</li>
        <li><b>To opóźnienie to kandydat na $\hat q$.</b></li>
        <li><b>Porównaj z kształtem</b>: urywanie = nagłe przejście „duże → w paśmie”. Jeśli słupki maleją <b>stopniowo</b> (geometrycznie, falami) i powoli wchodzą w pasmo — to raczej <b>gaśnięcie</b>, typowe dla AR/ARMA, nie dla MA. Wtedy sprawdź PACF (Kraina 6).</li>
        <li><b>Dopasuj MA($\hat q$)</b> i sprawdź reszty (ACF reszt w paśmie, test Ljunga–Boxa nie odrzuca). Jeśli nie — wróć do punktu 3.</li></ol>`) +
        WARN(r`<ul><li>Wyskok przy dużym $h$ (np. $h=17$) przy wszystkich wcześniejszych w paśmie to zwykle <b>przypadek</b>, nie MA(17). Wyjątek: wyskok przy opóźnieniu sezonowym ($h=12,24$ dla danych miesięcznych) — to sygnał sezonowości.</li>
        <li>Przy małym $n$ pasmo jest szerokie i małe $\theta_q$ mogą „schować się” w paśmie — oszacowane $\hat q$ może być za małe.</li>
        <li>AR(1) z małym $\phi$ (np. 0.3): $\rho(2)=0.09$ jest tak małe, że wpada w pasmo — ACF „wygląda” jak urwana po 1. Dlatego zawsze patrz też na PACF.</li></ul>`) },
      { t: 'viz', title: 'Ćwiczenie: odczytaj rząd', viz: 'cutoff', opts: { kind: 'ma2', mode: 'acf' },
        read: r`<p><b>Wykres:</b> próbkowa ACF; słupki w paśmie — turkusowe, poza — czerwone. Niebieskie, <b>rozszerzające się</b> pole to pasmo Bartletta dla MA; szare przerywane linie — stałe pasmo iid $\pm1.96/\sqrt n$. <b>Tabela:</b> wartość, granica i decyzja dla $h=1..12$. <b>Pod spodem:</b> automatyczny odczyt („ostatni wystający lag, za którym prawie wszystko w paśmie”) i prawda teoretyczna.</p>
        <ul><li><b>MA(2):</b> czerwone słupki przy $h=1,2$, potem wszystkie w paśmie → $\hat q=2$. Pasmo poszerza się po $h=2$, bo wliczamy $\hat\rho^2(1),\hat\rho^2(2)$.</li>
        <li><b>AR(1):</b> słupki maleją <b>stopniowo</b> ($0.7,0.49,0.34,\dots$) — kilka pierwszych poza pasmem, potem powolne wchodzenie. To nie urywanie, tylko gaśnięcie. Odczyt automatyczny podaje jakąś liczbę, ale kształt mówi „AR”. Przełącz na PACF — tam AR(1) urywa się po 1.</li>
        <li><b>ARMA(1,1):</b> gaśnie w obu funkcjach.</li></ul>
        <p>Losuj kilka razy (🎲) i zmniejszaj $n$ — zobaczysz, jak niepewny bywa odczyt przy małych próbach.</p>` },
      { t: 'quiz', q: r`$n=400$, $\hat\rho(1)=0.45$, $\hat\rho(2)=0.22$, a $|\hat\rho(h)|\lt0.06$ dla $h=3..20$ poza $\hat\rho(14)=0.11$. Najlepszy kandydat?`,
        o: ['MA(2)', 'MA(14)', 'AR(1)', 'biały szum'], a: 0,
        why: r`Pasmo iid: $1.96/20=0.098$; pasmo Bartletta przy $h=14$: $0.098\sqrt{1+2(0.2025+0.0484)}\approx0.098\cdot1.22\approx0.12$ — więc $0.11$ jest w paśmie (a nawet przy paśmie iid pojedynczy wyskok przy $h=14$ to typowy fałszywy alarm). Ostatni istotny: $h=2$, po nim urwanie ⇒ MA(2).` },
      { t: 'quiz', q: r`ACF: $0.80, 0.63, 0.50, 0.41, 0.33, \dots$ powoli maleje. Wniosek?`,
        o: ['ACF gaśnie geometrycznie — raczej AR, sprawdź PACF', 'MA(5), bo 5 słupków jest duże', 'MA(1)', 'biały szum'], a: 0,
        why: r`Ilorazy kolejnych ≈0.8 — geometryczny zanik, wzorzec AR(1) z $\phi\approx0.8$. MA(q) daje urwanie, nie gładki spadek.` }
    ] },
    /* ---------------- L4 ---------------- */
    { id: 'l4', title: 'Odwracalność MA(q)', steps: [
      { t: 'text', title: 'Problem jednoznaczności', html: r`
        <p>Każdy MA(q) jest stacjonarny, ale nie każdy jest odwracalny. Dwa modele MA(1), $\theta\ne0$:</p>
        <p>A: $X_t=e_t+\theta e_{t-1}$, $e_t\sim WN(0,\sigma^2)$. &nbsp; B: $Y_t=u_t+\frac1\theta u_{t-1}$, $u_t\sim WN(0,\theta^2\sigma^2)$.</p>` +
        STEPS([
          [r`$\gamma_A(0)=\sigma^2(1+\theta^2)$`, r`Tw. 2.1: $\mathrm{Var}X_t=\sigma^2\sum_{j=0}^q\theta_j^2$; dla $q=1$: $\sigma^2(\theta_0^2+\theta_1^2)=\sigma^2(1+\theta^2)$`],
          [r`$\gamma_B(0)=\theta^2\sigma^2\big(1+\frac1{\theta^2}\big)=\sigma^2(\theta^2+1)$`, r`wariancja szumu B to $\theta^2\sigma^2$`],
          [r`$\gamma_A(1)=\sigma^2\theta$, $\ \gamma_B(1)=\theta^2\sigma^2\cdot\frac1\theta=\sigma^2\theta$`, r`$\gamma(1)=\sigma^2_{\text{szumu}}\theta_1$`],
          [r`$\rho_A(1)=\frac{\theta}{1+\theta^2}$, $\ \rho_B(1)=\frac{1/\theta}{1+1/\theta^2}=\frac{\theta}{\theta^2+1}$`, r`w B mnożymy licznik i mianownik przez $\theta^2$`]
        ]) +
        r`<p>Identyczne autokowariancje — z danych nie da się ich odróżnić. Potrzebny warunek wyboru: <b>odwracalność</b>.</p>` +
        DEF('3.1 Odwracalność', r`MA(q) jest odwracalny, jeśli istnieją $\pi_j$ z $\sum|\pi_j|\lt\infty$: $\ e_t=\sum_{j=0}^\infty\pi_j(X_{t-j}-\mu)$. (Dla $\mu=0$: $e_t=\sum\pi_jX_{t-j}$ — reprezentacja AR(∞).)`) +
        INT(r`Odwracalność = da się <b>odzyskać szoki z obserwacji</b> (bieżącej i przeszłych). Potrzebne do estymacji i prognozy: prognozując $X_{t+1}$, musimy znać $e_t$, a znamy tylko $X_t,X_{t-1},\dots$`) },
      { t: 'viz', title: 'Bliźniaki θ i 1/θ', viz: 'maTwins',
        read: r`<p>Lewa kolumna — model A, prawa — model B. Wiersze: realizacja, teoretyczna ACF, pierwiastek $\Theta$.</p>
        <p><b>Dlaczego ACF identyczne:</b> patrz rachunek wyżej — $\gamma(0)$ i $\gamma(1)$ są równe. Realizacje też wyglądają „tak samo” statystycznie.</p>
        <p><b>Czym się różnią:</b> pierwiastkiem $\Theta$. Dla A: $1+\theta z=0\Rightarrow z=-1/\theta$; dla B: $z=-\theta$. Gdy $|\theta|\lt1$, pierwiastek A jest <b>poza</b> kołem (zielony), B — <b>w środku</b> (czerwony). Gdy $|\theta|>1$ — na odwrót. Zawsze dokładnie jeden bliźniak jest odwracalny (poza $|\theta|=1$, gdy obu brakuje).</p>` },
      { t: 'proof', title: 'Tw. 3.1: kryterium odwracalności',
        statement: r`$X_t=\Theta(B)e_t$ odwracalny $\iff\Theta(z)\ne0$ dla wszystkich $z\in\mathbb C$, $|z|\le1$ (pierwiastki $|z_i|>1$).`,
        idea: r`Chcemy „podzielić przez $\Theta(B)$”. Da się, gdy $\frac1{\Theta(z)}$ jest ${G('funkcją analityczną', 'Funkcja analityczna')} (= rozwija się w ${G('szereg potęgowy', 'Szereg potęgowy')}) w kole <b>większym</b> niż jednostkowe — wtedy współczynniki maleją wykładniczo i są sumowalne. Przeczytaj Krainę 0, lekcję 5, jeśli to brzmi obco.`,
        steps: [
          [r`<b>(⇐)</b> Zał.: $\Theta(z)\ne0$ dla $|z|\le1$. $\Theta$ ma skończenie wiele pierwiastków (${G('zasadnicze tw. algebry', 'Zasadnicze twierdzenie algebry')}: dokładnie $q$), wszystkie o module $>1$. Niech $r_{min}$ = najmniejszy moduł, $\varepsilon=r_{min}-1>0$. Wtedy $\Theta(z)\ne0$ dla $|z|\lt1+\varepsilon$.`, r`„Margines bezpieczeństwa”: między okręgiem jednostkowym a najbliższym pierwiastkiem jest pas o szerokości $\varepsilon$ bez pierwiastków.`],
          [r`$\Pi(z):=\frac1{\Theta(z)}$ jest analityczna w $|z|\lt1+\varepsilon$, więc $\Pi(z)=\sum_{j=0}^\infty\pi_jz^j$ dla $|z|\lt1+\varepsilon$.`, r`<b>Po ludzku:</b> $1/\Theta$ to iloraz wielomianów; „psuje się” (dzielenie przez 0) tylko w pierwiastkach $\Theta$. W kole bez pierwiastków da się ją zapisać jako „nieskończony wielomian” $\sum\pi_jz^j$, zbieżny w całym tym kole (promień zbieżności = odległość do najbliższego pierwiastka $\ge1+\varepsilon$).`],
          [r`Weź $0\lt\delta\lt\varepsilon$. Punkt $z=1+\delta$ leży w kole zbieżności ⇒ $\sum_j|\pi_j|(1+\delta)^j\lt\infty$.`, r`Szereg potęgowy zbiega <b>bezwzględnie</b> w każdym punkcie wewnątrz koła zbieżności.`],
          [r`Wyrazy zbieżnego szeregu są ograniczone: $\exists C$: $|\pi_j|(1+\delta)^j\le C$ ⇒ $|\pi_j|\le C(1+\delta)^{-j}$.`, r`Wyrazy szeregu zbieżnego dążą do 0, więc są ograniczone. Dzielimy przez $(1+\delta)^j$.`],
          [r`$\sum_j|\pi_j|\le C\sum_j\Big(\frac1{1+\delta}\Big)^j=\frac{C}{1-\frac1{1+\delta}}\lt\infty$.`, r`${G('Szereg geometryczny', 'Szereg geometryczny')} z ilorazem $\frac1{1+\delta}\lt1$. <b>Współczynniki maleją wykładniczo.</b>`],
          [r`$\Pi(z)\Theta(z)=1$ ⇒ $\Pi(B)\Theta(B)=1$.`, r`Iloczyn szeregów potęgowych liczy się ${G('splotem', 'Splot (konwolucja)')}; operatory $B$ mnożą się identycznie ($B^iB^j=B^{i+j}$). Tożsamość współczynników przenosi się na operatory.`],
          [r`$\Pi(B)X_t=\Pi(B)\Theta(B)e_t=e_t$, czyli $e_t=\sum_j\pi_jX_{t-j}$ z $\sum|\pi_j|\lt\infty$ ⇒ <b>odwracalny</b>.`, r`Stosujemy $\Pi(B)$ do obu stron $X_t=\Theta(B)e_t$. Sumowalność gwarantuje sens w $L^2$.`],
          [r`<b>(⇒)</b> Zał.: odwracalny, $e_t=\Pi(B)X_t$, $\sum|\pi_j|\lt\infty$. Wstawiamy $X_t=\Theta(B)e_t$: $\ e_t=\Pi(B)\Theta(B)e_t=\sum_jc_je_{t-j}$, gdzie $\Pi(z)\Theta(z)=\sum_jc_jz^j$.`, r`Złożenie filtrów; $c_j$ sumowalne (szereg sumowalny razy wielomian).`],
          [r`$0=e_t-\sum_jc_je_{t-j}=\sum_j(\mathbb 1\{j=0\}-c_j)e_{t-j}$.`, r`Przenosimy na jedną stronę; $e_t$ to wyraz $j=0$ ze współczynnikiem 1.`],
          [r`$0=\mathrm{Var}\Big(\sum_j(\mathbb 1\{j=0\}-c_j)e_{t-j}\Big)=\sigma^2\sum_j(\mathbb 1\{j=0\}-c_j)^2$.`, r`Wariancja zera to 0. K8: szoki nieskorelowane ⇒ wariancja = suma kwadratów współczynników × $\sigma^2$.`],
          [r`$\sigma^2>0$ ⇒ każdy składnik 0: $c_0=1$, $c_j=0$ ($j\ge1$) ⇒ $\Pi(z)\Theta(z)=1$ dla $|z|\lt1$.`, r`Suma kwadratów = 0 tylko gdy każdy kwadrat = 0. „Porównanie współczynników filtrów”.`],
          [r`$\sum|\pi_j|\lt\infty$ ⇒ $\Pi$ ciągła na $|z|\le1$ ⇒ $\Pi(z)\Theta(z)=1$ także dla $|z|=1$.`, r`Na $|z|\le1$: $|\pi_jz^j|\le|\pi_j|$ — szereg zbiega jednostajnie (kryterium Weierstrassa), więc suma jest ciągła; równość przechodzi na brzeg.`],
          [r`Gdyby $\Theta(z_0)=0$, $|z_0|\le1$: $\ 1=\Pi(z_0)\Theta(z_0)=\Pi(z_0)\cdot0=0$ — sprzeczność.`, r`$\Pi(z_0)$ to skończona liczba.`]
        ],
        end: r`<b>Odwracalność MA ⇔ wszystkie pierwiastki $\Theta(z)$ mają moduł $>1$.</b> Z pary bliźniaków $\theta$/$1/\theta$ wybieramy odwracalnego.` },
      { t: 'viz', title: 'Dlaczego pierwiastek poza kołem = sumowalne współczynniki', viz: 'powerSeries',
        read: r`<p>Dla MA(1): $\frac1{\Theta(z)}=\frac1{1+\theta z}=\frac1{1-z/a}$ z pierwiastkiem $a=-1/\theta$. Współczynniki $\pi_j=a^{-j}=(-\theta)^j$. Gdy $|a|>1$ (czyli $|\theta|\lt1$) maleją geometrycznie, a suma ich modułów stabilizuje się. Gdy $|a|\le1$ — nie maleją: $e_t$ zależałoby „tak samo mocno” od bardzo starych obserwacji, a suma nie miałaby skończonej wariancji.</p>` },
      { t: 'calc', title: 'Przykład 3.1–3.2: odwracalność MA(1)', statement: r`$X_t=e_t+\theta e_{t-1}=(1+\theta B)e_t$.`,
        steps: [
          [r`$\Theta(z)=1+\theta z$; dla $\theta\ne0$: $z_0=-1/\theta$.`, r`Rozwiązujemy $1+\theta z=0$.`],
          [r`$|z_0|>1\iff\frac1{|\theta|}>1\iff|\theta|\lt1$.`, r`$\theta=0$: biały szum — też odwracalny. Więc MA(1) odwracalny $\iff|\theta|\lt1$.`],
          [r`$\frac1{1+\theta z}=\sum_{j=0}^\infty(-\theta)^jz^j$ (dla $|\theta z|\lt1$).`, r`Szereg geometryczny $\frac1{1-q}$ z $q=-\theta z$.`],
          [r`$\Pi(B)=1-\theta B+\theta^2B^2-\theta^3B^3+\cdots$`, null],
          [r`$e_t=X_t-\theta X_{t-1}+\theta^2X_{t-2}-\theta^3X_{t-3}+\cdots$`, r`Reprezentacja AR(∞). Sprawdzenie: $X_t-\theta X_{t-1}=e_t+\theta e_{t-1}-\theta e_{t-1}-\theta^2e_{t-2}=e_t-\theta^2e_{t-2}$; dodając $\theta^2X_{t-2}$ kasujemy $-\theta^2e_{t-2}$ itd. — reszta $\pm\theta^ke_{t-k}\to0$ gdy $|\theta|\lt1$.`]
        ] },
      { t: 'quiz', q: r`$\Theta(z)=1-0.5z-0.5z^2$ — odwracalny?`, o: ['Nie — pierwiastek z = 1', 'Tak', 'Tak — bo |θ|<1', 'Nie wiadomo'], a: 0,
        why: r`$\Theta(1)=0$. Pierwiastki $1$ i $-2$. Małe $|\theta_j|$ nie wystarczą dla MA(2).` }
    ] },
    /* ---------------- L5 ---------------- */
    { id: 'l5', title: 'Przykłady rachunkowe MA', steps: [
      { t: 'calc', title: 'Przykład 4.1: MA(1)', statement: r`$X_t=10+e_t-0.6e_{t-1}$, $e_t\sim WN(0,4)$.`,
        steps: [
          [r`$E X_t=10+E e_t-0.6E e_{t-1}=10$.`, r`Liniowość $E$.`],
          [r`$\gamma(0)=\sigma^2(1+\theta_1^2)=4(1+0.36)=5.44$.`, r`Tw. 2.1: $\theta_0=1$, $\theta_1=-0.6$; $(-0.6)^2=0.36$.`],
          [r`$\gamma(1)=\sigma^2\sum_{j=0}^{0}\theta_j\theta_{j+1}=\sigma^2\theta_0\theta_1=4(-0.6)=-2.4$.`, r`Tw. 2.2 z $q=1$, $h=1$: suma ma jeden wyraz $j=0$. Wspólny szok $X_t$ i $X_{t+1}$ to $e_t$: w $X_{t+1}$ ze współczynnikiem $-0.6$, w $X_t$ z 1.`],
          [r`$\gamma(h)=0$ dla $h\ge2$.`, r`$h>q=1$.`],
          [r`$\rho(1)=-2.4/5.44\approx-0.4412$; $\rho(h)=0$, $h\ge2$.`, null],
          [r`$|\theta_1|=0.6\lt1$ ⇒ odwracalny.`, null]
        ] },
      { t: 'calc', title: 'Przykład 4.2: MA(2)', statement: r`$X_t=e_t+0.5e_{t-1}-0.3e_{t-2}$, $e_t\sim WN(0,1)$.`,
        steps: [
          [r`$\gamma(0)=1\cdot(1^2+0.5^2+(-0.3)^2)=1+0.25+0.09=1.34$.`, null],
          [r`$\gamma(1)=\theta_0\theta_1+\theta_1\theta_2=0.5+0.5\cdot(-0.3)=0.35$.`, r`$h=1$, $j=0..q-h=0..1$. Wspólne szoki $X_{t+1}$ i $X_t$: $e_t$ (współczynniki $\theta_1$ w $X_{t+1}$ i $\theta_0$ w $X_t$) oraz $e_{t-1}$ ($\theta_2$ i $\theta_1$).`],
          [r`$\gamma(2)=\theta_0\theta_2=-0.30$; $\gamma(h)=0$, $h\ge3$.`, r`$h=2$: jeden wspólny szok $e_t$ ($\theta_2$ w $X_{t+2}$, $\theta_0$ w $X_t$).`],
          [r`$\rho(1)=\frac{0.35}{1.34}\approx0.2612$, $\ \rho(2)=\frac{-0.30}{1.34}\approx-0.2239$.`, null],
          [r`$\Theta(z)=1+0.5z-0.3z^2=0\iff0.3z^2-0.5z-1=0$.`, r`Mnożymy przez $-1$.`],
          [r`$\Delta=(-0.5)^2-4(0.3)(-1)=0.25+1.2=1.45$, $\sqrt\Delta\approx1.20416$.`, null],
          [r`$z_1=\frac{0.5-1.20416}{0.6}\approx-1.1736$, $\ z_2=\frac{0.5+1.20416}{0.6}\approx2.8403$.`, null],
          [r`$|z_1|,|z_2|>1$ ⇒ <b>odwracalny</b>.`, null]
        ] },
      { t: 'viz', title: 'Sprawdź w laboratorium', viz: 'maProcess', opts: { q: 2, t1: 0.5, t2: -0.3 },
        read: r`<p>Parametry z przykładu 4.2. Teoretyczne słupki: $\rho(1)\approx0.26$, $\rho(2)\approx-0.22$, dalej 0. Pierwiastki $\Theta$: $-1.17$ i $2.84$ — oba zielone. Kropki próbkowe zgadzają się z teorią w granicach pasma.</p>` },
      { t: 'num', q: r`MA(2), $\theta=(0.4,0.2)$, $\sigma^2=1$. $\gamma(1)$?`, a: 0.48, tol: 0.001, why: r`$\theta_0\theta_1+\theta_1\theta_2=0.4+0.08$.` },
      { t: 'text', title: 'Podsumowanie MA(q)', html: r`<table class="t"><tr><th>Własność</th><th>MA(q)</th></tr>
        <tr><td>Stacjonarność</td><td>zawsze (skończone współczynniki)</td></tr><tr><td>Odwracalność</td><td>pierwiastki $\Theta(z)$: $|z_i|>1$</td></tr>
        <tr><td>Średnia</td><td>$\mu$</td></tr><tr><td>Wariancja</td><td>$\sigma^2\sum_{j=0}^q\theta_j^2$, $\theta_0=1$</td></tr>
        <tr><td>ACF</td><td>zanika: $\rho(h)=0$ dla $h>q$</td></tr></table>` }
    ] }
  ]
});

Gloss('Proces liniowy', r`$X_t=\sum_j\psi_jU_{t-j}$, $\sum|\psi_j|\lt\infty$; $\gamma(h)=\sigma^2\sum\psi_j\psi_{j+h}$.`, 'w4/l1/0');
Gloss('Proces MA(∞)', r`Proces liniowy z $\psi_j=0$ dla $j\lt0$.`, 'w4/l1/0');
Gloss('Proces MA(q)', r`$X_t=\mu+e_t+\theta_1e_{t-1}+\dots+\theta_qe_{t-q}$; zawsze stacjonarny; ACF zeruje się dla $h>q$.`, 'w4/l2/0');
Gloss('Wielomian średniej ruchomej Θ', r`$\Theta(z)=1+\theta_1z+\dots+\theta_qz^q$.`, 'w4/l2/0');
Gloss('Innowacja', r`Szok $e_t$ — nowa, nieprzewidywalna informacja w chwili $t$.`, 'w4/l2/0');
Gloss('Urywanie się ACF', r`Teoretycznie: $\rho(h)=0$ dla $h>q$. W praktyce: ostatni słupek poza pasmem, za nim (prawie) wszystko w paśmie Bartletta.`, 'w4/l3/0');
Gloss('Pasmo Bartletta dla MA', r`$\pm1.96\sqrt{\frac1n(1+2\sum_{j=1}^{h-1}\hat\rho^2(j))}$ — rośnie z $h$; używane do wyznaczania rzędu MA.`, 'w4/l3/0');
Gloss('Odwracalność', r`$e_t=\sum\pi_jX_{t-j}$, $\sum|\pi_j|\lt\infty$; dla MA ⇔ pierwiastki $\Theta$ poza kołem jednostkowym.`, 'w4/l4/0');
Gloss('Reprezentacja AR(∞)', r`$e_t=\Pi(B)X_t$, $\Pi=1/\Theta$.`, 'w4/l4/0');
Gloss('Koło jednostkowe', r`$\{z\in\mathbb C:|z|\le1\}$.`, 'w0/l4/0');
