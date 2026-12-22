/* NIVELL 5 · Els models del joc — Temporada 2: tipus de funcions (afí, quadràtica, exponencial i proporcionalitat inversa) */
(function (U) {
  var fmt = U.fmt, P = U.poly, G = CGS.G, plot = G.plot, pt = G.pt, ptT = G.ptT, ch = G.ch;
  var nz = function (r, lo, hi) { var v = 0; while (v === 0) v = r.int(lo, hi); return v; };
  var afiT = function (m, n, v) { return P([m, n], v || 'x'); };
  var NOTA = '<p class="small">Escriu els nombres amb el seu signe (per exemple −3) i posa 0 si un terme no hi és.</p>';
  var TIPUS = ['Lineal (y = mx)', 'Afí (y = mx + n)', 'Constant (y = n)'];

  // ---------- F1 · La barra d'energia (lineal i afí) ----------
  function genF1(r, i) {
    var kind = ['llegir', 'classifica', 'barra', 'grafica'][i % 4];
    if (kind === 'llegir') {
      var m = nz(r, -5, 5), n = nz(r, -8, 8);
      return {
        title: 'Pendent i ordenada', ctx: 'Observa la funció:<div class="big">y = ' + afiT(m, n) + '</div>' + NOTA,
        steps: [
          { q: 'Quin és el pendent m?', parts: ['m = ', { ans: m, w: 3 }], hint: 'És el nombre que multiplica la x (amb el seu signe).', show: 'm = ' + fmt(m) },
          { q: 'Quina és l\'ordenada a l\'origen n?', parts: ['n = ', { ans: n, w: 3 }], hint: 'És el nombre que va sol.', show: 'n = ' + fmt(n) },
          { q: 'Punt de tall amb l\'eix Y:', parts: pt(0, n), hint: 'Quan x = 0, què queda?', show: ptT(0, n) },
          ch(r, 'Com és la funció?', m > 0 ? 'Creixent' : 'Decreixent', [m > 0 ? 'Decreixent' : 'Creixent', 'Constant'], 'Mira el signe del pendent.', (m > 0 ? 'Creixent (m > 0)' : 'Decreixent (m < 0)'))
        ]
      };
    }
    if (kind === 'classifica') {
      var a = nz(r, -6, 6), b = nz(r, -9, 9), c = nz(r, -6, 6), d = nz(r, -9, 9), k = r.int(2, 6);
      return {
        title: 'Classifica les funcions', ctx: 'Tres barres del joc:<div class="big">A: y = ' + afiT(a, 0) + ' &nbsp;·&nbsp; B: y = ' + fmt(b) + ' &nbsp;·&nbsp; C: y = ' + afiT(c, d) + '</div>',
        steps: [
          { q: 'De quin tipus és A?', choices: TIPUS, ans: 0, hint: 'Té terme sol? Té x?', show: 'A és lineal: passa per (0, 0)' },
          { q: 'De quin tipus és B?', choices: TIPUS, ans: 2, hint: 'Hi ha x?', show: 'B és constant: recta horitzontal' },
          { q: 'De quin tipus és C?', choices: TIPUS, ans: 1, hint: 'Té x i terme sol.', show: 'C és afí' },
          { q: 'Calcula el valor de C quan x = ' + k + '.', parts: ['y = ', { ans: c * k + d, w: 4 }], hint: 'Substitueix x a l\'expressió de C.', show: 'y = ' + fmt(c) + ' · ' + k + ' + (' + fmt(d) + ') = ' + fmt(c * k + d) }
        ]
      };
    }
    if (kind === 'barra') {
      var E0 = r.int(6, 12) * 10, k2 = r.pick([2, 4, 5]), t = r.int(3, 9);
      return {
        title: 'La barra d\'energia', ctx: 'La barra d\'energia comença a <b>' + E0 + ' %</b> i es buida <b>' + k2 + ' punts per segon</b> mentre el personatge corre. x = segons, y = energia (%).',
        steps: [
          { q: 'Pendent (amb signe i unitats):', parts: ['m = ', { ans: -k2, w: 3 }, ' ', { sel: r.shuffle(['%/s', 's/%', '%']), ans: '%/s' }], hint: 'Quant canvia y per cada segon? Si baixa, és negatiu. Unitats: les de y entre les de x.', show: 'm = −' + k2 + ' %/s' },
          { q: 'Ordenada a l\'origen:', parts: ['n = ', { ans: E0, w: 4 }, ' %'], hint: 'Energia quan x = 0.', show: 'n = ' + E0 + ' %' },
          { q: 'Escriu la funció.', parts: ['y = ', { ans: -k2, w: 3 }, 'x + ', { ans: E0, w: 4 }], hint: 'y = mx + n.', show: 'y = ' + afiT(-k2, E0) },
          { q: 'Quanta energia queda al cap de ' + t + ' s?', parts: [{ ans: E0 - k2 * t, w: 4 }, ' %'], hint: 'Substitueix x = ' + t + '.', show: (E0 - k2 * t) + ' %' }
        ],
        after: plot({ x0: 0, x1: 20, y0: 0, y1: E0 + 10, sx: 2, lx: 4, sy: 10, ly: 20, xl: 's', yl: '%', fns: [{ f: function (x) { return E0 - k2 * x; }, a: 0, b: Math.min(20, E0 / k2) }] })
      };
    }
    var m3 = nz(r, -3, 3), n3 = r.int(-3, 4), k3 = r.int(4, 7);
    return {
      title: 'Llegeix la recta', ctx: 'Llegeix la recta a la quadrícula.',
      fig: plot({ x0: -5, x1: 5, y0: -8, y1: 8, sy: 1, ly: 2, fns: [{ f: function (x) { return m3 * x + n3; } }], dots: [{ x: 0, y: n3 }, { x: 1, y: m3 + n3 }] }),
      steps: [
        { q: 'On talla l\'eix Y? (és la n)', parts: ['n = ', { ans: n3, w: 3 }], hint: 'Mira el punt de la recta que és sobre l\'eix vertical.', show: 'n = ' + fmt(n3) },
        { q: 'Quant puja (o baixa) la recta quan avances 1 cap a la dreta? (és la m)', parts: ['m = ', { ans: m3, w: 3 }], hint: 'Des del punt (0, n), avança un quadret a la dreta i compta quants en puges o en baixes.', show: 'm = ' + fmt(m3) },
        { q: 'Escriu l\'expressió.', parts: ['y = ', { ans: m3, w: 3 }, 'x + ', { ans: n3, w: 3 }], hint: 'y = mx + n.', show: 'y = ' + afiT(m3, n3) },
        { q: 'Quant val y quan x = ' + k3 + '? (ja no surt a la quadrícula)', parts: ['y = ', { ans: m3 * k3 + n3, w: 4 }], hint: 'Fes servir l\'expressió.', show: 'y = ' + fmt(m3 * k3 + n3) }
      ]
    };
  }

  // ---------- F2 · Recta per dos punts (pendent com a TVM i y = mx + n) ----------
  function genF2(r, i) {
    var kind = ['punts', 'punts', 'context', 'grafica'][i % 4];
    if (kind === 'context') {
      var pr = r.pick([2, 3, 4, 5]), q = r.pick([5, 8, 10, 12]), a = r.int(2, 4), b = a + r.int(3, 6), k = b + r.int(3, 8);
      return {
        title: 'Partides i quota', ctx: 'Un servei de jocs en línia: <b>' + a + ' partides</b> costen <b>' + (q + pr * a) + ' €</b> i <b>' + b + ' partides</b>, <b>' + (q + pr * b) + ' €</b>. El preu és una funció afí del nombre de partides.',
        steps: [
          { q: 'Pendent (és la TVM entre els dos punts), amb unitats:', parts: ['m = ', { ans: pr, w: 3 }, ' ', { sel: r.shuffle(['€/partida', 'partides/€', '€']), ans: '€/partida' }], hint: 'Variació del preu dividida per la variació de partides.', show: 'm = ' + U.frac((q + pr * b) + ' − ' + (q + pr * a), b + ' − ' + a) + ' = ' + pr + ' €/partida' },
          { q: 'Substitueix un dels punts a y = ' + pr + 'x + n i troba n.', parts: ['n = ', { ans: q, w: 3 }, ' €'], hint: 'Posa la x i la y d\'un punt i aïlla n.', show: (q + pr * a) + ' = ' + pr + ' · ' + a + ' + n → n = ' + q + ' €' },
          { q: 'Escriu la funció.', parts: ['y = ', { ans: pr, w: 3 }, 'x + ', { ans: q, w: 3 }], hint: 'y = mx + n.', show: 'y = ' + afiT(pr, q) },
          ch(r, 'Què vol dir la n en aquest context?', 'Una quota fixa de ' + q + ' € encara que no juguis cap partida', ['El preu de cada partida', 'El preu de ' + a + ' partides'], 'Què passa quan x = 0?', 'Quota fixa de ' + q + ' €; cada partida, ' + pr + ' € més')
        ]
      };
    }
    var m = nz(r, -4, 4), n = r.int(-6, 6), x1 = r.int(-4, 1), x2 = x1 + r.int(1, 4), xk = r.int(3, 9);
    if (i % 4 === 1 && r.bool()) { m = r.pick([0.5, -0.5, 1.5]); x1 = 2 * r.int(-2, 0); x2 = x1 + 2 * r.int(1, 2); }
    var y1 = m * x1 + n, y2 = m * x2 + n, gr = kind === 'grafica';
    if (gr) { m = nz(r, -2, 2); n = r.int(-3, 3); x1 = r.int(-3, -1); x2 = x1 + r.int(2, 3); y1 = m * x1 + n; y2 = m * x2 + n; }
    return {
      title: gr ? 'Recta a la gràfica' : 'Recta per dos punts',
      ctx: gr ? 'La recta passa pels dos punts marcats. Llegeix-los i troba\'n l\'equació.' : 'Troba l\'equació de la recta que passa per <b>A' + ptT(x1, y1) + '</b> i <b>B' + ptT(x2, y2) + '</b>.' + NOTA,
      fig: gr ? plot({ x0: -6, x1: 6, y0: -10, y1: 10, ly: 2, fns: [{ f: function (x) { return m * x + n; } }], dots: [{ x: x1, y: y1 }, { x: x2, y: y2 }] }) : undefined,
      steps: [
        gr ? { q: 'Escriu els dos punts (el de l\'esquerra primer).', parts: pt(x1, y1).concat(['  i  ']).concat(pt(x2, y2)), hint: 'Primer la x, després la y.', show: 'A' + ptT(x1, y1) + ' i B' + ptT(x2, y2) }
           : { q: 'Calcula el pendent: m = ' + U.frac('y₂ − y₁', 'x₂ − x₁') + ' (és la TVM entre A i B).', parts: ['m = ', { ans: m, w: 4 }], hint: 'Resta les y i resta les x en el mateix ordre.', show: 'm = ' + U.frac(fmt(y2) + ' − (' + fmt(y1) + ')', fmt(x2) + ' − (' + fmt(x1) + ')') + ' = ' + fmt(m) },
        gr ? { q: 'Calcula el pendent.', parts: ['m = ', { ans: m, w: 4 }], hint: 'Variació de y entre variació de x.', show: 'm = ' + fmt(m) }
           : { q: 'Substitueix A a y = ' + fmt(m) + 'x + n i troba n.', parts: ['n = ', { ans: n, w: 4 }], hint: fmt(y1) + ' = ' + fmt(m) + ' · (' + fmt(x1) + ') + n. Aïlla n.', show: 'n = ' + fmt(n) },
        gr ? { q: 'Troba n.', parts: ['n = ', { ans: n, w: 4 }], hint: 'Substitueix un punt a y = mx + n (o mira on talla l\'eix Y).', show: 'n = ' + fmt(n) }
           : { q: 'Escriu la recta.', parts: ['y = ', { ans: m, w: 4 }, 'x + ', { ans: n, w: 4 }], hint: 'y = mx + n.', show: 'y = ' + afiT(m, n) },
        gr ? { q: 'Equació de la recta i valor per a x = ' + xk + ':', parts: ['y = ', { ans: m, w: 3 }, 'x + ', { ans: n, w: 3 }, ' → y(' + xk + ') = ', { ans: m * xk + n, w: 4 }], hint: 'Primer l\'equació; després substitueix.', show: 'y = ' + afiT(m, n) + ' → y(' + xk + ') = ' + fmt(m * xk + n) }
           : { q: 'Comprova: el punt C(' + xk + ', ?) també és de la recta. Quant val la y?', parts: ['y = ', { ans: m * xk + n, w: 5 }], hint: 'Substitueix x = ' + xk + ' a la recta que has trobat.', show: 'C' + ptT(xk, m * xk + n) }
      ]
    };
  }

  // ---------- F3 · Quin servidor contractem? (dues tarifes afins) ----------
  function genF3(r, i) {
    var pA, pB, FA, FB, xs;
    do { pA = r.pick([2, 3, 4, 5]); pB = pA + r.pick([1, 2, 3, 4]); FB = r.pick([0, 0, 10, 20]); xs = r.int(4, 20); FA = FB + (pB - pA) * xs; } while (FA > 200);
    var cost = FA + pA * xs, lo = Math.max(1, xs - r.int(2, 4)), named = ['Pixel Host', 'NubeGame', 'ServiCat', 'LagZero'], nA = r.pick(named.slice(0, 2)), nB = r.pick(named.slice(2));
    var rec = 'Fins a ' + xs + ' mil jugadors, ' + nB + '; a partir de ' + xs + ' mil, ' + nA;
    return {
      title: i % 2 ? 'Tarifes de servidor' : 'Quin servidor contractem?',
      ctx: 'x = milers de jugadors al mes, y = cost (€).<br><b>' + nA + '</b>: ' + FA + ' € fixos al mes i ' + pA + ' € per cada miler de jugadors.<br><b>' + nB + '</b>: ' + (FB ? FB + ' € fixos i ' : '') + pB + ' € per cada miler de jugadors.',
      steps: [
        { q: 'Escriu les dues funcions.', parts: [nA + ': y = ', { ans: pA, w: 3 }, 'x + ', { ans: FA, w: 4 }, '\n', nB + ': y = ', { ans: pB, w: 3 }, 'x + ', { ans: FB, w: 4 }], hint: 'El preu per miler multiplica la x; la quota fixa va sola (0 si no n\'hi ha).', show: nA + ': y = ' + afiT(pA, FA) + ' · ' + nB + ': y = ' + afiT(pB, FB) },
        { q: 'Iguala les dues expressions i troba la x del punt de tall.', parts: ['x = ', { ans: xs, w: 3 }, ' mil jugadors'], hint: 'Passa les x a un costat i els nombres a l\'altre.', show: afiT(pA, FA) + ' = ' + afiT(pB, FB) + ' → x = ' + xs },
        { q: 'Escriu el punt de tall (x, y).', parts: pt(xs, cost), hint: 'Substitueix la x a qualsevol de les dues funcions.', show: ptT(xs, cost) + ': amb ' + xs + ' mil jugadors, les dues costen ' + cost + ' €' },
        ch(r, 'Quina recomanació faries?', rec, ['Fins a ' + xs + ' mil jugadors, ' + nA + '; a partir de ' + xs + ' mil, ' + nB, 'Sempre ' + nB + ', perquè té menys quota fixa'], 'Calcula el cost de totes dues amb ' + lo + ' mil jugadors i mira quina és més barata abans del tall.', rec)
      ],
      after: plot({ x0: 0, x1: 2 * xs, y0: 0, y1: Math.max(FA + pA * 2 * xs, FB + pB * 2 * xs) * 1.05, sx: xs > 10 ? 4 : 2, lx: xs > 10 ? 8 : 4, sy: 20, ly: cost > 150 ? 100 : 40, xl: 'milers de jugadors', yl: '€', fns: [{ f: function (x) { return FA + pA * x; } }, { f: function (x) { return FB + pB * x; }, cls: 'cvB' }], dots: [{ x: xs, y: cost, cls: 'gold' }] })
    };
  }

  // ---------- F4 · Laboratori del salt (paràbola: vèrtex, zeros, eix; què fan a i b) ----------
  function genF4(r, i) {
    var a = r.pick([-2, -1, 1, 2]), p = r.int(-5, 2), q = p + 2 * r.int(1, 3), xv = (p + q) / 2, b = -a * (p + q), c = a * p * q, yv = a * (xv - p) * (xv - q);
    var last = [
      { q: 'Eix de simetria:', parts: ['x = ', { ans: xv, w: 3 }], hint: 'És la recta vertical que passa pel vèrtex.', show: 'Eix: x = ' + fmt(xv) },
      { q: 'Talls amb l\'eix X (de petit a gran):', parts: pt(p, 0).concat(['  i  ']).concat(pt(q, 0)), hint: 'Resol ' + P([a, b, c]) + ' = 0 amb la fórmula.', show: ptT(p, 0) + ' i ' + ptT(q, 0) + ' (simètrics respecte de x = ' + fmt(xv) + ')' },
      ch(r, 'Si canviem a = ' + fmt(a) + ' per a = ' + fmt(3 * a) + ' (b i c iguals), què passa?', 'La paràbola es fa més estreta' + (b ? ' (i el vèrtex es mou)' : ''), ['La paràbola es fa més ampla', 'Es gira cap per avall'], 'Quan |a| és més gran, la y creix més de pressa.', 'Més estreta: |a| més gran'),
      ch(r, 'Si canviem el signe de b (b = ' + fmt(-b) + '), on anirà el vèrtex?', 'A x = ' + fmt(-xv) + ': el simètric respecte de l\'eix Y', ['No es mou', 'A y = ' + fmt(-yv)], 'x<sub>v</sub> = −b / 2a: què passa si canvies el signe de b?', 'x<sub>v</sub> passa a ' + fmt(-xv))
    ][i % 4];
    if (xv === 0 && i % 4 === 3) last = { q: 'Eix de simetria:', parts: ['x = ', { ans: 0, w: 3 }], hint: 'Recta vertical pel vèrtex.', show: 'Eix: x = 0' };
    return {
      title: ['Laboratori: forma i vèrtex', 'Laboratori: talls', 'Laboratori: què fa a?', 'Laboratori: què fa b?'][i % 4],
      ctx: 'Estudia la paràbola:<div class="big">y = ' + P([a, b, c]) + '</div>',
      steps: [
        ch(r, 'Quina forma té?', a > 0 ? '∪ (obre cap amunt): té un mínim' : '∩ (obre cap avall): té un màxim', [a > 0 ? '∩ (obre cap avall): té un màxim' : '∪ (obre cap amunt): té un mínim', 'És una recta'], 'Mira el signe de a, el nombre que multiplica x².', a > 0 ? 'a > 0 → ∪' : 'a < 0 → ∩'),
        { q: 'Tall amb l\'eix Y:', parts: pt(0, c), hint: 'x = 0: queda només c.', show: ptT(0, c) },
        { q: 'Vèrtex: x<sub>v</sub> = ' + U.frac('−b', '2a') + ' i y<sub>v</sub> = f(x<sub>v</sub>).', parts: ['V'].concat(pt(xv, yv)), hint: 'a = ' + fmt(a) + ', b = ' + fmt(b) + '. Després substitueix x<sub>v</sub> a la funció.', show: 'x<sub>v</sub> = ' + U.frac(fmt(-b), fmt(2 * a)) + ' = ' + fmt(xv) + ' → V' + ptT(xv, yv) },
        last
      ],
      after: plot({ x0: Math.min(p, 0) - 2, x1: Math.max(q, 0) + 2, y0: Math.min(0, yv, c) - 2, y1: Math.max(0, yv, c) + 2, sy: Math.max(Math.abs(yv), Math.abs(c)) > 12 ? 4 : 2, fns: [{ f: function (x) { return a * x * x + b * x + c; } }], dots: [{ x: xv, y: yv, cls: 'gold' }, { x: 0, y: c }, { x: p, y: 0 }, { x: q, y: 0 }], extra: function (X, Y) { return '<line x1="' + X(xv) + '" y1="0" x2="' + X(xv) + '" y2="400" class="dsh2"/>'; } })
    };
  }

  // ---------- F5 · Salta el mur! (vèrtex amb −b/(2a) i talls en context) ----------
  function genF5(r, i) {
    var v = r.pick([10, 20, 30]), h0 = r.pick([0, 5, 10, 15]), tv = v / 10, H = function (t) { return -5 * t * t + v * t + h0; }, hm = H(tv);
    var tw = r.pick([0.5, 1, 1.5, 2].filter(function (t) { return t < 2 * tv + 0.3; })), Hw = H(tw), wall = Math.max(5, Math.round(Hw + (r.bool() ? -1 : 1) * r.pick([2, 3, 5]))), passa = Hw > wall;
    return {
      title: h0 ? 'Salta des de la plataforma' : 'Salta el mur!',
      ctx: 'El salt del personatge segueix <b>h(t) = ' + P([-5, v, h0], 't') + '</b> (h en metres, t en segons). Hi ha un <b>mur de ' + wall + ' m</b> a l\'instant <b>t = ' + fmt(tw) + ' s</b>.',
      steps: [
        { q: 'En quin instant arriba al punt més alt? Fes servir t<sub>v</sub> = ' + U.frac('−b', '2a') + '.', parts: ['t = ', { ans: tv, w: 4 }, ' s'], hint: 'a = −5 i b = ' + v + '. Compte amb els signes.', show: 't<sub>v</sub> = ' + U.frac('−' + v, '2 · (−5)') + ' = ' + fmt(tv) + ' s' },
        { q: 'Quina altura màxima arriba?', parts: [{ ans: hm, w: 4 }, ' m'], hint: 'Substitueix t<sub>v</sub> a h(t).', show: 'h(' + fmt(tv) + ') = ' + fmt(hm) + ' m' },
        { q: 'Quina altura té a t = ' + fmt(tw) + ' s?', parts: [{ ans: Hw, w: 5 }, ' m'], hint: 'Substitueix t = ' + fmt(tw) + '. Primer el quadrat.', show: 'h(' + fmt(tw) + ') = ' + fmt(Hw) + ' m' },
        ch(r, 'Supera el mur?', passa ? 'Sí: a t = ' + fmt(tw) + ' s és a ' + fmt(Hw) + ' m, més que ' + wall + ' m' : 'No: a t = ' + fmt(tw) + ' s és a ' + fmt(Hw) + ' m, menys que ' + wall + ' m', [passa ? 'No: a t = ' + fmt(tw) + ' s és a ' + fmt(Hw) + ' m, menys que ' + wall + ' m' : 'Sí: a t = ' + fmt(tw) + ' s és a ' + fmt(Hw) + ' m, més que ' + wall + ' m', 'Sí, perquè l\'altura màxima és més gran que el mur'], 'El que compta és l\'altura <b>a l\'instant</b> del mur, no l\'altura màxima.', passa ? 'Supera el mur' : 'Xoca amb el mur')
      ],
      after: plot({ x0: 0, x1: (v + Math.sqrt(v * v + 20 * h0)) / 10 + 0.5, y0: 0, y1: hm + 5, sx: 0.5, lx: 1, sy: 5, ly: 10, xl: 't (s)', yl: 'h (m)', fns: [{ f: H, a: 0, b: (v + Math.sqrt(v * v + 20 * h0)) / 10 }], dots: [{ x: tv, y: hm, cls: 'gold' }], extra: function (X, Y) { return '<rect x="' + (X(tw) - 4) + '" y="' + Y(wall) + '" width="8" height="' + (Y(0) - Y(wall)) + '" class="mur"/>'; } })
    };
  }

  // ---------- F6 · El preu òptim (màxim d'una quadràtica en context) ----------
  function genF6(r, i) {
    var k = r.pick([2, 4, 5, 10]), pv = r.int(3, 12), A = 2 * k * pv, Imax = pv * (A - k * pv), units = A - k * pv;
    return {
      title: 'El preu de la skin',
      ctx: 'Si una skin costa <b>p euros</b>, se\'n venen <b>N(p) = ' + A + ' − ' + k + 'p</b> cada dia. Els ingressos són <b>I(p) = p · N(p)</b>.',
      steps: [
        { q: 'Desenvolupa els ingressos.', parts: ['I(p) = ', { ans: -k, w: 3 }, 'p² + ', { ans: A, w: 4 }, 'p'], hint: 'Multiplica p per cada terme del parèntesi.', show: 'I(p) = p(' + A + ' − ' + k + 'p) = ' + P([-k, A, 0], 'p') },
        { q: 'A quin preu els ingressos són màxims?', parts: ['p = ', { ans: pv, w: 3 }, ' €'], hint: 'Vèrtex: −b / 2a, amb a = ' + fmt(-k) + ' i b = ' + A + '.', show: 'p<sub>v</sub> = ' + U.frac('−' + A, '2 · (' + fmt(-k) + ')') + ' = ' + pv + ' €' },
        { q: 'Quants ingressos s\'obtenen cada dia a aquest preu?', parts: [{ ans: Imax, w: 5 }, ' €'], hint: 'Substitueix p<sub>v</sub> a I(p).', show: 'I(' + pv + ') = ' + fmt(Imax) + ' €' },
        { q: 'Quantes skins es venen a aquest preu?', parts: [{ ans: units, w: 4 }, ' skins'], hint: 'Fes servir N(p).', show: 'N(' + pv + ') = ' + units + ' skins/dia' }
      ],
      after: plot({ x0: 0, x1: 2 * pv + 1, y0: 0, y1: Imax * 1.15, sx: 1, lx: pv > 6 ? 4 : 2, sy: Imax > 500 ? 100 : 50, ly: Imax > 500 ? 200 : 100, xl: 'p (€)', yl: 'I (€)', fns: [{ f: function (p) { return p * (A - k * p); }, a: 0, b: 2 * pv }], dots: [{ x: pv, y: Imax, cls: 'gold' }] })
    };
  }

  // ---------- F7 · Seguidors que es disparen (exponencial amb percentatges) ----------
  function genF7(r, i) {
    var up = i % 4 !== 1 && i % 4 !== 3 ? true : false, pc = up ? r.pick([10, 20, 25, 50]) : r.pick([10, 20, 25, 30]), b = U.clean(up ? 1 + pc / 100 : 1 - pc / 100);
    var N0 = up ? r.pick([200, 500, 800, 1000]) : r.pick([1000, 2000, 5000]), t = r.int(3, 6), Nt = U.round(N0 * Math.pow(b, t), 0);
    var what = up ? ['seguidors del canal', 'setmana', 'setmanes'] : ['jugadors actius', 'mes', 'mesos'];
    return {
      title: up ? 'Seguidors que es disparen' : 'Jugadors que marxen',
      ctx: 'Un estudi té <b>' + fmt(N0) + ' ' + what[0] + '</b> i cada ' + what[1] + ' ' + (up ? 'augmenten' : 'disminueixen') + ' un <b>' + pc + ' %</b>.',
      steps: [
        { q: 'Per quin nombre es multiplica cada ' + what[1] + '? (índex de variació)', parts: ['× ', { ans: b, w: 5 }], hint: (up ? 'Augmentar' : 'Disminuir') + ' un ' + pc + ' % és multiplicar per 1 ' + (up ? '+' : '−') + ' ' + pc + '/100.', show: (up ? '+' : '−') + pc + ' % → × ' + fmt(b) },
        { q: 'Escriu la funció (x = ' + what[2] + ').', parts: ['y = ', { ans: N0, w: 5 }, ' · ', { ans: b, w: 5 }, '<sup>x</sup>'], hint: 'y = valor inicial · (índex)<sup>x</sup>.', show: 'y = ' + fmt(N0) + ' · ' + fmt(b) + '<sup>x</sup>' },
        { q: 'Quants n\'hi haurà al cap de ' + t + ' ' + what[2] + '? (arrodoneix a les unitats)', parts: ['y = ', { ans: Nt, w: 6, tol: 1 }], hint: 'Calculadora: tecla ^ per a la potència.', show: fmt(N0) + ' · ' + fmt(b) + '<sup>' + t + '</sup> ≈ ' + fmt(Nt) },
        ch(r, 'Per què no és una funció afí?', 'Perquè cada ' + what[1] + ' es multiplica pel mateix nombre, no se suma la mateixa quantitat', ['Perquè la gràfica passa per (0, 0)', 'Perquè ' + (up ? 'creix' : 'decreix')], 'Compara: afí → se suma sempre el mateix · exponencial → es multiplica sempre pel mateix.', 'Es multiplica per ' + fmt(b) + ' cada ' + what[1] + ': és exponencial')
      ],
      after: plot({ x0: 0, x1: t + 1, y0: 0, y1: Math.max(N0, Nt) * 1.15, sx: 1, sy: Math.max(N0, Nt) > 3000 ? 500 : 200, ly: Math.max(N0, Nt) > 3000 ? 1000 : 400, xl: up ? 'setmanes' : 'mesos', fns: [{ f: function (x) { return N0 * Math.pow(b, x); }, a: 0, b: t + 1 }], dots: [0, 1, 2, 3, 4, 5, 6].filter(function (x) { return x <= t; }).map(function (x) { return { x: x, y: N0 * Math.pow(b, x) }; }) })
    };
  }

  // ---------- F8 · Quin model? (diferències, quocients o productes; proporcionalitat inversa) ----------
  var MODELS = ['Afí', 'Quadràtica', 'Exponencial', 'Proporcionalitat inversa'];
  var CONST = ['Les primeres diferències', 'Les segones diferències', 'Els quocients entre valors seguits', 'Els productes x · y'];
  // «Escala» de diferències: la fila de les y, a sota les primeres diferències i, si cal, les segones
  function escala(ys, lvl) {
    var d1 = [], d2 = [], k, row = function (cells, cls) { return '<tr class="' + cls + '">' + cells.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; };
    for (k = 1; k < ys.length; k++) d1.push(ys[k] - ys[k - 1]);
    for (k = 1; k < d1.length; k++) d2.push(d1[k] - d1[k - 1]);
    var sg = function (v) { return (v >= 0 ? '+' : '') + fmt(v); }, n = ys.length * 2 - 1, r1 = [], r2 = [], r3 = [];
    for (k = 0; k < n; k++) {
      r1.push(k % 2 ? '' : '<b>' + fmt(ys[k / 2]) + '</b>');
      r2.push(k % 2 ? '<span class="e1">' + sg(d1[(k - 1) / 2]) + '</span>' : (k && k < n - 1 ? '' : ''));
      r3.push(k % 2 === 0 && k > 0 && k < n - 1 ? '<span class="e2">' + sg(d2[k / 2 - 1]) + '</span>' : '');
    }
    return '<div class="tblscroll"><table class="escala">' + row(r1, 'ey') + (lvl >= 1 ? row(r2, 'ed1') : '') + (lvl >= 2 ? row(r3, 'ed2') : '') + '</table></div>' +
      '<p class="small">' + (lvl >= 1 ? '<span class="e1">■</span> primeres diferències' : '') + (lvl >= 2 ? ' · <span class="e2">■</span> segones diferències' : '') + '</p>';
  }
  function genF8(r, i) {
    // Ordre: 1r afí (guiat), 2n quadràtica pas a pas (segones diferències des de zero), després exponencial i inversa
    var kind = i === 0 ? 0 : i === 1 ? 1 : (i === 2) === r.bool() ? 2 : 3;
    var xs = kind === 3 ? [1, 2, 3, 4] : [0, 1, 2, 3], ys, next, nx = xs[3] + 1, f;
    if (kind === 0) { var m = nz(r, -6, 9), n = r.int(1, 30) + (m < 0 ? -5 * m : 0); f = function (x) { return m * x + n; }; }
    if (kind === 1) { var c = r.int(0, 10), aa = r.pick([1, 2, 3]), bq = r.int(0, 3); f = function (x) { return aa * x * x + bq * x + c; }; }
    if (kind === 2) { var a0 = r.pick([2, 3, 5, 10]), bb = r.pick([2, 3]); f = function (x) { return a0 * Math.pow(bb, x); }; }
    if (kind === 3) { var K = r.pick([60, 120, 240]); f = function (x) { return K / x; }; }
    ys = xs.map(f); next = f(nx);
    var d = [ys[1] - ys[0], ys[2] - ys[1], ys[3] - ys[2]];
    var ctxs = ['Monedes segons els minuts', 'Altura d\'un salt (en píxels) segons els fotogrames', 'Còpies d\'un virus del joc segons les hores', 'Temps per carregar segons els servidors en paral·lel'];
    var step1 = { q: 'Calcula les primeres diferències: cada valor de y menys l\'anterior.', parts: [{ ans: d[0], w: 4 }, ', ', { ans: d[1], w: 4 }, ', ', { ans: d[2], w: 4 }], hint: 'Primera: ' + fmt(ys[1]) + ' − ' + fmt(ys[0]) + '. Després fes el mateix amb cada parella de valors seguits (amb signe).', show: 'Primeres diferències: ' + d.map(fmt).join(', ') + escala(ys, 1) };
    if (kind === 1) {
      var e = [d[1] - d[0], d[2] - d[1]], d4 = d[2] + e[1];
      return {
        title: 'Quin model? Les segones diferències',
        ctx: ctxs[1] + ':' + G.tbl('x', xs, 'y', ys) + '<p class="small">Quan les primeres diferències <b>no</b> són iguals, encara no saps quin model és. Calcularàs les «diferències de les diferències».</p>',
        steps: [
          step1,
          { q: 'Les primeres diferències no són iguals. Fes el mateix amb elles: resta cada diferència menys l\'anterior. Són les <b>segones diferències</b>.', parts: [{ ans: e[0], w: 4 }, ', ', { ans: e[1], w: 4 }], hint: 'Ara treballa només amb la fila de les primeres diferències (' + d.map(fmt).join(', ') + '): ' + fmt(d[1]) + ' − ' + fmt(d[0]) + ' i ' + fmt(d[2]) + ' − ' + fmt(d[1]) + '.', show: 'Segones diferències: ' + e.map(fmt).join(', ') + ' → <b>són iguals</b>' + escala(ys, 2) },
          { q: 'Les segones diferències són constants. Quin model és?', choices: MODELS, ans: 1, hint: 'Primeres diferències constants → afí. Segones diferències constants → …', show: 'Quadràtica (una paràbola): els salts creixen sempre el mateix' },
          { q: 'Predicció: quant valdrà y per a x = ' + nx + '?', parts: ['y = ', { ans: next, w: 6 }], hint: 'Fes l\'escala al revés: la propera primera diferència és l\'última (' + fmt(d[2]) + ') més la segona diferència (' + fmt(e[1]) + '). Després suma-la a l\'últim valor de y.', show: 'Propera diferència: ' + fmt(d[2]) + ' + ' + fmt(e[1]) + ' = ' + fmt(d4) + ' → y(' + nx + ') = ' + fmt(ys[3]) + ' + ' + fmt(d4) + ' = ' + fmt(next) + escala(ys.concat([next]), 2) }
        ]
      };
    }
    return {
      title: 'Quin model?', ctx: ctxs[kind] + ':' + G.tbl('x', xs, 'y', ys),
      steps: [
        step1,
        { q: 'Què és constant en aquesta taula?', choices: CONST, ans: kind, hint: 'Si les primeres diferències no són iguals, prova (per ordre): les segones diferències, els quocients (y₂ : y₁…) i els productes x · y.', show: CONST[kind] + (kind === 2 ? ': × ' + fmt(ys[1] / ys[0]) : kind === 3 ? ': ' + fmt(xs[0] * ys[0]) : ': ' + fmt(d[0])) },
        { q: 'Quin model hi correspon?', choices: MODELS, ans: kind, hint: 'Primeres diferències → afí · segones diferències → quadràtica · quocients → exponencial · productes → inversa.', show: MODELS[kind] },
        { q: 'Predicció: quant valdrà y per a x = ' + nx + '?', parts: ['y = ', { ans: next, w: 6 }], hint: 'Continua el patró que és constant.', show: 'y(' + nx + ') = ' + fmt(next) }
      ]
    };
  }

  // ---------- F9 · Caça de bugs del N5 ----------
  function genF9(r, i) {
    var kind = i % 5, Q = 'On és el bug?';
    if (kind === 0) {
      var x1 = r.int(-3, 1), x2 = x1 + r.pick([2, 4]), m = r.pick([3, 4, 5, -3]), n = r.int(-5, 5), y1 = m * x1 + n, y2 = m * x2 + n;
      var o = G.opts(r, 'Ha posat les x a dalt i les y a baix: el pendent és la variació de y entre la de x', ['Ha restat en ordre diferent', 'No hi ha cap error']);
      return { title: 'Bug: el pendent girat', ctx: 'Pendent de la recta per A' + ptT(x1, y1) + ' i B' + ptT(x2, y2) + '.<br><b>Resposta del Pau:</b> «m = ' + U.frac(fmt(x2) + ' − (' + fmt(x1) + ')', fmt(y2) + ' − (' + fmt(y1) + ')') + ' = ' + fmt(U.round((x2 - x1) / (y2 - y1), 3)) + '»',
        steps: [{ q: Q, choices: o.choices, ans: o.ans, hint: 'm = (y₂ − y₁) / (x₂ − x₁).', show: 'Fracció girada' }, { q: 'Pendent correcte:', parts: ['m = ', { ans: m, w: 3 }], hint: 'Variació de y a dalt.', show: 'm = ' + fmt(m) }] };
    }
    if (kind === 1) {
      var a = r.pick([1, 2, -1, -2]), xv = nz(r, -4, 4), b = -2 * a * xv, c = r.int(-5, 5);
      var o1 = G.opts(r, 'Ha oblidat el signe menys: x<sub>v</sub> = −b / 2a', ['Havia de dividir per a, no per 2a', 'No hi ha cap error']);
      return { title: 'Bug: el vèrtex', ctx: 'Vèrtex de y = ' + P([a, b, c]) + '.<br><b>Resposta de la Queralt:</b> «x<sub>v</sub> = ' + U.frac(fmt(b), '2 · ' + (a < 0 ? '(' + fmt(a) + ')' : fmt(a))) + ' = ' + fmt(-xv) + '»',
        steps: [{ q: Q, choices: o1.choices, ans: o1.ans, hint: 'Repassa la fórmula del vèrtex.', show: 'Falta el signe de −b' }, { q: 'x<sub>v</sub> correcta:', parts: ['x<sub>v</sub> = ', { ans: xv, w: 3 }], hint: '−(' + fmt(b) + ') / (2 · ' + fmt(a) + ')', show: 'x<sub>v</sub> = ' + fmt(xv) }] };
    }
    if (kind === 2) {
      var pc = r.pick([5, 10, 15, 20, 30]), N0 = r.pick([100, 400, 500]);
      var o2 = G.opts(r, 'Un augment del ' + pc + ' % multiplica per ' + fmt(U.clean(1 + pc / 100)) + ', no per ' + fmt(pc / 100), ['El valor inicial ha d\'anar a l\'exponent', 'No hi ha cap error']);
      return { title: 'Bug: l\'índex', ctx: N0 + ' seguidors augmenten un ' + pc + ' % cada setmana.<br><b>Resposta del Roc:</b> «y = ' + N0 + ' · ' + fmt(pc / 100) + '<sup>x</sup>»',
        steps: [{ q: Q, choices: o2.choices, ans: o2.ans, hint: 'Què passaria amb ' + fmt(pc / 100) + '<sup>x</sup>: creix o decreix?', show: 'Índex equivocat' }, { q: 'Índex correcte:', parts: ['y = ' + N0 + ' · ', { ans: U.clean(1 + pc / 100), w: 5 }, '<sup>x</sup>'], hint: '1 + ' + pc + '/100', show: 'y = ' + N0 + ' · ' + fmt(U.clean(1 + pc / 100)) + '<sup>x</sup>' }] };
    }
    if (kind === 3) {
      var m3 = nz(r, -4, 4), n3 = nz(r, -8, 8);
      var o3 = G.opts(r, 'La n és el tall amb l\'eix Y: el punt és (0, n)', ['La n és el pendent', 'No hi ha cap error']);
      return { title: 'Bug: l\'ordenada', ctx: 'On talla l\'eix Y la recta y = ' + afiT(m3, n3) + '?<br><b>Resposta de la Sara:</b> «A (' + fmt(n3) + ', 0)»',
        steps: [{ q: Q, choices: o3.choices, ans: o3.ans, hint: 'A l\'eix Y, quina coordenada és 0?', show: 'Coordenades girades' }, { q: 'Tall correcte:', parts: pt(0, n3), hint: 'x = 0.', show: ptT(0, n3) }] };
    }
    var K = r.pick([60, 120, 180]), xs = [1, 2, 3, 6];
    var o4 = G.opts(r, 'Que una funció decreixi no vol dir que sigui afí: aquí x · y és constant, és proporcionalitat inversa', ['Havia de ser exponencial', 'No hi ha cap error']);
    return { title: 'Bug: el model', ctx: G.tbl('x', xs, 'y', xs.map(function (x) { return K / x; })) + '<b>Resposta del Teo:</b> «Com que decreix, és afí amb pendent negatiu.»',
      steps: [{ q: Q, choices: o4.choices, ans: o4.ans, hint: 'Calcula x · y per a cada columna.', show: 'És inversa' }, { q: 'Quant val la constant k = x · y?', parts: ['k = ', { ans: K, w: 4 }], hint: 'Multiplica una x per la seva y.', show: 'y = ' + K + ' / x' }] };
  }

  var FASES = [genF1, genF2, genF3, genF4, genF5, genF6, genF7, genF8, genF9];
  CGS.NIVELLS = CGS.NIVELLS || [];
  CGS.NIVELLS.push({
    id: 'N5', temporada: 2, obre: 20270202, bossDia: 'dc 24/2', estudiFile: 'estudi-2a.html',
    nom: 'Nivell 5 · Els models del joc', sub: 'Tipus de funcions: afí, quadràtica, exponencial i proporcionalitat inversa',
    missions: [
      { id: 'N5M1', fase: 1, titol: 'La barra d\'energia', sabers: 'Lineal i afí: pendent i ordenada a l\'origen', n: 4, gen: genF1, estudi: 'n5-afi',
        teoria: '<b>Afí</b>: y = mx + n. m = pendent (el que canvia y quan x augmenta 1), n = ordenada a l\'origen, punt (0, n).<br><b>Lineal</b>: y = mx (passa per l\'origen). <b>Constant</b>: y = n.<br>m > 0 creixent · m < 0 decreixent. En context, m porta unitats (%/s, €/partida).' },
      { id: 'N5M2', fase: 2, titol: 'Recta per dos punts', sabers: 'Pendent com a TVM i y = mx + n', n: 4, gen: genF2, estudi: 'n5-rectes',
        teoria: 'm = ' + U.frac('y₂ − y₁', 'x₂ − x₁') + ' (la TVM entre els dos punts).<br>Després substitueix un punt a y = mx + n i aïlla n.<br>A(1, 3), B(4, 9): m = 6/3 = 2 → 3 = 2 · 1 + n → n = 1 → y = 2x + 1.' },
      { id: 'N5M3', fase: 3, titol: 'Quin servidor contractem?', sabers: 'Dues tarifes afins: punt de tall i recomanació per trams', n: 4, gen: genF3, estudi: 'n5-tarifes',
        teoria: 'Cada tarifa: y = (preu per unitat) · x + (quota fixa).<br>Punt de tall: iguala les dues expressions. Abans i després del tall, la més barata canvia: recomana per trams.' },
      { id: 'N5M4', fase: 4, titol: 'Laboratori del salt', sabers: 'Paràbola: vèrtex, zeros, eix de simetria; què fan a i b', n: 4, gen: genF4, estudi: 'n5-quadratica',
        teoria: 'y = ax² + bx + c. a > 0 → ∪ · a < 0 → ∩. Com més gran és |a|, més estreta.<br>Vèrtex: x<sub>v</sub> = −b / 2a; y<sub>v</sub> = f(x<sub>v</sub>). Eix: x = x<sub>v</sub>.<br>Talls: (0, c) i les solucions de ax² + bx + c = 0.' },
      { id: 'N5M5', fase: 5, titol: 'Salta el mur!', sabers: 'Vèrtex amb −b/(2a) i altures en context', n: 4, gen: genF5, estudi: 'n5-maxims',
        teoria: 'h(t) = −5t² + vt + h<sub>0</sub>. L\'instant del punt més alt: t<sub>v</sub> = −b / 2a. L\'altura màxima: h(t<sub>v</sub>).<br>Per saber si supera un mur, mira l\'altura <b>a l\'instant del mur</b>.' },
      { id: 'N5M6', fase: 6, titol: 'El preu òptim', sabers: 'Màxim d\'una quadràtica en context (ingressos d\'una skin)', n: 4, gen: genF6, estudi: 'n5-maxims',
        teoria: 'Ingressos = preu · unitats venudes. Si les unitats baixen quan puja el preu, surt una paràbola ∩.<br>El preu òptim és x<sub>v</sub> = −b / 2a; els ingressos màxims, I(x<sub>v</sub>).' },
      { id: 'N5M7', fase: 7, titol: 'Seguidors que es disparen', sabers: 'Exponencial amb percentatges (creixement i decreixement)', n: 4, gen: genF7, estudi: 'n5-exponencial',
        teoria: 'y = a · b<sup>x</sup>: a = valor inicial, b = índex de variació.<br>+20 % → b = 1,2 · −20 % → b = 0,8. Cada pas es <b>multiplica</b> per b (no se suma).' },
      { id: 'N5M8', fase: 8, titol: 'Quin model?', sabers: 'Diferències, quocients o productes; proporcionalitat inversa', n: 4, gen: genF8, estudi: 'n5-model',
        teoria: '<b>Primeres diferències</b>: cada y menys l\'anterior. Si són iguals → <b>afí</b>.<br><b>Segones diferències</b>: si les primeres no són iguals, resta-les entre elles. Si ara són iguals → <b>quadràtica</b>.' + escala([1, 4, 9, 16], 2) +
          'Si no: quocients constants (y₂ : y₁…) → <b>exponencial</b> · productes x · y constants → <b>proporcionalitat inversa</b>, y = k / x.' },
      { id: 'N5M9', fase: 9, opcional: true, titol: 'Entrenament · Caça de bugs del N5', sabers: 'Errors típics amb els models (opcional, per entrenar)', n: 5, gen: genF9,
        teoria: 'Bugs típics: pendent girat (x a dalt) · vèrtex sense el signe de −b · índex 0,2 en lloc de 1,2 · tall amb l\'eix Y escrit (n, 0) · dir «afí» només perquè decreix.' },
      { id: 'N5B', fase: 10, boss: true, titol: 'BOSS del Nivell 5', sabers: 'Entrenament del boss: un exercici de cada fase, sense pistes', n: 8,
        gen: function (r, i, used) { return FASES[i](r, r.int(0, 3), used); },
        teoria: 'Al boss no hi ha pistes. Pots fer servir el formulari. Recorda les unitats als pendents i als resultats.' }
    ]
  });
})(CGS);
