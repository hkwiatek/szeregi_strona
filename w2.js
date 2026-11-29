'use strict';
/* =========================================================
   KRAINA 2 — Wykład 2: Dekompozycja i eliminacja trendu
   ========================================================= */
World({
  id: 'w2', num: 2, icon: '🏔️', title: 'Góry Trendu', sub: 'Wykład 2: dekompozycja, Box–Cox, MNK, filtry, różnicowanie, sezonowość, filtr HP',
  lessons: [
    /* ---------------- L1 ---------------- */
    { id: 'l1', title: 'Modele dekompozycji i Box–Cox', steps: [
      { t: 'text', title: 'Dwa modele — precyzyjnie', html:
        r`<p>Wykład 1 podzielił szereg na składowe deterministyczne (trend $m_t$, sezon $s_t$, cykl $c_t$) i losowy szum $U_t$. Teraz precyzujemy, jak się łączą.</p>` +
        DEF('1.1 Model addytywny', r`$X_t=m_t+s_t+U_t$, $t=1,\dots,n$. $m_t$ — gładki trend (wraz z cyklem), $s_t$ — sezon o stałym okresie $d$ z warunkiem $\sum_{j=1}^ds_j=0$, $U_t$ — <b>stacjonarny</b> proces losowy z $E U_t=0$. Stosujemy, gdy amplituda wahań sezonowych i losowych jest <b>stała</b> i nie zależy od poziomu trendu.`) +
        DEF('1.2 Model multiplikatywny', r`$X_t=m_t\cdot s_t\cdot U_t$; $s_t$ oscyluje wokół 1: $\frac1d\sum_{j=1}^ds_j=1$; $E U_t=1$. Stosujemy, gdy amplituda <b>rośnie proporcjonalnie</b> do poziomu trendu.`) +
        INT(r`<b>Dlaczego $\sum s_j=0$?</b> Bez tego rozkład nie byłby jednoznaczny: dodaj 5 do każdego $s_j$ i odejmij 5 od $m_t$ — szereg ten sam, a składowe inne. Warunek „sezon średnio nic nie dodaje” przypisuje cały poziom trendowi. W multiplikatywnym analogicznie: „sezon średnio mnoży przez 1”.`) },
      { t: 'text', title: 'Transformacja Boxa–Coxa — skąd taki wzór', html:
        r`<p>Gdy szereg ma niestacjonarną wariancję (wahania rosną wraz z poziomem), stosujemy rodzinę Boxa–Coxa:</p>` +
        DEF('Rodzina Boxa–Coxa', r`$$f_\lambda(x)=\begin{cases}\dfrac{x^\lambda-1}{\lambda},&\lambda\ne0,\\[2mm]\ln x,&\lambda=0,\end{cases}\qquad x>0.$$`) +
        r`<p><b>Pomysł:</b> chcemy rodziny potęg $x^\lambda$ (pierwiastek, odwrotność…), która <b>płynnie</b> przechodzi w logarytm. Samo $x^\lambda$ przy $\lambda\to0$ daje 1 (bezużyteczne). Odejmujemy 1 i dzielimy przez $\lambda$:</p>` +
        STEPS([
          [r`$x^\lambda=e^{\lambda\ln x}$`, r`każdą potęgę dodatniej liczby zapiszemy przez $e$ i logarytm`],
          [r`$e^u=1+u+\frac{u^2}2+\dots$, więc $x^\lambda=1+\lambda\ln x+\frac{\lambda^2\ln^2x}2+\dots$`, r`rozwinięcie $e^u$ w szereg z $u=\lambda\ln x$`],
          [r`$\frac{x^\lambda-1}\lambda=\ln x+\frac{\lambda\ln^2x}2+\dots\xrightarrow{\lambda\to0}\ln x$`, r`odejmujemy 1, dzielimy przez $\lambda$; wszystkie dalsze wyrazy mają czynnik $\lambda$ i znikają`]
        ]) +
        r`<p>$\lambda=1$: $x-1$ (tylko przesunięcie, kształt bez zmian); $\lambda=\tfrac12$: ~pierwiastek; $\lambda=0$: logarytm; $\lambda=-1$: ~odwrotność. Im mniejsze $\lambda$, tym mocniej „ściskamy” duże wartości.</p>` +
        KEY(r`Najczęściej (dla modeli multiplikatywnych) $\lambda=0$: $\ \ln X_t=\ln m_t+\ln s_t+\ln U_t$, bo $\ln(abc)=\ln a+\ln b+\ln c$. Model staje się addytywny i można stosować liniowe metody estymacji.`) },
      { t: 'viz', title: 'Dobierz λ', viz: 'boxcox',
        read: r`<p><b>Lewy:</b> oryginalny szereg multiplikatywny — wahania sezonowe rosną razem z trendem („lejek”). <b>Prawy:</b> ten sam szereg po transformacji $f_\lambda$.</p>
        <p><b>Dlaczego to działa:</b> w modelu multiplikatywnym wahanie ma wielkość <i>proporcjonalną</i> do poziomu, np. ±30%. Logarytm zamienia mnożenie przez 1.3 w dodanie $\ln1.3$ — stałą wielkość, niezależną od poziomu. Więc po $\ln$ lejek staje się pasem o stałej szerokości.</p>
        <p><b>Liczba „stosunek rozrzutu”:</b> szacujemy rozrzut sezonowy (odchylenia od lokalnej średniej z 13 punktów) w ostatnich 4 latach i w pierwszych 4 latach. Stosunek ≈1 = stabilna wariancja. Przy $\lambda=1$ jest wyraźnie >1 (lejek), przy $\lambda\approx0$ ≈1, przy $\lambda\lt0$ zaczyna być <1 („przekręcamy” — lejek odwraca się).</p>` },
      { t: 'quiz', q: r`Po zlogarytmowaniu modelu multiplikatywnego składowa $\ln s_t$ oscyluje wokół:`,
        o: ['0 — jak w modelu addytywnym', '1', 'e', 'ln d'], a: 0, why: r`$s_t\approx1\Rightarrow\ln s_t\approx\ln1=0$.` }
    ] },
    /* ---------------- L2 ---------------- */
    { id: 'l2', title: 'Trend parametryczny: MNK', steps: [
      { t: 'text', title: 'Regresja wielomianowa w zapisie macierzowym', html: r`
        <p>Podejście parametryczne: $m_t$ jest analityczną funkcją czasu $t\in\{1,\dots,n\}$ z nieznanym wektorem parametrów $\beta$. Trend wielomianowy stopnia $k$:</p>
        $$m_t=\beta_0+\beta_1t+\beta_2t^2+\dots+\beta_kt^k.$$
        <p>Dla całej próby naraz: $\mathbf X=\mathbf T\boldsymbol\beta+\mathbf U$, gdzie $\mathbf X=(X_1..X_n)^T$, $\boldsymbol\beta=(\beta_0..\beta_k)^T$, a <b>macierz planu</b> $n\times(k+1)$:</p>
        $$\mathbf T=\begin{pmatrix}1&1&1^2&\cdots&1^k\\1&2&2^2&\cdots&2^k\\\vdots&&&&\vdots\\1&n&n^2&\cdots&n^k\end{pmatrix}.$$
        <p><b>Sprawdzenie:</b> wiersz $t$ razy $\boldsymbol\beta$ daje $1\cdot\beta_0+t\beta_1+t^2\beta_2+\dots=m_t$. ✓</p>
        <p><b>MNK (OLS):</b> wybieramy $\boldsymbol\beta$ minimalizujące sumę kwadratów reszt $S(\boldsymbol\beta)=\sum_t(X_t-m_t)^2=(\mathbf X-\mathbf T\boldsymbol\beta)^T(\mathbf X-\mathbf T\boldsymbol\beta)$.</p>
        <p><b>Dlaczego kwadraty?</b> Reszty dodatnie i ujemne się nie znoszą; duże błędy karane mocniej; funkcja jest gładka (różniczkowalna), więc minimum znajdziemy, przyrównując pochodną do 0.</p>` },
      { t: 'proof', title: r`Wyprowadzenie $\hat\beta=(T^TT)^{-1}T^TX$`,
        statement: r`Jeśli $\mathbf T$ ma pełny rząd kolumnowy, jedynym minimum $S(\boldsymbol\beta)$ jest $\hat{\boldsymbol\beta}=(\mathbf T^T\mathbf T)^{-1}\mathbf T^T\mathbf X$.`,
        idea: r`$S$ to „parabola w wielu wymiarach”. Gradient = 0 daje równania normalne; dodatnio określony hesjan gwarantuje minimum.`,
        steps: [
          [r`$S(\boldsymbol\beta)=\mathbf X^T\mathbf X-\mathbf X^T\mathbf T\boldsymbol\beta-\boldsymbol\beta^T\mathbf T^T\mathbf X+\boldsymbol\beta^T\mathbf T^T\mathbf T\boldsymbol\beta$`, r`Wymnażamy $(\mathbf a-\mathbf b)^T(\mathbf a-\mathbf b)$ z $\mathbf a=\mathbf X$, $\mathbf b=\mathbf T\boldsymbol\beta$, pamiętając że $(\mathbf T\boldsymbol\beta)^T=\boldsymbol\beta^T\mathbf T^T$.`],
          [r`$=\mathbf X^T\mathbf X-2\boldsymbol\beta^T\mathbf T^T\mathbf X+\boldsymbol\beta^T\mathbf T^T\mathbf T\boldsymbol\beta$`, r`$\mathbf X^T\mathbf T\boldsymbol\beta$ to <b>liczba</b> (macierz $1\times1$), a liczba transponowana to ona sama: $\mathbf X^T\mathbf T\boldsymbol\beta=(\mathbf X^T\mathbf T\boldsymbol\beta)^T=\boldsymbol\beta^T\mathbf T^T\mathbf X$. Dwa równe wyrazy ⇒ czynnik 2.`],
          [r`$\nabla_{\boldsymbol\beta}\big(\boldsymbol\beta^T\mathbf c\big)=\mathbf c$, $\ \nabla_{\boldsymbol\beta}\big(\boldsymbol\beta^T\mathbf A\boldsymbol\beta\big)=2\mathbf A\boldsymbol\beta$ (dla symetrycznej $\mathbf A$).`, r`Wzory różniczkowania. Pierwszy: $\boldsymbol\beta^T\mathbf c=\sum\beta_ic_i$, pochodna po $\beta_i$ to $c_i$. Drugi: $\sum_i\sum_j\beta_iA_{ij}\beta_j$, pochodna po $\beta_m$ to $\sum_jA_{mj}\beta_j+\sum_i\beta_iA_{im}=2(\mathbf A\boldsymbol\beta)_m$ dzięki symetrii. Tu $\mathbf A=\mathbf T^T\mathbf T$ jest symetryczna, bo $(\mathbf T^T\mathbf T)^T=\mathbf T^T\mathbf T$.`],
          [r`$\nabla S=-2\mathbf T^T\mathbf X+2\mathbf T^T\mathbf T\boldsymbol\beta$.`, r`$\mathbf X^T\mathbf X$ nie zależy od $\boldsymbol\beta$ — pochodna 0.`],
          [r`<b>Równania normalne:</b> $\ \mathbf T^T\mathbf T\hat{\boldsymbol\beta}=\mathbf T^T\mathbf X\iff\mathbf T^T(\mathbf X-\mathbf T\hat{\boldsymbol\beta})=\mathbf 0$.`, r`Gradient = 0 (warunek konieczny minimum). Druga postać: wektor reszt jest <b>prostopadły</b> (normalny) do każdej kolumny $\mathbf T$ — stąd nazwa.`],
          [r`Hesjan $\nabla^2S=2\mathbf T^T\mathbf T$; dla $\mathbf v\ne0$: $\mathbf v^T\mathbf T^T\mathbf T\mathbf v=(\mathbf T\mathbf v)^T(\mathbf T\mathbf v)=\|\mathbf T\mathbf v\|^2>0$.`, r`Pełny rząd kolumnowy: $\mathbf T\mathbf v=0\Rightarrow\mathbf v=0$, więc dla $\mathbf v\ne0$ norma jest dodatnia. Hesjan dodatnio określony ⇒ $S$ ściśle wypukła ⇒ punkt krytyczny to <b>jedyne minimum</b>, a $\mathbf T^T\mathbf T$ jest odwracalna.`],
          [r`$\hat{\boldsymbol\beta}=(\mathbf T^T\mathbf T)^{-1}\mathbf T^T\mathbf X$; $\ \hat m_t=\hat\beta_0+\dots+\hat\beta_kt^k$; $\ \hat U_t=X_t-\hat m_t$.`, r`Mnożymy równania normalne z lewej przez odwrotność. $\hat U_t$ — <b>szereg po eliminacji trendu</b> (resztowy), który dalej modelujemy.`]
        ] },
      { t: 'proof', title: 'Trend liniowy — wzory jawne',
        statement: r`Dla $m_t=\beta_0+\beta_1t$: $\ \hat\beta_1=\dfrac{\sum(t-\bar t)(X_t-\bar X)}{\sum(t-\bar t)^2}=\dfrac{\sum tX_t-n\bar t\bar X}{n(n^2-1)/12}$, $\ \hat\beta_0=\bar X-\hat\beta_1\bar t$, $\ \bar t=\frac{n+1}2$.`,
        steps: [
          [r`Dla $k=1$: $\mathbf T$ ma kolumny $\mathbf 1=(1..1)^T$ i $\mathbf t=(1..n)^T$. Równania normalne $\mathbf T^T(\mathbf X-\mathbf T\boldsymbol\beta)=0$ to dwa równania:<br>$\sum_t(X_t-\beta_0-\beta_1t)=0$ (wiersz od $\mathbf 1$), $\ \sum_tt(X_t-\beta_0-\beta_1t)=0$ (wiersz od $\mathbf t$).`, r`Mnożenie $\mathbf T^T$ przez wektor = iloczyny skalarne kolumn $\mathbf T$ z tym wektorem.`],
          [r`Pierwsze: $\sum X_t-n\beta_0-\beta_1\sum t=0$; dzieląc przez $n$: $\bar X-\beta_0-\beta_1\bar t=0\Rightarrow\hat\beta_0=\bar X-\hat\beta_1\bar t$.`, r`$\sum_t\beta_0=n\beta_0$. Prosta MNK przechodzi przez $(\bar t,\bar X)$.`],
          [r`Drugie minus $\bar t\times$ pierwsze: $\ \sum_t(t-\bar t)(X_t-\beta_0-\beta_1t)=0$.`, r`$\sum t\,r_t-\bar t\sum r_t=\sum(t-\bar t)r_t$; oba wyjściowe są zerami, więc ich kombinacja też.`],
          [r`$X_t-\beta_0-\beta_1t=(X_t-\bar X)-\beta_1(t-\bar t)$.`, r`Wstawiamy $\beta_0=\bar X-\beta_1\bar t$: $X_t-\bar X+\beta_1\bar t-\beta_1t$.`],
          [r`$\sum(t-\bar t)(X_t-\bar X)-\beta_1\sum(t-\bar t)^2=0\Rightarrow\hat\beta_1=\frac{\sum(t-\bar t)(X_t-\bar X)}{\sum(t-\bar t)^2}$.`, r`Rozdzielamy sumę i wyznaczamy $\beta_1$.`],
          [r`Licznik: $\sum tX_t-\bar X\sum t-\bar t\sum X_t+n\bar t\bar X=\sum tX_t-n\bar t\bar X$.`, r`$\sum t=n\bar t$, $\sum X_t=n\bar X$: trzy ostatnie wyrazy to $-n\bar t\bar X-n\bar t\bar X+n\bar t\bar X$.`],
          [r`Mianownik: $\sum(t-\bar t)^2=\sum t^2-2\bar t\sum t+n\bar t^2=\sum t^2-n\bar t^2$.`, r`Wymnożenie kwadratu; $-2\bar t\cdot n\bar t+n\bar t^2=-n\bar t^2$.`],
          [r`$=\frac{n(n+1)(2n+1)}6-n\frac{(n+1)^2}4=\frac{n(n+1)}{12}\big[2(2n+1)-3(n+1)\big]=\frac{n(n+1)(n-1)}{12}=\frac{n(n^2-1)}{12}$.`, r`${G('Znane sumy', 'Szereg geometryczny')} $\sum t^2$ i $\bar t=\frac{n+1}2$ (Kraina 0, lekcja 3). Wspólny mianownik 12; $4n+2-3n-3=n-1$.`]
        ] },
      { t: 'viz', title: 'Dopasuj trend', viz: 'olsTrend',
        read: r`<p><b>Górny:</b> dane (szare kropki) i dopasowany wielomian $\hat m_t$ (żółty). <b>Dolny:</b> reszty $\hat U_t=X_t-\hat m_t$ jako słupki.</p>
        <p><b>Na co patrzeć:</b> dobrze dobrany trend daje reszty, które „kręcą się” wokół zera bez wyraźnego kształtu. Za niski stopień — w resztach widać systematyczny łuk (np. dla danych kwadratowych przy $k=1$ reszty mają kształt „U”). Za wysoki — trend zaczyna „gonić” szum i na <b>końcach</b> robi dziwne zakręty (wielomian wysokiego stopnia jest niestabilny tam, gdzie brakuje danych z jednej strony).</p>
        <p><b>Huron:</b> szum jest tu skorelowany (AR(1)), więc reszty mają „długie fale” — to nie jest błąd trendu, tylko zależność, którą będziemy modelować ARMA.</p>
        <p><b>Dane „faliste”:</b> żaden niski stopień nie pasuje, wysoki daje szalone końce — to argument za metodami nieparametrycznymi (filtry, następna lekcja).</p>` },
      { t: 'calc', title: 'Przykład: jezioro Huron (1875–1972)',
        statement: r`$n=98$, $\bar X=579.05$ stóp, $\sum_{t=1}^{98}(t-\bar t)(X_t-\bar X)=-1583.72$. Wyznacz trend liniowy i porównaj z różnicowaniem. Szereg ma czysty trend spadkowy, bez sezonu.`,
        steps: [
          [r`$\bar t=\frac{98+1}2=49.5$; $\ \sum(t-\bar t)^2=\frac{98(98^2-1)}{12}=\frac{98\cdot9603}{12}=78424.5$.`, r`Wzór z dowodu. (Na wykładzie wpisano 78408.5 — drobna literówka w rachunku; $\hat\beta_1$ po zaokrągleniu wychodzi identyczne.)`],
          [r`$\hat\beta_1=\frac{-1583.72}{78424.5}\approx-0.0202$ stopy/rok.`, r`Poziom jeziora spada średnio o ok. 0.02 stopy rocznie.`],
          [r`$\hat\beta_0=579.05-(-0.0202)(49.5)=579.05+1.00\approx580.05$.`, r`Prosta przechodzi przez $(\bar t,\bar X)$.`],
          [r`$\hat m_t=580.05-0.0202t$; reszty OLS: $\hat U_t=X_t-(580.05-0.0202t)$.`, r`Eliminacja <b>analityczna</b>.`],
          [r`Różnicowanie: $Y_t=\nabla X_t$, $\ \bar Y=\frac1{97}\sum_{t=2}^{98}(X_t-X_{t-1})=\frac{X_{98}-X_1}{97}\approx-0.0210$.`, r`Suma teleskopowa: $(X_2-X_1)+(X_3-X_2)+\dots+(X_{98}-X_{97})$ — każdy środkowy $X$ raz z plusem, raz z minusem, zostaje $X_{98}-X_1$. Jest 97 różnic.`],
          [r`$\bar Y\approx\hat\beta_1$.`, r`Jeśli $X_t=\beta_0+\beta_1t+U_t$, to $\nabla X_t=\beta_1+U_t-U_{t-1}$, więc $E\nabla X_t=\beta_1$ — średnia przyrostów szacuje nachylenie.`]
        ] },
      { t: 'num', q: r`$n=12$. Ile wynosi $\sum_{t=1}^{12}(t-\bar t)^2$?`, a: 143, tol: 0.01, why: r`$\frac{12\cdot143}{12}=143$.` }
    ] },
    /* ---------------- L3 ---------------- */
    { id: 'l3', title: 'Filtry i wygładzanie', steps: [
      { t: 'text', title: 'Liniowe filtry symetryczne', html:
        r`<p>Gdy trend ma nieregularny kształt i trudno opisać go jedną funkcją, stosujemy wygładzanie <b>nieparametryczne</b>: każdą wartość zastępujemy średnią ważoną sąsiadów.</p>` +
        DEF('3.1 Filtr symetryczny o promieniu q', r`$$\hat m_t=\sum_{j=-q}^qa_jX_{t+j},\qquad a_j=a_{-j}\ \text{(symetria)},\qquad\sum_{j=-q}^qa_j=1\ \text{(unormowanie)}.$$`) +
        r`<ol><li><b>Prosta średnia ruchoma:</b> $a_j=\frac1{2q+1}$ — zwykła średnia z $2q+1$ sąsiadów.</li>
        <li><b>Filtr $2\times d$-MA</b> dla parzystego $d=2k$: $\hat m_t=\frac1d\big(\tfrac12X_{t-k}+X_{t-k+1}+\dots+X_{t+k-1}+\tfrac12X_{t+k}\big)$; dla $d=12$ wagi $\frac1{24}[1,2,\dots,2,1]$.</li>
        <li><b>Filtr Spencera</b> (15-punktowy, $q=7$): $[a_0,\dots,a_7]=\frac1{320}[74,67,46,21,3,-5,-6,-3]$, przepuszcza bez zniekształceń wielomiany stopnia ≤ 3.</li></ol>
        <p><b>Po co unormowanie $\sum a_j=1$?</b> Stała $c$ ma przejść bez zmian: $\sum a_jc=c\sum a_j=c$.</p>` },
      { t: 'proof', title: 'Skąd się bierze filtr 2×12?',
        statement: r`$\hat m_t=\frac1{24}X_{t-6}+\frac1{12}\sum_{j=-5}^5X_{t+j}+\frac1{24}X_{t+6}$ to średnia z dwóch 12-wyrazowych średnich ruchomych. Usuwa sezon o okresie 12.`,
        steps: [
          [r`Średnia z 12 kolejnych miesięcy: $A_t=\frac1{12}(X_{t-6}+\dots+X_{t+5})$ — ma środek w $t-\tfrac12$, a nie w $t$.`, r`12 jest parzyste — okno nie ma środkowego elementu. Takiego wyniku nie da się przypisać do konkretnego miesiąca.`],
          [r`Druga, przesunięta o 1: $A_{t+1}=\frac1{12}(X_{t-5}+\dots+X_{t+6})$ — środek w $t+\tfrac12$.`, null],
          [r`$\hat m_t=\frac12(A_t+A_{t+1})=\frac1{24}X_{t-6}+\frac1{12}(X_{t-5}+\dots+X_{t+5})+\frac1{24}X_{t+6}$.`, r`$X_{t-5}..X_{t+5}$ (11 wyrazów) są w obu średnich: $\frac12(\frac1{12}+\frac1{12})=\frac1{12}$. $X_{t-6}$ tylko w $A_t$, $X_{t+6}$ tylko w $A_{t+1}$: po $\frac12\cdot\frac1{12}=\frac1{24}$. Środek okna w $t$ ✓.`],
          [r`Suma wag: $2\cdot\frac1{24}+11\cdot\frac1{12}=\frac1{12}+\frac{11}{12}=1$ ✓.`, null],
          [r`<b>Sezon znika:</b> $X_{t-6}$ i $X_{t+6}$ to <b>ten sam miesiąc</b> kalendarzowy, więc $s_{t-6}=s_{t+6}$; razem dostają $\frac1{12}$. Każdy z 12 miesięcy ma łączną wagę $\frac1{12}$: $\ \sum_ja_js_{t+j}=\frac1{12}\sum_{m=1}^{12}s_m=0$.`, r`Warunek $\sum s_j=0$ z modelu addytywnego.`]
        ] },
      { t: 'proof', title: 'Filtr symetryczny przepuszcza trend liniowy',
        statement: r`$a_j=a_{-j}$, $\sum a_j=1$ ⇒ dla $m_t=c_0+c_1t$: $\sum_ja_jm_{t+j}=m_t$.`,
        steps: [
          [r`$\sum_ja_j(c_0+c_1(t+j))=(c_0+c_1t)\sum_ja_j+c_1\sum_jj\,a_j$.`, r`Rozdzielamy: $c_0+c_1t$ nie zależy od $j$ — wychodzi przed sumę.`],
          [r`$\sum_ja_j=1$; $\ \sum_{j=-q}^qj\,a_j=\sum_{j=1}^q\big(j\,a_j+(-j)a_{-j}\big)=\sum_{j=1}^qj(a_j-a_{-j})=0$.`, r`Grupujemy $j$ z $-j$; symetria $a_{-j}=a_j$; wyraz $j=0$ daje 0.`],
          [r`Wynik: $c_0+c_1t=m_t$ ✓.`, r`Spencer dobrał wagi tak, by dodatkowo $\sum j^2a_j=0$ — wtedy przechodzi też $t^2$ (a $t^3$ z symetrii, jak $t$).`]
        ] },
      { t: 'viz', title: 'Pobaw się filtrami', viz: 'maFilter',
        read: r`<p><b>Lewy:</b> szereg (szary: trend + wolna fala + sezon 12 + szum) i wynik filtra (żółty). <b>Prawy:</b> wagi $a_j$ filtra jako słupki nad $j$.</p>
        <ul><li><b>Prosta MA, małe $q$:</b> wygładza szum, ale przepuszcza sezon (żółta linia wciąż faluje co 12). Duże $q$ — gładko, ale „spłaszcza” też wolną falę trendu (obciążenie).</li>
        <li><b>Prosta MA, $q=6$</b> (okno 13): prawie usuwa sezon, ale nie całkiem — skrajne miesiące mają podwójną wagę (ten sam miesiąc liczony 2×).</li>
        <li><b>2×12:</b> wagi $\frac1{24},\frac1{12},\dots,\frac1{12},\frac1{24}$ — sezon znika <b>całkowicie</b>, zostaje gładki trend.</li>
        <li><b>Spencer:</b> zwróć uwagę na <b>ujemne</b> wagi na krańcach — korygują „spłaszczanie” zakrętów, dzięki czemu wypukłości trendu nie są ścinane.</li></ul>
        <p><b>Końce szeregu:</b> filtr symetryczny potrzebuje $q$ sąsiadów z każdej strony — na pierwszych i ostatnich $q$ punktach linii brak. To główna wada filtrów symetrycznych przy prognozowaniu.</p>` },
      { t: 'text', title: 'Wygładzanie wykładnicze', html:
        DEF('Wygładzanie wykładnicze', r`Dla szeregu bez wyraźnego trendu i sezonu, $\alpha\in(0,1)$: $\ \hat m_t=\alpha X_t+(1-\alpha)\hat m_{t-1}$, $t=2..n$, $\ \hat m_1=X_1$.`) +
        r`<p>Nowa ocena = kompromis: <b>nowa obserwacja</b> z wagą $\alpha$ + <b>stara ocena</b> z wagą $1-\alpha$. Filtr <b>jednostronny</b> (tylko przeszłość) — nadaje się do pracy na bieżąco.</p>` },
      { t: 'proof', title: 'Rozwinięcie rekurencji',
        statement: r`$\hat m_t=\alpha\sum_{j=0}^{t-2}(1-\alpha)^jX_{t-j}+(1-\alpha)^{t-1}X_1$.`,
        steps: [
          [r`$t=2$: $\hat m_2=\alpha X_2+(1-\alpha)X_1$ — wzór daje to samo ($j=0$ w sumie i $(1-\alpha)^1X_1$).`, r`Baza indukcji.`],
          [r`Założenie dla $t-1$, krok: $\hat m_t=\alpha X_t+(1-\alpha)\Big[\alpha\sum_{j=0}^{t-3}(1-\alpha)^jX_{t-1-j}+(1-\alpha)^{t-2}X_1\Big]$.`, r`Wstawiamy założenie za $\hat m_{t-1}$.`],
          [r`$=\alpha X_t+\alpha\sum_{j=0}^{t-3}(1-\alpha)^{j+1}X_{t-(j+1)}+(1-\alpha)^{t-1}X_1$.`, r`Wnosimy $(1-\alpha)$ do sumy; $(1-\alpha)(1-\alpha)^{t-2}=(1-\alpha)^{t-1}$.`],
          [r`$=\alpha\sum_{i=0}^{t-2}(1-\alpha)^iX_{t-i}+(1-\alpha)^{t-1}X_1$.`, r`$i=j+1$ biegnie od 1 do $t-2$; wyraz $\alpha X_t$ to $i=0$.`],
          [r`Suma wag: $\alpha\frac{1-(1-\alpha)^{t-1}}{1-(1-\alpha)}+(1-\alpha)^{t-1}=1$.`, r`${G('Suma geometryczna', 'Szereg geometryczny')} z $q=1-\alpha$, $1-q=\alpha$.`]
        ],
        end: r`Wagi maleją <b>geometrycznie (wykładniczo)</b> w przeszłość — stąd nazwa.` },
      { t: 'viz', title: 'Wygładzanie wykładnicze', viz: 'maFilter', opts: { filter: 'exp' },
        read: r`<p>Prawy wykres pokazuje wagi $\alpha(1-\alpha)^j$ dla obserwacji sprzed $j$ kroków (oś w lewo = przeszłość). Duże $\alpha$: wagi szybko spadają — liczy się głównie ostatnia obserwacja, linia „skacze” za danymi. Małe $\alpha$: wagi długo ciągną się w przeszłość — linia gładka.</p>
        <p><b>Charakterystyczne opóźnienie:</b> przy małym $\alpha$ żółta linia <b>spóźnia się</b> za rosnącym trendem (leży poniżej). Średnia ważona przeszłości przy rosnącym trendzie musi być niższa niż aktualny poziom. Filtr symetryczny tego nie ma (patrzy też w przyszłość), ale za to nie da się go użyć na końcu szeregu.</p>` },
      { t: 'quiz', q: r`Waga $a_6$ w filtrze $2\times12$-MA:`, o: [r`$\frac1{24}$`, r`$\frac1{12}$`, r`$\frac1{13}$`, r`$\frac12$`], a: 0, why: r`$\frac12\cdot\frac1{12}$.` }
    ] },
    /* ---------------- L4 ---------------- */
    { id: 'l4', title: 'Operatory B, ∇ i eliminacja trendu', steps: [
      { t: 'text', title: 'Alfabet operatorów', html:
        DEF('4.1', r`<ul><li>$BX_t=X_{t-1}$, $B^kX_t=X_{t-k}$;</li><li>$\nabla X_t=(1-B)X_t=X_t-X_{t-1}$;</li><li>$\nabla^kX_t=(1-B)^kX_t=\sum_{j=0}^k\binom kj(-1)^jX_{t-j}$;</li><li>$\nabla_dX_t=(1-B^d)X_t=X_t-X_{t-d}$.</li></ul>`) +
        r`<p><b>Dlaczego wolno używać wzoru Newtona na $(1-B)^k$?</b> Wzór $(a+b)^k=\sum\binom kja^{k-j}b^j$ działa, gdy $a$ i $b$ są przemienne ($ab=ba$). Tu $a=1$ (operator „nic nie rób”) i $b=-B$ — oczywiście przemienne. A $B^iB^j=B^{i+j}$ (przesunąć o $i$, potem o $j$). Więc operatory wielomianowe w $B$ mnożą się dokładnie jak wielomiany.</p>` +
        EX(r`$(1-B)^2X_t=(1-2B+B^2)X_t=X_t-2X_{t-1}+X_{t-2}$. Sprawdźmy „ręcznie”: $\nabla(\nabla X_t)=\nabla X_t-\nabla X_{t-1}=(X_t-X_{t-1})-(X_{t-1}-X_{t-2})$ ✓.`) +
        WARN(r`$\nabla^2X_t=X_t-2X_{t-1}+X_{t-2}$, a $\nabla_2X_t=X_t-X_{t-2}$. Różne!`) },
      { t: 'proof', title: 'Lemat 5.1: różnicowanie obniża stopień',
        statement: r`$\nabla(t^m)=mt^{m-1}+Q_{m-2}(t)$, gdzie $\deg Q_{m-2}\le m-2$.`,
        steps: [
          [r`$\nabla(t^m)=t^m-(t-1)^m$.`, r`Definicja $\nabla$ zastosowana do ciągu $p(t)=t^m$.`],
          [r`$(t-1)^m=\sum_{j=0}^m\binom mjt^{m-j}(-1)^j=t^m-mt^{m-1}+\binom m2t^{m-2}-\dots+(-1)^m$.`, r`Newton z $a=t$, $b=-1$; wypisane wyrazy $j=0,1,2,\dots$`],
          [r`$\nabla(t^m)=t^m-t^m+mt^{m-1}-\sum_{j=2}^m\binom mj(-1)^jt^{m-j}$.`, r`Odejmujemy; $t^m$ się skraca; minus przed $-mt^{m-1}$ daje plus.`],
          [r`$Q_{m-2}(t):=-\sum_{j=2}^m\binom mj(-1)^jt^{m-j}$ ma najwyższą potęgę $t^{m-2}$.`, r`Dla $j\ge2$: $m-j\le m-2$.`]
        ],
        end: r`$\nabla$ działa jak dyskretna pochodna: $\nabla t^m\approx mt^{m-1}$.` },
      { t: 'proof', title: 'Tw. 5.2: eliminacja trendu wielomianowego',
        statement: r`$m_t=\sum_{i=0}^kc_it^i$, $c_k\ne0$ ⇒ $\nabla^km_t=k!\,c_k$, $\ \nabla^{k+1}m_t=0$.`,
        idea: r`Indukcja po $k$. Z lematu: $\nabla$ obniża stopień o 1 i mnoży wiodący współczynnik przez stopień.`,
        steps: [
          [r`<b>$k=1$:</b> $\nabla(c_1t+c_0)=(c_1t+c_0)-(c_1(t-1)+c_0)=c_1=1!\,c_1$; $\ \nabla^2=\nabla c_1=c_1-c_1=0$.`, r`Bezpośredni rachunek.`],
          [r`<b>Założenie:</b> każdy wielomian $W$ stopnia $k-1$ z wiodącym $a_{k-1}$: $\nabla^{k-1}W=(k-1)!a_{k-1}$, $\nabla^kW=0$.`, null],
          [r`$\nabla m_t=c_k\nabla(t^k)+\sum_{i=0}^{k-1}c_i\nabla(t^i)$.`, r`$\nabla$ jest liniowy: $\nabla(aX+bY)=a\nabla X+b\nabla Y$ (bo $(aX_t+bY_t)-(aX_{t-1}+bY_{t-1})$).`],
          [r`$=c_k\big(kt^{k-1}+Q_{k-2}(t)\big)+R_{k-2}(t)=kc_k\,t^{k-1}+P_{k-2}(t)$.`, r`Lemat dla $t^k$. Dla $i\le k-1$: $\nabla t^i$ ma stopień $\le i-1\le k-2$ — trafia do $R_{k-2}$. $P_{k-2}=c_kQ_{k-2}+R_{k-2}$.`],
          [r`$Y_t:=\nabla m_t$ — stopień $k-1$, wiodący $kc_k$. Z założenia: $\nabla^{k-1}Y_t=(k-1)!\cdot kc_k=k!\,c_k$.`, null],
          [r`$\nabla^km_t=\nabla^{k-1}(\nabla m_t)=k!\,c_k$; $\ \nabla^{k+1}m_t=\nabla(k!c_k)=0$.`, r`Różnica stałej to 0.`]
        ],
        end: r`Dla $X_t=m_t+U_t$: $\nabla^kX_t=k!c_k+\nabla^kU_t$ — stała + skończony filtr stacjonarnego szumu (stacjonarny).` },
      { t: 'proof', title: 'Cena różnicowania: wariancja szumu rośnie',
        statement: r`Dla białego szumu $U_t$: $\mathrm{Var}(\nabla^dU_t)=\binom{2d}{d}\sigma^2$ (np. $d=1$: $2\sigma^2$, $d=2$: $6\sigma^2$).`,
        steps: [
          [r`$\nabla^dU_t=\sum_{j=0}^d\binom dj(-1)^jU_{t-j}$.`, r`Wzór na $(1-B)^d$.`],
          [r`$\mathrm{Var}=\sum_{j=0}^d\binom dj^2\sigma^2$.`, r`K8: szoki nieskorelowane — wariancja sumy = suma kwadratów współczynników razy $\sigma^2$; $(-1)^{2j}=1$.`],
          [r`$\sum_j\binom dj^2=\binom{2d}d$.`, r`Tożsamość Vandermonde’a: wybór $d$ elementów z $2d$ = wybór $j$ z pierwszej połowy i $d-j$ z drugiej, $\binom dj\binom d{d-j}=\binom dj^2$.`]
        ],
        end: r`Dlatego <b>nie różnicujemy „na zapas”</b> — każde zbędne $\nabla$ zwiększa szum i wprowadza sztuczną ujemną autokorelację ($\rho(1)=-\tfrac12$ dla $\nabla U_t$).` },
      { t: 'viz', title: 'Różnicuj!', viz: 'differencing',
        read: r`<p>Wykres pokazuje $\nabla^dX_t$ dla wybranej liczby różnicowań $d$.</p>
        <ul><li>Ustaw <b>σ=0</b>: dla $d\lt k$ zostaje wielomian niższego stopnia (parabola → prosta → stała). Przy $d=k$ <b>idealnie płaska linia</b> na wysokości $k!c_k$; przy $d>k$ — zera.</li>
        <li>Dodaj szum: przy $d=k$ widać stałą + szum. Każde dodatkowe $\nabla$ <b>zwiększa rozrzut</b> ($\binom{2d}d\sigma^2$) i robi szereg bardziej „poszarpanym” (ujemna korelacja sąsiadów).</li>
        <li><b>Brak punktów na początku:</b> każde $\nabla$ „zjada” jedną obserwację (nie ma $X_0$ do odjęcia).</li></ul>` },
      { t: 'num', q: r`$m_t=3t^2+2t+1$. Ile wynosi $\nabla^2m_t$?`, a: 6, tol: 0.001, why: r`$2!\cdot3=6$. Ręcznie: $\nabla m_t=6t-1$, $\nabla(6t-1)=6$.` },
      { t: 'quiz', q: r`Rozwinięcie $\nabla^3X_t$:`, o: [r`$X_t-3X_{t-1}+3X_{t-2}-X_{t-3}$`, r`$X_t-X_{t-3}$`, r`$X_t-3X_{t-1}$`, r`$X_t+3X_{t-1}+3X_{t-2}+X_{t-3}$`], a: 0, why: r`$\binom3j(-1)^j=1,-3,3,-1$.` }
    ] },
    /* ---------------- L5 ---------------- */
    { id: 'l5', title: 'Sezonowość, Fourier, filtr HP', steps: [
      { t: 'text', title: 'Sezon a cykl', html: r`<p>Oba generują oscylacje wokół trendu, ale różnią się mechanizmem, regularnością i okresem.</p>
        <table class="t"><tr><th>Cecha</th><th>Sezonowa $s_t$</th><th>Cykliczna $c_t$</th></tr>
        <tr><td>Długość okresu</td><td>stała, $d\le$ 1 rok (4, 12)</td><td>zmienna, 2–10+ lat</td></tr>
        <tr><td>Amplituda</td><td>bardzo regularna, przewidywalna</td><td>zmienna, zależna od fazy koniunktury</td></tr>
        <tr><td>Przyczyna</td><td>zjawiska przyrodnicze, kalendarz</td><td>czynniki makroekonomiczne, PKB</td></tr>
        <tr><td>Modelowanie</td><td>zmienne 0-1, Fourier</td><td>filtry pasmowe (Hodrick–Prescott)</td></tr></table>
        <p><b>Sezonowość deterministyczna</b> = stały wzorzec powtarzający się co $d$ okresów.</p>` +
        DEF('Zmienne zero-jedynkowe', r`$D_{j,t}=1$ gdy okres $t$ to sezon $j$, inaczej 0 ($j=1..d$). Model: $\ X_t=\beta_0+\beta_1t+\sum_{j=1}^{d-1}\gamma_jD_{j,t}+U_t$. Sezon $d$ — kategoria referencyjna; $\gamma_j$ = odchylenie sezonu $j$ od sezonu $d$.`) +
        WARN(r`<b>Dlaczego $d-1$, a nie $d$?</b> W każdej chwili dokładnie jedna zmienna to 1: $\sum_{j=1}^dD_{j,t}=1$. Suma wszystkich $d$ kolumn = kolumna jedynek (wyraz wolny $\beta_0$). Kolumny macierzy planu liniowo zależne ⇒ $\mathbf T^T\mathbf T$ osobliwa ⇒ MNK bez jednoznacznego rozwiązania (dowolną stałą można przerzucić między $\beta_0$ a $\gamma_j$). Usuwamy jedną kolumnę.`) +
        EX(r`Kwartały ($d=4$), referencja Q4: dla obserwacji z Q1: $D_1=1,D_2=0,D_3=0$; z Q4: wszystkie 0. $\gamma_1=-3$ znaczy: Q1 ma o 3 jednostki mniej niż Q4 (przy tym samym trendzie).`) },
      { t: 'text', title: 'Szereg Fouriera (aproksymacja harmoniczna)', html: r`
        <p>Gdy $d$ jest duże ($d=52$ tygodnie, $d=365$ dni), $d-1$ zmiennych 0-1 drastycznie zmniejsza liczbę stopni swobody. Zamiast tego:</p>
        $$s_t=\sum_{k=1}^K\Big[\alpha_k\cos\Big(\frac{2\pi kt}d\Big)+\beta_k\sin\Big(\frac{2\pi kt}d\Big)\Big],\qquad K\le\lfloor d/2\rfloor.$$
        <ul><li><b>Co to $\cos(2\pi kt/d)$?</b> Fala, która przy $t$ rosnącym od 0 do $d$ wykonuje <b>dokładnie $k$ pełnych drgań</b> (argument rośnie od 0 do $2\pi k$). Każda harmoniczna powtarza się co $d$ — więc suma też jest okresowa z okresem $d$ ✓.</li>
        <li><b>Po co i cos, i sin?</b> $\alpha\cos x+\beta\sin x=A\cos(x-\varphi)$ — para pozwala ustawić <b>amplitudę i przesunięcie fazy</b> fali (np. szczyt w lipcu, a nie w styczniu).</li>
        <li><b>Dlaczego $K\le d/2$?</b> Obserwujemy tylko całkowite $t$. Fala o $k>d/2$ w punktach całkowitych daje te same wartości co fala o $d-k$ (aliasing) — nic nowego. Przy $K=\lfloor d/2\rfloor$ mamy $d-1$ parametrów — tyle co zmiennych 0-1 (dokładne dopasowanie).</li></ul>` },
      { t: 'viz', title: 'Ile harmonicznych?', viz: 'fourier',
        read: r`<p>Kropki: prawdziwy wzorzec sezonowy (52 tygodnie): łagodna fala roczna + mały garb wiosną + <b>ostry skok</b> w ostatnich tygodniach (święta). Żółta linia: przybliżenie z $K$ harmonicznymi.</p>
        <p><b>Dlaczego tak wygląda:</b> $K=1$ łapie tylko ogólny kształt „lato–zima”. Każda kolejna harmoniczna dodaje drobniejsze szczegóły. Gładkie fragmenty są dobrze opisane już przez kilka harmonicznych, ale <b>ostry skok</b> wymaga bardzo wielu — sinusy są gładkie, a skok nie. Przy średnich $K$ wokół skoku widać charakterystyczne „falowanie” (efekt Gibbsa).</p>
        <p><b>Wniosek praktyczny:</b> Fourier jest świetny dla gładkich sezonów (temperatura, oświetlenie) — kilka parametrów zamiast 51. Dla ostrych efektów kalendarzowych lepiej dodać zmienną 0-1 tylko dla tych tygodni.</p>` },
      { t: 'text', title: 'Filtr Hodricka–Prescotta', html:
        r`<p>Rozdziela szereg bez sezonu $Y_t=X_t-s_t$ na gładki trend $m_t$ i cykl $c_t=Y_t-m_t$:</p>
        $$\min_{\{m_t\}}\Big\{\sum_{t=1}^n(Y_t-m_t)^2+\lambda\sum_{t=2}^{n-1}(\nabla^2m_{t+1})^2\Big\}.$$
        <ul><li><b>Pierwszy człon</b> — „trzymaj się danych”.</li>
        <li><b>Drugi człon</b> — kara za krzywiznę. $\nabla^2m_{t+1}=m_{t+1}-2m_t+m_{t-1}$ to dyskretna druga pochodna: zero dla prostej, duże dla ostrych zakrętów.</li>
        <li>$\lambda\to0$: kara znika, optimum $m_t=Y_t$ (cykl $c_t\to0$).</li>
        <li>$\lambda\to\infty$: żeby wyrażenie nie wybuchło, musi być $\nabla^2m_t\to0$ — trend liniowy; spośród prostych pierwszy człon wybiera <b>prostą MNK</b>.</li>
        <li>Standardy: $\lambda=100$ (roczne), $1600$ (kwartalne), $14400$ (miesięczne). Większa częstotliwość danych = więcej punktów na ten sam okres = potrzeba większej kary.</li></ul>` },
      { t: 'viz', title: 'Kręć λ', viz: 'hp',
        read: r`<p><b>Górny:</b> dane i trend HP. <b>Dolny:</b> cykl = dane − trend.</p>
        <p>Przy małym $\lambda$ trend przykleja się do danych (łapie nawet szum), a cykl jest prawie zerowy. Przy $\lambda=1600$ trend jest gładki, a fala o okresie ~30 przechodzi do cyklu — dokładnie po to jest filtr. Przy ogromnym $\lambda$ trend robi się prawie prostą, a do „cyklu” trafia też krzywizna trendu (tu dane mają lekki człon kwadratowy — cykl zaczyna mieć kształt „U”).</p>
        <p><b>Na końcach</b> trend HP jest mniej stabilny (mniej sąsiadów do „usztywnienia”) — znany problem filtra przy ostatnich obserwacjach.</p>` },
      { t: 'quiz', q: r`$d=365$: ile parametrów dla 0-1, a ile dla Fouriera z $K=4$?`, o: ['364 i 8', '365 i 4', '364 i 4', '365 i 8'], a: 0, why: r`$d-1$ oraz $2K$.` },
      { t: 'quiz', q: r`HP przy $\lambda\to\infty$:`, o: ['prosta MNK', 'dane Y_t', 'zero', 'średnia 2×12'], a: 0, why: r`Kara wymusza $\nabla^2m=0$.` }
    ] },
    /* ---------------- L6 ---------------- */
    { id: 'l6', title: 'Przykład: australijskie wino', steps: [
      { t: 'calc', title: 'Pełna procedura', statement: r`Miesięczna sprzedaż ($d=12$), rosnąca średnia i rosnąca amplituda sezonu ⇒ $X_t=m_ts_tU_t$.`,
        steps: [
          [r`<b>Krok 1:</b> $Y_t=\ln X_t=\ln m_t+\ln s_t+\ln U_t$.`, r`Stabilizuje wariancję, model staje się addytywny.`],
          [r`<b>Krok 2:</b> $\hat m^*_t=\frac1{24}Y_{t-6}+\frac1{12}\sum_{j=-5}^5Y_{t+j}+\frac1{24}Y_{t+6}$.`, r`Filtr 2×12 — usuwa sezon, przepuszcza gładki trend (lekcja 3).`],
          [r`<b>Krok 3:</b> $\tilde s_t=Y_t-\hat m^*_t$; $\ w_k=$ średnia z $\{\tilde s_{k+12j}\}_j$, $k=1..12$.`, r`$\tilde s_t$ = sezon + szum. Uśredniamy wszystkie styczniowe, wszystkie lutowe… — szum się uśrednia, sezon zostaje.`],
          [r`$\hat s_k=w_k-\frac1{12}\sum_{i=1}^{12}w_i$.`, r`Odjęcie średniej wymusza $\sum\hat s_k=0$ (warunek identyfikowalności).`],
          [r`<b>Krok 4 (alternatywa):</b> $W_t=\nabla\nabla_{12}Y_t=(1-B)(1-B^{12})\ln X_t$.`, r`$\nabla_{12}$ usuwa sezon (bo $\ln s_t=\ln s_{t-12}$) i liniową część trendu; $\nabla$ — resztę.`],
          [r`$(1-B)(1-B^{12})=1-B-B^{12}+B^{13}$ ⇒ $W_t=\ln X_t-\ln X_{t-1}-\ln X_{t-12}+\ln X_{t-13}$.`, r`Mnożenie wielomianów w $B$.`],
          [r`$W_t=\ln\frac{X_t}{X_{t-1}}-\ln\frac{X_{t-12}}{X_{t-13}}$.`, r`$\ln a-\ln b=\ln\frac ab$. $\ln\frac{X_t}{X_{t-1}}\approx$ względna zmiana m/m. $W_t$ = o ile tegoroczna zmiana m/m różni się od zeszłorocznej — stacjonarne względne tempo zmian.`]
        ] },
      { t: 'viz', title: 'Zrób to sam', viz: 'seasonalDiff',
        read: r`<p><b>Górny:</b> szereg po wybranych przekształceniach. <b>Dolny:</b> jego próbkowa ACF (do 36 opóźnień) z pasmem $\pm1.96/\sqrt n$.</p>
        <ul><li><b>Surowy:</b> ACF maleje bardzo powoli i ma garby co 12 — <b>bardzo wolne wygasanie ACF to klasyczny objaw niestacjonarności</b> (trend: wartości daleko od siebie wciąż „po tej samej stronie średniej”). Garby co 12 = sezon.</li>
        <li><b>Tylko ln:</b> ACF praktycznie taka sama — log zmienia wariancję, nie usuwa trendu.</li>
        <li><b>ln + ∇₁₂:</b> sezon i główna część trendu znikają; ACF gaśnie szybciej.</li>
        <li><b>ln + ∇₁₂ + ∇:</b> szereg wygląda stacjonarnie, ACF szybko wpada w pasmo. Charakterystyczne ujemne słupki przy $h=1$ i $h=12$ — to „ślad” różnicowania (różnicowanie szumu daje ujemną korelację z sąsiadem).</li></ul>` },
      { t: 'quiz', q: r`$\nabla\nabla_4X_t=$`, o: [r`$X_t-X_{t-1}-X_{t-4}+X_{t-5}$`, r`$X_t-X_{t-5}$`, r`$X_t-4X_{t-1}$`, r`$X_t-X_{t-1}+X_{t-4}-X_{t-5}$`], a: 0, why: r`$(1-B)(1-B^4)$.` }
    ] }
  ]
});

Gloss('Transformacja Boxa–Coxa', r`$f_\lambda(x)=\frac{x^\lambda-1}\lambda$, $f_0=\ln$; stabilizuje wariancję.`, 'w2/l1/1');
Gloss('Macierz planu', r`$\mathbf T$ o wierszach $(1,t,\dots,t^k)$.`, 'w2/l2/0');
Gloss('MNK / OLS', r`$\hat\beta=(\mathbf T^T\mathbf T)^{-1}\mathbf T^T\mathbf X$ — minimalizuje sumę kwadratów reszt.`, 'w2/l2/1');
Gloss('Równania normalne', r`$\mathbf T^T\mathbf T\beta=\mathbf T^T\mathbf X$ — reszty prostopadłe do kolumn $\mathbf T$.`, 'w2/l2/1');
Gloss('Szereg resztowy', r`$\hat U_t=X_t-\hat m_t$.`, 'w2/l2/1');
Gloss('Filtr liniowy symetryczny', r`$\hat m_t=\sum_{-q}^qa_jX_{t+j}$, $a_j=a_{-j}$, $\sum a_j=1$; przepuszcza trend liniowy.`, 'w2/l3/0');
Gloss('Filtr 2×d-MA', r`Średnia dwóch $d$-średnich przesuniętych o 1; wagi $\frac1d[\tfrac12,1..1,\tfrac12]$; usuwa sezon $d$.`, 'w2/l3/1');
Gloss('Filtr Spencera', r`15-punktowy, $\frac1{320}[74,67,46,21,3,-5,-6,-3]$; przepuszcza wielomiany stopnia ≤ 3.`, 'w2/l3/0');
Gloss('Wygładzanie wykładnicze', r`$\hat m_t=\alpha X_t+(1-\alpha)\hat m_{t-1}$; wagi $\alpha(1-\alpha)^j$.`, 'w2/l3/5');
Gloss('Różnicowanie k-krotne', r`$\nabla^k=(1-B)^k$; trend stopnia $k$ → stała $k!c_k$; $\mathrm{Var}(\nabla^dU)=\binom{2d}d\sigma^2$.`, 'w2/l4/0');
Gloss('Różnicowanie sezonowe', r`$\nabla_dX_t=X_t-X_{t-d}$.`, 'w2/l4/0');
Gloss('Zmienne zero-jedynkowe (dummy)', r`$D_{j,t}$; używamy $d-1$, by uniknąć współliniowości z wyrazem wolnym.`, 'w2/l5/0');
Gloss('Szereg Fouriera (sezonowość)', r`$s_t=\sum_{k\le K}[\alpha_k\cos\frac{2\pi kt}d+\beta_k\sin\frac{2\pi kt}d]$, $2K$ parametrów.`, 'w2/l5/1');
Gloss('Filtr Hodricka–Prescotta', r`$\min\sum(Y_t-m_t)^2+\lambda\sum(\nabla^2m)^2$; $\lambda=100/1600/14400$.`, 'w2/l5/3');
Gloss('Wskaźniki sezonowe', r`$\hat s_k=w_k-\bar w$, $w_k$ — średnia odchyleń od trendu dla sezonu $k$.`, 'w2/l6/0');
