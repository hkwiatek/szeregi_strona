'use strict';
/* =========================================================
   WYKŁAD 4 — ROZBIÓR LINIJKA PO LINIJCE
   Procesy średniej ruchomej MA(q)
   ========================================================= */
Rebuild('w4', [
  /* ===================== 1. PROCES LINIOWY ===================== */
  { id: 'l1', title: '1. Proces liniowy i MA(∞)', steps: [
    LN('Wprowadzenie: modele parametryczne', 'Wykład 4 · rozdz. 1, s. 2', {
      lec: r`Po stacjonarności i ACF przechodzimy do budowy parametrycznych modeli stochastycznych. Ważną klasą dyskretnych procesów są <b>procesy liniowe</b>, w szczególności procesy średniej ruchomej (Moving Average, MA).`,
      human: r`<p>Dotąd opisywaliśmy procesy „z zewnątrz” (średnia, ACF). Teraz budujemy je „od środka” — z białego szumu.</p>`,
      why: r`<p>Mając wzór procesu, możemy policzyć jego ACF teoretycznie i porównać z próbkową — tak rozpoznajemy model w danych.</p>`
    }),
    LN('Definicja 1.1: proces liniowy', 'Wykład 4 · Definicja 1.1, s. 2', {
      gl: ['Proces liniowy'],
      lec: r`Niech $\{U_t\}\sim WN(0,\sigma^2)$. $\{X_t\}$ jest procesem liniowym, jeżeli dla każdego $t\in\mathbb Z$: $X_t=\sum_{j=-\infty}^\infty\psi_jU_{t-j}$, gdzie $\sum_{j=-\infty}^\infty|\psi_j|\lt\infty$. Operatorowo: $X_t=\psi(B)U_t$, $\psi(B)=\sum_j\psi_jB^j$, bo $B^jU_t=U_{t-j}$.`,
      sym: [[r`$\psi_j$`, r`waga szoku odległego o $j$ (dla $j>0$ — z przeszłości, $j\lt0$ — z przyszłości)`], [r`$\sum|\psi_j|\lt\infty$`, r`bezwzględna sumowalność: wagi dostatecznie szybko maleją`], [r`$\psi(B)$`, r`„filtr liniowy” zapisany jako szereg potęgowy w operatorze $B$`], [r`$B^j$ dla $j\lt0$`, r`przesunięcie w przód: $B^{-1}U_t=U_{t+1}$`]],
      human: r`<p>Każda wartość procesu to ważona suma szoków — teraźniejszych, przeszłych (i ewentualnie przyszłych).</p>`,
      why: r`<p>Bardzo szeroka klasa: obejmuje MA, AR, ARMA. Dla niej mamy jeden ogólny wzór na ACVF — Tw. 1.1: $\gamma_X(h)=\sigma^2\sum_j\psi_j\psi_{j+h}$, gdy $X_t=\sum_j\psi_je_{t-j}$, $\sum|\psi_j|\lt\infty$.</p>
        <p><b>Po co sumowalność?</b> (1) Żeby nieskończona suma zmiennych losowych zbiegała (w $L^2$) i miała skończoną wariancję $\sigma^2\sum\psi_j^2$. (2) Żeby wolno było wyciągać $E$, $\mathrm{Cov}$ i przestawiać sumy.</p>`,
      props: [r`$E X_t=0$.`, r`$\mathrm{Var}X_t=\sigma^2\sum_j\psi_j^2\le\sigma^2(\sum|\psi_j|)^2\lt\infty$.`],
      ex: r`<p>$\psi_0=1,\psi_1=0.5$, reszta 0: $X_t=U_t+0.5U_{t-1}$ (MA(1)). $\psi_j=0.8^j$ ($j\ge0$): AR(1).</p>`,
      check: { q: r`$\psi(B)=1+0.5B$ zastosowane do $U_t$ daje:`, o: [r`$U_t+0.5U_{t-1}$`, r`$U_t+0.5U_{t+1}$`, r`$1.5U_t$`, r`$0.5U_t$`], a: 0, why: r`$BU_t=U_{t-1}$.` }
    }),
    LN('Definicja 1.2: proces MA(∞)', 'Wykład 4 · Definicja 1.2, s. 2', {
      gl: ['Proces MA(∞)'],
      lec: r`$\{X_t\}$ jest MA(∞), jeśli jest procesem liniowym z $\psi_j=0$ dla $j\lt0$: $X_t=\sum_{j=0}^\infty\psi_jU_{t-j}$, $\sum_{j\ge0}|\psi_j|\lt\infty$.`,
      human: r`<p>Proces liniowy, który zależy tylko od szoków <b>bieżących i przeszłych</b> — nie od przyszłych.</p>`,
      why: r`<p>To dokładnie postać „przyczynowa”. Każdy przyczynowy AR i ARMA da się tak zapisać (Wykłady 5–6).</p>`
    }),
    KEEP('Szereg jako filtr białego szumu'),
    LN('Twierdzenie 1.1: stacjonarność i ACVF procesu filtrowanego', 'Wykład 4 · Twierdzenie 1.1, s. 2–3', {
      lec: r`Niech $\{Y_t\}$ słabo stacjonarny, średnia 0, ACVF $\gamma_Y$. Jeśli $\sum|\psi_j|\lt\infty$, to $X_t=\sum\psi_jY_{t-j}$ jest słabo stacjonarny, $E X_t=0$, $\gamma_X(h)=\sum_j\sum_k\psi_j\psi_k\gamma_Y(h+k-j)$. Dla $Y_t=U_t$ (WN): $\gamma_X(h)=\sigma^2\sum_j\psi_j\psi_{j+h}$.`,
      human: r`<p>Przepuść proces stacjonarny przez filtr o sumowalnych wagach — wyjdzie proces stacjonarny, a jego ACVF policzysz z wag i ACVF wejścia.</p>`,
      why: r`<p>Najważniejszy wzór kursu dla modeli liniowych: znając $\psi_j$, mamy $\gamma(h)$. Pełny dowód — następny krok.</p>`,
      props: [r`$\gamma_X(0)=\sigma^2\sum\psi_j^2$ (wariancja).`, r`Filtr skończony (np. $\nabla$, $\nabla_d$) zastosowany do stacjonarnego procesu daje stacjonarny proces.`]
    }),
    KEEP('Tw. 1.1: filtrowanie'),
    LN('Uwaga 1.1: MA(q) jako szczególny MA(∞)', 'Wykład 4 · Uwaga 1.1, s. 3', {
      lec: r`Model MA(q) otrzymujemy, przyjmując $\psi_0=1$, $\psi_j=\theta_j$ dla $1\le j\le q$, $\psi_j=0$ dla $j>q$. Dodanie stałej $\mu$ zmienia średnią procesu, ale nie jego autokowariancję.`,
      human: r`<p>MA(q) to MA(∞) z „uciętym ogonem” — tylko $q+1$ niezerowych wag.</p>`,
      why: r`<p>Dlatego wzór $\gamma(h)=\sigma^2\sum\psi_j\psi_{j+h}$ od razu daje ACVF MA(q) — i od razu widać, że dla $h>q$ iloczyny $\psi_j\psi_{j+h}$ są zerowe.</p>`,
      props: [r`$\mathrm{Cov}(X+\mu,Y+\mu)=\mathrm{Cov}(X,Y)$ (reguła K3).`]
    }),
    KEEP('Który ciąg nie definiuje')
  ] },
  /* ===================== 2. MA(q) ===================== */
  { id: 'l2', title: '2. Proces MA(q): definicja, momenty, ACF', steps: [
    LN('Definicja 1.3: proces MA(q)', 'Wykład 4 · Definicja 1.3, s. 3', {
      gl: ['Proces MA(q)', 'Innowacja'],
      lec: r`Procesem średniej ruchomej rzędu $q$ nazywamy szereg powstały jako skończona kombinacja liniowa bieżącej i $q$ przeszłych wartości białego szumu $e_t\sim WN(0,\sigma^2)$: $X_t=\mu+e_t+\theta_1e_{t-1}+\dots+\theta_qe_{t-q}$, gdzie $\mu\in\mathbb R$ — stała (wartość oczekiwana), $\theta_1..\theta_q$ — parametry ($\theta_q\ne0$), $\{e_t\}$ — nieskorelowane zmienne o średniej 0 i stałej wariancji $\sigma^2$.`,
      sym: [[r`$q$`, r`rząd = ile przeszłych szoków pamięta proces`], [r`$\theta_j$`, r`waga szoku sprzed $j$ kroków`], [r`$\theta_q\ne0$`, r`inaczej rząd byłby mniejszy`], [r`$e_t$`, r`innowacja (szok) w chwili $t$`], [r`$\mu$`, r`średnia procesu`]],
      human: r`<p>Dziś = średnia + dzisiejszy szok + echo kilku ostatnich szoków. Echo ma długość dokładnie $q$.</p>`,
      why: r`<p>„Średnia ruchoma”, bo $X_t-\mu$ to ważona średnia (suma) „okna” szoków przesuwającego się w czasie.</p>`,
      props: [r`Konwencja $\theta_0=1$ upraszcza wzory: $X_t=\mu+\sum_{j=0}^q\theta_je_{t-j}$.`, r`Wpływ $e_t$: na $X_t$ (waga 1), $X_{t+1}$ ($\theta_1$), …, $X_{t+q}$ ($\theta_q$), potem żaden.`],
      ex: r`<p>$X_t=5+e_t+0.4e_{t-1}$ — MA(1) ze średnią 5.</p>`,
      check: { q: r`Szok $e_{10}$ w MA(3) wpływa na:`, o: [r`$X_{10},X_{11},X_{12},X_{13}$`, r`tylko $X_{10}$`, r`$X_7..X_{10}$`, r`wszystkie przyszłe $X$`], a: 0, why: r`$X_{10+j}$ zawiera $\theta_je_{10}$ dla $j=0..3$.` }
    }),
    LN('1.3 Zapis operatorowy: $\\Theta(B)$', 'Wykład 4 · rozdz. 1.3, s. 3', {
      gl: ['Wielomian średniej ruchomej Θ'],
      lec: r`Dla $\mu=0$: $X_t=\Theta(B)e_t$, gdzie $\Theta(B)=1+\theta_1B+\theta_2B^2+\dots+\theta_qB^q$.`,
      sym: [[r`$\Theta(B)$`, r`wielomian w operatorze $B$`], [r`$\Theta(z)$`, r`ten sam wielomian z liczbą zespoloną $z$ zamiast $B$ — jego pierwiastki decydują o odwracalności`]],
      human: r`<p>Cały model w jednym symbolu: „przepuść biały szum przez filtr $\Theta(B)$”.</p>`,
      why: r`<p>Zapis operatorowy pozwala „odwracać” filtr: $e_t=\Theta(B)^{-1}X_t$ — tu pojawia się pytanie o odwracalność (rozdział 3).</p>`,
      check: { q: r`$\Theta(B)$ dla $X_t=e_t-0.3e_{t-2}$:`, o: [r`$1-0.3B^2$`, r`$1-0.3B$`, r`$-0.3B^2$`, r`$1+0.3B^2$`], a: 0, why: r`$\theta_1=0$, $\theta_2=-0.3$.` }
    }),
    LN('Twierdzenie 2.1: zawsze stacjonarny', 'Wykład 4 · Twierdzenie 2.1, s. 4', {
      lec: r`Każdy proces MA(q) o skończonym $q$ i skończonych $\theta_j$ jest słabo stacjonarny <b>niezależnie od wartości parametrów</b>. $E X_t=\mu$, $\gamma(0)=\sigma^2(1+\theta_1^2+\dots+\theta_q^2)$.`,
      human: r`<p>Nie ma takich $\theta$, które „zepsułyby” MA — w przeciwieństwie do AR.</p>`,
      why: r`<p>Skończona suma zmiennych o skończonej wariancji zawsze ma skończoną wariancję, a struktura „okna szoków” jest taka sama w każdej chwili. Dowód poniżej, rozpisany do każdej linijki.</p>`
    }),
    KEEP('Tw. 2.1: wartość'),
    LN('Twierdzenie 2.2: ACVF i ACF MA(q)', 'Wykład 4 · Twierdzenie 2.2, s. 4', {
      lec: r`Dla $h\ge0$ ($\theta_0=1$): $\gamma(h)=\sigma^2\sum_{j=0}^{q-h}\theta_j\theta_{j+h}$ dla $0\le h\le q$; $\gamma(h)=0$ dla $h>q$. $\rho(h)=\frac{\sum_{j=0}^{q-h}\theta_j\theta_{j+h}}{1+\theta_1^2+\dots+\theta_q^2}$ dla $h\le q$, $0$ dla $h>q$. Dla ujemnych opóźnień $\gamma(-h)=\gamma(h)$.`,
      sym: [[r`$\sum_{j=0}^{q-h}\theta_j\theta_{j+h}$`, r`suma iloczynów wag szoków wspólnych dla $X_{t+h}$ i $X_t$ — jest ich $q+1-h$`]],
      human: r`<p>Korelacja między dwiema wartościami pochodzi wyłącznie ze wspólnych szoków. Gdy są dalej niż $q$ — nie mają wspólnych szoków — korelacja zero.</p>`,
      why: r`<p>Dowód i tabelka szoków — następne kroki.</p>`
    }),
    KEEP('Tw. 2.2: autokowariancja'),
    KEEP('Tabelka szoków'),
    LN('Uwaga 2.1: cecha charakterystyczna — urywanie ACF', 'Wykład 4 · Uwaga 2.1, s. 5', {
      gl: ['Urywanie się ACF'],
      lec: r`Funkcja autokorelacji procesu MA(q) <b>urywa się całkowicie</b> (zeruje) dla opóźnień $h>q$. Własność ta stanowi podstawowe kryterium identyfikacji rzędu $q$ na podstawie wykresu próbkowej ACF.`,
      human: r`<p>Patrząc na wykres ACF: ostatni niezerowy słupek wskazuje $q$. W praktyce „niezerowy” = poza pasmem ufności: $|\hat\rho(h)|\gt1.96\sqrt{\big(1+2\sum_{j=1}^{q}\hat\rho(j)^2\big)/n}$ (pasmo Bartletta dla MA($q$)); dla szumu pasmo to po prostu $\pm1.96/\sqrt n$.</p>`,
      why: r`<p>To most między teorią a danymi: wiemy, jak wygląda ACF modelu, więc z kształtu ACF danych zgadujemy model.</p>`,
      pit: r`<p>Próbkowa ACF nigdy nie jest dokładnie 0. Realnie: dla każdego $h>q$ sprawdzasz, czy $|\hat\rho(h)|\le1.96\sqrt{\big(1+2\sum_{j=1}^{q}\hat\rho(j)^2\big)/n}$ (wzór Bartletta). Jeśli tak dla wszystkich $h>q$ (dopuszczalny pojedynczy wyskok na ~20 słupków), uznajesz, że ACF urwała się po $q$.</p>`
    }),
    KEEP('Laboratorium MA(q)'),
    KEEP('MA(1): $X_t=e_t+0.5e_{t-1}$'),
    KEEP('Największe możliwe')
  ] },
  /* ===================== 3. PRAKTYKA URYWANIA ===================== */
  { id: 'l3', title: '3. Jak w praktyce sprawdzić urywanie ACF', steps: [
    KEEP('Teoria vs praktyka'),
    KEEP('Procedura krok po kroku'),
    KEEP('Ćwiczenie: odczytaj rząd'),
    KEEP('$n=400$'),
    KEEP('ACF: $0.80')
  ] },
  /* ===================== 4. ODWRACALNOŚĆ ===================== */
  { id: 'l4', title: '4. Odwracalność MA(q)', steps: [
    LN('3.1 Pojęcie odwracalności i problem jednoznaczności', 'Wykład 4 · rozdz. 3.1, s. 5', {
      lec: r`Każdy proces MA(q) jest stacjonarny, ale nie każdy jest odwracalny. Odwracalność oznacza możliwość wyrażenia bieżącego błędu $e_t$ jako nieskończonej kombinacji bieżącej i przeszłych obserwacji $X_t-\mu$ (reprezentacja AR(∞)). Modele A: $X_t=e_t+\theta e_{t-1}$, $e_t\sim WN(0,\sigma^2)$ i B: $Y_t=u_t+\frac1\theta u_{t-1}$, $u_t\sim WN(0,\theta^2\sigma^2)$ mają identyczne $\rho(1)=\frac\theta{1+\theta^2}$ — identyczną ACF. Aby zapewnić jednoznaczną identyfikację, nakłada się warunek odwracalności.`,
      human: r`<p>Dwa różne „przepisy” dają statystycznie nieodróżnialne dane. Musimy umówić się, który wybieramy — wybieramy ten, z którego da się odtworzyć szoki z obserwacji.</p>`,
      why: r`<p>Estymacja szuka parametrów pasujących do ACF — przy dwóch równie pasujących wynik byłby niejednoznaczny. Warunek odwracalności „łamie remis”. Do tego potrzebujemy szoków $e_t$ do prognozowania.</p>`
    }),
    KEEP('Problem jednoznaczności'),
    KEEP('Bliźniaki θ i 1/θ'),
    LN('Definicja 3.1: odwracalność', 'Wykład 4 · Definicja 3.1, s. 5', {
      gl: ['Odwracalność', 'Reprezentacja AR(∞)'],
      lec: r`MA(q) jest odwracalny, jeśli istnieją stałe $\pi_j$ takie, że $\sum_{j=0}^\infty|\pi_j|\lt\infty$ oraz $e_t=\sum_{j=0}^\infty\pi_j(X_{t-j}-\mu)$. Dla procesu o zerowej średniej: $e_t=\sum\pi_jX_{t-j}$.`,
      sym: [[r`$\pi_j$`, r`wagi, z jakimi przeszłe obserwacje „składają się” na szok`], [r`$\sum|\pi_j|\lt\infty$`, r`stare obserwacje muszą mieć coraz mniejsze znaczenie`]],
      human: r`<p>Z obserwacji dziś i wcześniej da się wyliczyć dzisiejszy szok.</p>`,
      why: r`<p>Prognoza $X_{t+1}$ w MA wymaga znajomości $e_t,e_{t-1},\dots$ — w praktyce znamy tylko $X$. Odwracalność to gwarantuje.</p>`
    }),
    LN('Twierdzenie 3.1: kryterium odwracalności', 'Wykład 4 · Twierdzenie 3.1, s. 6', {
      lec: r`$X_t=\Theta(B)e_t$ z $\Theta(z)=1+\theta_1z+\dots+\theta_qz^q$ jest odwracalny $\iff$ $\Theta(z)\ne0$ dla każdego $z\in\mathbb C$, $|z|\le1$. Równoważnie: wszystkie pierwiastki $\Theta(z)$ leżą ściśle poza kołem jednostkowym, $|z_i|>1$.`,
      sym: [[r`$z\in\mathbb C$`, r`liczby zespolone — bo wielomian może nie mieć pierwiastków rzeczywistych`], [r`$|z|\le1$`, r`domknięte koło jednostkowe`], [r`„ściśle poza”`, r`$|z_i|>1$ — także <b>na</b> okręgu jest źle`]],
      human: r`<p>Policz pierwiastki $\Theta$. Wszystkie dalej od zera niż 1 ⇒ odwracalny.</p>`,
      why: r`<p>Wtedy $1/\Theta(z)$ rozwija się w szereg potęgowy o geometrycznie malejących (sumowalnych) współczynnikach — dowód obok, z wyjaśnieniem funkcji analitycznej.</p>`,
      check: { q: r`MA(1) z $\theta=2$ jest:`, o: ['nieodwracalny (pierwiastek −0.5)', 'odwracalny', 'niestacjonarny', 'białym szumem'], a: 0, why: r`$1+2z=0\Rightarrow z=-0.5$, $|z|\lt1$.` }
    }),
    KEEP('Tw. 3.1: kryterium'),
    KEEP('Dlaczego pierwiastek poza kołem'),
    KEEP('Przykład 3.1–3.2'),
    KEEP('$\\Theta(z)=1-0.5z-0.5z^2$')
  ] },
  /* ===================== 5. PRZYKŁADY ===================== */
  { id: 'l5', title: '5. Przykłady i podsumowanie', steps: [
    KEEP('Przykład 4.1'),
    KEEP('Przykład 4.2'),
    KEEP('Sprawdź w laboratorium'),
    KEEP('MA(2), $\\theta=(0.4,0.2)$'),
    KEEP('Podsumowanie MA(q)')
  ] }
]);
