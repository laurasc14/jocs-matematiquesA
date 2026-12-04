/* NIVELL 4 · Les dades del joc — Temporada 2: funcions i les seves característiques */
(function (U) {
  var fmt = U.fmt, P = U.poly;
  var nz = function (r, lo, hi) { var v = 0; while (v === 0) v = r.int(lo, hi); return v; };

  // ================== Eines comunes de la Temporada 2 (també les fan servir els nivells 5 i 6) ==================
  var G = CGS.G = {};
  var clipN = 0;
  // Gràfica de funció en SVG. o: x0, x1, y0, y1 (finestra) · sx, sy (quadrícula) · lx, ly (cada quant s'etiqueta)
  //   xl, yl (noms dels eixos) · lines: [{ pts: [[x, y]…], cls }] · fns: [{ f, a, b, cls }] · dots: [{ x, y, open, cls }] · extra: SVG en coordenades de la gràfica (funció X, Y)
  G.plot = function (o) {
    var W = o.W || 380, H = o.H || 260, L = 42, R = 14, T = 16, B = o.xrot ? 46 : 30;
    var X = function (x) { return L + (x - o.x0) * (W - L - R) / (o.x1 - o.x0); };
    var Y = function (y) { return H - B - (y - o.y0) * (H - B - T) / (o.y1 - o.y0); };
    var sx = o.sx || 1, sy = o.sy || 1, lx = o.lx || sx, ly = o.ly || sy, id = 'c4p' + (++clipN);
    var n6 = function (v) { return Math.round(v * 1e6) / 1e6; };
    var ax = o.y0 <= 0 && o.y1 >= 0 ? 0 : o.y0, ay = o.x0 <= 0 && o.x1 >= 0 ? 0 : o.x0;
    var s = '<svg class="fig fn" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + (o.aria || 'Gràfica') + '"><defs><clipPath id="' + id + '"><rect x="' + L + '" y="' + T + '" width="' + (W - L - R) + '" height="' + (H - T - B) + '"/></clipPath></defs>';
    for (var x = Math.ceil(o.x0 / sx - 1e-9) * sx; x <= o.x1 + 1e-9; x += sx) {
      x = n6(x);
      s += '<line x1="' + X(x) + '" y1="' + Y(o.y0) + '" x2="' + X(x) + '" y2="' + Y(o.y1) + '" class="gl"/>';
      if (Math.abs(x / lx - Math.round(x / lx)) < 1e-6 && (x !== ay || ax !== 0 || o.y0 === 0)) s += o.xrot ? '<text x="' + X(x) + '" y="' + (Y(ax) + 12) + '" class="tick sm" style="text-anchor:end" transform="rotate(-45 ' + X(x) + ' ' + (Y(ax) + 12) + ')">' + (o.xfmt ? o.xfmt(x) : fmt(x)) + '</text>'
                   : '<text x="' + X(x) + '" y="' + (Y(ax) + 15) + '" class="tick sm">' + (o.xfmt ? o.xfmt(x) : fmt(x)) + '</text>';
    }
    for (var y = Math.ceil(o.y0 / sy - 1e-9) * sy; y <= o.y1 + 1e-9; y += sy) {
      y = n6(y);
      s += '<line x1="' + X(o.x0) + '" y1="' + Y(y) + '" x2="' + X(o.x1) + '" y2="' + Y(y) + '" class="gl"/>';
      if (Math.abs(y / ly - Math.round(y / ly)) < 1e-6 && (y !== ax || ay !== 0)) s += '<text x="' + (X(ay) - 6) + '" y="' + (Y(y) + 4) + '" class="tick sm" text-anchor="end" style="text-anchor:end">' + fmt(y) + '</text>';
    }
    s += '<line x1="' + X(o.x0) + '" y1="' + Y(ax) + '" x2="' + X(o.x1) + '" y2="' + Y(ax) + '" class="axis"/><line x1="' + X(ay) + '" y1="' + Y(o.y0) + '" x2="' + X(ay) + '" y2="' + Y(o.y1) + '" class="axis"/>';
    if (o.xl) s += '<text x="' + (W - R) + '" y="' + (H - 4) + '" class="lbl" text-anchor="end">' + o.xl + '</text>';
    if (o.yl) s += '<text x="' + 4 + '" y="' + 11 + '" class="lbl">' + o.yl + '</text>';
    s += '<g clip-path="url(#' + id + ')">';
    (o.fns || []).forEach(function (F) {
      var a = F.a !== undefined ? F.a : o.x0, b = F.b !== undefined ? F.b : o.x1, pts = [];
      for (var i = 0; i <= 160; i++) { var t = a + (b - a) * i / 160, v = F.f(t); if (isFinite(v)) pts.push(X(t).toFixed(1) + ',' + Y(Math.max(o.y0 - 50, Math.min(o.y1 + 50, v))).toFixed(1)); }
      s += '<polyline points="' + pts.join(' ') + '" class="' + (F.cls || 'cvA') + '"/>';
    });
    (o.lines || []).forEach(function (l) { s += '<polyline points="' + l.pts.map(function (p) { return X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1); }).join(' ') + '" class="' + (l.cls || 'cvA') + '"/>'; });
    if (o.extra) s += o.extra(X, Y);
    s += '</g>';
    (o.dots || []).forEach(function (d) { s += '<circle cx="' + X(d.x) + '" cy="' + Y(d.y) + '" r="5" class="' + (d.open ? 'dopen' : 'dfill') + (d.cls ? ' ' + d.cls : '') + '"/>'; });
    return s + '</svg>';
  };
  // Gràfica d'una funció a trossos (vèrtexs) amb els extrems ple/buit
  G.pwPlot = function (V, o) {
    o = o || {};
    var xs = V.map(function (p) { return p[0]; }), ys = V.map(function (p) { return p[1]; });
    var y0 = Math.min(0, Math.min.apply(null, ys)) - 1, y1 = Math.max(0, Math.max.apply(null, ys)) + 1;
    var x0 = Math.min(0, xs[0]) - 1, x1 = Math.max(0, xs[xs.length - 1]) + 1;
    return G.plot({ x0: o.x0 !== undefined ? o.x0 : x0, x1: o.x1 !== undefined ? o.x1 : x1, y0: o.y0 !== undefined ? o.y0 : y0, y1: o.y1 !== undefined ? o.y1 : y1, sx: o.sx, sy: o.sy, lx: o.lx, ly: o.ly, xl: o.xl, yl: o.yl,
      lines: [{ pts: V }].concat(o.lines || []), dots: [{ x: xs[0], y: ys[0], open: o.openL }, { x: xs[xs.length - 1], y: ys[ys.length - 1], open: o.openR }].concat(o.dots || []), extra: o.extra });
  };
  // Interval amb claudàtors o parèntesis (camps)
  G.iv = function (lo, hi, lc, rc) {
    return [{ sel: ['[', '('], ans: lc ? '[' : '(' }, { ans: lo, w: 4, inf: !isFinite(lo) }, ', ', { ans: hi, w: 4, inf: !isFinite(hi) }, { sel: [']', ')'], ans: rc ? ']' : ')' }];
  };
  G.ivT = function (lo, hi, lc, rc) { return (lc ? '[' : '(') + fmt(lo) + ', ' + fmt(hi) + (rc ? ']' : ')'); };
  // Interval obert (els de creixement): només els nombres
  G.ivo = function (a, b) { return ['(', { ans: a, w: 3 }, ', ', { ans: b, w: 3 }, ')']; };
  // Punt (x, y)
  G.pt = function (x, y) { return ['(', { ans: x, w: 3 }, ', ', { ans: y, w: 3 }, ')']; };
  G.ptT = function (x, y) { return '(' + fmt(x) + ', ' + fmt(y) + ')'; };
  // Pregunta d'opcions barrejades: torna { choices, ans }
  G.opts = function (r, good, bad) { var o = r.shuffle([good].concat(bad)); return { choices: o, ans: o.indexOf(good) }; };
  G.ch = function (r, q, good, bad, hint, show) { var o = G.opts(r, good, bad); return { q: q, choices: o.choices, ans: o.ans, hint: hint, show: show }; };
  G.tbl = function (hx, xs, hy, ys) {
    return '<div class="tblscroll"><table class="tbl t2t"><tr><th>' + hx + '</th>' + xs.map(function (v) { return '<td>' + fmt(v) + '</td>'; }).join('') + '</tr><tr><th>' + hy + '</th>' + ys.map(function (v) { return '<td>' + (typeof v === 'string' ? v : fmt(v)) + '</td>'; }).join('') + '</tr></table></div>';
  };
  var plot = G.plot, iv = G.iv, ivT = G.ivT, ivo = G.ivo, pt = G.pt, ptT = G.ptT, ch = G.ch;
  var afiT = function (m, n, v) { return P([m, n], v || 'x'); };

  // ---------- F1 · Quatre pantalles, una partida (enunciat, taula, expressió i gràfica) ----------
  function miniGraf(pts, cont) {
    var xs = pts.map(function (p) { return p[0]; }), ys = pts.map(function (p) { return p[1]; });
    var top = Math.max.apply(null, ys), st = top > 40 ? 10 : 5;
    return plot({ W: 230, H: 160, x0: 0, x1: xs[xs.length - 1] + 0.5, y0: 0, y1: top + st, sx: 1, sy: st, ly: st * 2, lines: cont ? [{ pts: pts }] : [], dots: cont ? [] : pts.map(function (p) { return { x: p[0], y: p[1] }; }) });
  }
  function genF1(r, i) {
    var kind = ['monedes', 'taula', 'expressio', 'escut'][i % 4];
    if (kind === 'monedes') {
      var a = r.int(5, 20), b = r.int(2, 9), N = r.int(8, 15);
      var good = [0, 1, 2, 3, 4].map(function (x) { return [x, a + b * x]; });
      var gA = '<b>A</b> ' + miniGraf(good, false), gB = '<b>B</b> ' + miniGraf(good, true), gC = '<b>C</b> ' + miniGraf([0, 1, 2, 3, 4].map(function (x) { return [x, b * x]; }), false);
      return {
        title: 'Monedes per nivell',
        ctx: '<b>Enunciat:</b> comences la partida amb <b>' + a + ' monedes</b> i, per cada nivell que superes, en guanyes <b>' + b + '</b>. Anomena x els nivells superats i y les monedes.',
        steps: [
          { q: 'Completa la taula.', parts: ['x = 1 → y = ', { ans: a + b, w: 4 }, '   x = 2 → y = ', { ans: a + 2 * b, w: 4 }, '   x = 3 → y = ', { ans: a + 3 * b, w: 4 }], hint: 'A cada nivell nou, suma les monedes que guanyes a les que ja tenies.', show: G.tbl('x (nivells)', [0, 1, 2, 3], 'y (monedes)', [a, a + b, a + 2 * b, a + 3 * b]) },
          { q: 'Escriu l\'expressió algebraica.', parts: ['y = ', { ans: b, w: 3 }, 'x + ', { ans: a, w: 3 }], hint: 'Quantes monedes tens quan x = 0? Quantes en sumes cada vegada que x augmenta 1?', show: 'y = ' + afiT(b, a) },
          { q: 'Quantes monedes tindràs quan hagis superat ' + N + ' nivells?', parts: ['y = ', { ans: a + b * N, w: 4 }, ' monedes'], hint: 'Substitueix x a l\'expressió.', show: 'y = ' + b + ' · ' + N + ' + ' + a + ' = ' + (a + b * N) + ' monedes' },
          ch(r, 'Quina gràfica representa la situació?', gA, [gB, gC], 'Es pot superar mig nivell? I quantes monedes tens abans de començar?', 'La A: punts solts (els nivells són sencers, la variable és <b>discreta</b>) i comença a (0, ' + a + ')')
        ]
      };
    }
    if (kind === 'taula') {
      var a2 = r.int(20, 60), b2 = nz(r, -6, 8), k = r.int(6, 12), Yk = a2 + b2 * k;
      return {
        title: 'De la taula a l\'expressió',
        ctx: 'Els punts d\'un personatge segons el nombre de rondes jugades:' + G.tbl('x (rondes)', [0, 1, 2, 3, 4], 'y (punts)', [0, 1, 2, 3, 4].map(function (x) { return a2 + b2 * x; })),
        steps: [
          { q: 'Quant val y quan x = 0?', parts: ['y = ', { ans: a2, w: 4 }], hint: 'Busca la columna de la taula on x = 0.', show: 'Quan x = 0, y = ' + a2 + ' (el valor inicial)' },
          { q: 'Quant canvia y cada vegada que x augmenta 1? (amb el seu signe)', parts: [{ ans: b2, w: 3 }, ' punts per ronda'], hint: 'Resta dos valors seguits de la fila de la y: el de la dreta menys el de l\'esquerra.', show: 'Canvi: ' + (b2 > 0 ? '+' : '') + fmt(b2) + ' punts per ronda' },
          { q: 'Escriu l\'expressió.', parts: ['y = ', { ans: b2, w: 3 }, 'x + ', { ans: a2, w: 4 }], hint: 'El canvi per ronda multiplica la x; el valor inicial va sol.', show: 'y = ' + afiT(b2, a2) },
          { q: 'Després de quantes rondes tindrà ' + fmt(Yk) + ' punts?', parts: ['x = ', { ans: k, w: 3 }, ' rondes'], hint: 'Iguala l\'expressió a ' + fmt(Yk) + ' i aïlla x.', show: afiT(b2, a2) + ' = ' + fmt(Yk) + ' → x = ' + k + ' rondes' }
        ]
      };
    }
    if (kind === 'expressio') {
      var b3 = r.int(2, 9), a3 = b3 + r.int(1, 8), k3 = r.int(3, 9), k4 = r.int(10, 20), Y3 = b3 * k4 + a3;
      var good3 = 'Comences amb ' + a3 + ' gemmes i en guanyes ' + b3 + ' per cada cofre obert';
      return {
        title: 'De l\'expressió a l\'enunciat',
        ctx: 'Les gemmes y segons els cofres oberts x són:<div class="big">y = ' + afiT(b3, a3) + '</div>',
        steps: [
          ch(r, 'Quin enunciat explica aquesta expressió?', good3, ['Comences amb ' + b3 + ' gemmes i en guanyes ' + a3 + ' per cada cofre obert', 'Comences amb ' + a3 + ' gemmes i en perds ' + b3 + ' per cada cofre obert'], 'El nombre sol és el que tens quan x = 0; el que multiplica la x és el que guanyes a cada cofre.', good3),
          { q: 'Quantes gemmes tens si obres ' + k3 + ' cofres?', parts: ['y = ', { ans: b3 * k3 + a3, w: 4 }], hint: 'Substitueix x = ' + k3 + '.', show: 'y = ' + b3 + ' · ' + k3 + ' + ' + a3 + ' = ' + (b3 * k3 + a3) },
          { q: 'Quants cofres has d\'obrir per tenir ' + Y3 + ' gemmes?', parts: ['x = ', { ans: k4, w: 3 }], hint: 'Iguala l\'expressió a ' + Y3 + ' i aïlla x.', show: b3 + 'x + ' + a3 + ' = ' + Y3 + ' → x = ' + k4 },
          ch(r, 'La variable x (cofres oberts), és discreta o contínua?', 'Discreta: només pren valors sencers (0, 1, 2…)', ['Contínua: pot prendre qualsevol valor, com 2,5', 'Contínua, perquè la gràfica és una recta'], 'Es pot obrir mig cofre?', 'Discreta: a la gràfica, punts solts')
        ]
      };
    }
    var k5 = r.pick([4, 5, 6, 8]), tz = r.int(8, 15), E0 = k5 * tz, t1 = r.pick([1.5, 2.5, 3.5, 4.5]);
    return {
      title: 'L\'escut que es gasta',
      ctx: 'L\'escut del personatge té <b>' + E0 + ' punts</b> i en perd <b>' + k5 + ' cada segon</b>. Anomena t el temps (s) i E l\'energia de l\'escut (punts).',
      steps: [
        { q: 'Escriu l\'expressió E(t).', parts: ['E(t) = ', { ans: -k5, w: 3 }, 't + ', { ans: E0, w: 4 }], hint: 'Comença amb ' + E0 + ' i a cada segon en perd: el que multiplica t és negatiu.', show: 'E(t) = ' + afiT(-k5, E0, 't') },
        { q: 'Quanta energia queda als ' + fmt(t1) + ' s?', parts: ['E(' + fmt(t1) + ') = ', { ans: E0 - k5 * t1, w: 5 }, ' punts'], hint: 'Substitueix t = ' + fmt(t1) + ' (pots fer-ho amb decimals).', show: 'E(' + fmt(t1) + ') = ' + E0 + ' − ' + k5 + ' · ' + fmt(t1) + ' = ' + fmt(E0 - k5 * t1) + ' punts' },
        ch(r, 'El temps t, és una variable discreta o contínua?', 'Contínua: pot valer 2,5 s o qualsevol valor', ['Discreta: només segons sencers', 'Discreta, perquè l\'energia baixa'], 'Pots mirar l\'escut a mig segon?', 'Contínua: a la gràfica, una línia sense talls'),
        { q: 'Quan es queda l\'escut a zero?', parts: ['t = ', { ans: tz, w: 3 }, ' s'], hint: 'Iguala E(t) a 0 i aïlla t.', show: afiT(-k5, E0, 't') + ' = 0 → t = ' + tz + ' s' }
      ],
      after: plot({ x0: 0, x1: tz + 1, y0: 0, y1: E0 + 10, sx: 1, lx: tz > 10 ? 2 : 1, sy: 10, ly: 20, xl: 't (s)', yl: 'E (punts)', fns: [{ f: function (t) { return E0 - k5 * t; }, a: 0, b: tz }], dots: [{ x: 0, y: E0 }, { x: tz, y: 0 }] })
    };
  }

  // ---------- F2 · Fins on arriba el mapa? (domini i recorregut) ----------
  function randPW(r, x0, n, lo, hi) {
    var V = [[x0, r.int(lo, hi)]];
    for (var k = 0; k < n; k++) { var y; do { y = r.int(lo, hi); } while (y === V[V.length - 1][1]); V.push([V[V.length - 1][0] + r.int(1, 3), y]); }
    return V;
  }
  function genF2(r, i) {
    var kind = ['tancat', 'obert', 'formula', 'context'][i % 4];
    if (kind === 'tancat' || kind === 'obert') {
      var V, ys, mn, mx, ok;
      do {
        V = randPW(r, r.int(-4, -1), r.int(3, 4), -3, 6); ys = V.map(function (p) { return p[1]; });
        var inner = ys.slice(0, -1); mn = Math.min.apply(null, inner); mx = Math.max.apply(null, inner);
        ok = kind === 'tancat' || (ys[ys.length - 1] > mn && ys[ys.length - 1] < mx);
        if (kind === 'tancat') { mn = Math.min.apply(null, ys); mx = Math.max.apply(null, ys); }
      } while (!ok || mx - mn < 3);
      var a = V[0][0], b = V[V.length - 1][0], k = r.int(1, V.length - 2), op = kind === 'obert';
      var missing = r.pick([mx + 1, mn - 1]);
      return {
        title: op ? 'Domini amb un punt buit' : 'Domini i recorregut',
        ctx: 'Aquesta gràfica mostra l\'energia d\'un enemic al llarg del mapa.' + (op ? ' Fixa\'t en els extrems: <b>punt ple</b> = hi entra, <b>punt buit</b> = no hi entra.' : '') + '<p class="small">Escriu els intervals amb els seus claudàtors o parèntesis.</p>',
        fig: G.pwPlot(V, { openR: op }),
        steps: [
          { q: 'Llegeix a la gràfica: quant val f(' + fmt(V[k][0]) + ')?', parts: ['f(' + fmt(V[k][0]) + ') = ', { ans: V[k][1], w: 3 }], hint: 'Situa\'t a x = ' + fmt(V[k][0]) + ' a l\'eix horitzontal i puja (o baixa) fins a la gràfica.', show: 'f(' + fmt(V[k][0]) + ') = ' + fmt(V[k][1]) + ' → el punt ' + ptT(V[k][0], V[k][1]) },
          { q: 'Domini: entre quines x hi ha gràfica?', parts: ['Dom f = '].concat(iv(a, b, true, !op)), hint: 'Mira l\'ombra de la gràfica sobre l\'eix X, d\'esquerra a dreta. Un punt buit vol dir parèntesi.', show: 'Dom f = ' + ivT(a, b, true, !op) },
          { q: 'Recorregut: entre quines y es mou la gràfica?', parts: ['Im f = '].concat(iv(mn, mx, true, true)), hint: 'Ara mira l\'ombra sobre l\'eix Y: de la y més baixa a la més alta que arriba la gràfica.', show: 'Im f = ' + ivT(mn, mx, true, true) },
          op ? ch(r, 'Existeix f(' + fmt(b) + ')?', 'No: el punt és buit, x = ' + fmt(b) + ' no és del domini', ['Sí, val ' + fmt(V[V.length - 1][1]), 'Sí: tots els punts dibuixats hi entren'], 'Què vol dir un punt buit a l\'extrem?', 'No existeix: el domini acaba amb parèntesi')
             : ch(r, 'Quin d\'aquests valors NO és del recorregut?', fmt(missing), [fmt(mn), fmt(mx), fmt(Math.round((mn + mx) / 2))], 'Un valor és del recorregut si la gràfica arriba a aquella altura.', fmt(missing) + ' no hi és: la gràfica no arriba a y = ' + fmt(missing))
        ]
      };
    }
    if (kind === 'formula') {
      var a2 = nz(r, -5, 6), kk = r.int(2, 5);
      if (r.bool()) {
        return {
          title: 'Domini d\'una arrel',
          ctx: 'Quins valors de x es poden fer servir?<div class="big">f(x) = √<span class="rad">' + P([1, -a2]) + '</span></div>',
          steps: [
            ch(r, 'Quina condició ha de complir el que hi ha dins l\'arrel?', P([1, -a2]) + ' ≥ 0', [P([1, -a2]) + ' ≠ 0', P([1, -a2]) + ' ≤ 0'], 'No es pot fer l\'arrel quadrada d\'un nombre negatiu, però sí la de 0.', P([1, -a2]) + ' ≥ 0'),
            { q: 'Aïlla x.', parts: ['x ≥ ', { ans: a2, w: 3 }], hint: 'Passa el nombre a l\'altre costat canviant-li el signe.', show: 'x ≥ ' + fmt(a2) },
            { q: 'Escriu el domini com un interval.', parts: ['Dom f = '].concat(iv(a2, Infinity, true, false)), hint: 'Comença en ' + fmt(a2) + ' (hi entra) i no s\'acaba mai. L\'infinit sempre va amb parèntesi.', show: 'Dom f = [' + fmt(a2) + ', +∞)' },
            { q: 'Calcula f(' + fmt(a2 + kk * kk) + ').', parts: ['f(' + fmt(a2 + kk * kk) + ') = ', { ans: kk, w: 3 }], hint: 'Primer fes la resta de dins l\'arrel.', show: '√<span class="rad">' + kk * kk + '</span> = ' + kk }
          ]
        };
      }
      return {
        title: 'Domini d\'una fracció',
        ctx: 'Quins valors de x es poden fer servir?<div class="big">f(x) = ' + U.frac('1', P([1, -a2])) + '</div>',
        steps: [
          { q: 'Quin valor de x fa zero el denominador?', parts: ['x = ', { ans: a2, w: 3 }], hint: 'Iguala el denominador a 0.', show: P([1, -a2]) + ' = 0 → x = ' + fmt(a2) },
          ch(r, 'Quin és el domini?', 'ℝ − {' + fmt(a2) + '}', ['[' + fmt(a2) + ', +∞)', 'ℝ'], 'No es pot dividir entre 0: només treiem aquell valor.', 'Dom f = ℝ − {' + fmt(a2) + '}'),
          { q: 'Calcula f(' + fmt(a2 + 2) + ') (en decimal).', parts: ['f(' + fmt(a2 + 2) + ') = ', { ans: 0.5, w: 4 }], hint: 'Fes primer el denominador.', show: U.frac('1', '2') + ' = 0,5' },
          { q: 'Calcula f(' + fmt(a2 - 4) + ') (en decimal).', parts: ['f(' + fmt(a2 - 4) + ') = ', { ans: -0.25, w: 5 }], hint: 'Compte amb el signe del denominador.', show: U.frac('1', '−4') + ' = −0,25' }
        ]
      };
    }
    // context: partida de T minuts
    var V2, ys2;
    do { V2 = randPW(r, 0, r.int(3, 4), 0, 9); ys2 = V2.map(function (p) { return p[1] * 10; }); } while (Math.max.apply(null, ys2) - Math.min.apply(null, ys2) < 40);
    V2 = V2.map(function (p) { return [p[0] * 5, p[1] * 10]; });
    var T = V2[V2.length - 1][0], k2 = r.int(1, V2.length - 2), mn2 = Math.min.apply(null, ys2), mx2 = Math.max.apply(null, ys2);
    return {
      title: 'Energia durant la partida',
      ctx: 'L\'energia d\'un personatge (punts) durant una partida que dura <b>' + T + ' minuts</b>.',
      fig: G.pwPlot(V2, { x0: 0, y0: 0, x1: T + 5, y1: mx2 + 10, sx: 5, lx: 10, sy: 10, ly: 20, xl: 'temps (min)', yl: 'energia (punts)' }),
      steps: [
        { q: 'Quanta energia té al minut ' + V2[k2][0] + '?', parts: [{ ans: V2[k2][1], w: 4 }, ' punts'], hint: 'Busca x = ' + V2[k2][0] + ' a l\'eix del temps i llegeix l\'altura.', show: 'Al minut ' + V2[k2][0] + ' té ' + V2[k2][1] + ' punts' },
        { q: 'Domini (valors del temps):', parts: ['Dom = '].concat(iv(0, T, true, true)), hint: 'Des de quin minut fins a quin minut hi ha dades?', show: 'Dom = [0, ' + T + '] minuts' },
        { q: 'Recorregut (valors de l\'energia):', parts: ['Im = '].concat(iv(mn2, mx2, true, true)), hint: 'Energia més baixa i més alta de tota la partida.', show: 'Im = ' + ivT(mn2, mx2, true, true) + ' punts' },
        ch(r, 'Per què el domini comença a x = 0?', 'Perquè el temps de partida no pot ser negatiu', ['Perquè l\'energia comença a 0', 'Perquè la gràfica toca l\'eix X'], 'Pensa què vol dir la x en aquest context.', 'El context limita el domini: no hi ha minuts negatius')
      ]
    };
  }

  // ---------- F3 · Quan l'energia toca zero (talls amb els eixos) ----------
  function genF3(r, i) {
    var kind = ['afi', 'quadratica', 'grafica', 'energia'][i % 4];
    if (kind === 'afi') {
      var x0 = nz(r, -5, 6), m = nz(r, -4, 4), n = -m * x0;
      return {
        title: 'Talls d\'una recta',
        ctx: 'Troba els punts de tall amb els eixos de:<div class="big">f(x) = ' + afiT(m, n) + '</div>',
        steps: [
          { q: 'Tall amb l\'eix Y: calcula f(0) i escriu el punt.', parts: pt(0, n), hint: 'A l\'eix Y, la x val 0.', show: 'f(0) = ' + fmt(n) + ' → ' + ptT(0, n) },
          { q: 'Tall amb l\'eix X: resol f(x) = 0.', parts: ['x = ', { ans: x0, w: 3 }], hint: 'Iguala l\'expressió a 0, passa el nombre sol a l\'altre costat i divideix.', show: afiT(m, n) + ' = 0 → x = ' + fmt(x0) },
          { q: 'Escriu el punt de tall amb l\'eix X.', parts: pt(x0, 0), hint: 'A l\'eix X, la y val 0. Primer va la x.', show: ptT(x0, 0) },
          ch(r, 'Quants punts de tall amb l\'eix X pot tenir una recta que no és horitzontal?', 'Un', ['Cap', 'Dos'], 'Una recta inclinada travessa l\'eix X…', 'Exactament un')
        ],
        after: plot({ x0: Math.min(-1, x0) - 2, x1: Math.max(1, x0) + 2, y0: Math.min(0, n) - 3, y1: Math.max(0, n) + 3, sx: 1, sy: Math.abs(n) > 12 ? 4 : 2, fns: [{ f: function (x) { return m * x + n; } }], dots: [{ x: 0, y: n }, { x: x0, y: 0 }] })
      };
    }
    if (kind === 'quadratica') {
      var p = r.int(-6, 3), q = p + r.int(1, 6), b = -(p + q), c = p * q;
      return {
        title: 'Talls d\'una paràbola',
        ctx: 'Troba els punts de tall amb els eixos de:<div class="big">f(x) = ' + P([1, b, c]) + '</div>',
        steps: [
          { q: 'Tall amb l\'eix Y (x = 0):', parts: pt(0, c), hint: 'Substitueix x = 0: només queda el terme independent.', show: ptT(0, c) },
          { q: 'Tall amb l\'eix X: per resoldre f(x) = 0, calcula primer el discriminant.', parts: ['Δ = ', { ans: b * b - 4 * c, w: 4 }], hint: 'Δ = b² − 4ac, amb a = 1.', show: 'Δ = ' + fmt(b * b) + ' − ' + fmt(4 * c) + ' = ' + fmt(b * b - 4 * c) },
          { q: 'Solucions de f(x) = 0 (de petita a gran):', parts: ['x = ', { ans: p, w: 3 }, '  i  x = ', { ans: q, w: 3 }], hint: 'x = (−b ± √Δ) / 2a.', show: 'x = ' + fmt(p) + ' i x = ' + fmt(q) },
          { q: 'Escriu els punts de tall amb l\'eix X (de petit a gran).', parts: pt(p, 0).concat(['  i  ']).concat(pt(q, 0)), hint: 'Les solucions són les x; la y val 0.', show: ptT(p, 0) + ' i ' + ptT(q, 0) }
        ],
        after: plot({ x0: Math.min(p, 0) - 2, x1: Math.max(q, 0) + 2, y0: Math.min(c, -(q - p) * (q - p) / 4) - 2, y1: Math.max(c, 4) + 2, sx: 1, sy: 2, ly: 4, fns: [{ f: function (x) { return x * x + b * x + c; } }], dots: [{ x: 0, y: c }, { x: p, y: 0 }, { x: q, y: 0 }] })
      };
    }
    if (kind === 'grafica') {
      var z1 = r.int(-5, -1), z2 = r.int(1, 5), A = r.int(2, 5), Bv = r.int(1, 4), C = r.int(2, 5), s = r.bool() ? 1 : -1;
      var V = [[z1 - r.int(1, 2), s * A], [z1, 0], [0, -s * Bv], [z2, 0], [z2 + r.int(1, 2), s * C]];
      var neg = s === 1;
      return {
        title: 'Talls a la gràfica',
        ctx: 'Llegeix a la gràfica els punts de tall amb els eixos.',
        fig: G.pwPlot(V),
        steps: [
          { q: 'Punt de tall amb l\'eix Y:', parts: pt(0, -s * Bv), hint: 'Mira on la gràfica creua l\'eix vertical (x = 0).', show: ptT(0, -s * Bv) },
          { q: 'Quants punts de tall té amb l\'eix X?', parts: [{ ans: 2, w: 2 }], hint: 'Compta les vegades que la gràfica toca o creua l\'eix horitzontal.', show: 'Dos punts de tall' },
          { q: 'Escriu-los (de petit a gran).', parts: pt(z1, 0).concat(['  i  ']).concat(pt(z2, 0)), hint: 'A l\'eix X, la y és 0.', show: ptT(z1, 0) + ' i ' + ptT(z2, 0) },
          { q: 'En quin interval de x la funció és ' + (neg ? 'negativa (per sota de l\'eix X)' : 'positiva (per sobre de l\'eix X)') + '?', parts: ivo(z1, z2), hint: 'Els talls amb l\'eix X separen les zones per sobre i per sota. Escriu valors de x.', show: ivT(z1, z2) }
        ]
      };
    }
    var k = r.pick([3, 4, 5, 6, 8]), tz = r.int(6, 15), E0 = k * tz;
    return {
      title: 'Quan l\'energia toca zero',
      ctx: 'L\'energia d\'un dron del joc segueix <b>E(t) = ' + afiT(-k, E0, 't') + '</b> (punts, t en segons).',
      steps: [
        { q: 'Tall amb l\'eix vertical: E(0). Escriu el punt.', parts: pt(0, E0), hint: 'Substitueix t = 0.', show: ptT(0, E0) },
        { q: 'Quan s\'acaba l\'energia? Resol E(t) = 0.', parts: ['t = ', { ans: tz, w: 3 }, ' s'], hint: 'Iguala a 0 i aïlla t.', show: afiT(-k, E0, 't') + ' = 0 → t = ' + tz + ' s' },
        { q: 'Punt de tall amb l\'eix horitzontal:', parts: pt(tz, 0), hint: 'La primera coordenada és el temps.', show: ptT(tz, 0) },
        ch(r, 'Què vol dir el punt ' + ptT(0, E0) + '?', 'L\'energia que té el dron al començament', ['El moment en què s\'acaba l\'energia', 'L\'energia que perd cada segon'], 'Què passa quan t = 0?', 'Al començament té ' + E0 + ' punts; als ' + tz + ' s, 0')
      ]
    };
  }

  // ---------- F4 · Pujades, baixades i rècords (creixement, màxims i mínims) ----------
  function genF4(r, i) {
    var kind = ['pujabaixa', 'zigzag', 'llarga', 'jugadors'][i % 4];
    if (kind === 'pujabaixa') {
      var x0 = r.int(-4, -1), x1 = x0 + r.int(2, 4), x2 = x1 + r.int(2, 4), y0 = r.int(-3, 1), y1 = y0 + r.int(3, 6), y2 = y1 - r.int(2, 7);
      var V = [[x0, y0], [x1, y1], [x2, y2]];
      return {
        title: 'Puja i baixa',
        ctx: 'L\'altura d\'un salt al mapa. Escriu els intervals amb valors de <b>x</b>.',
        fig: G.pwPlot(V),
        steps: [
          { q: 'Interval on és creixent:', parts: ivo(x0, x1), hint: 'Llegeix d\'esquerra a dreta: entre quines x la gràfica puja?', show: 'Creixent a ' + ivT(x0, x1) },
          { q: 'Interval on és decreixent:', parts: ivo(x1, x2), hint: 'Entre quines x la gràfica baixa?', show: 'Decreixent a ' + ivT(x1, x2) },
          { q: 'On hi ha el màxim? Escriu el punt.', parts: pt(x1, y1), hint: 'És on passa de pujar a baixar. Primer la x, després la y.', show: 'Màxim a ' + ptT(x1, y1) },
          ch(r, 'Aquest màxim és relatiu o absolut?', 'Les dues coses: és el punt més alt de tota la gràfica', ['Només relatiu', 'Només absolut'], 'Relatiu: més alt que els punts del costat. Absolut: el més alt de tots.', 'Relatiu i absolut')
        ]
      };
    }
    if (kind === 'zigzag' || kind === 'llarga') {
      var up = kind === 'zigzag', a = r.int(-5, -2), b = a + r.int(2, 3), c = b + r.int(2, 3), d = c + r.int(2, 3), ya, yb, yc, yd;
      do {
        ya = r.int(-2, 6); yb = up ? ya + r.int(2, 5) : ya - r.int(2, 5); yc = up ? yb - r.int(3, 7) : yb + r.int(3, 7); yd = up ? yc + r.int(2, 9) : yc - r.int(2, 9);
      } while (yd === yb || yd === ya || Math.abs(yd - yb) > 6);
      var V2 = [[a, ya], [b, yb], [c, yc], [d, yd]];
      var absX = up ? (yd > yb ? d : b) : (yd < yb ? d : b), absY = up ? Math.max(yb, yd) : Math.min(yb, yd);
      return {
        title: up ? 'Muntanya russa' : 'Vall i cim',
        ctx: 'El recorregut d\'una plataforma mòbil. Escriu els intervals amb valors de <b>x</b>; si n\'hi ha dos, uneix-los amb ∪.',
        fig: G.pwPlot(V2),
        steps: [
          up ? { q: 'Interval on és decreixent:', parts: ivo(b, c), hint: 'Entre quines x baixa?', show: 'Decreixent a ' + ivT(b, c) }
             : { q: 'Interval on és creixent:', parts: ivo(b, c), hint: 'Entre quines x puja?', show: 'Creixent a ' + ivT(b, c) },
          { q: 'Els dos intervals on és ' + (up ? 'creixent' : 'decreixent') + ':', parts: ivo(a, b).concat([' ∪ ']).concat(ivo(c, d)), hint: 'Hi ha un tram al principi i un altre al final.', show: (up ? 'Creixent' : 'Decreixent') + ' a ' + ivT(a, b) + ' ∪ ' + ivT(c, d) },
          { q: (up ? 'Mínim' : 'Màxim') + ' relatiu (punt):', parts: pt(c, yc), hint: 'On passa de ' + (up ? 'baixar a pujar' : 'pujar a baixar') + '?', show: (up ? 'Mínim' : 'Màxim') + ' relatiu a ' + ptT(c, yc) },
          { q: (up ? 'Màxim' : 'Mínim') + ' absolut (el punt ' + (up ? 'més alt' : 'més baix') + ' de tota la gràfica):', parts: pt(absX, absY), hint: 'Compara el ' + (up ? 'cim' : 'fons') + ' del mig amb l\'extrem de la dreta.', show: (up ? 'Màxim' : 'Mínim') + ' absolut a ' + ptT(absX, absY) + (absX === d ? ' (és a l\'extrem!)' : '') }
        ]
      };
    }
    var h1 = r.int(3, 6), h2 = r.int(18, 22), y0 = r.int(8, 15) * 10, low = r.int(1, 5) * 10, peak = r.int(20, 40) * 10, y3 = r.int(8, 15) * 10;
    var V3 = [[0, y0], [h1, low], [h2, peak], [24, y3]];
    return {
      title: 'Jugadors connectats',
      ctx: 'Milers de jugadors connectats al servidor durant un dia (de 0 a 24 h).',
      fig: G.pwPlot(V3, { x0: 0, x1: 25, y0: 0, y1: peak + 40, sx: 2, lx: 4, sy: 50, ly: 100, xl: 'hora', yl: 'milers de jugadors' }),
      steps: [
        { q: 'Els dos intervals on és decreixent (hores):', parts: ivo(0, h1).concat([' ∪ ']).concat(ivo(h2, 24)), hint: 'Quan baixa el nombre de jugadors? Hi ha un tram a la nit i un altre al final.', show: 'Decreixent a ' + ivT(0, h1) + ' ∪ ' + ivT(h2, 24) },
        { q: 'Interval on és creixent:', parts: ivo(h1, h2), hint: 'Entre quines hores puja?', show: 'Creixent a ' + ivT(h1, h2) },
        { q: 'Màxim (hora, milers de jugadors):', parts: pt(h2, peak), hint: 'El punt més alt: primer l\'hora, després els jugadors.', show: 'Màxim a ' + ptT(h2, peak) + ': a les ' + h2 + ' h, ' + peak + ' mil jugadors' },
        { q: 'Mínim (hora, milers de jugadors):', parts: pt(h1, low), hint: 'El punt més baix.', show: 'Mínim a ' + ptT(h1, low) + ': a les ' + h1 + ' h, ' + low + ' mil jugadors' }
      ]
    };
  }

  // ---------- F5 · La velocitat del canvi (TVM) ----------
  function tvmSteps(r, fa, fb, a, b, uxl, uy, ux, verb) {
    var t = U.round((fb - fa) / (b - a), 2), unit = uy + '/' + ux;
    var good = 'De mitjana, ' + (t >= 0 ? verb[0] : verb[1]) + ' ' + fmt(Math.abs(t)) + ' ' + uy + ' per cada ' + uxl + ' entre ' + fmt(a) + ' i ' + fmt(b);
    return [
      { q: 'Valors als extrems: f(' + fmt(a) + ') i f(' + fmt(b) + ').', parts: ['f(' + fmt(a) + ') = ', { ans: fa, w: 5 }, '   f(' + fmt(b) + ') = ', { ans: fb, w: 5 }], hint: 'Llegeix (o calcula) la y de cada extrem.', show: 'f(' + fmt(a) + ') = ' + fmt(fa) + ', f(' + fmt(b) + ') = ' + fmt(fb) },
      { q: 'Calcula la TVM [' + fmt(a) + ', ' + fmt(b) + '] (amb el signe; si cal, arrodoneix a les centèsimes).', parts: ['TVM = ', { ans: t, tol: 0.011, w: 6 }], hint: 'Variació de la y dividida per la variació de la x. Resta sempre en el mateix ordre.', show: 'TVM = ' + U.frac(fmt(fb) + ' − ' + fmt(fa), fmt(b) + ' − ' + fmt(a)) + ' = ' + fmt(t) },
      { q: 'Quines són les unitats de la TVM?', parts: ['TVM = ' + fmt(t) + ' ', { sel: r.shuffle([unit, ux + '/' + uy, uy]), ans: unit }], hint: 'Unitats de la y dividides per unitats de la x.', show: 'TVM = ' + fmt(t) + ' ' + unit },
      ch(r, 'Què vol dir?', good, ['Al final hi ha ' + fmt(Math.abs(t)) + ' ' + uy, 'En total ' + (t >= 0 ? verb[0] : verb[1]) + ' ' + fmt(Math.abs(t)) + ' ' + uy], 'La TVM és una velocitat mitjana: quant canvia la y per cada unitat de x.', good)
    ];
  }
  function genF5(r, i) {
    var kind = ['taula', 'grafica', 'formula', 'silksong'][i % 4];
    if (kind === 'taula') {
      var xs = [0, 2, 4, 6, 8], ys = [r.int(0, 10)];
      for (var k = 1; k < 5; k++) ys.push(ys[k - 1] + 2 * r.int(2, 12));
      var ia = r.int(0, 2), ib = r.int(ia + 1, 4);
      return { title: 'Monedes per minut', ctx: 'Monedes acumulades al llarg d\'una partida:' + G.tbl('temps (min)', xs, 'monedes', ys) + 'Calcula la TVM entre el minut ' + xs[ia] + ' i el minut ' + xs[ib] + '.',
        steps: tvmSteps(r, ys[ia], ys[ib], xs[ia], xs[ib], 'minut', 'monedes', 'min', ['guanya', 'perd']) };
    }
    if (kind === 'grafica') {
      var V = randPW(r, 0, 4, 0, 8).map(function (p) { return [p[0], p[1] * 5]; });
      var ia2 = 0, ib2 = r.int(2, V.length - 1);
      if (r.bool()) { ia2 = r.int(1, 2); ib2 = r.int(ia2 + 1, V.length - 1); }
      if (V[ia2][1] === V[ib2][1]) ib2 = ib2 === V.length - 1 ? ib2 - 1 : ib2 + 1;
      if (V[ia2][1] === V[ib2][1] || ib2 <= ia2) { ia2 = 0; ib2 = 1; }
      return { title: 'Velocitat d\'un ascensor', ctx: 'Altura (m) d\'un ascensor del joc segons el temps (s). Calcula la TVM entre t = ' + V[ia2][0] + ' i t = ' + V[ib2][0] + '.',
        fig: G.pwPlot(V, { x0: 0, y0: 0, y1: 45, sy: 5, ly: 10, xl: 't (s)', yl: 'altura (m)' }),
        steps: tvmSteps(r, V[ia2][1], V[ib2][1], V[ia2][0], V[ib2][0], 'segon', 'm', 's', ['puja', 'baixa']) };
    }
    if (kind === 'formula') {
      var v = r.pick([20, 25, 30]), a, b, h = function (t) { return -5 * t * t + v * t; };
      do { a = r.int(0, 2); b = a + r.int(1, 2); } while (h(a) === h(b));
      return { title: 'Velocitat mitjana d\'un salt', ctx: 'L\'altura d\'un salt és <b>h(t) = ' + P([-5, v, 0], 't') + '</b> (m, s). Calcula la velocitat mitjana entre t = ' + a + ' i t = ' + b + ' s.',
        steps: tvmSteps(r, h(a), h(b), a, b, 'segon', 'm', 's', ['puja', 'baixa']) };
    }
    // Dades reals: SteamCharts, Hollow Knight: Silksong (app 1030300), consulta 4/12/2026 · mitjana mensual de jugadors simultanis (la mateixa taula que el full «Silksong · Full de partida»)
    var SK = [191124, 58328, 23721, 17001, 16126, 10613, 8269, 7515, 6967, 7111, 8619, 7972, 7116, 6108];
    var MS = ['set. 2025', 'oct. 2025', 'nov. 2025', 'des. 2025', 'gen. 2026', 'febr. 2026', 'març 2026', 'abr. 2026', 'maig 2026', 'juny 2026', 'jul. 2026', 'ag. 2026', 'set. 2026', 'oct. 2026'];
    var ia3 = r.int(1, 10), ib3 = ia3 + r.int(1, 3), w0 = Math.max(0, Math.min(ia3 - 1, 13 - 5)), win = [w0, w0 + 1, w0 + 2, w0 + 3, w0 + 4, w0 + 5];
    var top = Math.max.apply(null, win.map(function (n) { return SK[n]; })), st = top > 20000 ? 10000 : top > 10000 ? 2000 : 1000;
    return { title: 'El cas Silksong', ctx: '<i>Hollow Knight: Silksong</i> va sortir el 4/9/2025. Aquestes són dades <b>reals</b> de SteamCharts: la mitjana de jugadors connectats a la vegada cada mes (n = mesos des de setembre de 2025).' +
      G.tbl('n', win, 'mes', win.map(function (n) { return MS[n]; })).replace('</table>', '<tr><th>jugadors (mitjana)</th>' + win.map(function (n) { return '<td>' + fmt(SK[n]) + '</td>'; }).join('') + '</tr></table>') +
      '<p class="small">Font: SteamCharts (steamcharts.com/app/1030300), consulta 4/12/2026. Calcula la TVM entre n = ' + ia3 + ' (' + MS[ia3] + ') i n = ' + ib3 + ' (' + MS[ib3] + ').</p>',
      steps: tvmSteps(r, SK[ia3], SK[ib3], ia3, ib3, 'mes', 'jugadors', 'mes', ['guanya', 'perd']),
      after: plot({ x0: w0 - 0.5, x1: w0 + 5.5, y0: 0, y1: top * 1.1, sx: 1, sy: st, ly: st * 2, xl: 'n (mesos)', yl: 'jugadors', lines: [{ pts: win.map(function (n) { return [n, SK[n]]; }) }, { pts: [[ia3, SK[ia3]], [ib3, SK[ib3]]], cls: 'cvB dsh' }], dots: win.map(function (n) { return { x: n, y: SK[n] }; }) }) };
  }

  // ---------- F6 · Salts i pantalles de càrrega (continuïtat) ----------
  var TIPC = ['Sí: es dibuixa sense aixecar el llapis', 'No: fa un salt', 'No: hi ha un punt o una zona on no està definida'];
  function genF6(r, i) {
    var kind = ['salt', 'forat', 'trams', 'carrega'][i % 4];
    if (kind === 'salt') {
      var a = r.int(-2, 3), yL = r.int(-2, 5), yR, closedLeft = r.bool();
      do { yR = r.int(-2, 6); } while (Math.abs(yR - yL) < 2);
      var VL = [[a - r.int(2, 4), r.int(-2, 6)], [a, yL]], VR = [[a, yR], [a + r.int(2, 4), r.int(-2, 6)]];
      var fa = closedLeft ? yL : yR;
      return {
        title: 'Un salt a la gràfica', ctx: 'L\'energia d\'un personatge quan agafa un objecte. Punt ple = hi és; punt buit = no hi és.',
        fig: G.plot({ x0: VL[0][0] - 1, x1: VR[1][0] + 1, y0: -3, y1: 7, lines: [{ pts: VL }, { pts: VR }], dots: [{ x: VL[0][0], y: VL[0][1] }, { x: a, y: yL, open: !closedLeft }, { x: a, y: yR, open: closedLeft }, { x: VR[1][0], y: VR[1][1] }] }),
        steps: [
          { q: 'És contínua?', choices: TIPC, ans: 1, hint: 'Ressegueix la gràfica amb el dit d\'esquerra a dreta.', show: 'No: fa un salt' },
          { q: 'A quina x hi ha la discontinuïtat?', parts: ['x = ', { ans: a, w: 3 }], hint: 'On es trenca la gràfica?', show: 'Salt a x = ' + fmt(a) },
          { q: 'Quant val f(' + fmt(a) + ')?', parts: ['f(' + fmt(a) + ') = ', { ans: fa, w: 3 }], hint: 'A x = ' + fmt(a) + ' hi ha dos punts: només val el ple.', show: 'f(' + fmt(a) + ') = ' + fmt(fa) + ' (el punt ple)' },
          { q: 'De quantes unitats és el salt?', parts: [{ ans: Math.abs(yR - yL), w: 3 }, ' unitats'], hint: 'Diferència d\'altura entre els dos punts de x = ' + fmt(a) + '.', show: 'Salt de ' + Math.abs(yR - yL) + ' unitats' }
        ]
      };
    }
    if (kind === 'forat') {
      var m = nz(r, -2, 2), n = r.int(-1, 3), a2 = r.int(-2, 3), yh = m * a2 + n, x0 = a2 - r.int(2, 3), x1 = a2 + r.int(2, 3);
      return {
        title: 'Un forat a la gràfica', ctx: 'La gràfica d\'un nivell en construcció: hi ha un punt que encara no està programat.',
        fig: G.plot({ x0: x0 - 1, x1: x1 + 1, y0: Math.min(m * x0 + n, m * x1 + n, 0) - 1, y1: Math.max(m * x0 + n, m * x1 + n, 0) + 1, fns: [{ f: function (x) { return m * x + n; }, a: x0, b: x1 }], dots: [{ x: x0, y: m * x0 + n }, { x: x1, y: m * x1 + n }, { x: a2, y: yh, open: true }] }),
        steps: [
          { q: 'És contínua?', choices: TIPC, ans: 2, hint: 'Fixa\'t en el punt buit del mig.', show: 'No: hi ha un punt on no està definida' },
          { q: 'A quina x hi ha el forat?', parts: ['x = ', { ans: a2, w: 3 }], hint: 'Busca el punt buit.', show: 'Forat a x = ' + fmt(a2) },
          ch(r, 'Quant val f(' + fmt(a2) + ')?', 'No existeix: ' + fmt(a2) + ' no és del domini', ['Val ' + fmt(yh), 'Qualsevol valor: el podem triar'], 'Un punt buit sense cap punt ple a sota o a sobre…', 'f(' + fmt(a2) + ') no existeix'),
          { q: 'El domini és l\'interval [' + fmt(x0) + ', ' + fmt(x1) + '] menys un valor. Quin?', parts: ['Dom f = [' + fmt(x0) + ', ' + fmt(x1) + '] − {', { ans: a2, w: 3 }, '}'], hint: 'El valor de x del forat.', show: 'Dom f = [' + fmt(x0) + ', ' + fmt(x1) + '] − {' + fmt(a2) + '}' }
        ]
      };
    }
    if (kind === 'trams') {
      var p1 = r.pick([3, 4, 5]), p2 = p1 + r.pick([2, 3]), p3 = p2 + r.pick([2, 4]), L1 = r.pick([5, 10]), L2 = L1 * 2, xq = r.int(1, L1 - 1);
      return {
        title: 'Tarifa de dades per trams', ctx: 'Un servidor cobra per GB al mes: <b>' + p1 + ' €</b> fins a ' + L1 + ' GB (inclosos), <b>' + p2 + ' €</b> de més de ' + L1 + ' fins a ' + L2 + ' GB i <b>' + p3 + ' €</b> a partir de més de ' + L2 + ' GB.',
        fig: G.plot({ x0: 0, x1: L2 + L1, y0: 0, y1: p3 + 2, sx: L1 / 5 * 2, lx: L1, sy: 1, ly: 2, xl: 'GB', yl: '€', lines: [{ pts: [[0, p1], [L1, p1]] }, { pts: [[L1, p2], [L2, p2]] }, { pts: [[L2, p3], [L2 + L1, p3]] }], dots: [{ x: 0, y: p1 }, { x: L1, y: p1 }, { x: L1, y: p2, open: true }, { x: L2, y: p2 }, { x: L2, y: p3, open: true }] }),
        steps: [
          { q: 'Quant pagues si fas servir ' + xq + ' GB?', parts: [{ ans: p1, w: 3 }, ' €'], hint: 'En quin tram és ' + xq + ' GB?', show: p1 + ' €' },
          { q: 'I exactament ' + L1 + ' GB?', parts: [{ ans: p1, w: 3 }, ' €'], hint: 'Mira quin punt és ple a x = ' + L1 + '. «Inclosos» vol dir que hi entra.', show: p1 + ' € (el punt ple és el de baix)' },
          { q: 'A quines x fa salts la gràfica? (de petit a gran)', parts: ['x = ', { ans: L1, w: 3 }, ' GB  i  x = ', { ans: L2, w: 3 }, ' GB'], hint: 'On canvia de preu?', show: 'Salts a ' + L1 + ' GB i a ' + L2 + ' GB' },
          { q: 'De quants euros és el salt més gran?', parts: [{ ans: Math.max(p2 - p1, p3 - p2), w: 3 }, ' €'], hint: 'Calcula la diferència de preu a cada salt i compara.', show: 'Salt més gran: ' + Math.max(p2 - p1, p3 - p2) + ' €' }
        ]
      };
    }
    var a3 = r.int(2, 5), b3 = a3 + r.int(2, 3), c3 = b3 + r.int(2, 4), yA = r.int(4, 8), V1 = [[0, r.int(1, 4)], [a3, yA]], V2 = [[b3, r.int(1, 4)], [c3, r.int(4, 8)]], k = r.pick([0, 1]);
    return {
      title: 'La pantalla de càrrega', ctx: 'Puntuació en directe d\'una partida. Mentre hi ha la <b>pantalla de càrrega</b> no hi ha dades.',
      fig: G.plot({ x0: 0, x1: c3 + 1, y0: 0, y1: 9, xl: 'temps (min)', yl: 'punts', lines: [{ pts: V1 }, { pts: V2 }], dots: [{ x: 0, y: V1[0][1] }, { x: a3, y: yA }, { x: b3, y: V2[0][1] }, { x: c3, y: V2[1][1] }], extra: function (X, Y) { return '<rect x="' + X(a3) + '" y="' + Y(9) + '" width="' + (X(b3) - X(a3)) + '" height="' + (Y(0) - Y(9)) + '" class="zona"/>'; } }),
      steps: [
        { q: 'És contínua?', choices: TIPC, ans: 2, hint: 'Hi ha algun tros on no hi ha gràfica?', show: 'No: hi ha una zona on no està definida' },
        { q: 'Entre quins valors de x no està definida?', parts: ivo(a3, b3), hint: 'Mira on comença i on acaba el buit. Els extrems són plens: no hi entren.', show: 'No definida a ' + ivT(a3, b3) },
        { q: 'Escriu el domini.', parts: ['Dom f = [0, ', { ans: a3, w: 3 }, '] ∪ [', { ans: b3, w: 3 }, ', ', { ans: c3, w: 3 }, ']'], hint: 'Dos trossos: on hi ha gràfica.', show: 'Dom f = [0, ' + a3 + '] ∪ [' + b3 + ', ' + c3 + ']' },
        { q: 'Quants punts hi ha al minut ' + (k ? b3 : a3) + '?', parts: [{ ans: k ? V2[0][1] : yA, w: 3 }, ' punts'], hint: 'Llegeix el punt ple.', show: (k ? V2[0][1] : yA) + ' punts' }
      ]
    };
  }

  // ---------- F7 · Caça de bugs del N4 ----------
  function genF7(r, i) {
    var kind = i % 5, Q = 'On és el bug d\'aquesta resolució?';
    if (kind === 0) {
      var x0 = r.int(-3, 0), x1 = x0 + r.int(2, 4), y0 = r.int(-2, 1), y1 = y0 + r.int(3, 5);
      var o = G.opts(r, 'Ha escrit l\'interval amb valors de y; s\'ha d\'escriure amb valors de x', ['Hi havia d\'anar claudàtors', 'No hi ha cap error']);
      return { title: 'Bug: l\'interval', ctx: 'Pregunta: on és creixent la funció?<br><b>Resposta de l\'Àlex:</b> «Creixent a (' + fmt(y0) + ', ' + fmt(y1) + ')»', fig: G.pwPlot([[x0, y0], [x1, y1], [x1 + 2, y1 - 2]]),
        steps: [{ q: Q, choices: o.choices, ans: o.ans, hint: 'Els intervals de creixement diuen <i>a quines x</i> passa.', show: 'Ha fet servir valors de y' }, { q: 'Escriu l\'interval correcte.', parts: ivo(x0, x1), hint: 'Llegeix l\'eix horitzontal.', show: 'Creixent a ' + ivT(x0, x1) }] };
    }
    if (kind === 1) {
      var a = r.int(1, 6), b = r.int(1, 6); while (b === a) b = r.int(1, 6);
      var o1 = G.opts(r, 'Ha girat les coordenades: primer va la x i després la y', ['El màxim no és un punt, és un nombre', 'Hauria de ser negatiu']);
      return { title: 'Bug: el punt girat', ctx: 'Pregunta: on és el màxim?<br><b>Resposta de la Berta:</b> «Màxim a (' + b + ', ' + a + ')»', fig: G.pwPlot([[a - 2, b - 3], [a, b], [a + 2, b - 2]]),
        steps: [{ q: Q, choices: o1.choices, ans: o1.ans, hint: 'Llegeix el punt més alt: quina és la seva x?', show: 'Ha girat x i y' }, { q: 'Escriu el màxim correctament.', parts: pt(a, b), hint: '(x, y)', show: 'Màxim a ' + ptT(a, b) }] };
    }
    if (kind === 2) {
      var A = r.int(1, 3), B = A + r.int(2, 4), fA = r.int(5, 20), fB = fA + (B - A) * r.int(2, 9);
      var o2 = G.opts(r, 'Només ha calculat quant canvia la y: falta dividir per quant canvia la x', ['Ha restat al revés', 'No hi ha cap error']);
      return { title: 'Bug: la TVM', ctx: 'f(' + A + ') = ' + fA + ' i f(' + B + ') = ' + fB + '. Calcula la TVM [' + A + ', ' + B + '].<br><b>Resposta del Carles:</b> «TVM = ' + fB + ' − ' + fA + ' = ' + (fB - fA) + '»',
        steps: [{ q: Q, choices: o2.choices, ans: o2.ans, hint: 'Recorda la fórmula de la TVM: és un quocient.', show: 'Falta dividir per ' + B + ' − ' + A }, { q: 'Calcula la TVM correcta.', parts: ['TVM = ', { ans: (fB - fA) / (B - A), w: 4 }], hint: 'Divideix la variació de y per la variació de x.', show: 'TVM = ' + (fB - fA) + ' / ' + (B - A) + ' = ' + fmt((fB - fA) / (B - A)) }] };
    }
    if (kind === 3) {
      var x0b = nz(r, -5, 5), m = nz(r, -4, 4), n = -m * x0b;
      var o3 = G.opts(r, 'Ha calculat f(0), que és el tall amb l\'eix Y; per a l\'eix X cal resoldre f(x) = 0', ['Ha d\'escriure-ho com un punt', 'Ha canviat el signe']);
      return { title: 'Bug: l\'eix equivocat', ctx: 'Troba el tall amb l\'eix X de f(x) = ' + afiT(m, n) + '.<br><b>Resposta de la Dana:</b> «f(0) = ' + fmt(n) + ', el tall és (0, ' + fmt(n) + ')»',
        steps: [{ q: Q, choices: o3.choices, ans: o3.ans, hint: 'A l\'eix X, quina coordenada val 0?', show: 'Ha trobat el tall amb l\'eix Y' }, { q: 'Escriu el tall amb l\'eix X correcte.', parts: pt(x0b, 0), hint: 'Resol ' + afiT(m, n) + ' = 0.', show: ptT(x0b, 0) }] };
    }
    var a4 = r.int(-4, -1), b4 = a4 + r.int(4, 7);
    var V = [[a4, 2], [a4 + 2, 5], [b4, 3]];
    var o4 = G.opts(r, 'L\'extrem de la dreta és un punt buit: hi va parèntesi', ['L\'extrem de l\'esquerra ha d\'anar amb parèntesi', 'El domini es llegeix a l\'eix Y']);
    return { title: 'Bug: el punt buit', ctx: 'Escriu el domini.<br><b>Resposta de l\'Eric:</b> «Dom f = [' + fmt(a4) + ', ' + fmt(b4) + ']»', fig: G.pwPlot(V, { openR: true }),
      steps: [{ q: Q, choices: o4.choices, ans: o4.ans, hint: 'Mira com són els dos extrems.', show: 'El punt buit no hi entra' }, { q: 'Escriu el domini correcte.', parts: ['Dom f = '].concat(iv(a4, b4, true, false)), hint: 'Ple → claudàtor; buit → parèntesi.', show: 'Dom f = ' + ivT(a4, b4, true, false) }] };
  }

  var FASES = [genF1, genF2, genF3, genF4, genF5, genF6, genF7];
  CGS.NIVELLS = CGS.NIVELLS || [];
  CGS.NIVELLS.push({
    id: 'N4', temporada: 2, obre: 20270111, bossDia: 'dl 1/2', estudiFile: 'estudi-2a.html',
    nom: 'Nivell 4 · Les dades del joc', sub: 'Funcions: representacions, domini, talls, creixement, TVM i continuïtat',
    missions: [
      { id: 'N4M1', fase: 1, titol: 'Quatre pantalles, una partida', sabers: 'Enunciat, taula, expressió i gràfica · variable discreta', n: 4, gen: genF1, estudi: 'n4-funcio',
        teoria: 'Una funció es pot donar amb un <b>enunciat</b>, una <b>taula</b>, una <b>expressió</b> (y = 3x + 10) o una <b>gràfica</b>.<br>Variable <b>discreta</b>: només valors sencers (nivells, cofres) → punts solts. Variable <b>contínua</b>: qualsevol valor (temps) → línia.' },
      { id: 'N4M2', fase: 2, titol: 'Fins on arriba el mapa?', sabers: 'Domini i recorregut', n: 4, gen: genF2, estudi: 'n4-domini',
        teoria: '<b>Domini</b>: valors de x on hi ha gràfica (ombra sobre l\'eix X). <b>Recorregut</b>: valors de y que pren (ombra sobre l\'eix Y).<br>Punt ple → [ ] · punt buit → ( ). √ necessita ≥ 0; una fracció no pot tenir denominador 0.' },
      { id: 'N4M3', fase: 3, titol: 'Quan l\'energia toca zero', sabers: 'Talls amb els eixos: f(0) i f(x) = 0', n: 4, gen: genF3, estudi: 'n4-talls',
        teoria: 'Eix Y: x = 0 → punt (0, f(0)).<br>Eix X: resol f(x) = 0 → punts (x, 0).<br>Els talls s\'escriuen com a punts (x, y).' },
      { id: 'N4M4', fase: 4, titol: 'Pujades, baixades i rècords', sabers: 'Creixement, decreixement, màxims i mínims', n: 4, gen: genF4, estudi: 'n4-creixement',
        teoria: 'Llegeix d\'esquerra a dreta. Els intervals de creixement s\'escriuen amb valors de <b>x</b>: creixent a (1, 4).<br>Màxim relatiu: passa de pujar a baixar. Absolut: el punt més alt de tota la gràfica (pot ser a un extrem). Els extrems s\'escriuen com a punts (x, y).' },
      { id: 'N4M5', fase: 5, titol: 'La velocitat del canvi', sabers: 'Taxa de variació mitjana amb unitats i interpretació', n: 4, gen: genF5, estudi: 'n4-tvm',
        teoria: 'TVM [a, b] = ' + U.frac('f(b) − f(a)', 'b − a') + '. Unitats: unitats de y / unitats de x (m/s, monedes/min…).<br>Positiva: de mitjana puja · negativa: de mitjana baixa.' },
      { id: 'N4M6', fase: 6, titol: 'Salts i pantalles de càrrega', sabers: 'Continuïtat, salts i zones sense definir', n: 4, gen: genF6, estudi: 'n4-continuitat',
        teoria: '<b>Contínua</b>: es dibuixa sense aixecar el llapis. Discontinuïtats: un <b>salt</b> (punt ple a una altura i buit a l\'altra) o un punt o zona <b>sense definir</b>.<br>A x = a, f(a) és el valor del punt ple.' },
      { id: 'N4M7', fase: 7, titol: 'Caça de bugs del N4', sabers: 'Errors típics amb funcions', n: 5, gen: genF7,
        teoria: 'Bugs típics: intervals escrits amb valors de y · punts girats (y, x) · TVM sense dividir · confondre f(0) amb f(x) = 0 · posar claudàtor en un punt buit.' },
      { id: 'N4B', fase: 8, boss: true, titol: 'BOSS del Nivell 4', sabers: 'Entrenament del boss: un exercici de cada fase, sense pistes', n: 7,
        gen: function (r, i, used) { return FASES[i](r, i === 6 ? r.int(0, 4) : r.int(0, 3), used); },
        teoria: 'Al boss no hi ha pistes. Pots fer servir el formulari, però escriu el procediment: intervals amb valors de x, punts com (x, y) i unitats a la TVM.' }
    ]
  });
})(CGS);
