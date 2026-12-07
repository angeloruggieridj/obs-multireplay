// MultiReplay for OBS landing page: EN/IT toggle, the simulated match and its replay decks.
// English lives in the HTML (readable without JS); this file holds the Italian.
(function () {
  "use strict";

  var IT = {
    "nav.why": "Perché",
    "nav.tour": "Tour",
    "nav.specs": "Specifiche",
    "tour.eyebrow": "Un giro del pannello",
    "tour.title": "Ogni tasto ha un compito.",
    "tour.body": "La dock è disposta come un controller di replay: le immagini in alto, la lista al centro, i tasti dove stanno le mani. Punta un numero.",
    "steps.eyebrow": "Come si lavora",
    "steps.title": "Dall’azione al Program in cinque tasti.",
    "steps.1.t": "Registra",
    "steps.1.b": "REC fa partire tutti gli angoli insieme, su una timeline.",
    "steps.2.t": "Marca",
    "steps.2.b": "Dopo che succede, −5s marca i cinque secondi appena visti.",
    "steps.3.t": "Scegli l’angolo",
    "steps.3.b": "Clicca il riquadro con l’inquadratura migliore. Spunta altri angoli per suonarli in fila.",
    "steps.4.t": "Mandalo in onda",
    "steps.4.b": "Riproduci eventi prende il Program con la tua transizione e lo restituisce alla fine.",
    "steps.5.t": "Tienilo",
    "steps.5.b": "Esporta l’evento, o tutti gli highlights, in pochi secondi e senza ricodifica.",
    "spec.eyebrow": "Specifiche",
    "spec.title": "I numeri.",
    "tour.bays.t": "Due baie di replay",
    "tour.bays.b": "A in onda mentre prepari B. Ognuna è un normale input di OBS nelle tue scene.",
    "tour.tiles.t": "Ogni camera, con tally",
    "tour.tiles.b": "Verde è l’angolo che guardi, rosso quello in onda. Clicca un riquadro per sceglierlo.",
    "tour.tool.t": "Live e Monitors",
    "tour.tool.b": "Live riporta il pannello al fronte live; Monitors mette via le immagini per risparmiare GPU.",
    "tour.lists.t": "Venti liste di eventi",
    "tour.lists.b": "Rinominale, cerca fra id, tag e angoli, tieni una scaletta tua.",
    "tour.cell.t": "Una cella per angolo",
    "tour.cell.b": "Suona o no, e a che velocità. Un clic la cambia, nessun dialog.",
    "tour.rec.t": "REC con pre-flight",
    "tour.rec.b": "Spazio libero in minuti di girato, velocità del disco e RAM controllati prima della presa.",
    "tour.ab.t": "Quale baia guidano i tasti",
    "tour.ab.b": "A, B o entrambe, e il tasto che scambia ciò che stanno suonando.",
    "tour.mark.t": "Marca all’indietro",
    "tour.mark.b": "−5s, −10s, −20s, IN e OUT, e il trim al fotogramma di un evento già marcato.",
    "tour.transport.t": "Trasporto",
    "tour.transport.b": "Play, stop, indietro, un fotogramma indietro, uno avanti, e NOW per tornare al fronte live.",
    "tour.play.t": "Riproduci eventi",
    "tour.play.b": "L’unico tasto che prende il Program, attraverso le tue transizioni di OBS.",
    "tour.speed.t": "Velocità",
    "tour.speed.b": "Preset dal 25% a 2×, e uno slider dal 5% che applica mentre si muove.",
    "tour.onair.t": "Cosa è in onda",
    "tour.onair.b": "La banda verde si riempie lungo la clip o l’intera sequenza, con il tempo rimanente. La barra sotto è tutta la registrazione.",
    "spec.angles.k": "Angoli",
    "spec.angles.v": "Fino a 8, su una timeline condivisa",
    "spec.bays.k": "Baie di replay",
    "spec.bays.v": "2 (la B è opzionale), ognuna un input di OBS",
    "spec.latency.k": "Fronte live",
    "spec.latency.v": "Circa 140 ms dietro la diretta (misurato, iGPU Intel, 1080p30)",
    "spec.skew.k": "Sfasamento fra angoli",
    "spec.skew.v": "0 ms: ogni pacchetto porta lo stesso orologio di sistema",
    "spec.speed.k": "Velocità",
    "spec.speed.v": "Dal 5% al 200%, cambiata mentre suona; lo slow motion tiene la tonalità",
    "spec.reverse.k": "Indietro e passo",
    "spec.reverse.v": "In entrambe le direzioni; all’indietro è muto",
    "spec.lists.k": "Liste di eventi",
    "spec.lists.v": "20, rinominabili e ricercabili, con tag e note",
    "spec.export.k": "Export",
    "spec.export.v": "MP4 per evento o highlights in un file, in stream copy; capitoli YouTube",
    "spec.control.k": "Controllo",
    "spec.control.v": "Hotkey di OBS, tastiera della dock, obs-websocket; JLCooper SloMo Mini, Contour ShuttlePRO v2",
    "spec.rec.k": "Registrazione",
    "spec.rec.v": "Branch Output (necessario), un Hybrid MP4 per camera",
    "spec.obs.k": "OBS Studio",
    "spec.obs.v": "Da 32.0 a 33.0.3, compilato e verificato in CI",
    "spec.os.k": "Piattaforme",
    "spec.os.v": "Windows x64, macOS universale, Ubuntu 24.04 e 26.04",
    "spec.lang.k": "Lingue",
    "spec.lang.v": "Inglese, italiano",
    "spec.lic.k": "Licenza",
    "spec.lic.v": "GPL-2.0-or-later, gratis",
    "nav.try": "Provalo",
    "nav.features": "Funzioni",
    "nav.control": "Controllo",
    "nav.download": "Scarica",
    "hero.title": "Rivedila mentre è ancora in diretta.",
    "hero.lead": "Instant replay multicamera in una dock nativa di OBS. Marca il momento, scegli l’angolo, rivedilo un secondo dopo, a qualsiasi velocità, mentre la partita continua a registrare.",
    "hero.how": "Provalo nel browser ›",
    "hero.note": "Una partita simulata nel browser e ripresa da quattro camere. Dopo ogni goal il replay torna indietro di cinque secondi e lo rivede da un altro angolo, a un’altra velocità, mentre le camere restano in diretta.",
    "hero.goal": "Goal",
    "hero.marked": "marcato −5 s",
    "hero.playing": "in replay",
    "hero.live": "camere in diretta",
    "why.eyebrow": "Il problema",
    "why.title": "Un file ancora in scrittura è un secondo indietro.",
    "miss.before": "dietro la diretta, leggendo la registrazione dal disco",
    "miss.after": "dietro la diretta, leggendo i pacchetti",
    "why.body": "Un replay che legge la registrazione vede solo fin dove il muxer l’ha scritta: circa una volta al secondo, e con tempi suoi per ogni camera. L’ultimo istante non c’è ancora, e gli angoli non combaciano del tutto.",
    "sol.eyebrow": "La soluzione",
    "sol.title": "Attingi agli encoder che OBS fa già girare.",
    "sol.body": "MultiReplay prende i pacchetti codificati direttamente dagli encoder della registrazione e tiene in RAM gli ultimi minuti di ogni camera. Nessuna seconda codifica, niente di suo sul disco, e ogni pacchetto porta lo stesso orologio di sistema: una marcatura è lo stesso fotogramma su ogni angolo.",
    "sol.cap1": "Ancorata a tutta larghezza, o flottante",
    "sol.cap2": "Ancorata sotto l’anteprima",
    "sol.cap3": "Ancorata di lato",
    "sol.note": "Un pannello, tre disposizioni: sceglie quella che sta nello spazio che gli dai.",
    "try.eyebrow": "Provalo",
    "try.title": "Tocca a te, in regia.",
    "try.body": "La partita è in diretta. Marca qualcosa, scegli una camera, cambia velocità mentre suona, torna indietro un fotogramma alla volta. I riquadri delle camere seguono la tua review, come nella dock.",
    "cam.wide": "Larga",
    "cam.tight": "Stretta",
    "cam.goal": "Porta",
    "cam.reverse": "Contro",
    "try.mark": "Marca",
    "try.transport": "Trasporto",
    "try.speed": "Velocità",
    "try.cam": "Angolo",
    "try.vel": "Velocità",
    "try.empty": "Nessun evento. Premi −5s dopo che succede qualcosa, oppure IN e OUT attorno.",
    "st.live": "DIRETTA",
    "st.replay": "REPLAY",
    "st.review": "REVIEW",
    "st.paused": "PAUSA",
    "n.in": "IN impostato. Ora premi OUT.",
    "n.noev": "Marca prima un evento, oppure clicca la timeline per rivedere un momento qualsiasi.",
    "n.edge": "Questo è il fronte live: il fotogramma successivo non esiste ancora.",
    "n.start": "Questo è l’inizio della registrazione.",
    "n.ring": "Il browser tiene gli ultimi 60 secondi; il plugin tiene minuti.",
    "n.free": "Review di girato non marcato, fuori onda.",
    "stats.angles": "angoli su una timeline",
    "stats.latency": "dal fronte live",
    "stats.skew": "di sfasamento fra angoli",
    "stats.speed": "di velocità, senza ricodifica",
    "feat.eyebrow": "Funzioni",
    "feat.title": "Fatto per chi siede al replay.",
    "feat.slow.t": "Slow motion che tiene la tonalità.",
    "feat.slow.b": "Cambia la velocità mentre la clip suona, dal 5% al 200%. L’audio viene stirato nel tempo, non ricampionato: una voce a metà velocità suona ancora come una voce.",
    "feat.rev.t": "All’indietro, un fotogramma alla volta.",
    "feat.rev.b": "Riproduzione all’indietro e passo di un fotogramma in entrambe le direzioni, da tenere premuto per trovare quello giusto. La pausa tiene l’immagine; il play riprende da lì.",
    "feat.free.t": "Rivedi ciò che nessuno ha marcato.",
    "feat.free.b": "Lascia la barra dove vuoi e premi play: suona fuori onda. Una seconda pressione di Riproduci eventi manda in Program lo stesso istante.",
    "feat.exp.t": "Export al fotogramma.",
    "feat.exp.b": "Un MP4 per evento, esatto sull’IN, oppure gli highlights in un file solo con il tuo ordine, i tuoi angoli e la musica. Stream copy: nessuna ricodifica. Anche i capitoli di YouTube.",
    "feat.health.t": "Te lo dice prima di fallire.",
    "feat.health.b": "Prima del REC controlla lo spazio in minuti di girato, la velocità del disco e la RAM. Durante la presa nomina in pochi secondi una camera morta. Segnala, e non si toglie mai dall’onda.",
    "feat.bays.t": "Due baie, le tue scene.",
    "feat.bays.b": "Ogni baia è un normale input di OBS: transizioni, mixer audio e uscite funzionano e basta. Tienine una in onda mentre prepari l’altra.",
    "ctl.eyebrow": "Controllo",
    "ctl.title": "Guidalo a mano.",
    "ctl.body": "Ogni comando è una hotkey di OBS, e la dock ha uno strato di tastiera suo: le frecce fanno un fotogramma, su e giù scorrono la lista, Invio riproduce.",
    "ctl.hot": "Una hotkey per ogni comando, registrata in OBS: uno Stream Deck ci arriva senza plugin aggiuntivi.",
    "ctl.hw": "JLCooper SloMo Mini e Contour ShuttlePRO v2: jog, shuttle, velocità da T-bar e tasti, tramite piccoli bridge.",
    "ctl.ws": "Richieste obs-websocket per i tuoi strumenti e controller.",
    "ctl.jog": "Jog",
    "dl.title": "Gratis. Open source. OBS 32 o successivo.",
    "dl.body": "Chiudi OBS, installa, poi attiva Pannelli → MultiReplay. Su una macchina nuova una breve finestra ti chiede le cinque cose che gli servono.",
    "dl.win": "Installer .exe, oppure .zip per OBS portable",
    "dl.mac": ".pkg universale, Apple silicon e Intel",
    "dl.linux": ".deb per Ubuntu 24.04 (26.04 nella pagina della release)",
    "dl.for": "Scarica per",
    "dl.other": "Anche per",
    "dl.go": "Scarica",
    "dl.bo": "Necessario: è lo strato di registrazione. Installalo prima e imposta il suo Interlock su Always ON, oppure lascia che MultiReplay lo scarichi per te al primo avvio.",
    "dl.fine": "Le build non sono firmate. Su macOS, se la dock non compare, togli il flag di quarantena come spiega il README. Ogni release include i checksum SHA-256 e un’attestazione di build, e l’aggiornamento integrato li verifica per te.",
    "foot.license": "GPL-2.0-or-later. Non affiliato a OBS Project.",
    "foot.releases": "Release",
    "foot.hw": "Bridge hardware",
    "foot.issues": "Segnala un problema",
    "foot.suite": "Anche per OBS:"
  };

  var nodes = document.querySelectorAll("[data-i18n]");
  var EN = {};
  nodes.forEach(function (n) { EN[n.getAttribute("data-i18n")] = n.innerHTML; });

  function store(lang) { try { localStorage.setItem("mr-lang", lang); } catch (e) { /* private mode */ } }
  function stored() { try { return localStorage.getItem("mr-lang"); } catch (e) { return null; } }

  var currentLang = "en";
  var langListeners = [];
  function setLang(lang) {
    currentLang = lang;
    var dict = lang === "it" ? IT : EN;
    nodes.forEach(function (n) {
      var v = dict[n.getAttribute("data-i18n")];
      if (v !== undefined && n.innerHTML !== v) n.innerHTML = v;
    });
    document.documentElement.lang = lang;
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
    langListeners.forEach(function (fn) { fn(lang); });
  }
  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () { var l = b.getAttribute("data-lang"); store(l); setLang(l); });
  });

  var initial = stored() || ((navigator.language || "").toLowerCase().indexOf("it") === 0 ? "it" : "en");
  var REDUCE = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  function put(el, text) { if (el && el.textContent !== text) el.textContent = text; }
  function t(key) { var v = (currentLang === "it" ? IT : EN)[key]; return v === undefined ? EN[key] || "" : v; }
  function restartClass(el, cls) { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }
  function pad(n, w) { n = String(n); while (n.length < w) n = "0" + n; return n; }
  function mmss(s) { s = Math.max(0, Math.floor(s)); return pad(Math.floor(s / 60), 2) + ":" + pad(s % 60, 2); }
  function mmsscc(s) { var neg = s < 0; s = Math.abs(s); var cs = Math.floor(s * 100); return (neg ? "−" : "") + pad(Math.floor(cs / 6000), 2) + ":" + pad(Math.floor(cs / 100) % 60, 2) + "." + pad(cs % 100, 2); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function lerp(a, b, u) { return a + (b - a) * u; }
  function smooth(u) { return u * u * (3 - 2 * u); }
  // Calls on(true/false) when el enters/leaves the screen or the tab is hidden/shown.
  function whileVisible(el, threshold, on) {
    var inView = false, active = false;
    function update() { var want = inView && !document.hidden; if (want !== active) { active = want; on(want); } }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (e) { inView = e[0].isIntersecting; update(); }, { threshold: threshold }).observe(el);
    } else { inView = true; update(); }
    document.addEventListener("visibilitychange", update);
  }

  // ---------------------------------------------------------------------------------------
  // The match. Everything on the field is a pure function of the match time t, so a replay is
  // nothing more than drawing an earlier t from another camera, at another pace: the same
  // property that makes one mark the same frame on every angle in the plugin.
  // ---------------------------------------------------------------------------------------
  var CYCLE = 16;          // one attack, one goal, one face-off
  var GOAL = 12.3;         // the ball crosses the line, seconds into a cycle
  var SHOT = 0.35;         // flight time of the shot
  var PASS = 0.45;         // flight time of a pass
  var RESET = 15.2;        // face-off
  var CENTER = { x: 50, y: 28 };
  var NET = { x: 97.6, y: 30.2 };
  // 0 home keeper, 1-4 home skaters, 5 away keeper, 6-9 away skaters. Home attacks right.
  var BASE = [
    [7, 28], [30, 16], [30, 40], [42, 22], [44, 36],
    [93, 28], [62, 18], [60, 38], [72, 24], [74, 34]
  ];
  var NUM = [1, 4, 7, 10, 19, 1, 3, 8, 11, 21];
  var WANDER = BASE.map(function (b, i) { return { w: 0.7 + (i * 0.37) % 0.6, p: i * 1.7, w2: 0.5 + (i * 0.29) % 0.5, p2: i * 2.3 }; });
  var FOCUS = [[0, 50], [2, 52], [4, 58], [5.2, 55], [6.6, 46], [8, 56], [10, 68], [11.8, 74], [13, 72], [15, 52], [16, 50]];
  var HOLDS = [[0.5, 3], [1.8, 4], [3.4, 1], [4.9, 7], [6.3, 6], [7.7, 2], [9.2, 4], [10.7, 3]];

  function focusAt(tc) {
    for (var i = 1; i < FOCUS.length; i++) {
      if (tc <= FOCUS[i][0]) { var a = FOCUS[i - 1], b = FOCUS[i]; return lerp(a[1], b[1], smooth((tc - a[0]) / (b[0] - a[0]))); }
    }
    return 50;
  }
  function skater(i, tc) {
    var f = focusAt(tc), b = BASE[i], w = WANDER[i];
    return {
      x: clamp(b[0] + (f - 50) * 0.9 + 3 * Math.sin(tc * w.w + w.p), 10, 90),
      y: clamp(b[1] + 4 * Math.sin(tc * w.w2 + w.p2), 7, 49)
    };
  }
  function carried(p, tc) {
    var s = skater(p, tc), dir = p < 5 ? 1 : -1;
    return { x: s.x + 1.7 * dir, y: s.y + 0.6 };
  }
  // the ball in the even-cycle frame of reference (home attacking right)
  function ballAt(tc) {
    if (tc < 0.05 || tc >= RESET) return CENTER;
    if (tc >= GOAL) return NET;
    var L = [{ t: 0.05, pos: function () { return CENTER; } }];
    HOLDS.forEach(function (h) { L.push({ t: h[0], pos: function (x) { return carried(h[1], x); } }); });
    L.push({ t: GOAL, pos: function () { return NET; }, flight: SHOT });
    var k = 0;
    while (k + 1 < L.length && L[k + 1].t <= tc) k++;
    var next = L[k + 1], flight = next.flight || PASS, leave = next.t - flight;
    if (tc < leave) return L[k].pos(tc);
    var from = L[k].pos(leave), to = next.pos(next.t), u = (tc - leave) / flight;
    u = 1 - (1 - u) * (1 - u);
    return { x: lerp(from.x, to.x, u), y: lerp(from.y, to.y, u) };
  }

  // Scene at match time t. Odd cycles are the even ones mirrored with the colours swapped, so
  // blue always defends the left goal and the teams take turns scoring.
  function scene(t) {
    var k = Math.floor(t / CYCLE), tc = t - k * CYCLE, odd = (k & 1) === 1;
    var ball = ballAt(tc), ps = [];
    for (var i = 0; i < 10; i++) {
      var p;
      if (i === 0 || i === 5) {
        var keeperX = i === 0 ? 7 : 93;
        // the defending keeper lags the ball; at the shot he dives the wrong way
        var dy = (ball.y - 28) * 0.45;
        if (i === 5 && tc > GOAL - SHOT && tc < RESET) dy = -3.5 * smooth(clamp((tc - (GOAL - SHOT)) / 0.4, 0, 1));
        p = { x: keeperX, y: 28 + clamp(dy, -4, 4) };
      } else p = skater(i, tc);
      ps.push({ x: p.x, y: p.y, home: i < 5, keeper: i === 0 || i === 5, num: NUM[i] });
    }
    var bulge = tc >= GOAL && tc < RESET ? Math.max(0, 1 - (tc - GOAL) / 0.6) : 0;
    if (odd) {
      ps.forEach(function (p) { p.x = 100 - p.x; p.home = !p.home; });
      ball = { x: 100 - ball.x, y: ball.y };
    }
    return { t: t, tc: tc, odd: odd, players: ps, ball: ball, bulge: bulge, side: odd ? -1 : 1 };
  }
  function goalsBefore(t) { return t < GOAL ? 0 : Math.floor((t - GOAL) / CYCLE) + 1; }
  function scoreAt(t) { var n = goalsBefore(t); return { home: Math.ceil(n / 2), away: Math.floor(n / 2) }; }
  function lastGoal(t) { var n = goalsBefore(t); return n ? (n - 1) * CYCLE + GOAL : null; }

  // Cameras: where they look, how close, how tilted, which way up.
  function smoothBall(t) {
    var a = scene(t).ball, b = scene(Math.max(0, t - 0.25)).ball, c = scene(Math.max(0, t - 0.5)).ball;
    return { x: (a.x * 2 + b.x * 2 + c.x) / 5, y: (a.y * 2 + b.y * 2 + c.y) / 5 };
  }
  function camera(i, s) {
    if (i === 0) return { cx: 50 + (s.ball.x - 50) * 0.18, cy: 28, zoom: 1, sq: 0.62, rot: 0 };
    var b = smoothBall(s.t);
    if (i === 1) return { cx: clamp(b.x, 20, 80), cy: clamp(b.y, 13, 43), zoom: 2.2, sq: 0.78, rot: 0 };
    if (i === 2) return { cx: s.side > 0 ? 82 : 18, cy: 28, zoom: 1.9, sq: 0.72, rot: s.side > 0 ? -Math.PI / 2 : Math.PI / 2 };
    return { cx: 50 + (b.x - 50) * 0.6, cy: 28, zoom: 1.45, sq: 0.66, rot: Math.PI };
  }

  var HOME = "#0a84ff", AWAY = "#ff9f0a";
  function roundRect(x0, y0, x1, y1, r) {
    var pts = [], c = [[x1 - r, y0 + r, -Math.PI / 2], [x1 - r, y1 - r, 0], [x0 + r, y1 - r, Math.PI / 2], [x0 + r, y0 + r, Math.PI]];
    c.forEach(function (q) { for (var j = 0; j <= 8; j++) { var a = q[2] + (j / 8) * Math.PI / 2; pts.push([q[0] + r * Math.cos(a), q[1] + r * Math.sin(a)]); } });
    return pts;
  }
  function circle(cx, cy, r, a0, a1, n) {
    var pts = []; for (var j = 0; j <= n; j++) { var a = a0 + (a1 - a0) * j / n; pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
    return pts;
  }
  var RINK = roundRect(1, 1, 99, 55, 9), CC = circle(50, 28, 7.5, 0, Math.PI * 2, 48);
  var CREASE_R = circle(96, 28, 4, Math.PI / 2, Math.PI * 1.5, 16), CREASE_L = circle(4, 28, 4, -Math.PI / 2, Math.PI / 2, 16);

  function fit(cv) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = Math.round(cv.clientWidth * dpr), h = Math.round(cv.clientHeight * dpr);
    if (w && h && (cv.width !== w || cv.height !== h)) { cv.width = w; cv.height = h; }
    return cv.width > 0 && cv.height > 0;
  }

  function draw(cv, t, cam) {
    if (!fit(cv)) return;
    var ctx = cv.getContext("2d"), W = cv.width, H = cv.height;
    var s = scene(Math.max(0, t)), c = camera(cam, s);
    var k = (W / 108) * c.zoom, cos = Math.cos(c.rot), sin = Math.sin(c.rot);
    function P(x, y) {
      var dx = x - c.cx, dy = y - c.cy;
      return [W / 2 + (dx * cos - dy * sin) * k, H / 2 + (dx * sin + dy * cos) * k * c.sq];
    }
    function path(pts, close) {
      ctx.beginPath();
      pts.forEach(function (p, j) { var q = P(p[0], p[1]); if (j) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); });
      if (close) ctx.closePath();
    }
    function line(x0, y0, x1, y1) { path([[x0, y0], [x1, y1]]); ctx.stroke(); }

    // stands, then the ice
    var g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#162434"); g.addColorStop(1, "#090f16");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    path(RINK, true);
    var ice = ctx.createLinearGradient(0, 0, 0, H);
    ice.addColorStop(0, "#d9e6f2"); ice.addColorStop(1, "#b9cde0");
    ctx.fillStyle = ice; ctx.fill();
    ctx.lineWidth = Math.max(1.5, k * 0.6); ctx.strokeStyle = "#f5f8fb"; ctx.stroke();

    ctx.lineWidth = Math.max(1, k * 0.35);
    ctx.strokeStyle = "rgba(10, 132, 255, 0.55)"; line(33, 1, 33, 55); line(67, 1, 67, 55);
    ctx.strokeStyle = "rgba(255, 59, 48, 0.6)"; line(50, 1, 50, 55); line(4, 3.5, 4, 52.5); line(96, 3.5, 96, 52.5);
    ctx.strokeStyle = "rgba(10, 132, 255, 0.55)"; path(CC, true); ctx.stroke();
    ctx.fillStyle = "rgba(90, 170, 255, 0.35)";
    [CREASE_L, CREASE_R].forEach(function (cr) { path(cr, true); ctx.fill(); });

    // nets (the one the ball is in bulges)
    ctx.strokeStyle = "rgba(255, 255, 255, 0.95)"; ctx.lineWidth = Math.max(1, k * 0.3);
    [[96, 1], [4, -1]].forEach(function (n) {
      var b = (n[1] === s.side ? s.bulge : 0) * 0.9, back = n[0] + n[1] * (2.6 + b);
      path([[n[0], 25.2], [back, 25.6], [back, 30.4], [n[0], 30.8]]); ctx.stroke();
    });

    // players, back to front so the near ones overlap the far ones
    var order = s.players.map(function (p) { var q = P(p.x, p.y); return { p: p, q: q }; }).sort(function (a, b) { return a.q[1] - b.q[1]; });
    var r = k * 1.7;
    order.forEach(function (o) {
      var p = o.p, q = o.q, rr = p.keeper ? r * 1.12 : r;
      ctx.fillStyle = "rgba(0, 20, 40, 0.22)";
      ctx.beginPath(); ctx.ellipse(q[0] + rr * 0.25, q[1] + rr * 0.35 * c.sq, rr, rr * c.sq, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = p.home ? HOME : AWAY;
      ctx.beginPath(); ctx.ellipse(q[0], q[1], rr, rr * c.sq, 0, 0, Math.PI * 2); ctx.fill();
      ctx.lineWidth = Math.max(1, k * 0.25); ctx.strokeStyle = p.keeper ? "#1d1d1f" : "#ffffff"; ctx.stroke();
      if (rr > 7) {
        ctx.fillStyle = p.home ? "#fff" : "#1d1d1f";
        ctx.font = "700 " + Math.round(rr * 1.05) + "px ui-monospace, Menlo, Consolas, monospace";
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(String(p.num), q[0], q[1] + rr * 0.05);
      }
    });

    // the ball
    var bq = P(s.ball.x, s.ball.y), br = Math.max(2, k * 0.75);
    ctx.fillStyle = "rgba(0, 20, 40, 0.35)";
    ctx.beginPath(); ctx.ellipse(bq[0] + br * 0.3, bq[1] + br * 0.4 * c.sq, br, br * c.sq, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#111214";
    ctx.beginPath(); ctx.ellipse(bq[0], bq[1], br, br * c.sq, 0, 0, Math.PI * 2); ctx.fill();

    // broadcast vignette
    var v = ctx.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, W * 0.75);
    v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(0,0,0,0.38)");
    ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  }

  // One shared match clock: both decks film the same game. It starts a few seconds in, so the
  // first goal comes soon.
  var T0 = performance.now() - 3000;
  function liveNow() { return (performance.now() - T0) / 1000; }
  var RING = 60;            // seconds the browser keeps
  var FRAME = 1 / 30;

  // ---------------------------------------------------------------------------------------
  // A deck: the bay, four tiles, the on-air band and the timeline. Holds the replay state.
  // ---------------------------------------------------------------------------------------
  function Deck(root, opts) {
    var d = this;
    d.root = root; d.opts = opts || {};
    d.bay = root.querySelector("[data-bay]");
    d.tileCv = Array.prototype.slice.call(root.querySelectorAll("[data-tile]"));
    d.tileEl = d.tileCv.map(function (cv) { return cv.parentNode; });
    d.bayCam = root.querySelector("[data-bay-cam]");
    d.stateEl = root.querySelector("[data-state]");
    d.scoreEl = { home: root.querySelector('[data-score="home"]'), away: root.querySelector('[data-score="away"]') };
    d.clockEl = root.querySelector("[data-match-clock]");
    d.onair = root.querySelector("[data-onair]");
    d.onairFill = root.querySelector("[data-onair-fill]");
    d.onairText = root.querySelector("[data-onair-text]");
    d.seek = root.querySelector("[data-seek]");
    d.seekHead = root.querySelector("[data-seek-head]");
    d.mode = "live";           // live | play | hold
    d.ph = 0; d.dir = 1; d.speed = 0.5; d.angle = 0;
    d.clip = null; d.free = false; d.events = []; d.sel = null; d.nextId = 1;
    d.lastScore = { home: -1, away: -1 };
    d.marks = []; d.marksKey = "";
  }
  Deck.prototype.ref = function (L) { return this.mode === "live" ? L : this.ph; };
  Deck.prototype.goLive = function () { this.mode = "live"; this.clip = null; this.free = false; this.dir = 1; };
  Deck.prototype.playClip = function (ev, dir) {
    this.clip = ev; this.free = false; this.angle = ev.angle; this.dir = dir;
    if (ev.speed) this.speed = ev.speed;
    this.ph = dir > 0 ? ev.in : ev.out; this.mode = "play";
  };
  Deck.prototype.addEvent = function (inT, outT, L) {
    inT = Math.max(inT, L - RING, 0);
    var ev = { id: this.nextId++, in: inT, out: Math.max(outT, inT + 0.2), angle: this.angle, speed: this.speed };
    this.events.push(ev); this.sel = ev;
    return ev;
  };
  Deck.prototype.step = function (dt, L) {
    if (this.mode !== "play") return;
    this.ph += dt * this.speed * this.dir;
    var c = this.clip;
    if (c) {
      if (this.dir > 0 && this.ph >= c.out) { this.ph = c.out; this.mode = "hold"; if (this.onEnd) this.onEnd(); }
      else if (this.dir < 0 && this.ph <= c.in) { this.ph = c.in; this.mode = "hold"; if (this.onEnd) this.onEnd(); }
    } else if (this.ph >= L - 0.05) { this.goLive(); }
    else if (this.ph <= Math.max(0, L - RING)) { this.ph = Math.max(0, L - RING); this.mode = "hold"; }
  };
  Deck.prototype.render = function (L) {
    var d = this, live = d.mode === "live", tt = live ? L : d.ph;
    draw(d.bay, tt, d.angle);
    var tilesT = d.opts.tilesFollow && !live ? tt : L;
    d.tileCv.forEach(function (cv, i) { draw(cv, tilesT, i); });
    d.tileEl.forEach(function (el, i) {
      el.classList.toggle("is-watch", live && i === d.angle);
      el.classList.toggle("is-air", !live && i === d.angle);
    });
    put(d.bayCam, "C" + (d.angle + 1));
    var st = live ? "live" : d.clip ? (d.mode === "hold" ? "paused" : "replay") : (d.mode === "hold" ? "paused" : "review");
    put(d.stateEl, t("st." + st) + (live || st === "paused" ? "" : " " + (d.dir < 0 ? "◀ " : "") + Math.round(d.speed * 100) + "%"));
    d.stateEl.className = "state" + (live ? "" : st === "review" ? " is-review" : " is-replay") + (st === "paused" ? " is-paused" : "");
    var sc = scoreAt(tt);
    ["home", "away"].forEach(function (k) {
      if (sc[k] !== d.lastScore[k]) {
        var grew = d.lastScore[k] >= 0 && sc[k] > d.lastScore[k];
        put(d.scoreEl[k], String(sc[k])); d.lastScore[k] = sc[k];
        if (grew) restartClass(d.scoreEl[k], "is-pop");
      }
    });
    put(d.clockEl, mmss(tt + 11 * 60));
    // on-air band: what plays, how far into it, how long is left (wall time)
    if (d.clip) {
      var c = d.clip, len = c.out - c.in, pos = clamp((d.ph - c.in) / len, 0, 1);
      var left = (d.dir > 0 ? c.out - d.ph : d.ph - c.in) / d.speed;
      d.onair.classList.remove("is-idle");
      d.onairFill.style.width = (pos * 100).toFixed(2) + "%";
      put(d.onairText, pad(c.id, 4) + " · C" + (d.angle + 1) + " · " + (d.dir < 0 ? "◀ " : "") + Math.round(d.speed * 100) + "%   −" + mmsscc(left));
    } else {
      d.onair.classList.add("is-idle");
      put(d.onairText, live ? t("st.live") + " · C" + (d.angle + 1) : t("st.review") + " · C" + (d.angle + 1) + " · " + mmsscc(tt + 11 * 60));
    }
    // timeline over what the browser keeps
    var t0 = Math.max(0, L - RING), span = Math.max(1, L - t0);
    d.seekHead.style.left = (clamp((tt - t0) / span, 0, 1) * 100).toFixed(2) + "%";
    var key = d.events.map(function (e) { return e.id + (e === d.sel ? "s" : ""); }).join(",") + "|" + Math.floor(L * 4);
    if (key !== d.marksKey) {
      d.marksKey = key;
      d.marks.forEach(function (m) { m.remove(); }); d.marks = [];
      d.events.forEach(function (e) {
        if (e.out < t0) return;
        var m = document.createElement("i");
        m.className = "mk-span" + (e === d.sel ? " is-sel" : "");
        var a = clamp((e.in - t0) / span, 0, 1), b = clamp((e.out - t0) / span, 0, 1);
        m.style.left = (a * 100) + "%"; m.style.width = Math.max(0.6, (b - a) * 100) + "%";
        d.seek.appendChild(m); d.marks.push(m);
      });
    }
    if (d.seek.hasAttribute("aria-valuenow")) d.seek.setAttribute("aria-valuenow", String(Math.round(tt - t0)));
  };
  Deck.prototype.run = function (perFrame) {
    var d = this, running = false, last = 0;
    function frame(now) {
      if (!running) return;
      var dt = Math.min(0.1, (now - last) / 1000); last = now;
      var L = liveNow();
      if (perFrame) perFrame(L, dt);
      d.step(dt, L); d.render(L);
      requestAnimationFrame(frame);
    }
    whileVisible(d.root, 0.05, function (on) {
      running = on;
      if (on) { last = performance.now(); requestAnimationFrame(frame); }
    });
  };

  initHero();
  initTour();
  initMiss();
  initPlay();
  initHub();
  initDownload();
  if (initial === "it") setLang("it");

  // Hero: after every goal, mark five seconds back and replay it on the next angle and speed,
  // while the four tiles stay live.
  function initHero() {
    var root = document.getElementById("hero-deck");
    if (!root) return;
    var d = new Deck(root, { tilesFollow: false });
    var PLAN = [{ a: 1, s: 0.5 }, { a: 2, s: 0.75 }, { a: 3, s: 0.5 }];
    if (REDUCE) {
      // one still: the second goal, mid-replay on the goal camera
      var g = CYCLE + GOAL, L = g + 6;
      d.clip = { id: 2, in: g - 5, out: g + 1.4, angle: 2, speed: 0.75 };
      d.angle = 2; d.speed = 0.75; d.ph = g - 0.4; d.mode = "play";
      var still = function () { d.render(L); };
      still(); window.addEventListener("resize", still);
      return;
    }
    var handled = -1, holdUntil = 0;
    d.onEnd = function () { holdUntil = performance.now() + 900; };
    d.run(function (L) {
      var g = lastGoal(L);
      if (g !== null) {
        var n = Math.round((g - GOAL) / CYCLE), phase = L - g;
        if (n !== handled && phase >= 1.6 && phase < 8) {
          handled = n;
          var p = PLAN[n % PLAN.length];
          d.angle = p.a; d.speed = p.s;
          var ev = d.addEvent(g - 5, g + 1.4, L);
          d.pending = ev;
        }
        if (d.pending && phase >= 2.2) { d.playClip(d.pending, 1); d.pending = null; }
      }
      if (d.mode === "hold" && holdUntil && performance.now() > holdUntil) { holdUntil = 0; d.angle = 0; d.goLive(); }
    });
  }

  // Tour: a number on the panel and its card light up together.
  function initTour() {
    var map = document.getElementById("tour-map");
    if (!map) return;
    var items = map.querySelectorAll("[data-hot]");
    function light(n) { items.forEach(function (e) { e.classList.toggle("is-on", e.getAttribute("data-hot") === n); }); }
    items.forEach(function (e) {
      var n = e.getAttribute("data-hot");
      e.addEventListener("mouseenter", function () { light(n); });
      e.addEventListener("focus", function () { light(n); });
      e.addEventListener("click", function () {
        light(n);
        if (!e.classList.contains("hot")) return;
        var card = map.querySelector('li[data-hot="' + n + '"]');
        if (card && window.matchMedia("(max-width: 860px)").matches) card.scrollIntoView({ block: "nearest", behavior: REDUCE ? "auto" : "smooth" });
      });
    });
    map.addEventListener("mouseleave", function () { light(null); });
  }

  // Try it: the same deck, driven by the visitor.
  function initPlay() {
    var root = document.getElementById("play-deck");
    if (!root) return;
    var d = new Deck(root, { tilesFollow: true });
    var notice = root.querySelector("[data-notice]");
    var rows = root.querySelector("[data-events]");
    var empty = root.querySelector("[data-ev-empty]");
    var inBtn = root.querySelector('[data-act="in"]');
    var playBtn = root.querySelector('[data-act="play"]');
    var markIn = null, noticeTimer = null, rowsKey = "";

    function say(key) {
      put(notice, key ? t(key) : "");
      clearTimeout(noticeTimer);
      if (key) noticeTimer = setTimeout(function () { put(notice, ""); }, 3200);
    }
    function renderRows(L) {
      var key = d.events.map(function (e) { return e.id + ":" + e.angle + ":" + e.speed + (e === d.sel ? "s" : "") + (d.clip === e && d.mode !== "live" ? "a" : "") + (e.out < L - RING ? "x" : ""); }).join(",");
      if (key === rowsKey) return;
      rowsKey = key;
      rows.textContent = "";
      d.events.slice(-6).forEach(function (e) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "ev-row" + (e === d.sel ? " is-sel" : "") + (d.clip === e && d.mode !== "live" ? " is-air" : "");
        if (e.out < L - RING) b.style.opacity = ".45";
        [pad(e.id, 4), mmsscc(e.in + 11 * 60), mmsscc(e.out + 11 * 60), "C" + (e.angle + 1), Math.round(e.speed * 100) + "%"].forEach(function (txt) {
          var s = document.createElement("span"); s.textContent = txt; b.appendChild(s);
        });
        b.addEventListener("click", function () {
          var now = liveNow();
          if (e.out < now - RING) { say("n.ring"); return; }
          // selecting a row cues the event: the IN frame, on its angle, held
          d.sel = e; d.clip = e; d.free = false; d.angle = e.angle; d.speed = e.speed; d.ph = e.in; d.dir = 1; d.mode = "hold";
          syncSpeed();
        });
        rows.appendChild(b);
      });
      empty.hidden = d.events.length > 0;
    }
    function syncSpeed() {
      root.querySelectorAll("[data-speed]").forEach(function (b) {
        b.setAttribute("aria-pressed", String(Math.abs(parseFloat(b.getAttribute("data-speed")) - d.speed) < 0.001));
      });
    }
    function mark(back) {
      var L = liveNow(), r = d.ref(L);
      d.addEvent(r - back, r, L); markIn = null; inBtn.classList.remove("is-armed");
    }

    var ACT = {
      in: function () { markIn = d.ref(liveNow()); inBtn.classList.add("is-armed"); say("n.in"); },
      out: function () {
        var L = liveNow(), r = d.ref(L);
        if (markIn !== null && r > markIn + 0.2) { d.addEvent(markIn, r, L); markIn = null; inBtn.classList.remove("is-armed"); say(""); }
        else mark(5);
      },
      back5: function () { mark(5); },
      back10: function () { mark(10); },
      play: function () {
        if (d.mode === "play") { d.mode = "hold"; return; }
        if (d.mode === "hold") {
          var c = d.clip;
          if (c && ((d.dir > 0 && d.ph >= c.out - 1e-6) || (d.dir < 0 && d.ph <= c.in + 1e-6))) { d.playClip(c, 1); return; }
          d.dir = 1; d.mode = "play"; return;
        }
        if (d.sel) {
          if (d.sel.out < liveNow() - RING) { say("n.ring"); return; }
          d.playClip(d.sel, 1); return;
        }
        say("n.noev");
      },
      rev: function () {
        if (d.sel && !(d.mode !== "live" && !d.clip)) {
          if (d.sel.out < liveNow() - RING) { say("n.ring"); return; }
          d.playClip(d.sel, -1); d.speed = d.sel.speed; return;
        }
        if (d.mode !== "live") { d.dir = -1; d.mode = "play"; return; }
        say("n.noev");
      },
      stepback: function () {
        var L = liveNow(), r = d.ref(L), floor = Math.max(0, L - RING);
        if (r - FRAME < floor) { say("n.start"); return; }
        d.ph = r - FRAME; d.mode = "hold"; if (!d.clip) d.free = true;
      },
      stepfwd: function () {
        var L = liveNow();
        if (d.mode === "live" || d.ph + FRAME > L - 0.02) { say("n.edge"); return; }
        d.ph += FRAME; d.mode = "hold";
      },
      now: function () { d.goLive(); markIn = null; inBtn.classList.remove("is-armed"); say(""); }
    };
    root.querySelectorAll("[data-act]").forEach(function (b) {
      b.addEventListener("click", function () { ACT[b.getAttribute("data-act")](); });
    });
    root.querySelectorAll("[data-speed]").forEach(function (b) {
      b.addEventListener("click", function () { d.speed = parseFloat(b.getAttribute("data-speed")); syncSpeed(); });
    });
    root.querySelectorAll("[data-angle]").forEach(function (b) {
      // a tile picks the angle: same moment, another lens
      b.addEventListener("click", function () { d.angle = parseInt(b.getAttribute("data-angle"), 10); });
    });
    function seekTo(clientX) {
      var r = d.seek.getBoundingClientRect(), L = liveNow(), t0 = Math.max(0, L - RING);
      var tt = t0 + clamp((clientX - r.left) / r.width, 0, 1) * (L - t0);
      if (tt >= L - 0.1) { ACT.now(); return; }
      // review footage nobody marked: plays off air from there
      d.clip = null; d.free = true; d.ph = tt; d.dir = 1; d.mode = "play"; say("n.free");
    }
    d.seek.addEventListener("click", function (e) { seekTo(e.clientX); });
    root.addEventListener("keydown", function (e) {
      if (e.target.closest && e.target.closest("button") && (e.key === "Enter" || e.key === " ")) return;
      var k = e.key;
      if (k === "ArrowLeft") { ACT.stepback(); e.preventDefault(); }
      else if (k === "ArrowRight") { ACT.stepfwd(); e.preventDefault(); }
      else if (k === "Enter") { ACT.play(); e.preventDefault(); }
    });

    d.run(function (L) {
      renderRows(L);
      put(playBtn, d.mode === "play" ? "⏸︎" : "▶");
    });
    langListeners.push(function () { rowsKey = ""; });
    syncSpeed();
  }

  // One second behind: a pinned giant number scrubbed by scroll, 1000 ms → 138 ms.
  function initMiss() {
    var miss = document.querySelector(".miss");
    if (!miss) return;
    var digits = miss.querySelector("[data-miss]");
    if (REDUCE) { miss.classList.add("is-static", "is-skipped"); put(digits, "138 ms"); return; }
    var done = false, queued = false;
    function onScroll() {
      queued = false;
      var r = miss.getBoundingClientRect(), span = r.height - window.innerHeight;
      var p = span > 0 ? clamp(-r.top / span, 0, 1) : 1;
      var now = p >= 0.45;
      put(digits, now ? "138 ms" : "1000 ms");
      if (now !== done) { done = now; miss.classList.toggle("is-skipped", now); if (now) restartClass(miss, "is-shake"); }
    }
    window.addEventListener("scroll", function () { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true });
    onScroll();
  }

  // Drive it by hand: a turn of the jog, and the bay, the multiview and the timeline follow.
  function initHub() {
    var hub = document.getElementById("hub");
    if (!hub) return;
    var jog = hub.querySelector(".jog");
    var fill = hub.querySelector("[data-h-fill]"), speedEl = hub.querySelector("[data-h-speed]");
    var tiles = hub.querySelectorAll("[data-h-tiles] i"), head = hub.querySelector("[data-h-head]");
    var svg = hub.querySelector(".wires"), targets = hub.querySelectorAll(".node > :last-child");
    var SPEEDS = ["25%", "50%", "75%", "100%"], n = 1, rot = 0, timer = null;
    function tally(i) { tiles.forEach(function (e, j) { e.classList.toggle("is-air", j === i); }); }
    tally(1);
    // the wires are drawn in real pixels, so the pulse's dash is not stretched by the viewBox
    function layoutWires() {
      var box = svg.getBoundingClientRect();
      if (!box.width || !box.height) return;
      var w = Math.round(box.width), h = Math.round(box.height);
      svg.setAttribute("viewBox", "0 0 " + w + " " + h);
      var ds = Array.prototype.map.call(targets, function (el) {
        var r = el.getBoundingClientRect(), y0 = h / 2, y = Math.round(r.top + r.height / 2 - box.top);
        return "M0," + y0 + " C" + w / 2 + "," + y0 + " " + w / 2 + "," + y + " " + w + "," + y;
      });
      ["wire-base", "wire-pulse"].forEach(function (cls) {
        svg.querySelectorAll("." + cls + " path").forEach(function (p, i) { if (ds[i]) p.setAttribute("d", ds[i]); });
      });
    }
    layoutWires();
    if ("ResizeObserver" in window) new ResizeObserver(layoutWires).observe(hub); else window.addEventListener("resize", layoutWires);
    window.addEventListener("load", layoutWires);
    if (REDUCE) return;
    function fire() {
      n = (n + 1) % SPEEDS.length;
      rot += 48; jog.style.setProperty("--rot", rot + "deg");
      restartClass(hub, "fire");
      setTimeout(function () {
        put(speedEl, SPEEDS[n]);
        fill.style.width = (20 + n * 22) + "%";
        head.style.left = (18 + n * 22) + "%";
        tally(n % 4);
      }, 620);
    }
    whileVisible(hub, 0.4, function (on) {
      clearInterval(timer);
      if (on) { setTimeout(fire, 600); timer = setInterval(fire, 2800); }
    });
  }

  // Download: every download button names the visitor's system and, once GitHub answers,
  // points straight at that system's file in the latest release (the release page otherwise).
  function initDownload() {
    var get = document.getElementById("get");
    var buttons = document.querySelectorAll("[data-dl]");
    if (!buttons.length) return;
    var NAMES = { win: "Windows", mac: "macOS", linux: "Linux" };
    var ASSET = { win: /-windows-x64-setup\.exe$/, mac: /-macos-universal\.pkg$/, linux: /-ubuntu-24\.04\.deb$/ };
    var RELEASES = buttons[0].getAttribute("href");
    var urls = {}, version = "";
    var pkg = get && get.querySelector("[data-dl-pkg]");
    var others = get && get.querySelector("[data-dl-others]");
    var ua = (navigator.userAgent || "").toLowerCase();
    var plat = ((navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || "").toLowerCase();
    var os = /mac|iphone|ipad/.test(plat + ua) ? "mac" : (/linux/.test(plat + ua) && !/android/.test(ua)) ? "linux" : "win";

    function render() {
      buttons.forEach(function (b) {
        put(b.querySelector("[data-dl-label]"), t("dl.for") + " " + NAMES[os]);
        b.setAttribute("href", urls[os] || RELEASES);
      });
      if (pkg) put(pkg, t("dl." + os) + (version ? " · " + version : ""));
      if (!others) return;
      others.textContent = "";
      var pre = document.createElement("span");
      pre.textContent = t("dl.other"); pre.className = "get-also";
      others.appendChild(pre);
      Object.keys(NAMES).forEach(function (k) {
        if (k === os) return;
        var a = document.createElement("a");
        a.href = urls[k] || RELEASES; a.textContent = NAMES[k];
        a.addEventListener("click", function (e) { e.preventDefault(); os = k; render(); });
        others.appendChild(a);
      });
    }
    langListeners.push(render);
    render();

    if (!window.fetch) return;
    fetch("https://api.github.com/repos/angeloruggieridj/obs-multireplay/releases/latest", { headers: { Accept: "application/vnd.github+json" } })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (rel) {
        if (!rel || !rel.assets) return;
        version = rel.tag_name || "";
        rel.assets.forEach(function (as) {
          Object.keys(ASSET).forEach(function (k) { if (!urls[k] && ASSET[k].test(as.name)) urls[k] = as.browser_download_url; });
        });
        render();
      })
      .catch(function () { /* offline or rate-limited: the release page still works */ });
  }
})();
