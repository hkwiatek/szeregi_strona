'use strict';
/* =========================================================
   WYKŁAD 3 — ROZBIÓR LINIJKA PO LINIJCE
   Próbkowa funkcja autokorelacji (ACF)
   ========================================================= */
Rebuild('w3', [
  /* ===================== 1. TEORETYCZNA ACF ===================== */
  { id: 'l1', title: '1. Teoretyczna ACVF i ACF', steps: [
    LN('Przypomnienie: słaba stacjonarność', 'Wykład 3 · rozdz. 1, s. 2', {
      lec: r`Stacjonarność wymaga stałej wartości oczekiwanej $E[X_t]=\mu$ oraz zależności kowariancyjnej między obserwacjami zależnej <b>wyłącznie od odstępu czasu $h$</b>.`,
      human: r`<p>Dwa warunki, na których stoi cały wykład: średnia się nie zmienia, a związek między dwiema wartościami zależy tylko od tego, jak daleko są od siebie.</p>`,
      why: r`<p>Bez tego nie ma sensu „funkcja $\gamma(h)$” (jedna liczba na odstęp) ani jej estymacja z jednej realizacji.</p>`
    }),
    LN('Definicje 1.1–1.2: teoretyczna ACVF i ACF', 'Wykład 3 · Definicje 1.1–1.2, s. 2', {
      lec: r`$\gamma(h)=\mathrm{Cov}(X_{t+h},X_t)=E[(X_{t+h}-\mu)(X_t-\mu)]$ — teoretyczna funkcja autokowariancji (ACVF). $\rho(h)=\frac{\mathrm{Cov}(X_{t+h},X_t)}{\sqrt{\mathrm{Var}(X_{t+h})\mathrm{Var}(X_t)}}=\frac{\gamma(h)}{\gamma(0)}$ — teoretyczna funkcja autokorelacji (ACF), przy $\gamma(0)>0$.`,
      sym: [[r`„teoretyczna”`, r`liczona z <b>modelu</b> (prawdziwego rozkładu), w odróżnieniu od „próbkowej” liczonej z danych`], [r`$\gamma(0)>0$`, r`proces naprawdę losowy (niestały) — inaczej dzielimy przez 0`], [r`środkowy wzór $\rho$`, r`zwykła korelacja Pearsona dwóch zmiennych`]],
      human: r`<p>Te same pojęcia co w Wykładzie 1, nazwane „teoretycznymi”, bo za chwilę pojawią się ich odpowiedniki z danych.</p>`,
      why: r`<p>Środkowa równość: $\mathrm{Var}X_{t+h}=\mathrm{Var}X_t=\gamma(0)$ (stacjonarność), więc mianownik to $\gamma(0)$.</p>`,
      pit: r`<p>Tu $\gamma(h)=\mathrm{Cov}(X_{t+h},X_t)$, w Wykładzie 1 $\mathrm{Cov}(X_t,X_{t+|h|})$ — to samo dzięki symetrii kowariancji.</p>`
    }),
    LN('Stwierdzenie 1.1: cztery własności', 'Wykład 3 · Stwierdzenie 1.1, s. 2', {
      lec: r`1. $\gamma(0)=\mathrm{Var}X_t\ge0$, $\rho(0)=1$. 2. Symetria: $\gamma(h)=\gamma(-h)$, $\rho(h)=\rho(-h)$. 3. Ograniczoność: $|\gamma(h)|\le\gamma(0)$, $|\rho(h)|\le1$. 4. Dodatnia półokreśloność $\Gamma_k=[\gamma(i-j)]$: $a^T\Gamma_ka\ge0$ dla każdego $a\in\mathbb R^k$.`,
      human: r`<p>Każda „prawdziwa” autokowariancja musi spełniać te cztery warunki. Dowody — Kraina 1, lekcja 6.</p>`,
      why: r`<p>(4) jest najmocniejsza: (1)–(3) z niej wynikają (dla $k=1$ i $k=2$), a nie odwrotnie. Za chwilę zobaczymy, że wybór dzielnika w estymatorze ma zapewnić (4) także dla wersji próbkowej.</p>`,
      props: [r`Z (4) dla $k=2$: $\det\begin{pmatrix}\gamma(0)&\gamma(h)\\\gamma(h)&\gamma(0)\end{pmatrix}=\gamma(0)^2-\gamma(h)^2\ge0$ — to jest (3).`]
    })
  ] },
  /* ===================== 2. ESTYMATORY PRÓBKOWE ===================== */
  { id: 'l2', title: '2. Estymatory próbkowe', steps: [
    LN('Skąd problem: znamy tylko próbę', 'Wykład 3 · rozdz. 2, s. 3', {
      lec: r`W praktyce nie znamy prawdziwego rozkładu procesu $\{X_t\}$, a dysponujemy jedynie skończoną próbą $\{x_1,\dots,x_n\}$.`,
      human: r`<p>$\gamma$ i $\rho$ są nieznane — trzeba je przybliżyć liczbami policzonymi z danych.</p>`,
      why: r`<p>ACF z danych to główne narzędzie: sprawdzamy nią losowość reszt i rozpoznajemy modele (MA, AR).</p>`
    }),
    LN('Definicje 2.1–2.3: $\\bar x_n$, $\\hat\\gamma(h)$, $\\hat\\rho(h)$', 'Wykład 3 · Definicje 2.1–2.3, s. 3', {
      gl: ['Średnia próbkowa', 'Próbkowa autokowariancja', 'Próbkowa ACF'],
      lec: r`$\bar x_n=\frac1n\sum_{t=1}^nx_t$. Dla $-(n-1)\le h\le n-1$: $\hat\gamma(h)=\frac1n\sum_{t=1}^{n-|h|}(x_{t+|h|}-\bar x_n)(x_t-\bar x_n)$, $\ \hat\rho(h)=\frac{\hat\gamma(h)}{\hat\gamma(0)}=\frac{\sum_{t=1}^{n-|h|}(x_{t+|h|}-\bar x_n)(x_t-\bar x_n)}{\sum_{t=1}^n(x_t-\bar x_n)^2}$.`,
      sym: [[r`$\bar x_n$`, r`estymator $\mu$`], [r`$n-|h|$`, r`liczba par $(x_t,x_{t+h})$ w próbie`], [r`$\frac1n$`, r`dzielnik — celowo $n$, nie $n-|h|$ (Uwaga 2.1)`], [r`$-(n-1)\le h\le n-1$`, r`większych odstępów w próbie długości $n$ nie ma`]],
      human: r`<p>$E[\cdot]$ (średnia po możliwych realizacjach) zastępujemy średnią po czasie, a $\mu$ — przez $\bar x_n$.</p>`,
      why: r`<p>Stacjonarność sprawia, że każda para $(x_t,x_{t+h})$ to „próbka” z tego samego rozkładu pary — uśrednianie po $t$ ma sens.</p>`,
      props: [r`$\hat\rho(0)=1$, $\hat\rho(-h)=\hat\rho(h)$.`, r`$|\hat\rho(h)|\le1$ (z półokreśloności).`, r`Duże $h$: mało par — estymator niedokładny. Typowo patrzymy do $h\approx n/4$.`],
      check: { q: r`Ile par wchodzi do $\hat\gamma(3)$ przy $n=10$?`, o: ['7', '10', '3', '13'], a: 0, why: r`$n-|h|=7$.` }
    }),
    KEEP('Ręcznie, krok po kroku'),
    KEEP('Skąd się bierze każdy słupek'),
    LN('Uwaga 2.1: dzielnik $n$, a nie $n-|h|$', 'Wykład 3 · Uwaga 2.1, s. 3', {
      lec: r`W definicji $\hat\gamma(h)$ używamy dzielnika $n$, mimo że suma ma $n-|h|$ składników. Gwarantuje to, że próbkowa macierz $\hat\Gamma_k=[\hat\gamma(i-j)]$ jest dodatnio półokreślona dla <b>każdej</b> próby. Dzielnik $n-|h|$ nie gwarantowałby tej własności.`,
      human: r`<p>„Naturalny” dzielnik (liczba składników) psuje ważną własność; dzielnik $n$ ją ratuje kosztem drobnego obciążenia.</p>`,
      why: r`<p>Półokreśloność $\hat\Gamma_k$ jest potrzebna np. przy równaniach Yule’a–Walkera (odwracanie $\hat R_p$) i daje $|\hat\rho(h)|\le1$.</p>`,
      props: [r`Obciążenie: $E\hat\gamma(h)\approx\frac{n-|h|}n\gamma(h)$ — dla małych $h$ pomijalne.`]
    }),
    KEEP('Uwaga 2.1: dlaczego dzielnik'),
    KEEP('$x=(2,4,6)$')
  ] },
  /* ===================== 3. WARIANCJA ŚREDNIEJ ===================== */
  { id: 'l3', title: '3. Wariancja średniej z próby', steps: [
    LN('Twierdzenie 3.1: wariancja średniej', 'Wykład 3 · Twierdzenie 3.1, s. 3–4', {
      gl: ['Wariancja średniej (zależne dane)'],
      lec: r`Niech $\{X_t\}$ będzie słabo stacjonarny, $\sum_{h=-\infty}^\infty|\gamma(h)|\lt\infty$. Wówczas $\lim_{n\to\infty}n\mathrm{Var}(\bar X_n)=\sum_{h=-\infty}^\infty\gamma(h)$, gdzie $\bar X_n=\frac1n\sum_{t=1}^nX_t$.`,
      sym: [[r`$\bar X_n$`, r`duża litera — średnia jako <b>zmienna losowa</b> (przed zaobserwowaniem)`], [r`$\sum|\gamma(h)|\lt\infty$`, r`warunek <b>bezwzględnej sumowalności</b>: zależność wygasa dostatecznie szybko`], [r`$n\mathrm{Var}(\bar X_n)$`, r`wariancja „przeskalowana” — dla iid równa $\sigma^2$ dla każdego $n$`], [r`$\sum_h\gamma(h)$`, r`„długookresowa wariancja” procesu`]],
      human: r`<p>Dla dużych $n$: $\mathrm{Var}(\bar X_n)\approx\frac1n\sum_h\gamma(h)$. Przy iid w liczniku stoi $\gamma(0)=\sigma^2$; przy zależnych danych — suma wszystkich autokowariancji.</p>`,
      why: r`<p>Mówi, jak dokładnie średnia szacuje $\mu$ dla danych skorelowanych. Dodatnie korelacje ⇒ średnia mniej dokładna niż przy iid (mniej „nowej informacji” w każdej obserwacji).</p>`,
      props: [r`AR(1): $\sum_h\gamma(h)=\frac{\sigma^2}{(1-\phi)^2}$.`, r`„Efektywna liczba obserwacji” ≈ $n\gamma(0)/\sum_h\gamma(h)$.`],
      check: { q: r`Dla dodatnio skorelowanego procesu średnia jest:`, o: ['mniej dokładna niż przy iid', 'dokładniejsza', 'tak samo dokładna', 'nieobciążona tylko przy iid'], a: 0, why: r`$\sum\gamma(h)>\gamma(0)$.` }
    }),
    KEEP('Dowód Twierdzenia 3.1'),
    LN('Twierdzenie 3.2: Lebesgue’a o zbieżności zmajoryzowanej', 'Wykład 3 · Twierdzenie 3.2 i zastosowanie, s. 5–6', {
      gl: ['Twierdzenie Lebesgue’a o zbieżności zmajoryzowanej'],
      lec: r`$(\Omega,\mathcal F,\mu)$ przestrzeń miarowa, $f_n$ mierzalne. Jeśli (1) $f_n\to f$ prawie wszędzie, (2) $|f_n|\le g$ dla mierzalnej $g\ge0$, (3) $\int g\,d\mu\lt\infty$, to $f$, $f_n$ całkowalne i $\lim\int f_n\,d\mu=\int f\,d\mu$. <b>Zastosowanie:</b> $\mathbb Z$ z miarą liczącą — całka to suma: jeśli $a_{n,h}\to\gamma(h)$, $|a_{n,h}|\le|\gamma(h)|$, $\sum|\gamma(h)|\lt\infty$, to $\lim_n\sum_ha_{n,h}=\sum_h\gamma(h)$.`,
      sym: [[r`przestrzeń miarowa`, r`zbiór + „sposób mierzenia wielkości” jego podzbiorów (np. długość, prawdopodobieństwo, liczność)`], [r`„prawie wszędzie”`, r`poza zbiorem miary zero`], [r`$g$`, r`<b>majoranta</b> — wspólny „sufit” dla wszystkich $|f_n|$`], [r`miara licząca`, r`miara zbioru = liczba jego elementów; całka względem niej = suma`]],
      human: r`<p>Pozwala zamienić „granicę” z „całką/sumą”, jeśli wszystkie funkcje mieszczą się pod jednym sufitem o skończonym polu.</p>`,
      why: r`<p>W dowodzie Tw. 3.1 musimy przejść do granicy w $\sum_h(1-\frac{|h|}n)\gamma(h)$ — suma po nieskończenie wielu $h$, a wyrazy zależą od $n$. Bez twierdzenia taka zamiana bywa fałszywa (kontrprzykład: $a_{n,h}=1$ gdy $h=n$, inaczej $0$ — każdy wyraz dąży do $0$, więc suma granic $=0$, a każda suma $\sum_ha_{n,h}=1$, więc granica sum $=1$).</p>`
    }),
    KEEP('Zbieżność n·Var'),
    KEEP('WN$(0')
  ] },
  /* ===================== 4. BARTLETT ===================== */
  { id: 'l4', title: '4. Asymptotyka ACF i wzór Bartletta', steps: [
    LN('3.2 Asymptotyczna normalność próbkowej ACF', 'Wykład 3 · rozdz. 3.2, s. 6', {
      lec: r`Dla dużych prób ($n\to\infty$) wektor $\hat{\boldsymbol\rho}_k=(\hat\rho(1),\dots,\hat\rho(k))^T$ ma w przybliżeniu łączny rozkład normalny: $\hat{\boldsymbol\rho}_k\ \dot\sim\ N_k(\boldsymbol\rho_k,\frac1nW)$, gdzie $W=[w_{ij}]$ dana jest wzorem Bartletta.`,
      sym: [[r`$\dot\sim$`, r`„ma w przybliżeniu rozkład” (asymptotycznie, dla dużych $n$)`], [r`$N_k$`, r`$k$-wymiarowy rozkład normalny`], [r`$\boldsymbol\rho_k$`, r`prawdziwe autokorelacje — estymator jest (asymptotycznie) nieobciążony`], [r`$\frac1nW$`, r`macierz kowariancji: na przekątnej wariancje $\hat\rho(i)$, poza — kowariancje $\hat\rho(i),\hat\rho(j)$`]],
      human: r`<p>Próbkowe autokorelacje „rozrzucają się” wokół prawdziwych jak dzwon Gaussa, a szerokość dzwonu maleje jak $1/\sqrt n$.</p>`,
      why: r`<p>Daje <b>pasma ufności</b> na wykresie ACF i testy (Box–Pierce, Ljung–Box). Bez znajomości rozkładu $\hat\rho$ nie wiedzielibyśmy, czy słupek 0.15 to „coś”, czy przypadek.</p>`,
      props: [r`Sąsiednie $\hat\rho(i)$ mogą być skorelowane (wyrazy pozadiagonalne $W$).`]
    }),
    LN('Definicja 3.1: wzór Bartletta', 'Wykład 3 · Definicja 3.1, s. 6', {
      gl: ['Wzór Bartletta'],
      lec: r`$w_{ij}=\sum_{m=-\infty}^\infty\{\rho(m+i)\rho(m+j)+\rho(m-i)\rho(m+j)+2\rho(i)\rho(j)\rho^2(m)-2\rho(i)\rho(m)\rho(m+j)-2\rho(j)\rho(m)\rho(m+i)\}$.`,
      sym: [[r`$w_{ii}$`, r`$n\cdot$ wariancja $\hat\rho(i)$ (asymptotycznie)`], [r`$w_{ij}$`, r`$n\cdot$ kowariancja $\hat\rho(i)$ i $\hat\rho(j)$`], [r`$m$`, r`indeks sumowania po wszystkich opóźnieniach`]],
      human: r`<p>Skomplikowany wzór, ale cała jego treść: <b>niepewność próbkowej ACF zależy od prawdziwej ACF</b>. Im silniejsza zależność w procesie, tym większy rozrzut estymatora.</p>`,
      why: r`<p>Dwa ważne przypadki szczególne: iid (następny krok) i MA(q) dla $h>q$, gdzie $w_{hh}=1+2\sum_{j=1}^q\rho^2(j)$ — podstawa pasma do wyznaczania rzędu MA (Kraina 4, lekcja 3).</p>`
    }),
    LN('Stwierdzenie 3.1 i Uwaga 3.1: iid i pasmo 95%', 'Wykład 3 · Stw. 3.1, Uwaga 3.1, s. 6', {
      gl: ['Pasmo ±1.96/√n'],
      lec: r`Jeśli $\{X_t\}$ iid: $\rho(0)=1$, $\rho(h)=0$ ($h\ne0$), więc $w_{ii}=1$, $w_{ij}=0$; $\hat\rho(h)$ dla $h>0$ są asymptotycznie niezależne, $\hat\rho(h)\ \dot\sim\ N(0,\frac1n)$. Około 95% wartości $\hat\rho(h)$ ciągu niezależnego powinno, dla ustalonego opóźnienia, leżeć w $[-\frac{1.96}{\sqrt n},\frac{1.96}{\sqrt n}]$. Wyjście poza przedział może sygnalizować istotną zależność. Przy wielu opóźnieniach naraz <b>nie</b> jest to przedział ufności dla wszystkich jednocześnie.`,
      sym: [[r`$1.96$`, r`kwantyl rzędu 0.975 rozkładu $N(0,1)$: $P(|Z|\le1.96)=0.95$`], [r`$\frac1{\sqrt n}$`, r`odchylenie standardowe $\hat\rho(h)$ przy iid`]],
      human: r`<p>Dla czystego szumu słupki ACF powinny w ~95% mieścić się w niebieskim paśmie. Wystający słupek = sygnał zależności przy tym opóźnieniu.</p>`,
      why: r`<p>Najprostszy test losowości: narysuj ACF reszt z pasmem.</p>`,
      pit: r`<p>Przy 40 opóźnieniach ok. 2 słupki wyjdą poza pasmo nawet dla szumu. Pojedynczy wyskok przy dużym $h$ zwykle nic nie znaczy.</p>`,
      check: { q: r`$n=100$: granica pasma 95%:`, o: ['0.196', '0.0196', '1.96', '0.098'], a: 0, why: r`$1.96/10$.` }
    }),
    KEEP('Stwierdzenie 3.1: Bartlett dla iid'),
    KEEP('Ile słupków powinno wystawać?'),
    KEEP('Jak czytać pasmo'),
    KEEP('Przykład 5.1'),
    KEEP('Granica pasma')
  ] },
  /* ===================== 5. TESTY ŁĄCZNE ===================== */
  { id: 'l5', title: '5. Diagnostyka: Box–Pierce, Ljung–Box', steps: [
    LN('4. Diagnostyka reszt — po co', 'Wykład 3 · rozdz. 4, s. 7', {
      lec: r`Po dopasowaniu modelu trendu lub regresji należy sprawdzić, czy reszty $e_t=X_t-\hat m_t$ nie wykazują autokorelacji i są zgodne z założeniami przyjętego modelu.`,
      sym: [[r`$e_t$`, r`reszty — dane minus dopasowana część`]],
      human: r`<p>Dobry model „wyciąga” z danych całą przewidywalną strukturę. Jeśli w resztach zostaje autokorelacja, model coś przeoczył.</p>`,
      why: r`<p>To etap 4 z Wykładu 1. Wynik decyduje: prognozujemy czy wracamy do dopasowania.</p>`
    }),
    LN('4.1 Testy łączne (portmanteau): hipotezy', 'Wykład 3 · rozdz. 4.1, s. 7', {
      gl: ['Test portmanteau'],
      lec: r`Zamiast testować każde $\hat\rho(h)$ z osobna, testy zbiorcze badają łącznie pierwsze $h$ opóźnień: $H_0:\rho(1)=\dots=\rho(h)=0$ wobec $H_1:\exists j\in\{1..h\}:\rho(j)\ne0$. $H_0$ oznacza brak autokorelacji; sama w sobie nie dowodzi niezależności reszt.`,
      sym: [[r`portmanteau`, r`(fr.) „walizka” — test „pakujący” wiele opóźnień w jedną statystykę`], [r`$\exists$`, r`„istnieje”`]],
      human: r`<p>Jedno pytanie zamiast $h$ pytań: „czy któraś z pierwszych $h$ autokorelacji jest różna od zera?”.</p>`,
      why: r`<p>Rozwiązuje problem wielokrotnego testowania (fałszywe alarmy przy patrzeniu na wiele słupków) i wykrywa wiele małych korelacji, które osobno mieszczą się w paśmie.</p>`
    }),
    LN('4.1.1 Test Boxa–Pierce’a', 'Wykład 3 · rozdz. 4.1.1, s. 7', {
      gl: ['Test Boxa–Pierce’a'],
      lec: r`$Q_{BP}=n\sum_{j=1}^h\hat\rho^2(j)$. Przy $H_0$: $Q_{BP}\ \dot\sim\ \chi^2_h$.`,
      sym: [[r`$\chi^2_h$`, r`rozkład chi-kwadrat z $h$ stopniami swobody = rozkład sumy kwadratów $h$ niezależnych $N(0,1)$`]],
      human: r`<p>Suma kwadratów autokorelacji przeskalowana przez $n$. Duża suma ⇒ dużo autokorelacji ⇒ odrzucamy $H_0$.</p>`,
      why: r`<p>Przy $H_0$: $\sqrt n\hat\rho(j)\approx N(0,1)$ niezależnie (Bartlett dla iid), więc $\sum(\sqrt n\hat\rho(j))^2\approx\chi^2_h$.</p>`,
      gl2: 0
    }),
    LN('4.1.2 Test Ljunga–Boxa', 'Wykład 3 · rozdz. 4.1.2, s. 7', {
      gl: ['Test Ljunga–Boxa'],
      lec: r`W małych i średnich próbach Box–Pierce może <b>zaniżać</b> statystykę. Poprawka: $Q_{LB}=n(n+2)\sum_{j=1}^h\frac{\hat\rho^2(j)}{n-j}$ — w małych próbach lepiej przybliżany przez $\chi^2_h$. Odrzucamy $H_0$ na poziomie $\alpha$, gdy $Q_{LB}>\chi^2_{1-\alpha}(h)$. Przy diagnostyce reszt z dopasowanego modelu czasem koryguje się stopnie swobody o liczbę oszacowanych parametrów.`,
      sym: [[r`$\chi^2_{1-\alpha}(h)$`, r`kwantyl rzędu $1-\alpha$ — wartość krytyczna`], [r`$\frac{n+2}{n-j}$`, r`poprawka $>1$, rośnie z $j$`]],
      human: r`<p>Box–Pierce z poprawką na małą próbę. W praktyce używa się prawie zawsze Ljunga–Boxa.</p>`,
      why: r`<p>Dokładniej $\mathrm{Var}\hat\rho(j)\approx\frac{n-j}{n(n+2)}$; standaryzując tą wariancją dostajemy $Q_{LB}$.</p>`,
      props: [r`Zawsze $Q_{LB}\ge Q_{BP}$.`, r`Dla ARMA(p,q) często $\chi^2_{h-p-q}$.`],
      check: { q: r`$h=3$, $\alpha=0.05$, $\chi^2_{0.95}(3)=7.815$, $Q_{LB}=9$. Decyzja?`, o: ['Odrzucamy H₀', 'Brak podstaw do odrzucenia', 'Przyjmujemy niezależność', 'Test nieważny'], a: 0, why: r`$9>7.815$.` }
    }),
    KEEP('Diagnostyka reszt'),
    KEEP('Przykład 5.2'),
    KEEP('Kalkulator'),
    KEEP('$n=50$'),
    KEEP('$Q_{LB}=12.1$')
  ] },
  /* ===================== 6. PUNKTY ZWROTNE ===================== */
  { id: 'l6', title: '6. Test punktów zwrotnych', steps: [
    LN('Definicja 4.1 i Twierdzenie 4.1', 'Wykład 3 · rozdz. 4.2, s. 8', {
      gl: ['Punkt zwrotny', 'Test punktów zwrotnych'],
      lec: r`W chwili $i\in\{2,\dots,n-1\}$ występuje punkt zwrotny, jeśli $(y_i>y_{i-1}$ i $y_i>y_{i+1})$ lub $(y_i\lt y_{i-1}$ i $y_i\lt y_{i+1})$. Dla $T$ — liczby punktów zwrotnych w $n$ niezależnych obserwacjach o ciągłym rozkładzie: $\mu_T=\frac{2(n-2)}3$, $\sigma^2_T=\frac{16n-29}{90}$; dla dużych $n$: $Z=\frac{T-\mu_T}{\sigma_T}\ \dot\sim\ N(0,1)$.`,
      sym: [[r`$i\in\{2..n-1\}$`, r`pierwszy i ostatni punkt nie mają dwóch sąsiadów`], [r`„ciągły rozkład”`, r`remisy mają prawdopodobieństwo 0`], [r`$Z$`, r`standaryzacja: (wynik − oczekiwanie)/odchylenie`]],
      human: r`<p>Liczymy „górki” i „dołki”. Losowy szereg ma ich ok. 2/3 wszystkich środkowych punktów.</p>`,
      why: r`<p>Test <b>nieparametryczny</b> — nie zakłada kształtu rozkładu; wrażliwy na „gładkość” (zbyt mało zwrotów) i „poszarpanie” (zbyt dużo).</p>`,
      check: { q: r`$n=32$: $E[T]$ przy losowości?`, o: ['20', '30', '21.3', '16'], a: 0, why: r`$\frac{2\cdot30}3=20$.` }
    }),
    KEEP('Test nieparametryczny'),
    KEEP('Skąd $E[T]'),
    KEEP('Policz zwroty'),
    KEEP('$n=62$')
  ] }
]);
