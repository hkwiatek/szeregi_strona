'use strict';
/* =========================================================
   WYKŁAD 2 — ROZBIÓR LINIJKA PO LINIJCE
   Dekompozycja szeregów czasowych i eliminacja trendu
   ========================================================= */
Rebuild('w2', [
  /* ===================== 1. MODELE DEKOMPOZYCJI ===================== */
  { id: 'l1', title: '1. Modele dekompozycji', steps: [
    LN('Punkt wyjścia: jak łączą się składowe?', 'Wykład 2 · rozdz. 1, s. 2', {
      lec: r`Wprowadzony na Wykładzie 1 podział szeregu na składowe deterministyczne (trend $m_t$, sezonowość $s_t$, cykl $c_t$) oraz stochastyczny szum $U_t$ wymaga <b>sprecyzowania sposobu ich łączenia</b>.`,
      human: r`<p>Wiemy, <i>jakie</i> są klocki. Teraz ustalamy <i>regułę składania</i>: dodawanie czy mnożenie — i jakie warunki muszą spełniać klocki, żeby rozkład był jednoznaczny.</p>`,
      why: r`<p>Od reguły składania zależy, jak je potem rozdzielimy: odejmowanie vs dzielenie/logarytm.</p>`
    }),
    LN('Definicja 1.1: model addytywny', 'Wykład 2 · Definicja 1.1, s. 2', {
      gl: ['Dekompozycja addytywna'],
      lec: r`Model addytywny stosuje się, gdy amplituda wahań sezonowych i losowych jest <b>stała</b> i nie zależy od poziomu trendu: $$X_t=m_t+s_t+U_t,\quad t=1,\dots,n,$$ gdzie $m_t$ — gładka funkcja trendu (wraz z cyklem koniunkturalnym), $s_t$ — składowa sezonowa o stałym okresie $d$ spełniająca $\sum_{j=1}^ds_j=0$, a $U_t$ — <b>stacjonarny</b> proces losowy o zerowej wartości oczekiwanej ($E U_t=0$).`,
      sym: [[r`$m_t$`, r`trend + cykl (wszystko, co wolnozmienne)`], [r`$s_t$, okres $d$`, r`$s_{t+d}=s_t$; wystarczy znać $s_1,\dots,s_d$`], [r`$\sum_{j=1}^ds_j=0$`, r`sezon „średnio nic nie dodaje” w ciągu pełnego okresu`], [r`$U_t$ stacjonarny, $EU_t=0$`, r`część losowa ma stałe własności i średnio 0`], [r`„amplituda”`, r`wielkość wahań (od dołka do szczytu)`]],
      human: r`<p>Obserwacja = poziom + poprawka sezonowa (zawsze ta sama dla danego miesiąca) + losowe zakłócenie.</p>`,
      why: r`<p><b>Po co $\sum s_j=0$?</b> Bez tego rozkład nie byłby jednoznaczny: $m_t+s_t=(m_t+5)+(s_t-5)$. Warunek przypisuje cały „poziom” do trendu, a sezon to czyste odchylenia.</p><p><b>Po co $E U_t=0$?</b> Z tego samego powodu: niezerowa średnia szumu mogłaby „przejść” do trendu.</p><p><b>Po co $U_t$ stacjonarny?</b> Bo potem modelujemy $U_t$ jako ARMA, a te modele są stacjonarne.</p>`,
      props: [r`$E X_t=m_t+s_t$ — średnia to suma części deterministycznych.`, r`$\mathrm{Var}X_t=\mathrm{Var}U_t$ — stała (bo $m_t$, $s_t$ to liczby). To formalny sens „stała amplituda”.`, r`Średnia $s_t$ z pełnego okresu: $\frac1d\sum s_j=0$.`],
      ex: r`<p>Kwartały: $s=(-3,+1,+5,-3)$, suma 0 ✓. Przy $m_t=50$: wartości bez szumu 47, 51, 55, 47.</p>`,
      pit: r`<p>Sezon w modelu addytywnym ma jednostki danych (np. litry), nie procenty.</p>`,
      check: { q: r`W modelu addytywnym $\mathrm{Var}X_t$ równa się:`, o: [r`$\mathrm{Var}U_t$`, r`$m_t^2$`, r`$\mathrm{Var}s_t$`, r`$m_t+s_t$`], a: 0, why: r`$m_t+s_t$ to stała, nie zmienia wariancji.` }
    }),
    LN('Definicja 1.2: model multiplikatywny', 'Wykład 2 · Definicja 1.2, s. 2', {
      gl: ['Dekompozycja multiplikatywna'],
      lec: r`Model multiplikatywny stosuje się, gdy amplituda wahań sezonowych lub losowych <b>rośnie proporcjonalnie</b> do poziomu trendu: $X_t=m_t\cdot s_t\cdot U_t$, gdzie $s_t$ oscyluje wokół 1 ze średnią roczną 1: $\frac1d\sum_{j=1}^ds_j=1$, a $U_t$ jest szumem z $E U_t=1$.`,
      sym: [[r`$s_t$ wokół 1`, r`$s=1.2$: „o 20% więcej niż trend”; $s=0.9$: „o 10% mniej”`], [r`$\frac1d\sum s_j=1$`, r`sezon średnio nic nie mnoży`], [r`$E U_t=1$`, r`szum średnio nie zmienia poziomu (mnoży przez 1)`]],
      human: r`<p>Obserwacja = poziom × procentowa poprawka sezonowa × procentowe zakłócenie.</p>`,
      why: r`<p>Warunki normalizujące — jak w addytywnym, ale „neutralną” wartością przy mnożeniu jest 1, nie 0.</p>`,
      props: [r`Bez szumu: $X_t=m_ts_t$; odchylenie od trendu $m_t(s_t-1)$ rośnie z $m_t$ — stąd „lejek”.`, r`$\ln X_t=\ln m_t+\ln s_t+\ln U_t$ — po logarytmie model addytywny.`],
      ex: r`<p>$s_{\text{grudzień}}=1.3$: przy $m=100$ grudzień ≈130 (+30), przy $m=400$ ≈520 (+120).</p>`,
      check: { q: r`Neutralna wartość sezonu w modelu multiplikatywnym to:`, o: ['1', '0', '−1', 'd'], a: 0, why: r`Mnożenie przez 1 nic nie zmienia.` }
    }),
    LN('1.1 Stabilizacja wariancji: rodzina Boxa–Coxa', 'Wykład 2 · rozdz. 1.1, s. 2', {
      gl: ['Transformacja Boxa–Coxa'],
      lec: r`Gdy szereg wykazuje <b>niestacjonarność wariancji</b> (np. rosnące wahania wraz ze wzrostem poziomu), stosuje się rodzinę transformacji Boxa–Coxa: $f_\lambda(x)=\frac{x^\lambda-1}\lambda$ dla $\lambda\ne0$ oraz $f_0(x)=\ln x$.`,
      sym: [[r`$\lambda$`, r`parametr transformacji — dobieramy go do danych`], [r`$x^\lambda$`, r`potęga: $\lambda=\frac12$ pierwiastek, $\lambda=-1$ odwrotność`], [r`$-1$ i $/\lambda$`, r`„korekta”, dzięki której przy $\lambda\to0$ dostajemy $\ln x$ (ciągłość rodziny)`], [r`$x>0$`, r`wymagane (potęgi i log)`]],
      human: r`<p>„Ściskamy” duże wartości mocniej niż małe, żeby wahania przy wysokim poziomie zmalały do rozmiaru wahań przy niskim.</p>`,
      why: r`<p>Niestała wariancja łamie stacjonarność (warunek 3 dla $h=0$) i psuje metody liniowe. Transformacja Boxa–Coxa jest pierwszym krokiem w etapie 2 analizy.</p>`,
      props: [r`$\lambda=1$: $x-1$ — kształt bez zmian.`, r`$\lambda\to0$: $\frac{x^\lambda-1}\lambda\to\ln x$ (wyprowadzenie w lekcji obok).`, r`Funkcja rosnąca dla każdego $\lambda$ — zachowuje kolejność wartości.`, r`Im mniejsze $\lambda$, tym silniej „ściska” duże wartości.`],
      ex: r`<p>$x=100$ i $x=400$: dla $\lambda=1$ różnica 300; dla $\lambda=\frac12$: $\frac{\sqrt x-1}{0.5}$ → 18 i 38, różnica 20; dla $\ln$: 4.61 i 5.99, różnica 1.39.</p>`,
      pit: r`<p>Prognozy po transformacji trzeba przetransformować z powrotem ($f_\lambda^{-1}$) — i pamiętać, że $e^{E[\ln X]}\ne E[X]$.</p>`,
      check: { q: r`$f_\lambda$ dla $\lambda=0$:`, o: [r`$\ln x$`, r`$x$`, r`$1/x$`, r`nie istnieje`], a: 0, why: r`Definicja (granica).` }
    }),
    KEEP('Transformacja Boxa–Coxa — skąd taki wzór'),
    LN('Logarytm dla modelu multiplikatywnego', 'Wykład 2 · s. 2', {
      lec: r`W praktyce najczęstszą transformacją dla modeli multiplikatywnych jest logarytm naturalny ($\lambda=0$): $\ln X_t=\ln m_t+\ln s_t+\ln U_t$. Sprowadza ona model multiplikatywny do addytywnej postaci, umożliwiając stosowanie liniowych metod estymacji.`,
      human: r`<p>Iloczyn trzech rzeczy → suma trzech rzeczy. Wszystkie metody „odejmowania” (MNK, filtry, różnicowanie) od razu działają.</p>`,
      why: r`<p>$\ln(abc)=\ln a+\ln b+\ln c$. Wahanie „×1.3” staje się wahaniem „$+\ln1.3\approx+0.26$” — <b>stałym</b>, niezależnym od poziomu. Stąd stabilizacja wariancji.</p>`,
      props: [r`Nowy sezon $\ln s_t$ oscyluje wokół $\ln1=0$.`, r`Nowy szum $\ln U_t$ ma średnią ≈ 0 (dokładnie: $E\ln U_t\le\ln EU_t=0$ z nierówności Jensena).`, r`Różnice logarytmów $\ln X_t-\ln X_{t-1}\approx$ względne zmiany (procenty) — interpretacja ekonomiczna.`],
      check: { q: r`Po logarytmie składowa sezonowa oscyluje wokół:`, o: ['0', '1', 'e', '12'], a: 0, why: r`$\ln1=0$.` }
    }),
    KEEP('Dobierz λ'),
    KEEP('Po zlogarytmowaniu')
  ] },
  /* ===================== 2. MNK ===================== */
  { id: 'l2', title: '2. Parametryczna estymacja trendu (MNK)', steps: [
    LN('Podejście parametryczne', 'Wykład 2 · rozdz. 2, s. 3', {
      lec: r`W podejściu parametrycznym zakładamy, że trend $m_t$ można zapisać jako <b>analityczną funkcję czasu</b> $t\in\{1,\dots,n\}$ z nieznanym wektorem parametrów $\beta$.`,
      sym: [[r`„analityczna funkcja”`, r`tu: konkretny wzór (np. wielomian) — nie mylić z „funkcją analityczną” w sensie analizy zespolonej`], [r`$\beta$`, r`nieznane liczby we wzorze, które szacujemy z danych`]],
      human: r`<p>Zgadujemy <i>kształt</i> trendu (prosta, parabola…), a dane mówią nam, jakie mają być <i>liczby</i> w tym wzorze.</p>`,
      why: r`<p>Plus: mało parametrów, łatwa interpretacja (np. „spadek 0.02 stopy/rok”), łatwa ekstrapolacja. Minus: jeśli kształt źle zgadnięty, trend jest systematycznie zły.</p>`
    }),
    LN('2.1 Trend wielomianowy w postaci macierzowej', 'Wykład 2 · rozdz. 2.1, s. 3', {
      gl: ['Macierz planu'],
      lec: r`$m_t=\beta_0+\beta_1t+\beta_2t^2+\dots+\beta_kt^k$. Dla całej próby: $\mathbf X=\mathbf T\boldsymbol\beta+\mathbf U$, gdzie $\mathbf X=(X_1,\dots,X_n)^T$, $\boldsymbol\beta=(\beta_0,\dots,\beta_k)^T$, a macierz planu $\mathbf T$ ($n\times(k+1)$) ma wiersze $(1,t,t^2,\dots,t^k)$.`,
      sym: [[r`$k$`, r`stopień wielomianu`], [r`$\mathbf X$`, r`kolumna wszystkich obserwacji`], [r`$\mathbf T$`, r`macierz planu: wiersz $t$ = „potęgi czasu” $1,t,\dots,t^k$`], [r`$\mathbf U$`, r`kolumna szumów`], [r`$n\times(k+1)$`, r`$n$ wierszy (obserwacje), $k+1$ kolumn (parametry)`]],
      human: r`<p>$n$ równań $X_t=\beta_0+\beta_1t+\dots+U_t$ zapisane naraz jedną linijką macierzową.</p>`,
      why: r`<p>Zapis macierzowy daje jeden wzór na estymator dla <b>każdego</b> stopnia $k$ i każdej liczby obserwacji.</p>`,
      props: [r`$(\mathbf T\boldsymbol\beta)_t=m_t$.`, r`Ten sam schemat działa dla dowolnych „regresorów” (np. zmienne 0-1, sinusy Fouriera) — wystarczy inne kolumny $\mathbf T$.`],
      ex: r`<p>$n=3$, $k=1$: $\mathbf T=\begin{pmatrix}1&1\\1&2\\1&3\end{pmatrix}$, $\mathbf T\boldsymbol\beta=\begin{pmatrix}\beta_0+\beta_1\\\beta_0+2\beta_1\\\beta_0+3\beta_1\end{pmatrix}$.</p>`,
      check: { q: r`Ile kolumn ma $\mathbf T$ dla trendu kwadratowego?`, o: ['3', '2', 'n', '1'], a: 0, why: r`$1,t,t^2$.` }
    }),
    LN('Estymator MNK, trend i szereg resztowy', 'Wykład 2 · s. 3', {
      gl: ['MNK / OLS', 'Szereg resztowy'],
      lec: r`Estymator OLS minimalizuje sumę kwadratów reszt $S(\beta)=\sum(X_t-m_t)^2=(\mathbf X-\mathbf T\beta)^T(\mathbf X-\mathbf T\beta)$. Rozwiązanie: $\hat\beta=(\mathbf T^T\mathbf T)^{-1}\mathbf T^T\mathbf X$. Trend $\hat m_t=\hat\beta_0+\dots+\hat\beta_kt^k$; szereg po eliminacji trendu (resztowy) $\hat U_t=X_t-\hat m_t$.`,
      sym: [[r`$S(\beta)$`, r`miara „złego dopasowania” — suma kwadratów odległości pionowych punktów od krzywej`], [r`$\hat\beta$`, r`daszek = estymator (liczba wyliczona z danych)`], [r`$(\mathbf T^T\mathbf T)^{-1}$`, r`odwrotność macierzy $(k+1)\times(k+1)$`], [r`$\hat U_t$`, r`reszty — to, czego trend nie wyjaśnił`]],
      human: r`<p>Spośród wszystkich wielomianów stopnia $k$ wybieramy ten, który „najmniej się myli” w sensie sumy kwadratów błędów.</p>`,
      why: r`<p>$\hat U_t$ to dane „oczyszczone” z trendu — <b>ten</b> szereg dalej modelujemy (ARMA). Pełne wyprowadzenie wzoru — następny krok.</p>`,
      props: [r`Reszty sumują się do 0 (gdy w modelu jest wyraz wolny).`, r`Reszty są „prostopadłe” do każdej kolumny $\mathbf T$: $\mathbf T^T\hat{\mathbf U}=0$.`],
      check: { q: r`$\hat U_t=X_t-\hat m_t$ nazywamy:`, o: ['szeregiem resztowym (po eliminacji trendu)', 'trendem', 'sezonem', 'prognozą'], a: 0, why: r`Definicja.` }
    }),
    KEEP('Wyprowadzenie $\\hat\\beta'),
    LN('Wzory jawne dla trendu liniowego', 'Wykład 2 · s. 3', {
      lec: r`Dla $m_t=\beta_0+\beta_1t$: $\hat\beta_1=\frac{\sum(t-\bar t)(X_t-\bar X)}{\sum(t-\bar t)^2}=\frac{\sum tX_t-n\bar t\bar X}{n(n^2-1)/12}$, $\ \hat\beta_0=\bar X-\hat\beta_1\bar t$, gdzie $\bar t=\frac1n\sum t=\frac{n+1}2$.`,
      sym: [[r`$\bar t$`, r`średni indeks czasu (środek próby)`], [r`$\bar X$`, r`średnia obserwacji`], [r`licznik $\hat\beta_1$`, r`„współzmienność” czasu i danych`], [r`mianownik`, r`„zmienność” czasu: $\frac{n(n^2-1)}{12}$`]],
      human: r`<p>Nachylenie = kowariancja (czas, dane) / wariancja czasu — dokładnie jak w zwykłej regresji liniowej.</p>`,
      why: r`<p>Liczenie „ręczne” bez macierzy; przykład Huron używa właśnie tych wzorów.</p>`,
      props: [r`Prosta przechodzi przez $(\bar t,\bar X)$.`, r`Mianownik zależy tylko od $n$ — dla danych nie trzeba go liczyć.`]
    }),
    KEEP('Trend liniowy — wzory jawne'),
    KEEP('Dopasuj trend'),
    KEEP('Przykład: jezioro Huron'),
    KEEP('$n=12$')
  ] },
  /* ===================== 3. FILTRY ===================== */
  { id: 'l3', title: '3. Filtry nieparametryczne i wygładzanie', steps: [
    LN('Kiedy metody nieparametryczne?', 'Wykład 2 · rozdz. 3, s. 4', {
      lec: r`Gdy trend ma nieregularny kształt i trudno go opisać pojedynczą funkcją analityczną, stosuje się wygładzanie nieparametryczne (filtry symetryczne i wygładzanie wykładnicze).`,
      human: r`<p>Zamiast zgadywać wzór — uśredniamy lokalnie. „Nieparametryczny” = brak ustalonego wzoru z kilkoma parametrami.</p>`,
      why: r`<p>Wielomian niskiego stopnia nie uchwyci falującego trendu, a wysokiego — szaleje na końcach. Lokalne uśrednianie dopasowuje się do dowolnego gładkiego kształtu.</p>`
    }),
    LN('Definicja 3.1: liniowy filtr symetryczny', 'Wykład 2 · Definicja 3.1, s. 4', {
      gl: ['Filtr liniowy symetryczny'],
      lec: r`Filtr o promieniu $q$: $\hat m_t=\sum_{j=-q}^qa_jX_{t+j}$, z warunkiem symetrii $a_j=a_{-j}$ i unormowania $\sum_{j=-q}^qa_j=1$.`,
      sym: [[r`$q$`, r`ilu sąsiadów z każdej strony bierzemy`], [r`$a_j$`, r`waga sąsiada odległego o $j$`], [r`$a_j=a_{-j}$`, r`przeszłość i przyszłość traktowane jednakowo — brak przesunięcia w czasie`], [r`$\sum a_j=1$`, r`stała przechodzi bez zmian`]],
      human: r`<p>Każdą wartość zastępujemy <b>średnią ważoną</b> jej $2q+1$ sąsiadów (łącznie z nią).</p>`,
      why: r`<p>Uśrednianie tłumi szum (losowe odchylenia się znoszą) i — przy dobrym oknie — sezon. Symetria gwarantuje, że trend liniowy przechodzi bez zmian (dowód obok) i że wynik nie jest „opóźniony”.</p>`,
      props: [r`Dla $t\le q$ i $t>n-q$ brak wartości (brak sąsiadów) — problem na końcach.`, r`Szum: jeśli $U_t$ biały, to $\mathrm{Var}\sum a_jU_{t+j}=\sigma^2\sum a_j^2$ — dla średniej prostej $\frac{\sigma^2}{2q+1}$.`],
      check: { q: r`Po co warunek $\sum a_j=1$?`, o: ['Żeby stała (poziom) przechodziła bez zmian', 'Żeby filtr był symetryczny', 'Żeby usuwał sezon', 'Bez powodu'], a: 0, why: r`$\sum a_jc=c$.` }
    }),
    LN('Średnia ruchoma prosta, 2×d-MA, filtr Spencera', 'Wykład 2 · s. 4, punkty 1–3', {
      gl: ['Średnia ruchoma prosta', 'Filtr 2×d-MA', 'Filtr Spencera'],
      lec: r`1. <b>Prosta średnia ruchoma</b>: $a_j=\frac1{2q+1}$. 2. <b>Filtr $2\times d$-MA</b> (do usuwania sezonowości, parzyste $d=2k$): $\hat m_t=\frac1d(\frac12X_{t-k}+X_{t-k+1}+\dots+X_{t+k-1}+\frac12X_{t+k})$; dla $d=12$ wagi $\frac1{24}[1,2,\dots,2,1]$. 3. <b>Filtr Spencera</b> (15 pkt, $q=7$): $[a_0..a_7]=\frac1{320}[74,67,46,21,3,-5,-6,-3]$; przepuszcza bez zniekształceń wielomiany stopnia ≤ 3.`,
      sym: [[r`$2\times d$`, r`„średnia dwóch $d$-średnich”`], [r`$\frac12$ na końcach`, r`skrajne punkty to ten sam sezon — dzielą wagę`], [r`„przepuszcza wielomiany ≤ 3”`, r`jeśli $m_t$ jest wielomianem stopnia ≤ 3, to $\sum a_jm_{t+j}=m_t$ dokładnie`]],
      human: r`<p><b>Prosta</b> — zwykła średnia z okna. <b>2×12</b> — średnia z dokładnie jednego roku, wycentrowana. <b>Spencer</b> — sprytne wagi (z ujemnymi na końcach), które nie spłaszczają zakrętów trendu.</p>`,
      why: r`<p>Każdy filtr ma inne zadanie: prosta MA — ogólne wygładzanie; 2×d — usunięcie sezonu o parzystym okresie; Spencer — wygładzenie bez obciążenia przy zakrzywionym trendzie.</p>`,
      props: [r`Spencer: $\sum a_j=\frac{74+2(67+46+21+3-5-6-3)}{320}=\frac{74+246}{320}=1$ ✓.`, r`Spencer z symetrii przepuszcza $t$ i $t^3$; wagi dobrano tak, by $\sum j^2a_j=0$, więc przepuszcza też $t^2$.`, r`Dla nieparzystego $d$ wystarcza prosta MA z $2q+1=d$.`],
      ex: r`<p>$d=4$ (kwartały): $\hat m_t=\frac18X_{t-2}+\frac14X_{t-1}+\frac14X_t+\frac14X_{t+1}+\frac18X_{t+2}$.</p>`,
      check: { q: r`Wagi filtra $2\times4$-MA:`, o: [r`$\frac18[1,2,2,2,1]$`, r`$\frac14[1,1,1,1]$`, r`$\frac15[1,1,1,1,1]$`, r`$\frac1{24}[1,2,\dots,1]$`], a: 0, why: r`$\frac1d$ z $\frac12$ na końcach: $\frac1{4}\cdot\frac12=\frac18$.` }
    }),
    KEEP('Skąd się bierze filtr 2×12?'),
    KEEP('Filtr symetryczny przepuszcza trend liniowy'),
    KEEP('Pobaw się filtrami'),
    LN('3.2 Wygładzanie wykładnicze', 'Wykład 2 · rozdz. 3.2, s. 4', {
      gl: ['Wygładzanie wykładnicze'],
      lec: r`Dla szeregu bez wyraźnego trendu i sezonowości poziom $\hat m_t$ wyznaczamy rekurencyjnie dla $\alpha\in(0,1)$: $\hat m_t=\alpha X_t+(1-\alpha)\hat m_{t-1}$, $t=2,\dots,n$, $\hat m_1=X_1$. Rozpisując: $\hat m_t=\alpha\sum_{j=0}^{t-2}(1-\alpha)^jX_{t-j}+(1-\alpha)^{t-1}X_1$ — wagi wygasają geometrycznie (wykładniczo).`,
      sym: [[r`$\alpha$`, r`parametr wygładzania: waga nowej obserwacji`], [r`$1-\alpha$`, r`waga dotychczasowej oceny`], [r`$\hat m_1=X_1$`, r`warunek początkowy — od czegoś trzeba zacząć`], [r`$(1-\alpha)^j$`, r`waga obserwacji sprzed $j$ kroków maleje geometrycznie`]],
      human: r`<p>Nowa ocena poziomu = trochę nowej obserwacji + reszta starej oceny. Stare obserwacje są stopniowo „zapominane”.</p>`,
      why: r`<p>Filtr <b>jednostronny</b>: używa tylko przeszłości, więc działa do ostatniej obserwacji (filtry symetryczne nie) — nadaje się do bieżącego śledzenia i prognozy poziomu.</p>`,
      props: [r`Wagi sumują się do 1 (dowód obok).`, r`Duże $\alpha$ — szybka reakcja, słabe wygładzenie; małe — gładko, z opóźnieniem.`, r`Przy trendzie wygładzanie systematycznie „nie nadąża” — stąd wymóg „bez wyraźnego trendu”.`],
      ex: r`<p>$\alpha=0.5$, $X=(10,14,12)$: $\hat m_1=10$, $\hat m_2=7+5=12$, $\hat m_3=6+6=12$.</p>`,
      check: { q: r`$\alpha=0.2$, $\hat m_{t-1}=50$, $X_t=60$. $\hat m_t=$?`, o: ['52', '58', '55', '60'], a: 0, why: r`$0.2\cdot60+0.8\cdot50=12+40$.` }
    }),
    KEEP('Rozwinięcie rekurencji'),
    KEEP('Wygładzanie wykładnicze', 'viz'),
    KEEP('Waga $a_6$')
  ] },
  /* ===================== 4. RÓŻNICOWANIE ===================== */
  { id: 'l4', title: '4. Operatory i różnicowanie', steps: [
    LN('Definicja 4.1: operatory B, ∇, ∇ᵏ, ∇_d', 'Wykład 2 · Definicja 4.1, s. 5', {
      gl: ['Różnicowanie k-krotne', 'Różnicowanie sezonowe'],
      lec: r`Alternatywą dla odejmowania estymowanego trendu jest różnicowanie. $BX_t=X_{t-1}$, $B^kX_t=X_{t-k}$; $\nabla X_t=(1-B)X_t=X_t-X_{t-1}$; $\nabla^kX_t=(1-B)^kX_t=\sum_{j=0}^k\binom kj(-1)^jX_{t-j}$; $\nabla_dX_t=(1-B^d)X_t=X_t-X_{t-d}$.`,
      sym: [[r`$B$`, r`„backshift” — przesunięcie o krok wstecz`], [r`$\nabla$`, r`„nabla” — różnica sąsiednich wartości`], [r`$\nabla^k$`, r`różnicowanie powtórzone $k$ razy`], [r`$\binom kj$`, r`symbol Newtona — współczynniki z rozwinięcia $(1-B)^k$`], [r`$\nabla_d$`, r`różnica wartości odległych o okres $d$ (ten sam sezon)`]],
      human: r`<p>Zamiast szacować trend i go odejmować — patrzymy na <b>zmiany</b>. Zmiany prostej są stałe, zmiany paraboli tworzą prostą, itd.</p>`,
      why: r`<p>Różnicowanie nie wymaga zgadywania kształtu trendu ani estymacji, działa też dla trendu stochastycznego (błądzenia), którego nie da się „odjąć”. Cena: tracimy obserwacje na początku i zwiększamy wariancję szumu.</p>`,
      props: [r`$\nabla^2\ne\nabla_2$: $\nabla^2X_t=X_t-2X_{t-1}+X_{t-2}$, $\nabla_2X_t=X_t-X_{t-2}$.`, r`$\nabla_d$ usuwa każdą funkcję okresową o okresie $d$: $s_t-s_{t-d}=0$.`, r`Operatory mnożą się jak wielomiany: $\nabla\nabla_{12}=(1-B)(1-B^{12})=1-B-B^{12}+B^{13}$.`],
      ex: r`<p>$X=(1,4,9,16,25)$ ($t^2$): $\nabla X=(3,5,7,9)$, $\nabla^2X=(2,2,2)$ — stała $2!\cdot1$.</p>`,
      check: { q: r`$\nabla_{12}$ zastosowany do sezonu o okresie 12 daje:`, o: ['0', 'ten sam sezon', 'trend', '12'], a: 0, why: r`$s_t=s_{t-12}$.` }
    }),
    KEEP('Alfabet operatorów'),
    KEEP('Lemat 5.1'),
    KEEP('Tw. 5.2'),
    KEEP('Cena różnicowania'),
    KEEP('Różnicuj!'),
    KEEP('$m_t=3t^2+2t+1$'),
    KEEP('Rozwinięcie $\\nabla^3X_t$')
  ] },
  /* ===================== 5. SEZONOWOŚĆ I CYKL ===================== */
  { id: 'l5', title: '5. Sezonowość, cykl, Fourier, HP', steps: [
    LN('6.1 Sezonowość a cykliczność', 'Wykład 2 · rozdz. 6, Tabela 1, s. 7', {
      lec: r`Choć obie generują oscylacje wokół trendu, różnią się mechanizmem powstania, regularnością i okresem. Tabela: <b>długość okresu</b> — sezon: stała, $d\le$ 1 rok; cykl: zmienna, 2–10+ lat. <b>Amplituda</b> — sezon: bardzo regularna; cykl: zmienna, zależna od fazy koniunktury. <b>Przyczyna</b> — sezon: przyroda, kalendarz; cykl: makroekonomia, PKB. <b>Modelowanie</b> — sezon: zmienne 0-1, Fourier; cykl: filtry pasmowe (Hodrick–Prescott).`,
      human: r`<p>Sezon = rytm kalendarza (przewidywalny co do dnia). Cykl = „fale” gospodarki (wiemy, że będą, nie wiemy dokładnie kiedy i jak duże).</p>`,
      why: r`<p>Inny mechanizm ⇒ inne narzędzia: sezon modelujemy deterministycznie (stały wzorzec), cykl wyodrębniamy filtrem jako „to, co zostaje między trendem a szumem”.</p>`
    }),
    LN('6.2 Sezonowość deterministyczna i zmienne zero-jedynkowe', 'Wykład 2 · rozdz. 6.2–6.2.1, s. 7', {
      gl: ['Zmienne zero-jedynkowe (dummy)'],
      lec: r`Sezonowość deterministyczną opisujemy stałym wzorcem powtarzającym się co $d$ okresów. Definiujemy $d$ zmiennych fikcyjnych $D_{j,t}=1$ gdy okres $t$ odpowiada sezonowi $j$, 0 wpp. Model: $X_t=\beta_0+\beta_1t+\sum_{j=1}^{d-1}\gamma_jD_{j,t}+U_t$; okres $d$ to kategoria referencyjna, $\gamma_j$ mierzy odchylenie sezonu $j$ od referencyjnego.`,
      sym: [[r`$D_{j,t}$`, r`„przełącznik”: włączony tylko w sezonie $j$`], [r`$\gamma_j$`, r`efekt sezonu $j$ względem sezonu $d$`], [r`$d-1$`, r`liczba zmiennych w modelu (jedna pominięta)`], [r`kategoria referencyjna`, r`sezon bez własnej zmiennej — jego poziom zawiera wyraz wolny $\beta_0$`]],
      human: r`<p>Dla każdego sezonu (np. kwartału) osobna „poprawka”. W sezonie referencyjnym poprawka 0, pozostałe mierzymy względem niego.</p>`,
      why: r`<p>Najbardziej elastyczny opis sezonu (dowolny kształt). Szacujemy MNK — kolumny $D_{j,t}$ dopisujemy do macierzy planu $\mathbf T$.</p>`,
      props: [r`Dlaczego $d-1$: $\sum_{j=1}^dD_{j,t}=1$ = kolumna wyrazu wolnego ⇒ współliniowość ⇒ $\mathbf T^T\mathbf T$ osobliwa.`, r`Wartość oczekiwana w sezonie $j$ (bez trendu): $\beta_0+\gamma_j$; w sezonie $d$: $\beta_0$.`],
      ex: r`<p>Kwartały, referencja Q4, $\gamma=(-3,1,5)$: Q1 o 3 niżej niż Q4, Q3 o 5 wyżej.</p>`,
      check: { q: r`Ile zmiennych 0-1 dla danych miesięcznych z sezonem rocznym (z wyrazem wolnym)?`, o: ['11', '12', '13', '1'], a: 0, why: r`$d-1$.` }
    }),
    KEEP('Sezon a cykl'),
    LN('6.2.2 Szereg Fouriera', 'Wykład 2 · rozdz. 6.2.2, s. 7', {
      gl: ['Szereg Fouriera (sezonowość)'],
      lec: r`Gdy okres $d$ jest duży ($d=52$, $d=365$), $d-1$ zmiennych 0-1 drastycznie zmniejsza liczbę stopni swobody. Stosuje się aproksymację harmoniczną: $s_t=\sum_{k=1}^K[\alpha_k\cos(\frac{2\pi kt}d)+\beta_k\sin(\frac{2\pi kt}d)]$, $K\le\lfloor d/2\rfloor$.`,
      sym: [[r`$K$`, r`liczba harmonicznych (fal)`], [r`$k$-ta harmoniczna`, r`fala o $k$ pełnych drganiach na okres $d$`], [r`$\alpha_k,\beta_k$`, r`amplitudy cos i sin — razem dają amplitudę i fazę fali`], [r`$\lfloor d/2\rfloor$`, r`część całkowita z $d/2$`], [r`„stopnie swobody”`, r`$n$ minus liczba parametrów — „ile danych zostaje” na oszacowanie szumu`]],
      human: r`<p>Gładki wzorzec sezonowy przybliżamy sumą kilku fal sinusoidalnych o coraz krótszych okresach.</p>`,
      why: r`<p>Oszczędność parametrów: $2K$ zamiast $d-1$. Przy $d=365$ i $K=4$: 8 zamiast 364.</p>`,
      props: [r`Każdy składnik jest okresowy z okresem $d$ ⇒ suma też.`, r`Przy $K=\lfloor d/2\rfloor$ dopasowanie dokładne (równoważne zmiennym 0-1).`, r`Ostre skoki wymagają dużego $K$.`],
      check: { q: r`Parametrów przy $K=3$:`, o: ['6', '3', '51', '12'], a: 0, why: r`$2K$.` }
    }),
    KEEP('Szereg Fouriera (aproksymacja harmoniczna)'),
    KEEP('Ile harmonicznych?'),
    LN('6.3 Filtr Hodricka–Prescotta', 'Wykład 2 · rozdz. 6.3, s. 8', {
      gl: ['Filtr Hodricka–Prescotta'],
      lec: r`Rozdziela szereg bez sezonowości $Y_t=X_t-s_t$ na gładki trend $m_t$ i cykl $c_t=Y_t-m_t$, minimalizując $\sum_{t=1}^n(Y_t-m_t)^2+\lambda\sum_{t=2}^{n-1}(\nabla^2m_{t+1})^2$. $\lambda\to0$: $m_t\to Y_t$, $c_t\to0$. $\lambda\to\infty$: $\nabla^2m_t\to0$ — czysty trend liniowy OLS. Wytyczne: $\lambda=100$ (roczne), $1600$ (kwartalne), $14400$ (miesięczne).`,
      sym: [[r`$\lambda>0$`, r`kara za krzywiznę trendu`], [r`$\nabla^2m_{t+1}=m_{t+1}-2m_t+m_{t-1}$`, r`dyskretna druga pochodna — „jak bardzo trend się wygina” w chwili $t$`], [r`„trend grawitacyjny”`, r`gładka ścieżka, wokół której oscyluje gospodarka`]],
      human: r`<p>Szukamy linii, która jest jednocześnie blisko danych i mało się wygina. $\lambda$ mówi, co jest ważniejsze.</p>`,
      why: r`<p>Standardowe narzędzie makroekonomii do wyodrębnienia cyklu koniunkturalnego.</p>`,
      props: [r`Rozwiązanie: układ liniowy $(I+\lambda K^TK)m=Y$, $K$ — macierz drugich różnic.`, r`Większa częstotliwość danych ⇒ większe $\lambda$.`],
      check: { q: r`Dane kwartalne — standardowe $\lambda$:`, o: ['1600', '100', '14400', '1'], a: 0, why: r`Wytyczne z wykładu.` }
    }),
    KEEP('Filtr Hodricka–Prescotta'),
    KEEP('Kręć λ'),
    KEEP('$d=365$'),
    KEEP('HP przy')
  ] },
  /* ===================== 6. PRZYKŁADY ===================== */
  { id: 'l6', title: '6. Przykłady: Huron i wino', steps: [
    LN('Przykład 1: jezioro Huron — ustawienie', 'Wykład 2 · rozdz. 7.1, s. 8–9', {
      lec: r`Roczny poziom wody w jeziorze Huron 1875–1972 ($n=98$). Czysty trend spadkowy bez sezonu. Dane: $\bar t=49.5$, $\sum(t-\bar t)^2$ ze wzoru, $\bar X=579.05$, $\sum(t-\bar t)(X_t-\bar X)=-1583.72$. Wynik: $\hat m_t=580.05-0.0202t$. Eliminacja trendu dwiema metodami: reszty OLS oraz różnicowanie, gdzie $\bar Y=\frac{X_{98}-X_1}{97}\approx-0.0210\approx\hat\beta_1$.`,
      human: r`<p>Pełne obliczenia w kroku „Przykład: jezioro Huron” w lekcji 2 tej krainy — tu podsumowanie wniosku: dwie metody, prawie ten sam obraz nachylenia.</p>`,
      why: r`<p>Pokazuje równoważność podejść: średnia przyrostów ≈ nachylenie trendu (bo $\nabla(\beta_0+\beta_1t)=\beta_1$).</p>`,
      pit: r`<p>Na slajdzie $\sum(t-\bar t)^2$ zapisano jako 78408.5; dokładnie wychodzi $\frac{98\cdot9603}{12}=78424.5$. Wynik $\hat\beta_1\approx-0.0202$ się nie zmienia.</p>`
    }),
    LN('Przykład 2: wino — ustawienie', 'Wykład 2 · rozdz. 7.2, s. 9', {
      lec: r`Miesięczna sprzedaż australijskich win czerwonych ($d=12$). Rosnąca średnia i rosnąca amplituda ⇒ $X_t=m_ts_tU_t$. Krok 1: log. Krok 2: filtr 2×12-MA. Krok 3: wskaźniki sezonowe $\tilde s_t=Y_t-\hat m^*_t$, średnie $w_k$, unormowane $\hat s_k=w_k-\frac1{12}\sum w_i$. Krok 4: alternatywnie $W_t=\nabla\nabla_{12}\ln X_t$ — stacjonarne względne tempo zmian.`,
      gl: ['Wskaźniki sezonowe'],
      human: r`<p>Cała procedura Wykładu 2 w jednym przykładzie: transformacja → wygładzenie → sezon → (albo) różnicowanie.</p>`
    }),
    KEEP('Pełna procedura'),
    KEEP('Zrób to sam'),
    KEEP('$\\nabla\\nabla_4X_t=$')
  ] }
]);
