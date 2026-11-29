'use strict';
/* =========================================================
   KRAINA 3 — Wykład 3: Próbkowa ACF i testy losowości
   ========================================================= */
World({
  id: 'w3', num: 3, icon: '🔭', title: 'Obserwatorium ACF', sub: 'Wykład 3: estymatory próbkowe, wariancja średniej, Bartlett, Box–Pierce, Ljung–Box, punkty zwrotne',
  lessons: [
    /* ---------------- L1 ---------------- */
    { id: 'l1', title: 'Teoretyczna ACF — przypomnienie', steps: [
      { t: 'text', title: 'Definicje z wykładu 3', html:
        r`<p>Słaba stacjonarność: $E X_t=\mu$ stała, a kowariancja zależy tylko od odstępu $h$.</p>` +
        DEF('1.1 Teoretyczna ACVF', r`$\gamma(h)=\mathrm{Cov}(X_{t+h},X_t)=E[(X_{t+h}-\mu)(X_t-\mu)]$.`) +
        DEF('1.2 Teoretyczna ACF', r`$\rho(h)=\dfrac{\mathrm{Cov}(X_{t+h},X_t)}{\sqrt{\mathrm{Var}(X_{t+h})\mathrm{Var}(X_t)}}=\dfrac{\gamma(h)}{\gamma(0)}$, przy $\gamma(0)>0$.`) +
        THM('Stwierdzenie 1.1', r`1. $\gamma(0)=\mathrm{Var}X_t\ge0$, $\rho(0)=1$; &nbsp; 2. $\gamma(h)=\gamma(-h)$, $\rho(h)=\rho(-h)$; &nbsp; 3. $|\gamma(h)|\le\gamma(0)$, $|\rho(h)|\le1$; &nbsp; 4. $\Gamma_k=[\gamma(i-j)]$ dodatnio półokreślona: $a^T\Gamma_ka\ge0$.`) +
        NOTE(r`Dowody — Kraina 1, lekcja 5. Środkowa równość w 1.2: obie wariancje to $\gamma(0)$ (stacjonarność), więc $\sqrt{\gamma(0)\gamma(0)}=\gamma(0)$.`) }
    ] },
    /* ---------------- L2 ---------------- */
    { id: 'l2', title: 'Estymatory próbkowe γ̂ i ρ̂', steps: [
      { t: 'text', title: 'Od teorii do danych', html: r`
        <p>Nie znamy rozkładu procesu — mamy tylko $x_1,\dots,x_n$. Teoretyczne $\gamma(h)=E[(X_{t+h}-\mu)(X_t-\mu)]$ to <b>średnia po realizacjach</b>. Dzięki stacjonarności każda para $(x_t,x_{t+h})$ jest „próbką” z tego samego rozkładu pary — więc zastępujemy średnią po realizacjach <b>średnią po czasie</b>.</p>` +
        DEF('2.1 Średnia próbkowa', r`$\bar x_n=\frac1n\sum_{t=1}^nx_t$ — estymator $\mu$.`) +
        DEF('2.2 Próbkowa ACVF', r`$\displaystyle\hat\gamma(h)=\frac1n\sum_{t=1}^{n-|h|}(x_{t+|h|}-\bar x_n)(x_t-\bar x_n)$, $\ -(n-1)\le h\le n-1$.`) +
        DEF('2.3 Próbkowa ACF', r`$\hat\rho(h)=\dfrac{\hat\gamma(h)}{\hat\gamma(0)}=\dfrac{\sum_{t=1}^{n-|h|}(x_{t+|h|}-\bar x_n)(x_t-\bar x_n)}{\sum_{t=1}^n(x_t-\bar x_n)^2}$.`) +
        r`<p><b>Każdy element wzoru:</b></p><ul>
        <li>$\mu$ nieznane → zastępujemy $\bar x_n$.</li>
        <li>$E[\cdot]$ → średnia po dostępnych parach. Par oddalonych o $h$ jest tylko $n-|h|$ (od $(x_1,x_{1+h})$ do $(x_{n-h},x_n)$).</li>
        <li>W $\hat\rho$ dzielniki $\frac1n$ z licznika i mianownika się skracają.</li></ul>` +
        INT(r`Liczenie: weź szereg i jego kopię przesuniętą o $h$; wymnóż odchylenia od średniej „w pionie”; zsumuj. Im większe $h$, tym mniej par ⇒ mniej wiarygodne $\hat\rho(h)$. Zwykle patrzymy do $h\approx n/4$.`) },
      { t: 'calc', title: 'Ręcznie, krok po kroku', statement: r`$x=(1,3,2,4)$. Oblicz $\hat\gamma(0),\hat\gamma(1),\hat\rho(1)$.`,
        steps: [
          [r`$\bar x=\frac{1+3+2+4}4=2.5$.`, null],
          [r`Odchylenia $d_t=x_t-\bar x$: $(-1.5,\ 0.5,\ -0.5,\ 1.5)$.`, null],
          [r`$\hat\gamma(0)=\frac14(2.25+0.25+0.25+2.25)=\frac54=1.25$.`, r`Suma kwadratów odchyleń / $n$.`],
          [r`$\hat\gamma(1)=\frac14\big(d_2d_1+d_3d_2+d_4d_3\big)=\frac14\big((0.5)(-1.5)+(-0.5)(0.5)+(1.5)(-0.5)\big)=\frac{-1.75}4$.`, r`$n-1=3$ pary sąsiadów; dzielnik wciąż $n=4$.`],
          [r`$\hat\rho(1)=\frac{-1.75/4}{5/4}=-0.35$.`, r`Ujemna: szereg „zygzakuje” (1↑3↓2↑4).`]
        ] },
      { t: 'viz', title: 'Skąd się bierze każdy słupek', viz: 'acfScatter',
        read: r`<p><b>Górny:</b> szereg (szary) i jego kopia przesunięta o $h$ (żółty). <b>Lewy dolny:</b> wykres rozrzutu par $(x_t,x_{t+h})$ — każdy punkt to jedna para. <b>Prawy dolny:</b> próbkowa ACF; wybrany słupek podświetlony.</p>
        <p><b>Związek:</b> $\hat\rho(h)$ to (prawie dokładnie) współczynnik korelacji Pearsona tej chmury. Chmura ukośna w górę ⇒ słupek dodatni; okrągła ⇒ ~0; ukośna w dół ⇒ ujemny.</p>
        <ul><li><b>Biały szum:</b> chmura okrągła dla każdego $h\ge1$, słupki w paśmie.</li>
        <li><b>AR(1), φ>0:</b> przy $h=1$ chmura wyraźnie ukośna, z rosnącym $h$ coraz bardziej okrągła — <b>ACF gaśnie geometrycznie</b>. Przy φ<0 chmura dla $h=1$ ukośna w dół, dla $h=2$ w górę — słupki zmieniają znak.</li>
        <li><b>MA(1):</b> ukośna tylko przy $h=1$, od $h=2$ okrągła — <b>ACF urywa się</b> po 1.</li>
        <li><b>Sezon d=12:</b> przy $h=6$ chmura ukośna w dół (pół okresu = przeciwna faza), przy $h=12$ znowu w górę (ta sama faza) — fala w ACF z okresem 12.</li>
        <li><b>Trend:</b> wszystkie chmury ukośne, ACF maleje bardzo wolno — znak niestacjonarności.</li></ul>
        <p>Niebieski pas $\pm1.96/\sqrt n$ — wyjaśnienie w lekcji 4.</p>` },
      { t: 'proof', title: 'Uwaga 2.1: dlaczego dzielnik $n$, a nie $n-|h|$?',
        statement: r`Z dzielnikiem $n$ macierz $\hat\Gamma_k=[\hat\gamma(i-j)]_{i,j=1}^k$ jest dodatnio półokreślona dla <b>każdej</b> próby. Dzielnik $n-|h|$ tego nie gwarantuje.`,
        idea: r`Zapiszemy $a^T\hat\Gamma_ka$ jako sumę kwadratów — sztuczka: dopełniamy ciąg odchyleń zerami do nieskończoności.`,
        steps: [
          [r`$y_t=x_t-\bar x_n$ dla $1\le t\le n$, $y_t=0$ poza tym. Wtedy $\hat\gamma(h)=\frac1n\sum_{t\in\mathbb Z}y_ty_{t+h}$.`, r`Dla $t$ poza zakresem iloczyn ma zero ⇒ suma po wszystkich $t$ to te same $n-|h|$ wyrazy. Wspólny dzielnik $n$ dla każdego $h$ to klucz.`],
          [r`$a^T\hat\Gamma_ka=\sum_{i=1}^k\sum_{j=1}^ka_ia_j\hat\gamma(i-j)=\frac1n\sum_{i,j}a_ia_j\sum_sy_sy_{s+i-j}$.`, r`Forma kwadratowa + wstawienie wzoru na $\hat\gamma$.`],
          [r`Podstaw $s=t+j$: $\ y_sy_{s+i-j}=y_{t+j}y_{t+i}$; $\ a^T\hat\Gamma_ka=\frac1n\sum_t\sum_{i,j}a_iy_{t+i}\,a_jy_{t+j}$.`, r`Zmiana indeksu w sumie po wszystkich liczbach całkowitych nic nie zmienia; zamiana kolejności sum (skończonych).`],
          [r`$=\frac1n\sum_t\Big(\sum_{i=1}^ka_iy_{t+i}\Big)^2\ge0$.`, r`$\sum_{i,j}b_ib_j=(\sum_ib_i)^2$ z $b_i=a_iy_{t+i}$. Suma kwadratów ≥ 0.`],
          [r`Kontrprzykład dla $n-|h|$: $x=(1,0,-1)$, $\bar x=0$. $\tilde\gamma(0)=\frac23$, $\tilde\gamma(2)=\frac{x_3x_1}{3-2}=-1$.`, r`$|\tilde\gamma(2)|=1>\tilde\gamma(0)$ — łamie ograniczoność, a ta wynika z półokreśloności (podmacierz dla indeksów 1 i 3: wyznacznik $\frac49-1\lt0$). Z dzielnikiem $n$: $\hat\gamma(2)=-\frac13$ ✓.`]
        ],
        end: r`Cena: $\hat\gamma(h)$ z dzielnikiem $n$ jest lekko obciążony w stronę zera dla dużych $h$. Zysk: sensowna macierz, potrzebna np. do równań Yule’a–Walkera.` },
      { t: 'num', q: r`$x=(2,4,6)$. Oblicz $\hat\rho(1)$.`, a: 0, tol: 0.001, why: r`Odchylenia $(-2,0,2)$; licznik $(-2)(0)+(0)(2)=0$.` }
    ] },
    /* ---------------- L3 ---------------- */
    { id: 'l3', title: 'Wariancja średniej z próby', steps: [
      { t: 'text', title: 'Czy średnia z zależnych danych jest dokładna?', html: r`
        <p>Dla iid: $\mathrm{Var}(\bar X_n)=\sigma^2/n$. Przy dodatniej autokorelacji sąsiednie obserwacje są podobne — każda nowa wnosi <b>mniej nowej informacji</b>, więc średnia powinna być mniej dokładna.</p>` +
        THM('3.1', r`$\{X_t\}$ słabo stacjonarny, $\sum_{h=-\infty}^\infty|\gamma(h)|\lt\infty$ (bezwzględna sumowalność) ⇒ $$\lim_{n\to\infty}n\,\mathrm{Var}(\bar X_n)=\sum_{h=-\infty}^\infty\gamma(h).$$`) +
        r`<p><b>Po co założenie $\sum|\gamma(h)|\lt\infty$?</b> Żeby suma po prawej istniała i żeby można było użyć ${G('twierdzenia Lebesgue’a', 'Twierdzenie Lebesgue’a o zbieżności zmajoryzowanej')} — zależność musi wygasać dostatecznie szybko.</p>` },
      { t: 'proof', title: 'Dowód Twierdzenia 3.1',
        idea: r`(1) wariancja średniej = podwójna suma kowariancji; (2) grupowanie po opóźnieniu; (3) granica przez tw. o zbieżności zmajoryzowanej.`,
        steps: [
          [r`$\mathrm{Var}(\bar X_n)=\mathrm{Var}\Big(\frac1n\sum_{t=1}^nX_t\Big)=\frac1{n^2}\mathrm{Var}\Big(\sum_{t=1}^nX_t\Big)$.`, r`K9: $\mathrm{Var}(cY)=c^2\mathrm{Var}Y$ z $c=1/n$.`],
          [r`$=\frac1{n^2}\sum_{t=1}^n\sum_{s=1}^n\mathrm{Cov}(X_t,X_s)$.`, r`K7: ${G('wariancja sumy', 'Wariancja sumy')} = suma kowariancji wszystkich par.`],
          [r`$=\frac1{n^2}\sum_{t=1}^n\sum_{s=1}^n\gamma(t-s)$.`, r`${G('Zamiana na γ', 'Zamiana kowariancji na autokowariancję')} — słaba stacjonarność.`],
          [r`$=\frac1{n^2}\sum_{h=-(n-1)}^{n-1}(n-|h|)\gamma(h)$.`, r`Tabelka $n\times n$ z wartościami $\gamma(t-s)$: na każdej przekątnej $t-s=h$ stoi ta sama wartość. Główna przekątna ($h=0$) ma $n$ kratek, przekątne $h=\pm1$ mają $n-1$, … przekątna $h$ ma $n-|h|$. Sumujemy przekątnymi zamiast wierszami.`],
          [r`$n\mathrm{Var}(\bar X_n)=\sum_{|h|\lt n}\Big(1-\frac{|h|}n\Big)\gamma(h)=\sum_{h\in\mathbb Z}a_{n,h}$, gdzie $a_{n,h}=(1-\frac{|h|}n)\gamma(h)$ dla $|h|\lt n$, $0$ dla $|h|\ge n$.`, r`Mnożymy przez $n$: $\frac{n-|h|}n=1-\frac{|h|}n$. Rozszerzamy sumę na całe $\mathbb Z$ zerami — formalnie potrzebne, żeby suma była po zbiorze niezależnym od $n$.`],
          [r`<b>Krok 1 (zbieżność punktowa):</b> ustalone $h$; dla $n>|h|$: $a_{n,h}=(1-\frac{|h|}n)\gamma(h)\to\gamma(h)$.`, r`$|h|/n\to0$.`],
          [r`<b>Krok 2 (majoranta):</b> $|a_{n,h}|\le|\gamma(h)|$ dla wszystkich $n,h$.`, r`Dla $|h|\lt n$: $0\le1-|h|/n\le1$; dla $|h|\ge n$: $0$. „Sufit” $|\gamma(h)|$ nie zależy od $n$.`],
          [r`<b>Krok 3:</b> $\sum_h|\gamma(h)|\lt\infty$ z założenia ⇒ tw. Lebesgue’a: $\lim_n\sum_ha_{n,h}=\sum_h\lim_na_{n,h}=\sum_h\gamma(h)$.`, r`Na $\mathbb Z$ z miarą liczącą całka = suma; trzy założenia twierdzenia spełnione — wolno zamienić $\lim$ z $\sum$.`]
        ],
        end: r`Dla AR(1) ($\sigma^2=1$): $\sum_h\gamma(h)=\frac1{(1-\phi)^2}$ vs $\gamma(0)=\frac1{1-\phi^2}$. Przy $\phi=0.8$: 25 vs 2.78 — średnia ~9 razy mniej dokładna niż przy iid.` },
      { t: 'text', title: 'Twierdzenie Lebesgue’a — dokładnie jak na wykładzie', html:
        THM('3.2 (Lebesgue’a o zbieżności zmajoryzowanej)', r`$(\Omega,\mathcal F,\mu)$ przestrzeń miarowa, $f_n$ mierzalne. Jeśli: (1) $f_n\to f$ prawie wszędzie; (2) $|f_n|\le g$ dla mierzalnej $g\ge0$; (3) $\int g\,d\mu\lt\infty$ — to $f$ i $f_n$ całkowalne i $\lim\int f_n\,d\mu=\int f\,d\mu$.`) +
        r`<p><b>Zastosowanie:</b> $\Omega=\mathbb Z$ z <b>miarą liczącą</b> (każdy punkt ma masę 1) — całka to suma. $f_n(h)=a_{n,h}$, $f(h)=\gamma(h)$, $g(h)=|\gamma(h)|$.</p>` +
        NOTE(r`Intuicja i kontrprzykład bez majoranty — Kraina 0, lekcja 6.`) },
      { t: 'viz', title: 'Zbieżność n·Var(X̄ₙ)', viz: 'varMean',
        read: r`<p>Żółta krzywa: dokładna wartość $n\mathrm{Var}(\bar X_n)=\sum_{|h|\lt n}(1-|h|/n)\gamma(h)$ dla AR(1) w funkcji $n$. Turkusowa: granica $\sum\gamma(h)=\frac1{(1-\phi)^2}$. Czerwona: $\gamma(0)$ — wartość, jaką dałby (błędny) wzór iid.</p>
        <p><b>Dlaczego krzywa rośnie (φ>0):</b> przy małym $n$ do sumy wchodzi mało opóźnień i z małymi wagami $(1-|h|/n)$; z rosnącym $n$ „dochodzą” kolejne dodatnie $\gamma(h)$ — krzywa dąży do granicy od dołu.</p>
        <p><b>φ<0:</b> autokowariancje naprzemiennie ujemne/dodatnie, granica $\frac1{(1-\phi)^2}$ <b>mniejsza</b> niż $\gamma(0)$ — ujemne korelacje się znoszą i średnia jest dokładniejsza niż przy iid.</p>
        <p><b>Wniosek praktyczny:</b> licząc przedział ufności dla średniej z danych autoskorelowanych, nie wolno używać $\sigma^2/n$!</p>` },
      { t: 'quiz', q: r`WN$(0,\sigma^2)$: $\lim n\mathrm{Var}\bar X_n=$`, o: [r`$\sigma^2$`, '0', '∞', r`$2\sigma^2$`], a: 0, why: r`$\sum\gamma(h)=\gamma(0)=\sigma^2$.` }
    ] },
    /* ---------------- L4 ---------------- */
    { id: 'l4', title: 'Wzór Bartletta i pasmo ±1.96/√n', steps: [
      { t: 'text', title: 'Rozkład próbkowej ACF', html: r`
        <p>$\hat\rho(h)$ jest zmienną losową. Dla dużych $n$ wektor $\hat{\boldsymbol\rho}_k=(\hat\rho(1),\dots,\hat\rho(k))^T$ ma w przybliżeniu rozkład normalny:</p>
        $$\hat{\boldsymbol\rho}_k\ \dot\sim\ N_k\Big(\boldsymbol\rho_k,\ \frac1nW\Big).$$` +
        DEF('3.1 Wzór Bartletta', r`$$w_{ij}=\sum_{m=-\infty}^{\infty}\Big\{\rho(m+i)\rho(m+j)+\rho(m-i)\rho(m+j)+2\rho(i)\rho(j)\rho^2(m)-2\rho(i)\rho(m)\rho(m+j)-2\rho(j)\rho(m)\rho(m+i)\Big\}.$$`) +
        r`<p><b>Jak to czytać:</b> $\frac1nw_{ii}$ — wariancja $\hat\rho(i)$, $\frac1nw_{ij}$ — kowariancja $\hat\rho(i)$ i $\hat\rho(j)$. Wszystko zależy od <b>prawdziwych</b> $\rho$. Czynnik $\frac1n$: niepewność maleje jak $1/\sqrt n$.</p>` },
      { t: 'proof', title: 'Stwierdzenie 3.1: Bartlett dla iid',
        statement: r`$\{X_t\}$ iid ⇒ $w_{ii}=1$, $w_{ij}=0$ ($i\ne j$) ⇒ $\hat\rho(h)\ \dot\sim\ N(0,\frac1n)$ dla $h>0$, asymptotycznie niezależne.`,
        steps: [
          [r`Dla iid: $\rho(0)=1$, $\rho(h)=0$ dla $h\ne0$. Bierzemy $i,j\ge1$.`, null],
          [r`Wyrazy 3–5 zawierają $\rho(i)$ lub $\rho(j)$ — zero.`, r`$i,j\ge1$, więc $\rho(i)=\rho(j)=0$.`],
          [r`$\rho(m+i)\rho(m+j)\ne0\iff m+i=0$ i $m+j=0\iff m=-i$ i $i=j$. Wtedy daje $1\cdot1=1$.`, r`Iloczyn niezerowy tylko gdy oba argumenty są 0.`],
          [r`$\rho(m-i)\rho(m+j)\ne0\iff m=i$ i $m=-j\Rightarrow i=-j$ — niemożliwe.`, r`$i,j$ dodatnie.`],
          [r`$w_{ii}=1$, $w_{ij}=0$; $W=I$, więc $\hat\rho(h)\approx N(0,\frac1n)$, niezależne.`, r`Kowariancja $\frac1nI$ — diagonalna; dla rozkładu normalnego zerowa kowariancja = niezależność.`]
        ],
        end: r`<b>Uwaga 3.1:</b> ok. 95% wartości $\hat\rho(h)$ ciągu niezależnego powinno leżeć w $\big[-\frac{1.96}{\sqrt n},\frac{1.96}{\sqrt n}\big]$ — bo $P(|N(0,1)|\le1.96)=0.95$, a odchylenie $\hat\rho(h)$ to $1/\sqrt n$.` },
      { t: 'viz', title: 'Ile słupków powinno wystawać?', viz: 'acfBands',
        read: r`<p>ACF czystego białego szumu (40 opóźnień). Słupki w paśmie — turkusowe; poza pasmem — czerwone.</p>
        <p><b>Dlaczego niektóre wystają, choć szum nie ma żadnej zależności:</b> każde $\hat\rho(h)$ jest losowe z rozkładu ≈ $N(0,1/n)$, więc z prawdopodobieństwem 5% wypada poza $\pm1.96/\sqrt n$. Przy 40 opóźnieniach oczekujemy ok. 2 „fałszywych alarmów”. Kliknij „200 próbek” — odsetek dąży do 5%.</p>
        <p><b>Zmiana n:</b> pasmo zwęża się jak $1/\sqrt n$ (4× więcej danych = 2× węższe pasmo) — przy dużych próbach nawet słaba zależność będzie istotna.</p>` },
      { t: 'text', title: 'Jak czytać pasmo — i czego nie wolno', html:
        KEY(r`Pojedynczy $\hat\rho(h)$ poza pasmem to sygnał istotnej zależności przy opóźnieniu $h$ (test punktowy, $\alpha=0.05$).`) +
        WARN(r`To test <b>dla ustalonego opóźnienia</b>. Przy wielu opóźnieniach jednocześnie pasmo <b>nie</b> jest przedziałem ufności dla wszystkich naraz. Do łącznej oceny służą testy portmanteau (lekcja 5).`) +
        NOTE(r`Pasmo $\pm1.96/\sqrt n$ wyprowadzono dla iid. Dla procesu MA(q) i $h>q$ z Bartletta wychodzi szersze pasmo: $\mathrm{Var}\hat\rho(h)\approx\frac1n\big(1+2\sum_{j=1}^q\rho^2(j)\big)$ — używamy go przy wyznaczaniu rzędu MA (Kraina 4).`) },
      { t: 'calc', title: 'Przykład 5.1: n = 200', statement: r`95% pasmo dla szumu gaussowskiego iid, $n=200$.`,
        steps: [[r`$\sqrt{200}\approx14.1421$`, null], [r`$\pm\frac{1.96}{14.1421}\approx\pm0.1386$`, null], [r`$\hat\rho(h)\notin[-0.1386,0.1386]$ ⇒ istotnie ≠ 0 (punktowo, $\alpha=0.05$).`, null]] },
      { t: 'num', q: r`Granica pasma dla $n=400$?`, a: 0.098, tol: 0.001, why: r`$1.96/20$.` }
    ] },
    /* ---------------- L5 ---------------- */
    { id: 'l5', title: 'Testy portmanteau: Box–Pierce i Ljung–Box', steps: [
      { t: 'text', title: 'Diagnostyka reszt', html: r`
        <p>Po dopasowaniu trendu/regresji sprawdzamy, czy reszty $e_t=X_t-\hat m_t$ nie mają autokorelacji i są zgodne z założeniami modelu. Testy zbiorcze badają łącznie pierwsze $h$ opóźnień:</p>
        $$H_0:\rho(1)=\dots=\rho(h)=0\qquad H_1:\exists j\le h:\ \rho(j)\ne0.$$
        <p>$H_0$ = brak autokorelacji dla badanych opóźnień; <b>sama w sobie nie dowodzi niezależności</b>.</p>` +
        DEF('Test Boxa–Pierce’a', r`$Q_{BP}=n\sum_{j=1}^h\hat\rho^2(j)\ \dot\sim\ \chi^2_h$ przy $H_0$.`) +
        STEPS([
          [r`$\sqrt n\hat\rho(j)\ \dot\sim\ N(0,1)$ niezależnie dla $j=1..h$`, r`Bartlett dla iid`],
          [r`$\big(\sqrt n\hat\rho(j)\big)^2=n\hat\rho^2(j)$`, r`kwadrat — żeby dodatnie i ujemne się nie znosiły`],
          [r`$\sum_{j=1}^hn\hat\rho^2(j)\ \dot\sim\ \chi^2_h$`, r`${G('χ²', 'Rozkład chi-kwadrat')} z $h$ st. swobody = suma kwadratów $h$ niezależnych $N(0,1)$`]
        ]) +
        DEF('Test Ljunga–Boxa', r`$Q_{LB}=n(n+2)\sum_{j=1}^h\frac{\hat\rho^2(j)}{n-j}\ \dot\sim\ \chi^2_h$. Odrzucamy $H_0$, gdy $Q_{LB}>\chi^2_{1-\alpha}(h)$ (kwantyl rzędu $1-\alpha$).`) +
        INT(r`W małych próbach Box–Pierce ma tendencję do <b>zaniżania</b> statystyki. Dokładniej $\mathrm{Var}\hat\rho(j)\approx\frac{n-j}{n(n+2)}$, a nie $\frac1n$. Standaryzując tą wariancją dostajemy $Q_{LB}$ — lepiej przybliżany przez $\chi^2_h$. Czynnik $\frac{n+2}{n-j}>1$, więc zawsze $Q_{LB}>Q_{BP}$.`) +
        NOTE(r`Przy diagnostyce reszt z dopasowanego modelu czasem koryguje się liczbę stopni swobody o liczbę oszacowanych parametrów (np. $h-p-q$ dla ARMA).`) },
      { t: 'calc', title: 'Przykład 5.2', statement: r`$n=100$; $\hat\rho(1)=0.15$, $\hat\rho(2)=-0.12$, $\hat\rho(3)=0.08$; $h=3$, $\alpha=0.05$.`,
        steps: [
          [r`Kwadraty: $0.0225,\ 0.0144,\ 0.0064$; suma $0.0433$.`, null],
          [r`$Q_{BP}=100\cdot0.0433=4.33$.`, null],
          [r`$Q_{LB}=100\cdot102\Big(\frac{0.0225}{99}+\frac{0.0144}{98}+\frac{0.0064}{97}\Big)=10200(0.00022727+0.00014694+0.00006598)$.`, r`$n(n+2)=10200$; mianowniki $n-j=99,98,97$.`],
          [r`$\approx10200\cdot0.00044019\approx4.49$.`, null],
          [r`$\chi^2_{0.95}(3)=7.815$; $4.49\lt7.815$ ⇒ <b>brak podstaw do odrzucenia $H_0$</b>.`, r`Wynik nie wskazuje na istotną autokorelację pierwszych trzech opóźnień. To nie dowód pełnej niezależności.`]
        ] },
      { t: 'viz', title: 'Kalkulator', viz: 'ljungBox',
        read: r`<p>Słupki: wpisane $\hat\rho(j)$ z pasmem $\pm1.96/\sqrt n$. Poniżej obie statystyki, p-wartości i wartość krytyczna.</p>
        <p><b>Ciekawe przypadki:</b> (1) Żaden słupek nie wystaje, ale test odrzuca — wiele umiarkowanych korelacji razem daje dużą sumę kwadratów. (2) Jeden słupek lekko wystaje, test nie odrzuca — jeden „fałszywy alarm” na wiele opóźnień jest normalny. Dlatego test łączny i pasmo uzupełniają się.</p>
        <p><b>Reszty z AR(1) φ=0.3:</b> przy małym $n$ test często <i>nie</i> wykrywa zależności (mała moc), przy dużym — prawie zawsze.</p>` },
      { t: 'num', q: r`$n=50$, $\hat\rho(1)=0.2$, $\hat\rho(2)=0.1$. $Q_{BP}$?`, a: 2.5, tol: 0.01, why: r`$50(0.04+0.01)$.` },
      { t: 'quiz', q: r`$Q_{LB}=12.1$, $h=5$, $\chi^2_{0.95}(5)=11.07$:`, o: ['Odrzucamy H₀ — reszty autokorelowane', 'Reszty niezależne', 'Reszty gaussowskie', 'Nierozstrzygające'], a: 0, why: r`$12.1>11.07$.` }
    ] },
    /* ---------------- L6 ---------------- */
    { id: 'l6', title: 'Test punktów zwrotnych', steps: [
      { t: 'text', title: 'Test nieparametryczny', html:
        DEF('4.1 Punkt zwrotny', r`W chwili $i\in\{2,\dots,n-1\}$: $(y_i>y_{i-1}$ i $y_i>y_{i+1})$ lub $(y_i\lt y_{i-1}$ i $y_i\lt y_{i+1})$.`) +
        THM('4.1', r`$T$ — liczba punktów zwrotnych w $n$ niezależnych obserwacjach o ciągłym rozkładzie (iid): $\ \mu_T=\frac{2(n-2)}3$, $\ \sigma_T^2=\frac{16n-29}{90}$; $\ Z=\frac{T-\mu_T}{\sigma_T}\ \dot\sim\ N(0,1)$.`) +
        r`<p><b>Decyzja:</b> $|Z|>1.96$ ⇒ odrzucamy losowość ($\alpha=0.05$). <b>„Nieparametryczny”</b> — nie wymaga założenia o kształcie rozkładu (tylko ciągłość, żeby nie było remisów).</p>` +
        INT(r`Za <b>mało</b> zwrotów ($Z\ll0$): szereg gładki — dodatnia autokorelacja lub trend. Za <b>dużo</b> ($Z\gg0$): poszarpany — ujemna autokorelacja.`) },
      { t: 'proof', title: r`Skąd $E[T]=\frac{2(n-2)}{3}$?`,
        steps: [
          [r`$T=\sum_{i=2}^{n-1}I_i$, $I_i=\mathbb 1\{\text{zwrot w }i\}$.`, r`Liczenie = suma wskaźników.`],
          [r`$E[T]=\sum_{i=2}^{n-1}E[I_i]=\sum_{i=2}^{n-1}P(\text{zwrot w }i)=(n-2)p$.`, r`Liniowość $E$ działa <b>zawsze</b> — nawet gdy $I_i$ są zależne (a są). $E$ wskaźnika = prawdopodobieństwo. Przy iid każde $p$ takie samo.`],
          [r`Trójka $(y_{i-1},y_i,y_{i+1})$: $3!=6$ możliwych uporządkowań, każde z prawdopodobieństwem $\frac16$.`, r`Iid ⇒ żadna kolejność nie jest wyróżniona (symetria); ciągłość ⇒ remisy mają prawdopodobieństwo 0.`],
          [r`Środkowy największy: 2 uporządkowania; najmniejszy: 2; „pośrodku”: 2 (rosnąco lub malejąco) ⇒ $p=\frac46=\frac23$.`, null],
          [r`$E[T]=\frac{2(n-2)}3$.`, null]
        ],
        end: r`Wariancja wymaga $\mathrm{Cov}(I_i,I_j)$ dla $|i-j|\le2$ (sąsiednie trójki dzielą obserwacje); dla $|i-j|\ge3$ wskaźniki niezależne. Wynik: $\frac{16n-29}{90}$.` },
      { t: 'viz', title: 'Policz zwroty', viz: 'turningPoints',
        read: r`<p>Czerwone kropki — lokalne maksima, zielone — minima. Pod wykresem: $T$, wartość oczekiwana, odchylenie, $Z$ i decyzja.</p>
        <p><b>φ=0 (iid):</b> mniej więcej 2 na każde 3 punkty to zwroty, $Z$ zwykle w ±1.96. <b>φ=0.8:</b> szereg płynie długimi falami — zwrotów wyraźnie mniej, $Z$ mocno ujemne. <b>φ=−0.8:</b> zygzak — prawie każdy punkt jest zwrotem, $Z$ dodatnie.</p>
        <p>Przy małym $n$ test ma małą moc — nawet φ=0.5 często nie zostanie wykryte.</p>` },
      { t: 'num', q: r`$n=62$, $T=30$. $E[T]$ przy losowości?`, a: 40, tol: 0.01, why: r`$\frac{2\cdot60}3=40$; $Z\approx-3.06$ ⇒ odrzucamy.` }
    ] }
  ]
});

Gloss('Średnia próbkowa', r`$\bar x_n=\frac1n\sum x_t$.`, 'w3/l2/0');
Gloss('Próbkowa autokowariancja', r`$\hat\gamma(h)=\frac1n\sum_{t=1}^{n-|h|}(x_{t+|h|}-\bar x)(x_t-\bar x)$; dzielnik $n$ ⇒ dodatnia półokreśloność.`, 'w3/l2/0');
Gloss('Próbkowa ACF', r`$\hat\rho(h)=\hat\gamma(h)/\hat\gamma(0)$.`, 'w3/l2/0');
Gloss('Twierdzenie Lebesgue’a o zbieżności zmajoryzowanej', r`$f_n\to f$, $|f_n|\le g$, $\int g\lt\infty$ ⇒ $\int f_n\to\int f$. Dla sum: wolno zamienić lim i $\sum$.`, 'w0/l6/1');
Gloss('Wariancja średniej (zależne dane)', r`$n\mathrm{Var}\bar X_n\to\sum_h\gamma(h)$.`, 'w3/l3/0');
Gloss('Bezwzględna sumowalność', r`$\sum|a_j|\lt\infty$ — pozwala przestawiać, wymnażać sumy i stosować filtry.`, 'w0/l3/2');
Gloss('Wzór Bartletta', r`$\hat\rho_k\approx N(\rho_k,W/n)$; dla iid $W=I$; dla MA(q), $h>q$: $\mathrm{Var}\hat\rho(h)\approx\frac1n(1+2\sum_{j\le q}\rho^2(j))$.`, 'w3/l4/0');
Gloss('Pasmo ±1.96/√n', r`95% przedział dla $\hat\rho(h)$ szumu iid; test punktowy.`, 'w3/l4/3');
Gloss('Test portmanteau', r`Łączny test $\rho(1)=\dots=\rho(h)=0$.`, 'w3/l5/0');
Gloss('Test Boxa–Pierce’a', r`$Q_{BP}=n\sum\hat\rho^2(j)\sim\chi^2_h$.`, 'w3/l5/0');
Gloss('Test Ljunga–Boxa', r`$Q_{LB}=n(n+2)\sum\frac{\hat\rho^2(j)}{n-j}\sim\chi^2_h$.`, 'w3/l5/0');
Gloss('Rozkład chi-kwadrat', r`$\chi^2_h$ — rozkład sumy kwadratów $h$ niezależnych $N(0,1)$.`, 'w0/l7/1');
Gloss('Punkt zwrotny', r`Lokalne maksimum lub minimum szeregu.`, 'w3/l6/0');
Gloss('Test punktów zwrotnych', r`$\mu_T=\frac{2(n-2)}3$, $\sigma^2_T=\frac{16n-29}{90}$, $Z\approx N(0,1)$.`, 'w3/l6/0');
