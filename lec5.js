'use strict';
/* =========================================================
   WYKŁAD 5 — ROZBIÓR LINIJKA PO LINIJCE
   Procesy autoregresyjne AR(p)
   ========================================================= */
Rebuild('w5', [
  /* ===================== 1. DEFINICJA ===================== */
  { id: 'l1', title: '1. Definicja i konstrukcja AR(p)', steps: [
    LN('Idea procesu autoregresyjnego', 'Wykład 5 · rozdz. 1, s. 2', {
      lec: r`Procesy autoregresyjne to jedna z podstawowych klas modeli. Ich główna cecha: bieżąca wartość procesu jest <b>liniowo związana z jego wartościami z poprzednich okresów</b> oraz z losowym zakłóceniem.`,
      human: r`<p>„Auto-regresja” = regresja szeregu na samego siebie: $X_t$ objaśniamy przez $X_{t-1},X_{t-2},\dots$</p>`,
      why: r`<p>Naturalny model „pamięci”: jutrzejsza temperatura zależy od dzisiejszej, dzisiejsze bezrobocie od wczorajszego. MA pamięta szoki, AR — wartości.</p>`
    }),
    LN('Definicja 1.1: równanie autoregresyjne rzędu p', 'Wykład 5 · Definicja 1.1, s. 2', {
      gl: ['Proces AR(p)'],
      lec: r`$\{X_t\}_{t\in\mathbb Z}$ spełnia równanie AR rzędu $p$, jeżeli $X_t=c+\phi_1X_{t-1}+\dots+\phi_pX_{t-p}+e_t$, gdzie $c,\phi_1..\phi_p\in\mathbb R$, $\phi_p\ne0$, $\{e_t\}\sim WN(0,\sigma^2)$, $\sigma^2>0$. Jeżeli $\{X_t\}$ jest <b>słabo stacjonarnym rozwiązaniem</b> tego równania, nazywamy go procesem AR(p).`,
      sym: [[r`$c$`, r`stała (wyraz wolny) — <b>nie</b> jest średnią`], [r`$\phi_i$`, r`współczynniki autoregresji — waga wartości sprzed $i$ kroków`], [r`$\phi_p\ne0$`, r`żeby rząd był naprawdę $p$`], [r`$\sigma^2>0$`, r`jest prawdziwa losowość`], [r`„rozwiązanie”`, r`proces, który podstawiony do równania daje tożsamość dla każdego $t$`]],
      human: r`<p>Równanie to <b>warunek</b>, który ma spełniać proces. Procesem AR(p) nazywamy dopiero takie rozwiązanie, które jest stacjonarne.</p>`,
      why: r`<p>Rozróżnienie „równanie” vs „proces” jest ważne, bo równanie może nie mieć stacjonarnego rozwiązania (np. $X_t=2X_{t-1}+e_t$ z startem w 0 eksploduje) albo mieć dziwne (nieprzyczynowe).</p>`,
      ex: r`<p>$X_t=1+0.6X_{t-1}+e_t$ — AR(1); $X_t=0.5X_{t-1}-0.3X_{t-2}+e_t$ — AR(2) bez stałej.</p>`,
      check: { q: r`Rząd procesu $X_t=0.4X_{t-1}+0.2X_{t-3}+e_t$:`, o: ['3', '2', '1', '0.6'], a: 0, why: r`Najdalsze opóźnienie z $\phi\ne0$ to 3 ($\phi_2=0$).` }
    }),
    LN('Uwaga 1.1: czego równanie nie przesądza', 'Wykład 5 · Uwaga 1.1, s. 2', {
      lec: r`Samo równanie autoregresyjne nie przesądza, czy jego rozwiązanie jest stacjonarne ani czy jest przyczynowe. W szczególności nie zakładamy na tym etapie, że $e_t$ jest nieskorelowane z przeszłymi wartościami $X_t$. Pojęcie przyczynowości — w następnym rozdziale.`,
      human: r`<p>Intuicyjnie myślimy „$e_t$ to nowy szok, niezależny od przeszłości” — ale to trzeba <b>udowodnić</b> z warunku na parametry, a nie założyć.</p>`,
      why: r`<p>Brak korelacji $e_t$ z $X_{t-k}$ jest kluczowy w rachunkach ACF i Yule–Walkera. Wynika z przyczynowości (lekcja 2).</p>`
    }),
    LN('Średnia procesu i centrowanie', 'Wykład 5 · s. 2', {
      gl: ['Średnia procesu AR'],
      lec: r`Jeśli proces stacjonarny ze średnią $\mu$, biorąc wartość oczekiwaną: $\mu=c+\phi_1\mu+\dots+\phi_p\mu$. Gdy $1-\phi_1-\dots-\phi_p\ne0$: $\mu=\frac c{1-\phi_1-\dots-\phi_p}$. Dla $Y_t=X_t-\mu$: $Y_t=\phi_1Y_{t-1}+\dots+\phi_pY_{t-p}+e_t$. Dalej (o ile nie zaznaczono) rozważamy procesy wycentrowane: $X_t=\phi_1X_{t-1}+\dots+\phi_pX_{t-p}+e_t$.`,
      human: r`<p>Średnią liczymy, „biorąc $E$ z obu stron”. Potem odejmujemy ją, żeby pozbyć się stałej — wszystkie rachunki są prostsze.</p>`,
      why: r`<p>Wycentrowanie nie zmienia kowariancji, więc ACF i rozkład zależności liczymy na prostszym modelu bez $c$.</p>`
    }),
    KEEP('Średnia procesu AR(p) i centrowanie'),
    LN('Operator wstecznego przesunięcia i wielomian AR', 'Wykład 5 · s. 3', {
      lec: r`$BX_t=X_{t-1}$, $B^kX_t=X_{t-k}$. Wielomian autoregresyjny $\Phi(B)=1-\phi_1B-\dots-\phi_pB^p$. Równanie przyjmuje postać $\Phi(B)X_t=e_t$. Zapis operatorowy pozwala analizować warunki istnienia rozwiązań stacjonarnych i ich reprezentacje jako procesów liniowych.`,
      human: r`<p>$X_t-\phi_1X_{t-1}-\dots=e_t$ zapisane jako „filtr $\Phi(B)$ zastosowany do $X$ daje szum”.</p>`,
      why: r`<p>Chcemy „odwrócić” filtr: $X_t=\Phi(B)^{-1}e_t=\sum\psi_je_{t-j}$. To możliwe tylko przy warunkach na pierwiastki $\Phi$.</p>`
    }),
    KEEP('$X_t=3+0.4X_{t-1}')
  ] },
  /* ===================== 2. PRZYCZYNOWOŚĆ ===================== */
  { id: 'l2', title: '2. Stacjonarność i przyczynowość', steps: [
    LN('Wstęp do rozdziału 2', 'Wykład 5 · rozdz. 2, s. 3', {
      lec: r`W przeciwieństwie do skończonych procesów MA(q), dla których stacjonarność wynika bezpośrednio z reprezentacji jako skończonego filtru białego szumu, równanie AR(p) <b>nie dla wszystkich parametrów</b> ma rozwiązanie stacjonarne i przyczynowe.`,
      human: r`<p>MA: zawsze OK. AR: trzeba sprawdzić parametry.</p>`,
      why: r`<p>W AR wartość „karmi się” samą sobą: przy $|\phi|>1$ każdy krok wzmacnia poprzedni — wybuch.</p>`
    }),
    LN('Definicja 2.1: przyczynowość', 'Wykład 5 · Definicja 2.1, s. 3', {
      gl: ['Przyczynowość (kauzalność)'],
      lec: r`Rozwiązanie AR(p) jest przyczynowe (kauzalne), jeżeli istnieje ciąg $(\psi_j)_{j\ge0}$: $X_t=\sum_{j=0}^\infty\psi_je_{t-j}$, $\psi_0=1$, $\sum|\psi_j|\lt\infty$. Bieżąca wartość wyznaczona przez bieżącą i przeszłe innowacje; w reprezentacji nie występują przyszłe $e_{t+1},e_{t+2},\dots$`,
      sym: [[r`$\psi_j$`, r`reakcja $X$ na szok sprzed $j$ kroków`], [r`$\psi_0=1$`, r`bieżący szok wchodzi z wagą 1 (jak w równaniu)`]],
      human: r`<p>Skutek nie wyprzedza przyczyny: dziś zależy tylko od tego, co już się wydarzyło.</p>`,
      why: r`<p>Daje kluczową własność: $\mathrm{Cov}(e_t,X_{t-k})=0$ dla $k\ge1$ (przeszłe $X$ zbudowane z przeszłych szoków).</p>`,
      check: { q: r`Przyczynowy AR(p): czy $e_t$ jest skorelowany z $X_{t-1}$?`, o: ['Nie', 'Tak', 'Tylko gdy p>1', 'Zależy od σ²'], a: 0, why: r`$X_{t-1}$ zawiera szoki do $t-1$.` }
    }),
    LN('Uwaga 2.1: przyczynowy ⇒ stacjonarny', 'Wykład 5 · Uwaga 2.1, s. 3', {
      lec: r`Każdy proces przyczynowy $X_t=\sum_{j\ge0}\psi_je_{t-j}$, $\sum|\psi_j|\lt\infty$, jest słabo stacjonarny — wynika to z własności procesów liniowych (Wykład 4).`,
      human: r`<p>Przyczynowość „za darmo” daje stacjonarność.</p>`,
      why: r`<p>Tw. 1.1 z Wykładu 4: filtr sumowalny + biały szum ⇒ stacjonarny, $\gamma(h)=\sigma^2\sum\psi_j\psi_{j+h}$.</p>`
    }),
    KEEP('Co to znaczy przyczynowy?'),
    LN('Definicja 2.2 i Twierdzenie 2.1: kryterium', 'Wykład 5 · Definicja 2.2, Twierdzenie 2.1, s. 4', {
      gl: ['Wielomian charakterystyczny Φ'],
      lec: r`Wielomian charakterystyczny: $\Phi(z)=1-\phi_1z-\dots-\phi_pz^p$, $z\in\mathbb C$. <b>Tw. 2.1:</b> $\Phi(B)X_t=e_t$ ma jednoznaczne rozwiązanie słabo stacjonarne i przyczynowe $\iff\Phi(z)\ne0$ dla $|z|\le1$; równoważnie wszystkie pierwiastki $|z_i|>1$.`,
      human: r`<p>Policz pierwiastki $\Phi$. Wszystkie dalej od zera niż 1 ⇒ jest (jedno) dobre rozwiązanie.</p>`,
      why: r`<p>Wtedy $1/\Phi(z)=\sum\psi_jz^j$ ma sumowalne współczynniki i $X_t=\sum\psi_je_{t-j}$. Dowód w trzech częściach (dostateczność, jednoznaczność, konieczność) — następny krok.</p>`,
      check: { q: r`$\Phi(z)=1-0.5z$. Pierwiastek i wniosek:`, o: ['z=2, przyczynowy', 'z=0.5, nieprzyczynowy', 'z=−2, przyczynowy', 'brak pierwiastka'], a: 0, why: r`$1-0.5z=0\Rightarrow z=2$.` }
    }),
    KEEP('Tw. 2.1: kryterium przyczynowości'),
    KEEP('Uwagi 2.2 i 2.3'),
    KEEP('$\\Phi(z)=1-1.5z')
  ] },
  /* ===================== 3. AR(1) ===================== */
  { id: 'l3', title: '3. Proces AR(1)', steps: [
    LN('3.1 AR(1): przyczynowość', 'Wykład 5 · rozdz. 3.1, s. 8', {
      gl: ['Proces AR(1)'],
      lec: r`$X_t=\phi X_{t-1}+e_t$. $\Phi(z)=1-\phi z$; dla $\phi\ne0$ pierwiastek $z_0=1/\phi$. Warunek $|z_0|>1\iff|\phi|\lt1$. Dla $\phi=0$ — biały szum, przyczynowy. Reprezentacja MA(∞): $X_t=\sum_{j\ge0}\phi^je_{t-j}$; $\sum|\phi|^j=\frac1{1-|\phi|}\lt\infty$.`,
      human: r`<p>$|\phi|\lt1$ = każdy krok „wygasza” część przeszłości. Szok sprzed $j$ kroków działa z wagą $\phi^j\to0$.</p>`,
      why: r`<p>Najprostszy AR — na nim widać wszystkie mechanizmy (geometryczne $\psi_j$, geometryczna ACF).</p>`
    }),
    KEEP('Przyczynowość i reprezentacja MA(∞)'),
    LN('AR(1): wariancja, ACVF, ACF i interpretacja', 'Wykład 5 · s. 8–9', {
      lec: r`$\gamma(0)=\frac{\sigma^2}{1-\phi^2}$; dla $h\ge1$: $\gamma(h)=\phi\gamma(h-1)$ (mnożymy przez $X_{t-h}$, bierzemy $E$; z przyczynowości $E[e_tX_{t-h}]=0$), więc $\gamma(h)=\frac{\sigma^2\phi^{|h|}}{1-\phi^2}$, $\rho(h)=\phi^{|h|}$. <b>Interpretacja:</b> $0\lt\phi\lt1$ — ACF dodatnia, maleje geometrycznie; $-1\lt\phi\lt0$ — zmienia znak przy kolejnych opóźnieniach, moduł maleje geometrycznie; $\phi=0$ — biały szum.`,
      human: r`<p>Korelacja z wartością sprzed $h$ kroków to $\phi$ do potęgi $h$: pamięć zanika wykładniczo, ale nigdy do zera.</p>`,
      why: r`<p>Wzorzec „geometrycznego gaśnięcia” ACF to rozpoznawczy znak AR(1) w danych.</p>`,
      props: [r`$\gamma(0)$ rośnie do $\infty$ gdy $|\phi|\to1$ — proces coraz bardziej „wędruje”.`, r`$\phi$ ujemne: zygzak.`]
    }),
    KEEP('Wariancja, autokowariancja, ACF AR(1)'),
    KEEP('Laboratorium AR(1)'),
    KEEP('AR(1), $\\phi=-0.5$'),
    KEEP('AR(1), $\\phi=0.8$')
  ] },
  /* ===================== 4. AR(2) ===================== */
  { id: 'l4', title: '4. Proces AR(2)', steps: [
    LN('3.2 AR(2): warunki przyczynowości', 'Wykład 5 · rozdz. 3.2, s. 10', {
      gl: ['Trójkąt przyczynowości AR(2)'],
      lec: r`$X_t=\phi_1X_{t-1}+\phi_2X_{t-2}+e_t$, $\Phi(z)=1-\phi_1z-\phi_2z^2$. Pierwiastki poza kołem $\iff\phi_1+\phi_2\lt1$, $\phi_2-\phi_1\lt1$, $|\phi_2|\lt1$ — wnętrze trójkąta przyczynowości; równoważnie $-1\lt\phi_2\lt1$, $\phi_2-1\lt\phi_1\lt1-\phi_2$.`,
      human: r`<p>Zamiast liczyć pierwiastki — sprawdzasz trzy proste nierówności.</p>`,
      why: r`<p>Wyprowadzenie warunków — w kroku „Warunki przyczynowości AR(2)”.</p>`,
      check: { q: r`$(\phi_1,\phi_2)=(0.7,0.4)$ — przyczynowy?`, o: ['Nie: φ₁+φ₂=1.1>1', 'Tak', 'Tak, bo |φ₂|<1', 'Nie: φ₂−φ₁>1'], a: 0, why: r`Pierwszy warunek łamany.` }
    }),
    KEEP('Warunki przyczynowości AR(2)'),
    LN('Równanie rekurencyjne ACF i trzy przypadki', 'Wykład 5 · s. 10–11', {
      gl: ['Tłumione oscylacje'],
      lec: r`Dla $h\ge2$: $\rho(h)=\phi_1\rho(h-1)+\phi_2\rho(h-2)$ — liniowe równanie różnicowe 2. rzędu. Szukając $\rho(h)=\lambda^h$: $\lambda^2-\phi_1\lambda-\phi_2=0$, $\Delta=\phi_1^2+4\phi_2$. $\Delta>0$: $\rho(h)=C_1\lambda_1^h+C_2\lambda_2^h$. $\Delta=0$: $\rho(h)=(C_1+C_2h)\lambda^h$. $\Delta\lt0$: $\lambda_{1,2}=re^{\pm i\omega}$, $r=\sqrt{-\phi_2}\in(0,1)$, $\rho(h)=r^h(A\cos h\omega+B\sin h\omega)$. Stałe z $\rho(0)=1$, $\rho(1)=\frac{\phi_1}{1-\phi_2}$. Przy $\Delta\lt0$ — tłumione oscylacje (cykliczny charakter zależności). <b>Uwaga 3.1:</b> ACF AR(2) nie jest obcięta po dwóch opóźnieniach; zazwyczaj wygasa stopniowo.`,
      human: r`<p>ACF AR(2) to albo suma dwóch wygasających ciągów geometrycznych, albo wygasająca fala.</p>`,
      why: r`<p>Oscylacje w ACF = w danych widać pseudo-cykle (np. cykl koniunkturalny, populacje zwierząt).</p>`
    }),
    KEEP('ACF procesu AR(2)'),
    KEEP('Potęgi zespolone'),
    KEEP('Trójkąt przyczynowości'),
    KEEP('AR(2): $\\phi_1=0.5$'),
    KEEP('Ten sam: $\\rho(2)$'),
    KEEP('Który punkt')
  ] },
  /* ===================== 5. YULE–WALKER ===================== */
  { id: 'l5', title: '5. Równania Yule’a–Walkera', steps: [
    LN('4. Równania Yule’a–Walkera', 'Wykład 5 · rozdz. 4, s. 11–12', {
      gl: ['Równania Yule’a–Walkera', 'Estymator Yule’a–Walkera'],
      lec: r`Dla wycentrowanego, stacjonarnego, przyczynowego AR(p), mnożąc przez $X_{t-k}$ ($k\ge1$) i biorąc $E$: $\gamma(k)=\sum\phi_j\gamma(k-j)$, $\rho(k)=\sum\phi_j\rho(k-j)$. Dla $k=1..p$: układ $R_p\boldsymbol\phi=\boldsymbol\rho_p$, $R_p=[\rho(i-j)]$. Jeśli $R_p$ odwracalna: $\boldsymbol\phi=R_p^{-1}\boldsymbol\rho_p$. Estymator: $\hat{\boldsymbol\phi}=\hat R_p^{-1}\hat{\boldsymbol\rho}_p$. Równanie wariancji (mnożąc przez $X_t$): $\gamma(0)=\sum\phi_j\gamma(j)+\sigma^2$.`,
      sym: [[r`$R_p$`, r`macierz autokorelacji $p\times p$ (jedynki na przekątnej)`], [r`$\boldsymbol\rho_p$`, r`$(\rho(1),\dots,\rho(p))^T$`], [r`$\hat R_p,\hat{\boldsymbol\rho}_p$`, r`wersje próbkowe`]],
      human: r`<p>Związek między parametrami AR a autokorelacjami. Znając ACF, rozwiązujemy układ liniowy i dostajemy $\phi$.</p>`,
      why: r`<p>Najprostsza metoda <b>estymacji</b> AR: wstaw próbkowe $\hat\rho$ i rozwiąż. Wariancję szumu dostajemy z ostatniego równania.</p>`,
      check: { q: r`AR(1) z YW: $\hat\phi=$?`, o: [r`$\hat\rho(1)$`, r`$\hat\rho(2)$`, r`$1/\hat\rho(1)$`, r`$\hat\gamma(0)$`], a: 0, why: r`$p=1$: $\rho(1)=\phi\rho(0)=\phi$.` }
    }),
    KEEP('Wyprowadzenie'),
    KEEP('Przykład: YW dla AR(2)'),
    KEEP('YW na żywych danych'),
    KEEP('AR(1) z YW')
  ] }
]);
