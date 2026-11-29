'use strict';
/* =========================================================
   WYKŁAD 6 — ROZBIÓR LINIJKA PO LINIJCE
   Częściowa autokorelacja (PACF) i procesy ARMA(p,q)
   ========================================================= */
Rebuild('w6', [
  /* ===================== 1. MOTYWACJA I PREDYKTOR ===================== */
  { id: 'l1', title: '1. Motywacja i najlepszy predyktor liniowy', steps: [
    KEEP('Motywacja'),
    LN('ACF a PACF — zdanie, od którego wszystko się zaczyna', 'Wykład 6 · rozdz. 1, s. 2', {
      lec: r`ACF mierzy korelację dwóch obserwacji. PACF mierzy ich korelację <b>po usunięciu z obu liniowego wpływu obserwacji pośrednich</b>.`,
      sym: [[r`„obserwacje pośrednie”`, r`dla $X_t$ i $X_{t-k}$: $X_{t-1},\dots,X_{t-k+1}$`], [r`„liniowy wpływ”`, r`to, co da się wyjaśnić kombinacją liniową pośrednich`]],
      human: r`<p>ACF: „czy $X_t$ i $X_{t-2}$ są powiązane?”. PACF: „czy są powiązane <b>bezpośrednio</b>, nie tylko przez $X_{t-1}$?”.</p>`,
      why: r`<p>W AR(p) bezpośrednie powiązania sięgają dokładnie $p$ kroków wstecz — dlatego PACF wskazuje rząd AR tak, jak ACF wskazuje rząd MA.</p>`,
      ex: r`<p>AR(1), $\phi=0.8$: $\rho(2)=0.64$ (pośrednie powiązanie), ale $\alpha(2)=0$ (brak bezpośredniego).</p>`
    }),
    LN('Założenia rozdziału 2', 'Wykład 6 · rozdz. 2, s. 2', {
      lec: r`Rozważamy rzeczywisty, wycentrowany, słabo stacjonarny proces z $\gamma(0)>0$. Zakładamy, że w każdym skończonym ciągu $(X_t,X_{t-1},\dots,X_{t-k})^T$ żadnej obserwacji nie można dokładnie odtworzyć jako kombinacji liniowej pozostałych. Wtedy współczynniki rozważanych regresji są wyznaczone jednoznacznie, a wariancje reszt dodatnie — możemy liczyć korelację reszt.`,
      sym: [[r`„wycentrowany”`, r`$E X_t=0$ — wtedy $\mathrm{Cov}(X,Y)=E[XY]$`], [r`„nie da się dokładnie odtworzyć”`, r`macierz kowariancji dodatnio <b>określona</b> (nie tylko półokreślona)`]],
      human: r`<p>Wykluczamy przypadki zdegenerowane (np. $X_t=X_{t-2}$ zawsze), w których regresja nie ma jednego rozwiązania albo reszta ma wariancję 0 (dzielilibyśmy przez 0 w korelacji).</p>`,
      why: r`<p>Bez tego PACF mogłaby być nieokreślona. Dla procesów ARMA z $\sigma^2>0$ założenie zachodzi.</p>`
    }),
    LN('Definicja 2.1: najlepszy predyktor liniowy', 'Wykład 6 · Definicja 2.1, s. 2–3', {
      gl: ['Najlepszy predyktor liniowy'],
      lec: r`Przybliżamy $Y$ kombinacją liniową $Z_1,\dots,Z_m$ (średnie 0, skończone drugie momenty). Najlepszym przybliżeniem liniowym jest $\hat Y=a^*_1Z_1+\dots+a^*_mZ_m$, gdzie $(a^*_1..a^*_m)=\arg\min E\big(Y-\sum a_jZ_j\big)^2$. Różnicę $U=Y-\hat Y$ nazywamy resztą. „Najlepsze” odnosi się do kryterium: spośród wszystkich kombinacji liniowych wybieramy tę o najmniejszym oczekiwanym kwadracie błędu.`,
      sym: [[r`$\arg\min$`, r`„te argumenty, dla których minimum”`], [r`$E(\cdot)^2$`, r`oczekiwany kwadrat błędu (MSE)`], [r`$U$`, r`reszta — część $Y$ niewyjaśniona przez $Z$`]],
      human: r`<p>To samo co MNK z Wykładu 2, ale dla zmiennych losowych (z $E$) zamiast dla danych (z $\sum$).</p>`,
      why: r`<p>„Usunąć liniowy wpływ” = odjąć najlepszy predyktor liniowy. Tak zdefiniujemy PACF.</p>`
    }),
    KEEP('Definicja 2.1 i równania normalne'),
    KEEP('$\\mathrm{Var}Z=4$')
  ] },
  /* ===================== 2. PACF(2) ===================== */
  { id: 'l2', title: '2. PACF dla opóźnienia 2', steps: [
    LN('2.2 Plan: usunięcie wpływu obserwacji pośredniej', 'Wykład 6 · rozdz. 2.2, s. 3–4', {
      lec: r`Trzy kolejne obserwacje $X_{t-2},X_{t-1},X_t$. Badamy zależność między $X_t$ i $X_{t-2}$ po usunięciu z obu liniowego wpływu $X_{t-1}$. Przybliżamy $X_t$ przez $aX_{t-1}$ i $X_{t-2}$ przez $bX_{t-1}$; tworzymy reszty i liczymy ich korelację: $\alpha(2)=\mathrm{Corr}(U_t,V_t)$.`,
      human: r`<p>Z obu końców „wycinamy” to, co tłumaczy środek, i sprawdzamy, czy w tym, co zostało, końce nadal są powiązane.</p>`,
      why: r`<p>Najprostszy przypadek — potem uogólnimy na dowolne $k$.</p>`,
      gl: ['PACF dla opóźnienia 2']
    }),
    KEEP('Usunięcie wpływu obserwacji pośredniej'),
    KEEP('Stwierdzenie 2.1: wzór na α(2)'),
    KEEP('Przykłady 2.1 i 2.2'),
    KEEP('Zobacz reszty'),
    KEEP('$\\rho(1)=0.5$, $\\rho(2)=0.4$')
  ] },
  /* ===================== 3. PACF OGÓLNIE ===================== */
  { id: 'l3', title: '3. PACF ogólnie, Yule–Walker, urywanie', steps: [
    LN('Definicja 2.2: PACF dla dowolnego k', 'Wykład 6 · rozdz. 2.3, Definicja 2.2, s. 6–7', {
      gl: ['Częściowa autokorelacja (PACF)'],
      lec: r`$P_{k-1}Y$ — najlepszy predyktor liniowy $Y$ na podstawie $X_{t-1},\dots,X_{t-k+1}$ ($k\ge2$); indeks $k-1$ = liczba użytych obserwacji; współczynniki dobieramy osobno dla każdej $Y$; $P_0Y=0$. Definicja: $\alpha(k)=\mathrm{Corr}(X_t-P_{k-1}X_t,\ X_{t-k}-P_{k-1}X_{t-k})$.`,
      sym: [[r`$P_{k-1}X_t$`, r`część $X_t$ wyjaśniona przez pośrednie`], [r`$X_t-P_{k-1}X_t$`, r`reszta $X_t$`], [r`$P_0Y=0$`, r`dla $k=1$ nie ma pośrednich — nic nie odejmujemy, $\alpha(1)=\rho(1)$`]],
      human: r`<p>Uogólnienie lekcji 2 na $k-1$ pośredników.</p>`,
      why: r`<p>Definicja „przez reszty” jest intuicyjna, ale do liczenia wygodniejsza równoważna postać regresyjna (następny krok).</p>`
    }),
    LN('Równoważnie: regresja na k opóźnieniach i Stwierdzenie 2.2', 'Wykład 6 · s. 7', {
      gl: ['Algorytm Durbina–Levinsona'],
      lec: r`Rozwiązujemy $\min_{a}E(X_t-\sum_{j=1}^ka_jX_{t-j})^2$; rozwiązanie $(\phi_{k1},\dots,\phi_{kk})$ spełnia układ normalny $R_k(\phi_{k1},\dots,\phi_{kk})^T=(\rho(1),\dots,\rho(k))^T$. <b>Stwierdzenie 2.2:</b> $\alpha(k)=\phi_{kk}$. Uzasadnienie: po usunięciu wpływu $k-1$ pośrednich współczynnik przy ostatniej zmiennej to $\mathrm{Cov}(U,V)/\mathrm{Var}(V)$, a ze stacjonarności $\mathrm{Var}U=\mathrm{Var}V$, więc to korelacja. Pierwszy indeks $\phi_{kj}$ — liczba opóźnień, drugi — współczynnik. Współczynniki dla różnych $k$ mogą się zmieniać; PACF wybiera z każdej regresji ostatni.`,
      sym: [[r`$R_k$`, r`macierz autokorelacji $k\times k$`], [r`$\phi_{kk}$`, r`ostatni współczynnik regresji $X_t$ na $X_{t-1}..X_{t-k}$`]],
      human: r`<p>Przepis praktyczny: dla każdego $k$ dopasuj AR($k$) (Yule–Walker rzędu $k$) i zapisz ostatni współczynnik. Ciąg tych liczb to PACF.</p>`,
      why: r`<p>To dlatego PACF rozpoznaje AR: dla AR($p$) i $k>p$ ostatni współczynnik regresji wynosi 0 — Tw. 2.1: dla przyczynowego AR($p$) z $\phi_p\ne0$ mamy $\alpha(p)=\phi_p\ne0$ i $\alpha(k)=0$ dla $k>p$.</p>`,
      ex: r`<p>$k=1$: $\phi_{11}=\rho(1)$. $k=2$: rozwiązując $\begin{pmatrix}1&\rho_1\\\rho_1&1\end{pmatrix}\begin{pmatrix}\phi_{21}\\\phi_{22}\end{pmatrix}=\begin{pmatrix}\rho_1\\\rho_2\end{pmatrix}$ (Cramer): $\phi_{22}=\frac{\rho_2-\rho_1^2}{1-\rho_1^2}$ — ten sam wynik co Stw. 2.1 ✓.</p>`,
      check: { q: r`PACF przy opóźnieniu $k$ to:`, o: ['ostatni współczynnik regresji na k opóźnieniach', 'pierwszy współczynnik', 'ρ(k)', 'suma współczynników'], a: 0, why: r`$\alpha(k)=\phi_{kk}$.` }
    }),
    KEEP('Definicja ogólna'),
    LN('Twierdzenie 2.1: obcięcie PACF dla AR(p)', 'Wykład 6 · rozdz. 2.4, Twierdzenie 2.1, s. 7', {
      gl: ['Urywanie się PACF'],
      lec: r`Jeżeli $X_t$ jest przyczynowym AR(p) z $\sigma^2>0$ i $\phi_p\ne0$, to $\alpha(p)=\phi_p\ne0$ i $\alpha(k)=0$ dla $k>p$.`,
      human: r`<p>PACF AR(p): $p$ niezerowych słupków, potem zera. Lustro MA (gdzie urywa się ACF).</p>`,
      why: r`<p>Dla $k\ge p$ prawdziwy wektor $(\phi_1..\phi_p,0..0)$ daje resztę $e_t$ nieskorelowaną z przeszłością — więc to jest rozwiązanie regresji. Dowód — następny krok.</p>`
    }),
    KEEP('Tw. 2.1: PACF AR(p)'),
    KEEP('Tablica identyfikacji'),
    KEEP('Jak sprawdzić urywanie PACF'),
    KEEP('Odczytaj rząd AR z PACF'),
    KEEP('Porównaj ACF i PACF'),
    KEEP('ACF gaśnie powoli; PACF'),
    KEEP('ACF: istotne tylko')
  ] },
  /* ===================== 4. ARMA ===================== */
  { id: 'l4', title: '4. Procesy ARMA(p,q)', steps: [
    LN('Definicja 3.1: równanie i proces ARMA(p,q)', 'Wykład 6 · rozdz. 3, Definicja 3.1, s. 8', {
      gl: ['Proces ARMA(p,q)', 'Wspólne pierwiastki'],
      lec: r`AR opisuje zależność od przeszłych wartości, MA — od bieżącego i przeszłych zakłóceń; ARMA łączy oba. Równanie ze stałą: $X_t=c+\sum_{i=1}^p\phi_iX_{t-i}+e_t+\sum_{j=1}^q\theta_je_{t-j}$, $e_t\sim WN(0,\sigma^2)$, $\sigma^2>0$. Słabo stacjonarne rozwiązanie = proces ARMA. Dla rzeczywistego rzędu $(p,q)$ wymagamy niezerowych ostatnich współczynników (gdy rząd dodatni) i <b>braku wspólnych pierwiastków</b> $\Phi(z)=1-\sum\phi_iz^i$ i $\Theta(z)=1+\sum\theta_jz^j$. $q=0$ — AR; $p=0$ — MA. Jeśli $\Phi(1)\ne0$: $\mu=\frac c{1-\sum\phi_i}$; stała $c$ nie jest na ogół średnią. Dla $Y_t=X_t-\mu$: $\Phi(B)Y_t=\Theta(B)e_t$.`,
      sym: [[r`$\Phi(B)$`, r`część AR (po lewej)`], [r`$\Theta(B)$`, r`część MA (po prawej)`], [r`$\Phi(1)=1-\sum\phi_i$`, r`mianownik wzoru na średnią`], [r`„wspólny pierwiastek”`, r`$z_0$ z $\Phi(z_0)=\Theta(z_0)=0$ — wspólny czynnik $(1-z/z_0)$`]],
      human: r`<p>Dziś = kombinacja kilku przeszłych wartości + bieżący szok + echo kilku przeszłych szoków.</p>`,
      why: r`<p>Oszczędność: ARMA(1,1) z dwoma parametrami opisuje to, na co AR potrzebowałby wielu. <b>Brak wspólnych pierwiastków</b>: inaczej czynnik się skraca, np. $(1-0.8B)X_t=(1-0.8B)e_t$ to tylko $X_t=e_t$ — parametry nieidentyfikowalne.</p>`,
      props: [r`Średnia: bierzemy $E$; część MA ma średnią 0.`, r`ACF: dla $h>q$ spełnia rekurencję AR (Uwaga 4.1).`],
      check: { q: r`$X_t=2+0.5X_{t-1}+e_t+0.3e_{t-1}$. $\mu=$?`, o: ['4', '2', '2.5', '1.3'], a: 0, why: r`$2/(1-0.5)$.` }
    }),
    LN('Twierdzenie 3.1: przyczynowość i odwracalność ARMA', 'Wykład 6 · rozdz. 3.1, Twierdzenie 3.1, s. 8', {
      lec: r`Zakładamy brak wspólnych pierwiastków. (1) Jednoznaczne słabo stacjonarne rozwiązanie przyczynowe istnieje $\iff\Phi(z)\ne0$ dla $|z|\le1$; wtedy $X_t=\sum\psi_je_{t-j}$, $\Psi(z)=\frac{\Theta(z)}{\Phi(z)}$, $\sum|\psi_j|\lt\infty$. (2) Proces jest odwracalny względem $e_t$ $\iff\Theta(z)\ne0$ dla $|z|\le1$; wtedy $e_t=\sum\pi_jX_{t-j}$, $\Pi(z)=\frac{\Phi(z)}{\Theta(z)}$, $\sum|\pi_j|\lt\infty$.`,
      human: r`<p>Przyczynowość sprawdzasz na $\Phi$, odwracalność na $\Theta$ — niezależnie od siebie.</p>`,
      why: r`<p>Łączy wyniki Wykładów 4 i 5 w jedno twierdzenie. Dowód (z dwiema własnościami pomocniczymi) — następny krok.</p>`,
      check: { q: r`Przyczynowość ARMA zależy od pierwiastków:`, o: [r`$\Phi$`, r`$\Theta$`, r`obu`, r`żadnego`], a: 0, why: r`Część (1).` }
    }),
    KEEP('Tw. 3.1: przyczynowość i odwracalność ARMA'),
    LN('3.2 Współczynniki reakcji na zakłócenie', 'Wykład 6 · rozdz. 3.2, s. 13', {
      gl: ['Współczynniki ψⱼ'],
      lec: r`Z $\Phi(z)\Psi(z)=\Theta(z)$ porównując współczynniki: $\psi_0=1$, $\psi_k=\theta_k+\sum_{i=1}^{\min(p,k)}\phi_i\psi_{k-i}$ ($k\ge1$; $\theta_k=0$ dla $k>q$). Następnie $\gamma(h)=\sigma^2\sum\psi_j\psi_{j+h}$. $\psi_j$ opisuje zmianę $X_{t+j}$ po zwiększeniu jednego zakłócenia $e_t$ o jednostkę, przy pozostałych ustalonych — algebraiczna odpowiedź modelu na impuls.`,
      human: r`<p>Rekurencja: każdy $\psi_k$ = „bezpośredni” efekt MA ($\theta_k$) + efekt przeniesiony przez wcześniejsze wartości (część AR).</p>`,
      why: r`<p>Daje ACVF dowolnego ARMA i interpretację „co się dzieje po szoku”.</p>`
    }),
    KEEP('Jak liczyć ψⱼ'),
    KEEP('ARMA(1,1): $\\phi=0.5$, $\\theta=0.3$'),
    KEEP('$(1-0.5B)X_t')
  ] },
  /* ===================== 5. ARMA(1,1) ===================== */
  { id: 'l5', title: '5. ARMA(1,1)', steps: [
    LN('4. ARMA(1,1): założenia', 'Wykład 6 · rozdz. 4, s. 13', {
      gl: ['Proces ARMA(1,1)'],
      lec: r`$X_t=\phi X_{t-1}+e_t+\theta e_{t-1}$, $|\phi|\lt1$. Jeśli $\phi+\theta\ne0$, reprezentacja nie redukuje się do białego szumu. Odwracalność wymaga dodatkowo $|\theta|\lt1$. (4.1) $\psi_0=1$, $\psi_j=(\phi+\theta)\phi^{j-1}$ — $\phi$ steruje dalszym tempem zaniku, $\phi+\theta$ decyduje o początkowej sile i znaku reakcji po chwili impulsu.`,
      human: r`<p>Najprostszy „prawdziwy” ARMA. Wszystkie wzory jawne.</p>`,
      why: r`<p>$\phi+\theta=0$ ⇔ wspólny pierwiastek ($\Phi(z)=1-\phi z$, $\Theta(z)=1-\phi z$) ⇒ biały szum.</p>`
    }),
    KEEP('Reprezentacja MA(∞)'),
    LN('Stwierdzenie 4.1 i Uwaga 4.1', 'Wykład 6 · Stwierdzenie 4.1, Uwaga 4.1, s. 14', {
      lec: r`$\gamma(0)=\sigma^2\frac{1+2\phi\theta+\theta^2}{1-\phi^2}$, $\gamma(h)=\sigma^2\frac{(\phi+\theta)(1+\phi\theta)}{1-\phi^2}\phi^{h-1}$, $\rho(h)=\frac{(\phi+\theta)(1+\phi\theta)}{1+2\phi\theta+\theta^2}\phi^{h-1}$ ($h\ge1$). Dla $\phi=0$ pierwszy wyraz jak w MA(1), dalsze zerowe. <b>Uwaga 4.1:</b> dla ARMA(p,q), biorąc kowariancję równania z $X_{t-h}$: $\gamma(h)=\sum\phi_i\gamma(h-i)$ dla $h>q$. Dla ARMA(1,1) $\rho(h)=\phi\rho(h-1)$ od $h\ge2$; nie wolno wnioskować $\rho(1)=\phi$.`,
      human: r`<p>Po pierwszym kroku ACF ARMA(1,1) zachowuje się jak AR(1), ale „startuje” z innej wartości niż $\phi$.</p>`,
      why: r`<p>Rozpoznawanie: ACF gaśnie geometrycznie od $h=2$ z ilorazem $\phi$, ale $\rho(1)\ne\phi$; PACF też gaśnie.</p>`,
      check: { q: r`Dla ARMA(1,1) rekurencja $\rho(h)=\phi\rho(h-1)$ zachodzi od:`, o: ['h=2', 'h=1', 'h=0', 'nigdy'], a: 0, why: r`$h>q=1$.` }
    }),
    KEEP('Stwierdzenie 4.1'),
    KEEP('$\\phi=\\theta=0.5$'),
    KEEP('Ten sam: $\\rho(1)$')
  ] },
  /* ===================== 6. IMPULS ===================== */
  { id: 'l6', title: '6. Reakcja na pojedyncze zakłócenie', steps: [
    LN('5. Reakcja procesu na zakłócenie — ustawienie', 'Wykład 6 · rozdz. 5–5.1, s. 15', {
      gl: ['Reakcja na impuls'],
      lec: r`Zakłócenie w jednej chwili może wpływać na późniejsze wartości. $X_t$ — odchylenie zapotrzebowania na energię od średniego poziomu; $e_t$ — niespodziewana zmiana (przykład modelowy). Dwa przebiegi identyczne do $t-1$; w drugim $e^*_t=e_t+1$, pozostałe bez zmian (impuls jednostkowy). $\Delta_j=X^*_{t+j}-X_{t+j}$. Wspólne zakłócenia redukują się. Dla przyczynowego $X_s=\sum\psi_\ell e_{s-\ell}$: $\Delta_j=\psi_j$; dla impulsu $d$: $d\psi_j$.`,
      human: r`<p>Eksperyment „co by było, gdyby jeden szok był większy o 1”.</p>`,
      why: r`<p>Daje <b>interpretację</b> współczynników $\psi_j$: to dokładnie skutek impulsu po $j$ krokach.</p>`
    }),
    KEEP('Dwa przebiegi'),
    KEEP('Modele A, B, C'),
    KEEP('Puść impuls'),
    KEEP('ARMA(1,1), $\\phi=0.6$'),
    KEEP('Koniec kursu')
  ] }
]);
