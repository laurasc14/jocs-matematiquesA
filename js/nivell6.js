/* NIVELL 6 · El mapa del joc — Temporada 2: mesura (Pitàgores, semblança i escales, Tales, altures inaccessibles i pendents) */
(function (U) {
  var fmt = U.fmt, G = CGS.G, ch = G.ch;
  var r2 = function (x) { return U.round(x, 2); };
  var de = function (x) { return /^1([,.]|$)/.test(String(x)) || /^11/.test(String(x)) ? 'd\'' : 'de '; };  // «d'1,5 m» però «de 2 m»
  var svg = function (w, h, inner, label) { return '<svg class="fig fn" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + (label || 'Figura') + '">' + inner + '</svg>'; };
  var tx = function (x, y, t, cls, anchor) { return '<text x="' + x + '" y="' + y + '" class="' + (cls || 'txt') + '"' + (anchor ? ' text-anchor="' + anchor + '"' : '') + '>' + t + '</text>'; };
  var ln = function (x1, y1, x2, y2, cls) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" class="' + (cls || 'cvA') + '"/>'; };
  var sq = function (x, y) { return '<polyline points="' + (x - 12) + ',' + y + ' ' + (x - 12) + ',' + (y - 12) + ' ' + x + ',' + (y - 12) + '" class="thin"/>'; };

  // Figures
  function figTri(b, c, la, lb, lc) { // triangle rectangle: catets b (horitzontal) i c (vertical)
    var s = 220 / Math.max(b, c * 1.4), W = b * s, H = c * s;
    return svg(300, H + 60, '<polygon points="30,' + (H + 30) + ' ' + (30 + W) + ',' + (H + 30) + ' ' + (30 + W) + ',30" class="shape"/>' + sq(30 + W, H + 30) +
      tx(30 + W / 2, H + 50, lb, 'txt', 'middle') + tx(38 + W, 30 + H / 2, lc) + tx(30 + W / 2 - 14, 30 + H / 2 - 8, la, 'txt2', 'end'), 'Triangle rectangle');
  }
  function figScreen(w, h) {
    var s = 220 / w;
    return svg(330, h * s + 50, '<rect x="30" y="16" width="' + w * s + '" height="' + h * s + '" class="shape"/>' + ln(30, 16 + h * s, 30 + w * s, 16) +
      tx(30 + w * s / 2, h * s + 38, fmt(w) + ' cm', 'txt', 'middle') + tx(36 + w * s, 20 + h * s / 2, fmt(h) + ' cm') + tx(30 + w * s / 2 - 10, 10 + h * s / 2, 'd', 'txt2', 'end'), 'Pantalla amb la diagonal');
  }
  function figTales(lab) { // lab: textos de AB, BD, AC, CE, BC, DE
    return svg(330, 210, '<polyline points="30,180 300,180" class="thin"/><polyline points="30,180 228,45" class="thin"/>' +
      ln(150, 180, 150, 98) + ln(210, 180, 210, 57, 'cvB') +
      tx(20, 196, 'A') + tx(144, 196, 'B') + tx(204, 196, 'D') + tx(138, 92, 'C') + tx(204, 50, 'E') +
      tx(90, 196, lab[0], 'tk2', 'middle') + tx(180, 196, lab[1], 'tk2', 'middle') + tx(80, 128, lab[2], 'tk2', 'end') + tx(176, 70, lab[3], 'tk2', 'end') + tx(156, 145, lab[4], 'tk2') + tx(216, 125, lab[5], 'tk2'), 'Triangles en posició de Tales');
  }
  function figParal(a1, a2, b1, b2) {
    return svg(330, 200, ln(30, 180, 310, 180, 'thin') + ln(30, 180, 290, 30, 'thin') +
      ln(90, 140, 90, 195, 'dsh') + ln(170, 94, 170, 195, 'dsh') + ln(280, 30, 280, 195, 'dsh') +
      ln(90, 180, 90, 145.4) + ln(170, 180, 170, 99.2) + ln(280, 180, 280, 35.7) +
      tx(130, 196, a1, 'tk2', 'middle') + tx(225, 196, a2, 'tk2', 'middle') + tx(122, 108, b1, 'tk2', 'end') + tx(218, 58, b2, 'tk2', 'end') +
      tx(300, 120, 'carrers', 'lbl') + tx(300, 134, 'paral·lels', 'lbl'), 'Carrers paral·lels que tallen dues avingudes');
  }
  function figOmbra(p, sp, S, hTxt) {
    return svg(350, 200, ln(10, 170, 345, 170, 'thin') + ln(40, 170, 40, 132, 'cvB') + ln(40, 132, 85, 170, 'dsh') +
      '<rect x="150" y="50" width="26" height="120" class="shape"/>' + ln(176, 50, 318, 170, 'dsh') +
      tx(34, 154, p, 'tk2', 'end') + tx(62, 186, sp, 'tk2', 'middle') + tx(144, 112, hTxt || 'h', 'tk2', 'end') + tx(247, 186, S, 'tk2', 'middle') + tx(200, 30, '☀ raigs paral·lels', 'lbl'), 'Mètode de les ombres');
  }
  function figMirall(e, d1, d2) {
    return svg(350, 200, ln(10, 170, 345, 170, 'thin') + ln(40, 170, 40, 130, 'cvB') + '<circle cx="40" cy="130" r="4" class="dfill"/>' +
      '<rect x="104" y="166" width="22" height="4" class="dfill"/>' + ln(40, 130, 115, 168, 'dsh') + ln(115, 168, 310, 66, 'dsh') + ln(310, 170, 310, 66) +
      tx(34, 154, e, 'tk2', 'end') + tx(78, 186, d1, 'tk2', 'middle') + tx(212, 186, d2, 'tk2', 'middle') + tx(318, 122, 'h', 'tk2') + tx(115, 160, 'M', 'txt', 'middle'), 'Mètode del mirall');
  }
  function figRampa(dv, L) {
    return svg(330, 150, '<polygon points="30,120 300,120 300,60" class="shape"/>' + sq(300, 120) + tx(165, 140, L, 'tk2', 'middle') + tx(306, 95, dv, 'tk2'), 'Rampa');
  }

  // ---------- F1 · Pitàgores al món real ----------
  function genF1(r, i) {
    var kind = ['pantalla', 'mapa', 'escala', 'rectangle'][i % 4];
    if (kind === 'pantalla') {
      var k = r.pick([2, 3, 4, 5, 6]), w = 16 * k, h = 9 * k, d2 = w * w + h * h, d = Math.sqrt(d2), inch = d / 2.54;
      return {
        title: 'La diagonal de la pantalla', ctx: 'Una pantalla fa <b>' + w + ' cm</b> d\'amplada i <b>' + h + ' cm</b> d\'alçada. Les pantalles es venen per la diagonal, en polzades (1 polzada = 2,54 cm).',
        fig: figScreen(w, h),
        steps: [
          ch(r, 'En el triangle que forma la diagonal, quin costat és la hipotenusa?', 'La diagonal d', ['L\'amplada', 'L\'alçada'], 'La hipotenusa és el costat més llarg, oposat al racó recte.', 'Hipotenusa: la diagonal'),
          { q: 'Calcula d² = ' + w + '² + ' + h + '².', parts: ['d² = ', { ans: d2, w: 6 }, ' cm²'], hint: 'Fes cada quadrat i suma.', show: 'd² = ' + fmt(w * w) + ' + ' + fmt(h * h) + ' = ' + fmt(d2) },
          { q: 'Diagonal en cm (una decimal):', parts: ['d = ', { ans: U.round(d, 1), tol: 0.06, w: 6 }, ' cm'], hint: 'Fes l\'arrel quadrada.', show: 'd = √' + fmt(d2) + ' ≈ ' + fmt(U.round(d, 1)) + ' cm' },
          { q: 'I en polzades? (arrodoneix a les unitats)', parts: [{ ans: Math.round(inch), w: 4 }, ' polzades'], hint: 'Cada polzada són 2,54 cm: divideix.', show: fmt(U.round(d, 1)) + ' : 2,54 ≈ ' + Math.round(inch) + ' polzades' }
        ]
      };
    }
    if (kind === 'mapa') {
      var x1 = r.int(0, 4), y1 = r.int(0, 4), dx = r.int(2, 7), dy = r.int(2, 7), x2 = x1 + dx, y2 = y1 + dy, D = Math.sqrt(dx * dx + dy * dy);
      var R = r.bool() ? Math.floor(D) : Math.ceil(D) + (D % 1 === 0 ? 1 : 0), arriba = R >= D;
      return {
        title: 'Distància al mapa', ctx: 'L\'heroi és a <b>H' + G.ptT(x1, y1) + '</b> i l\'enemic a <b>E' + G.ptT(x2, y2) + '</b> (unitats del mapa). L\'arc de l\'heroi té un abast de <b>' + R + ' unitats</b>.',
        fig: U.svgGrid([{ x: x1, y: y1, l: 'H', cls: 'hero' }, { x: x2, y: y2, l: 'E', cls: 'enemy' }], 12, true),
        steps: [
          { q: 'Quant mesuren els catets (diferència de x i diferència de y)?', parts: ['horitzontal ', { ans: dx, w: 3 }, '   vertical ', { ans: dy, w: 3 }], hint: 'Resta les x i resta les y (el més gran menys el més petit).', show: 'Catets: ' + dx + ' i ' + dy },
          { q: 'Suma dels quadrats dels catets:', parts: [{ ans: dx * dx + dy * dy, w: 4 }], hint: 'Eleva cada catet al quadrat i suma.', show: dx + '² + ' + dy + '² = ' + (dx * dx + dy * dy) },
          { q: 'Distància (dues decimals):', parts: ['d = ', { ans: r2(D), tol: 0.011, w: 6 }, ' unitats'], hint: 'Arrel quadrada.', show: 'd = √' + (dx * dx + dy * dy) + ' ≈ ' + fmt(r2(D)) },
          ch(r, 'L\'arc hi arriba?', arriba ? 'Sí: ' + R + ' ≥ ' + fmt(r2(D)) : 'No: ' + R + ' < ' + fmt(r2(D)), [arriba ? 'No: ' + R + ' < ' + fmt(r2(D)) : 'Sí: ' + R + ' ≥ ' + fmt(r2(D))], 'Compara l\'abast amb la distància.', arriba ? 'Hi arriba' : 'No hi arriba')
        ]
      };
    }
    if (kind === 'escala') {
      var L = r.pick([3, 4, 5, 6]), a = r.pick([0.8, 1, 1.2, 1.5]), h2 = U.clean(L * L - a * a), hh = Math.sqrt(h2), W = U.round(hh + (r.bool() ? -0.3 : 0.3), 1), ok = hh >= W;
      return {
        title: 'Escala per a la finestra', ctx: 'Una escala de <b>' + fmt(L) + ' m</b> es recolza a la paret amb el peu a <b>' + fmt(a) + ' m</b> de la paret. Volem arribar a una finestra que és a <b>' + fmt(W) + ' m</b> d\'alçada.',
        fig: figTri(a, hh, fmt(L) + ' m', fmt(a) + ' m', 'h'),
        steps: [
          ch(r, 'Per trobar l\'alçada h (un catet), què has de fer amb els quadrats?', 'Restar: h² = ' + fmt(L) + '² − ' + fmt(a) + '²', ['Sumar: h² = ' + fmt(L) + '² + ' + fmt(a) + '²', 'Restar les longituds: h = ' + fmt(L) + ' − ' + fmt(a)], 'L\'escala és la hipotenusa. Per a un catet…', 'h² = ' + fmt(L) + '² − ' + fmt(a) + '²'),
          { q: 'Calcula h².', parts: ['h² = ', { ans: h2, w: 6 }, ' m²'], hint: 'Fes els dos quadrats i resta.', show: 'h² = ' + fmt(L * L) + ' − ' + fmt(U.clean(a * a)) + ' = ' + fmt(h2) },
          { q: 'Alçada (dues decimals):', parts: ['h = ', { ans: r2(hh), tol: 0.011, w: 6 }, ' m'], hint: 'Arrel quadrada.', show: 'h ≈ ' + fmt(r2(hh)) + ' m' },
          ch(r, 'Arriba a la finestra?', ok ? 'Sí: ' + fmt(r2(hh)) + ' m ≥ ' + fmt(W) + ' m' : 'No: ' + fmt(r2(hh)) + ' m < ' + fmt(W) + ' m', [ok ? 'No: ' + fmt(r2(hh)) + ' m < ' + fmt(W) + ' m' : 'Sí: ' + fmt(r2(hh)) + ' m ≥ ' + fmt(W) + ' m'], 'Compara les dues alçades.', ok ? 'Hi arriba' : 'No hi arriba')
        ]
      };
    }
    var trip = r.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10], [9, 12, 15]]), kk = r.pick([1, 2, 3]), rect = r.bool();
    var sides = trip.map(function (x) { return x * kk; }); if (!rect) sides[2] += r.pick([-1, 1]) * kk;
    var A = sides[2], s2 = sides[0] * sides[0] + sides[1] * sides[1], shown = r.shuffle(sides);
    return {
      title: 'És rectangle?', ctx: 'Un tros del mapa és un triangle de costats <b>' + shown.join(' m, ') + ' m</b>. L\'editor del joc només accepta triangles rectangles. És rectangle?',
      steps: [
        { q: 'Quin és el costat més llarg?', parts: [{ ans: A, w: 4 }, ' m'], hint: 'Seria la hipotenusa si fos rectangle.', show: 'Costat més llarg: ' + A + ' m' },
        { q: 'Calcula el seu quadrat.', parts: [A + '² = ', { ans: A * A, w: 5 }], hint: A + ' · ' + A, show: A + '² = ' + A * A },
        { q: 'Suma dels quadrats dels altres dos costats:', parts: [{ ans: s2, w: 5 }], hint: 'Eleva els altres dos al quadrat i suma.', show: sides[0] + '² + ' + sides[1] + '² = ' + s2 },
        { q: 'És rectangle?', choices: ['Sí: els dos resultats són iguals', 'No: els dos resultats són diferents'], ans: A * A === s2 ? 0 : 1, hint: 'Pitàgores només es compleix en els triangles rectangles.', show: A * A === s2 ? 'Sí: ' + A * A + ' = ' + s2 : 'No: ' + A * A + ' ≠ ' + s2 }
      ]
    };
  }

  // ---------- F2 · Sprites, maquetes i plànols (raó de semblança, escales, àrees ×k²) ----------
  function genF2(r, i) {
    var kind = ['sprite', 'planol', 'maqueta', 'minimapa'][i % 4];
    if (kind === 'sprite') {
      var w = r.pick([16, 24, 32]), h = w * r.pick([1, 2]) / (r.bool() ? 1 : 2), k = r.pick([2, 3, 4, 5]);
      h = Math.max(8, h);
      return {
        title: 'Ampliar un sprite', ctx: 'Un sprite fa <b>' + w + ' × ' + h + ' px</b>. Per a la pantalla de títol l\'amplien fins a <b>' + w * k + ' px</b> d\'amplada, sense deformar-lo.',
        steps: [
          { q: 'Raó de semblança k (nova / original):', parts: ['k = ', { ans: k, w: 3 }], hint: 'Divideix l\'amplada nova entre l\'original.', show: 'k = ' + (w * k) + ' / ' + w + ' = ' + k },
          { q: 'Alçada nova:', parts: [{ ans: h * k, w: 4 }, ' px'], hint: 'Totes les longituds es multipliquen per k.', show: h + ' · ' + k + ' = ' + h * k + ' px' },
          { q: 'Per quant es multiplica l\'àrea?', parts: ['× ', { ans: k * k, w: 3 }], hint: 'Les àrees es multipliquen per k².', show: 'Àrea × ' + k + '² = × ' + k * k },
          { q: 'Àrea nova (en px²):', parts: [{ ans: w * h * k * k, w: 7 }, ' px²'], hint: 'Àrea original · k², o bé amplada nova · alçada nova.', show: fmt(w * h) + ' · ' + k * k + ' = ' + fmt(w * h * k * k) + ' px²' }
        ]
      };
    }
    if (kind === 'planol') {
      var n = r.pick([50, 100, 200, 500]), a = r.pick([3, 4, 4.5, 5, 6]), b = r.pick([2, 2.5, 3, 3.5]), A = U.clean(a * n / 100), B = U.clean(b * n / 100);
      return {
        title: 'El plànol de l\'estudi', ctx: 'El plànol de l\'oficina de Corbatera Games Studio és a escala <b>1 : ' + n + '</b>. La sala de proves hi fa <b>' + fmt(a) + ' cm × ' + fmt(b) + ' cm</b>.',
        steps: [
          { q: 'Quants cm reals representa 1 cm del plànol?', parts: [{ ans: n, w: 4 }, ' cm'], hint: 'Escala 1 : n.', show: '1 cm → ' + n + ' cm' },
          { q: 'Llargada real en metres:', parts: [{ ans: A, w: 5 }, ' m'], hint: 'Multiplica per l\'escala (surten cm) i passa a metres (÷ 100).', show: fmt(a) + ' · ' + n + ' = ' + fmt(a * n) + ' cm = ' + fmt(A) + ' m' },
          { q: 'Amplada real en metres:', parts: [{ ans: B, w: 5 }, ' m'], hint: 'El mateix amb l\'altra mesura.', show: fmt(b) + ' · ' + n + ' = ' + fmt(b * n) + ' cm = ' + fmt(B) + ' m' },
          { q: 'Superfície real de la sala:', parts: [{ ans: U.clean(A * B), tol: 0.011, w: 6 }, ' m²'], hint: 'Llargada real · amplada real.', show: fmt(A) + ' · ' + fmt(B) + ' = ' + fmt(U.clean(A * B)) + ' m²' }
        ]
      };
    }
    if (kind === 'maqueta') {
      var n2 = r.pick([20, 25, 50, 100]), H = r.pick([2, 3, 4, 5, 6]), Am = r.pick([40, 60, 80, 120]);
      return {
        title: 'La maqueta del decorat', ctx: 'Per a una cinemàtica fan una maqueta del decorat a escala <b>1 : ' + n2 + '</b>. Una torre real fa <b>' + H + ' m</b> d\'alçada. El terra de la maqueta té una àrea de <b>' + Am + ' cm²</b>.',
        steps: [
          { q: 'Alçada real de la torre en cm:', parts: [{ ans: H * 100, w: 5 }, ' cm'], hint: '1 m = 100 cm.', show: H + ' m = ' + H * 100 + ' cm' },
          { q: 'Alçada de la torre a la maqueta:', parts: [{ ans: H * 100 / n2, w: 5 }, ' cm'], hint: 'De la realitat a la maqueta, es divideix per ' + n2 + '.', show: H * 100 + ' : ' + n2 + ' = ' + fmt(H * 100 / n2) + ' cm' },
          { q: 'Quantes vegades més gran és una àrea real que la de la maqueta?', parts: ['× ', { ans: n2 * n2, w: 6 }], hint: 'Les longituds es multipliquen per ' + n2 + '; les àrees, pel quadrat.', show: n2 + '² = ' + fmt(n2 * n2) },
          { q: 'Àrea real del terra en m²:', parts: [{ ans: U.clean(Am * n2 * n2 / 10000), tol: 0.011, w: 6 }, ' m²'], hint: 'Multiplica i passa de cm² a m² (1 m² = 10 000 cm²).', show: Am + ' · ' + fmt(n2 * n2) + ' = ' + fmt(Am * n2 * n2) + ' cm² = ' + fmt(U.clean(Am * n2 * n2 / 10000)) + ' m²' }
        ]
      };
    }
    var W = r.pick([1200, 1600, 2000]), Hm = W * 3 / 4, k2 = r.pick([0.1, 0.2, 0.25]);
    return {
      title: 'El minimapa', ctx: 'El mapa del joc fa <b>' + fmt(W) + ' × ' + fmt(Hm) + ' px</b>. A la cantonada de la pantalla es veu reduït, en un minimapa de <b>' + fmt(W * k2) + ' px</b> d\'amplada.',
      steps: [
        { q: 'Raó de semblança k (minimapa / mapa):', parts: ['k = ', { ans: k2, w: 4 }], hint: 'Divideix l\'amplada del minimapa entre la del mapa.', show: 'k = ' + fmt(W * k2) + ' / ' + fmt(W) + ' = ' + fmt(k2) + ' (reducció: k < 1)' },
        { q: 'Alçada del minimapa:', parts: [{ ans: Hm * k2, w: 5 }, ' px'], hint: 'Multiplica per k.', show: fmt(Hm) + ' · ' + fmt(k2) + ' = ' + fmt(Hm * k2) + ' px' },
        { q: 'Per quant es multiplica l\'àrea?', parts: ['× ', { ans: U.clean(k2 * k2), w: 6 }], hint: 'k².', show: fmt(k2) + '² = ' + fmt(U.clean(k2 * k2)) },
        ch(r, 'El minimapa ocupa…', 'el ' + fmt(U.clean(k2 * k2 * 100)) + ' % de l\'àrea del mapa', ['el ' + fmt(k2 * 100) + ' % de l\'àrea del mapa', 'la mateixa àrea, però més petita'], 'Passa k² a percentatge.', 'k² = ' + fmt(U.clean(k2 * k2)) + ' → ' + fmt(U.clean(k2 * k2 * 100)) + ' %')
      ]
    };
  }

  // ---------- F3 · El teorema de Tales ----------
  function genF3(r, i) {
    var kind = ['triangle', 'carrers', 'costat', 'suports'][i % 4];
    if (kind === 'triangle') {
      var AB = r.pick([2, 3, 4, 5, 6]), BD = r.pick([1, 2, 3, 4]), AC = r.pick([3, 4, 5, 6]), AD = AB + BD, AE = U.clean(AD * AC / AB);
      return {
        title: 'Posició de Tales', ctx: 'BC i DE són paral·leles. AB = ' + AB + ' m, BD = ' + BD + ' m i AC = ' + AC + ' m. Troba AE i CE.', fig: figTales([AB, BD, AC, '?', '', '']),
        steps: [
          { q: 'Quant fa el segment sencer AD?', parts: ['AD = ', { ans: AD, w: 3 }, ' m'], hint: 'AD va d\'A fins a D: passa per B.', show: 'AD = ' + AB + ' + ' + BD + ' = ' + AD + ' m' },
          ch(r, 'Quina proporció és correcta?', U.frac('AB', 'AD') + ' = ' + U.frac('AC', 'AE'), [U.frac('AB', 'BD') + ' = ' + U.frac('AC', 'AE'), U.frac('AB', 'AD') + ' = ' + U.frac('AE', 'AC')], 'Petit/gran = petit/gran, i segments que comencen a A.', U.frac(AB, AD) + ' = ' + U.frac(AC, 'AE')),
          { q: 'Calcula AE (si cal, dues decimals).', parts: ['AE = ', { ans: r2(AE), tol: 0.011, w: 5 }, ' m'], hint: 'Multiplica en creu i aïlla AE.', show: 'AE = ' + U.frac(AD + ' · ' + AC, AB) + ' = ' + fmt(r2(AE)) + ' m' },
          { q: 'Quant fa CE?', parts: ['CE = ', { ans: r2(AE - AC), tol: 0.011, w: 5 }, ' m'], hint: 'CE és el tros que va de C a E.', show: 'CE = AE − AC = ' + fmt(r2(AE - AC)) + ' m' }
        ]
      };
    }
    if (kind === 'carrers') {
      var a1 = r.pick([20, 30, 40, 50]), a2 = r.pick([30, 45, 60, 80]), b1 = r.pick([24, 36, 45, 60].filter(function (v) { return v !== a2 && v !== a1; })), x = U.clean(a2 * b1 / a1);
      return {
        title: 'Carrers paral·lels', ctx: 'Al mapa de la ciutat, tres carrers paral·lels tallen dues avingudes. A la primera avinguda, els trams fan <b>' + a1 + ' m</b> i <b>' + a2 + ' m</b>; a la segona, el primer tram fa <b>' + b1 + ' m</b>. Quant fa el segon tram, x?',
        fig: figParal(a1 + ' m', a2 + ' m', b1 + ' m', 'x'),
        steps: [
          ch(r, 'Quina proporció planteges?', U.frac(a1, a2) + ' = ' + U.frac(b1, 'x'), [U.frac(a1, a2) + ' = ' + U.frac('x', b1), U.frac(a1, b1) + ' = ' + U.frac('x', a2)], 'Primer tram / segon tram, a les dues avingudes.', U.frac(a1, a2) + ' = ' + U.frac(b1, 'x')),
          { q: 'Multiplica en creu: ' + a1 + ' · x = ?', parts: [a1 + 'x = ', { ans: a2 * b1, w: 5 }], hint: 'Multiplica els dos nombres que queden en diagonal.', show: a1 + 'x = ' + a2 + ' · ' + b1 + ' = ' + a2 * b1 },
          { q: 'x =', parts: [{ ans: r2(x), tol: 0.011, w: 5 }, ' m'], hint: 'Divideix.', show: 'x = ' + fmt(r2(x)) + ' m' },
          { q: 'Quant fa en total la segona avinguda entre el primer i l\'últim carrer?', parts: [{ ans: r2(b1 + x), tol: 0.011, w: 6 }, ' m'], hint: 'Suma els dos trams.', show: b1 + ' + ' + fmt(r2(x)) + ' = ' + fmt(r2(b1 + x)) + ' m' }
        ]
      };
    }
    if (kind === 'costat') {
      var AB2 = r.pick([2, 4, 5]), BD2 = r.pick([1, 2, 3]), BC = r.pick([2, 3, 4]), AC2 = r.pick([3, 4, 6]), AD2 = AB2 + BD2, k = AD2 / AB2;
      return {
        title: 'Triangle ampliat', ctx: 'BC ∥ DE. AB = ' + AB2 + ', BD = ' + BD2 + ', BC = ' + BC + ' i AC = ' + AC2 + ' (en cm). Troba DE i AE.', fig: figTales([AB2, BD2, AC2, '', BC, '?']),
        steps: [
          { q: 'AD =', parts: [{ ans: AD2, w: 3 }, ' cm'], hint: 'Segment sencer.', show: 'AD = ' + AD2 + ' cm' },
          { q: 'Raó de semblança k = AD / AB (dues decimals si cal):', parts: ['k = ', { ans: r2(k), tol: 0.011, w: 5 }], hint: 'Triangle gran / triangle petit.', show: 'k = ' + AD2 + ' / ' + AB2 + ' = ' + fmt(r2(k)) },
          { q: 'DE = BC · k =', parts: [{ ans: r2(BC * k), tol: 0.02, w: 5 }, ' cm'], hint: 'Multiplica el costat petit per k.', show: 'DE = ' + BC + ' · ' + fmt(r2(k)) + ' = ' + fmt(r2(BC * k)) + ' cm' },
          { q: 'AE = AC · k =', parts: [{ ans: r2(AC2 * k), tol: 0.02, w: 5 }, ' cm'], hint: 'El mateix amb AC.', show: 'AE = ' + fmt(r2(AC2 * k)) + ' cm' }
        ]
      };
    }
    var d1 = r.pick([2, 3, 4]), h1 = r.pick([0.3, 0.4, 0.5, 0.6]), D = d1 * r.pick([2, 3, 4]) + r.pick([0, 1]), h = U.clean(h1 * D / d1), lim = U.round(h + (r.bool() ? 0.2 : -0.2), 1), cap = h <= lim;
    return {
      title: 'Suports d\'una passarel·la', ctx: 'Una passarel·la recta surt de terra. Els suports verticals són paral·lels entre ells. A <b>' + d1 + ' m</b> de l\'inici, el suport fa <b>' + fmt(h1) + ' m</b>. Quant farà el suport que és a <b>' + D + ' m</b>?',
      fig: figTales([d1 + ' m', '', '', '', fmt(h1) + ' m', 'h']),
      steps: [
        ch(r, 'Quina proporció planteges?', U.frac('h', D) + ' = ' + U.frac(fmt(h1), d1), [U.frac('h', d1) + ' = ' + U.frac(fmt(h1), D), U.frac('h', fmt(h1)) + ' = ' + U.frac(d1, D)], 'Alçada / distància a l\'inici, als dos suports.', U.frac('h', D) + ' = ' + U.frac(fmt(h1), d1)),
        { q: 'Quant puja la passarel·la per cada metre que avança?', parts: [{ ans: U.clean(h1 / d1), tol: 0.0011, w: 6 }, ' m per metre'], hint: 'Divideix l\'alçada del primer suport entre la seva distància.', show: fmt(h1) + ' / ' + d1 + ' = ' + fmt(U.round(h1 / d1, 4)) },
        { q: 'h =', parts: [{ ans: r2(h), tol: 0.011, w: 5 }, ' m'], hint: 'Multiplica per la distància del suport gran.', show: 'h = ' + fmt(r2(h)) + ' m' },
        ch(r, 'Els suports es fabriquen d\'un màxim de ' + fmt(lim) + ' m. Es pot fer?', cap ? 'Sí' : 'No', [cap ? 'No' : 'Sí'], 'Compara.', cap ? 'Sí: ' + fmt(r2(h)) + ' ≤ ' + fmt(lim) : 'No: ' + fmt(r2(h)) + ' > ' + fmt(lim))
      ]
    };
  }

  // ---------- F4 · Altures inaccessibles (ombres i mirall) ----------
  function genF4(r, i) {
    var kind = ['ombres', 'mirall', 'ombrescm', 'mirall2'][i % 4];
    if (kind === 'ombres' || kind === 'ombrescm') {
      var p = r.pick([1, 1.2, 1.5, 2]), sp = r.pick([0.8, 1.2, 1.6, 2, 2.5].filter(function (v) { return v !== p; })), S = r.pick([10, 12, 15, 18, 24]), h = U.clean(p * S / sp), cm = kind === 'ombrescm';
      var obj = cm ? 'la torre de l\'institut' : 'l\'edifici';
      return {
        title: cm ? 'L\'alçada de la torre' : 'L\'alçada de l\'edifici',
        ctx: 'Per modelar ' + obj + ' al joc, mesurem ombres a la mateixa hora. Un pal ' + (cm ? 'de <b>' + Math.round(p * 100) + ' cm</b> fa una ombra de <b>' + Math.round(sp * 100) + ' cm</b>' : de(p) + '<b>' + fmt(p) + ' m</b> fa una ombra ' + de(sp) + '<b>' + fmt(sp) + ' m</b>') + ' i l\'ombra de ' + obj + ' fa <b>' + S + ' m</b>.',
        fig: figOmbra(cm ? Math.round(p * 100) + ' cm' : fmt(p) + ' m', cm ? Math.round(sp * 100) + ' cm' : fmt(sp) + ' m', S + ' m'),
        steps: [
          cm ? { q: 'Passa el pal i la seva ombra a metres.', parts: ['pal ', { ans: p, w: 4 }, ' m   ombra ', { ans: sp, w: 4 }, ' m'], hint: '100 cm = 1 m.', show: 'Pal ' + fmt(p) + ' m, ombra ' + fmt(sp) + ' m' }
             : ch(r, 'Per què els dos triangles són semblants?', 'Perquè a la mateixa hora els raigs de sol arriben paral·lels', ['Perquè el pal i l\'edifici fan la mateixa alçada', 'Perquè les ombres són iguals'], 'Pensa en els raigs del sol.', 'Raigs paral·lels → triangles en posició de Tales'),
          ch(r, 'Quina proporció planteges?', U.frac('h', S) + ' = ' + U.frac(fmt(p), fmt(sp)), [U.frac('h', fmt(p)) + ' = ' + U.frac(S, fmt(sp)) + ' ', U.frac('h', fmt(sp)) + ' = ' + U.frac(fmt(p), S)], 'Alçada / ombra, als dos triangles.', U.frac('h', S) + ' = ' + U.frac(fmt(p), fmt(sp))),
          { q: 'Quants metres d\'alçada hi ha per cada metre d\'ombra? (fins a 4 decimals si cal)', parts: [{ ans: U.round(p / sp, 4), tol: 0.0011, w: 7 }], hint: 'Alçada del pal / ombra del pal.', show: fmt(p) + ' / ' + fmt(sp) + ' = ' + fmt(U.round(p / sp, 4)) },
          { q: 'Alçada de ' + obj + ' (dues decimals):', parts: ['h = ', { ans: r2(h), tol: 0.02, w: 6 }, ' m'], hint: 'Multiplica per l\'ombra de ' + obj + '.', show: 'h = ' + fmt(r2(h)) + ' m' }
        ]
      };
    }
    var e = r.pick([1.5, 1.6, 1.7]), d1 = r.pick([2, 2.5, 3]), d2 = r.pick([6, 8, 9, 12, 15]), H = U.clean(e * d2 / d1), obj2 = kind === 'mirall' ? 'l\'arbre' : 'l\'antena';
    return {
      title: kind === 'mirall' ? 'Mirall a terra' : 'L\'antena del servidor',
      ctx: 'Posem un mirall a terra a <b>' + d2 + ' m</b> de ' + obj2 + '. Ens apartem <b>' + fmt(d1) + ' m</b> del mirall fins que hi veiem el cim. Fem <b>' + fmt(U.clean(e + 0.12)) + ' m</b> d\'alçada i els ulls ens queden a <b>' + fmt(e) + ' m</b> de terra.',
      fig: figMirall(fmt(e) + ' m', fmt(d1) + ' m', d2 + ' m'),
      steps: [
        ch(r, 'Quina alçada de la persona fas servir?', 'La dels ulls: ' + fmt(e) + ' m', ['La de tota la persona: ' + fmt(U.clean(e + 0.12)) + ' m', 'Cap: només calen les distàncies'], 'Què és el que veu el cim pel mirall?', 'Els ulls: ' + fmt(e) + ' m'),
        ch(r, 'Quina proporció planteges?', U.frac('h', d2) + ' = ' + U.frac(fmt(e), fmt(d1)), [U.frac('h', fmt(d1)) + ' = ' + U.frac(fmt(e), d2), U.frac('h', fmt(e)) + ' = ' + U.frac(fmt(d1), d2)], 'Alçada / distància al mirall, als dos triangles.', U.frac('h', d2) + ' = ' + U.frac(fmt(e), fmt(d1))),
        { q: 'Multiplica en creu: ' + fmt(d1) + ' · h = ?', parts: [fmt(d1) + 'h = ', { ans: U.clean(e * d2), tol: 0.011, w: 6 }], hint: 'Multiplica els nombres en diagonal.', show: fmt(d1) + 'h = ' + fmt(e) + ' · ' + d2 + ' = ' + fmt(U.clean(e * d2)) },
        { q: 'Alçada de ' + obj2 + ' (dues decimals):', parts: ['h = ', { ans: r2(H), tol: 0.011, w: 6 }, ' m'], hint: 'Divideix.', show: 'h = ' + fmt(r2(H)) + ' m' }
      ]
    };
  }

  // ---------- F5 · Pendents i rampes (pendent en % i norma de rampes del CTE) ----------
  var CTE = ['10 %', '8 %', '6 %'];
  var cteMax = function (L) { return L < 3 ? 0 : L < 6 ? 1 : 2; };
  function genF5(r, i) {
    var kind = ['pendent', 'llarga', 'recta', 'pendent'][i % 4];
    if (kind === 'pendent') {
      var L, dv, pc;
      do { L = r.pick([2, 2.5, 4, 5, 8, 10, 12]); pc = r.pick([4, 5, 6, 7, 8, 9, 10, 12]); dv = U.clean(L * pc / 100); } while (dv * 100 % 1 !== 0);
      var mx = cteMax(L), ok = pc <= [10, 8, 6][mx];
      return {
        title: 'La rampa compleix la norma?', ctx: 'Una rampa d\'accés a l\'escenari del joc salva un desnivell de <b>' + fmt(dv) + ' m</b> en una longitud horitzontal de <b>' + fmt(L) + ' m</b>.', fig: figRampa(fmt(dv) + ' m', fmt(L) + ' m'),
        steps: [
          { q: 'Pendent en decimal:', parts: [{ ans: U.clean(pc / 100), w: 5 }], hint: 'Desnivell entre distància horitzontal.', show: fmt(dv) + ' / ' + fmt(L) + ' = ' + fmt(pc / 100) },
          { q: 'Pendent en %:', parts: [{ ans: pc, w: 4 }, ' %'], hint: 'Multiplica per 100.', show: 'Pendent: ' + pc + ' %' },
          { q: 'Segons el CTE, quin és el pendent màxim per a una rampa de ' + fmt(L) + ' m?', parts: ['màxim ', { sel: CTE, ans: CTE[mx] }], hint: 'Menys de 3 m → 10 % · de 3 a menys de 6 m → 8 % · 6 m o més → 6 %.', show: 'Màxim: ' + CTE[mx] },
          { q: 'Compleix la norma?', choices: ['Sí', 'No'], ans: ok ? 0 : 1, hint: 'Compara el pendent amb el màxim.', show: ok ? 'Sí: ' + pc + ' % ≤ ' + CTE[mx] : 'No: ' + pc + ' % > ' + CTE[mx] }
        ]
      };
    }
    if (kind === 'llarga') {
      var curt = r.bool(), dv2 = curt ? r.pick([0.32, 0.36, 0.4, 0.44]) : r.pick([0.6, 0.66, 0.72]);
      var La = curt ? U.clean(dv2 / 0.1) : U.clean(dv2 / 0.08), Lb = curt ? U.clean(dv2 / 0.08) : U.clean(dv2 / 0.06), pa = curt ? '10 %' : '8 %', pb = curt ? '8 %' : '6 %';
      return {
        title: 'Quina rampa cal?', ctx: 'L\'entrada de la sala de jocs té un desnivell de <b>' + fmt(Math.round(dv2 * 100)) + ' cm</b>. Volem la rampa més curta que compleixi la norma del CTE.',
        steps: [
          { q: 'Quina longitud horitzontal caldria amb un pendent del ' + pa + '?', parts: [{ ans: La, tol: 0.011, w: 5 }, ' m'], hint: 'Passa el desnivell a metres. Longitud = desnivell / pendent (en decimal).', show: fmt(dv2) + ' / ' + fmt(parseInt(pa) / 100) + ' = ' + fmt(La) + ' m' },
          ch(r, 'Es pot fer al ' + pa + '?', 'No: amb ' + fmt(La) + ' m, el màxim permès és més petit que el ' + pa, ['Sí: el ' + pa + ' sempre és vàlid', 'Sí, perquè ' + fmt(La) + ' m és poc'], 'Mira la taula del CTE: quin màxim correspon a una rampa de ' + fmt(La) + ' m?', 'No compleix: ' + fmt(La) + ' m → màxim ' + CTE[cteMax(La)]),
          { q: 'I amb un pendent del ' + pb + '?', parts: [{ ans: Lb, tol: 0.011, w: 5 }, ' m'], hint: 'Mateix càlcul amb el nou pendent.', show: fmt(dv2) + ' / ' + fmt(parseInt(pb) / 100) + ' = ' + fmt(Lb) + ' m' },
          ch(r, 'Quina rampa recomanes?', 'Una rampa de ' + fmt(Lb) + ' m al ' + pb, ['Una rampa de ' + fmt(La) + ' m al ' + pa, 'No es pot fer cap rampa'], 'Comprova si ' + fmt(Lb) + ' m i el ' + pb + ' compleixen la taula.', fmt(Lb) + ' m al ' + pb + ' ✔ (' + fmt(Lb) + ' m → màxim ' + CTE[cteMax(Lb)] + ')')
        ]
      };
    }
    var m = r.pick([0.04, 0.05, 0.06, 0.07, 0.08, 0.09]), L3 = r.pick([2, 2.5, 4, 5, 7, 8]), dv3 = U.clean(m * L3), mx3 = cteMax(L3), ok3 = m * 100 <= [10, 8, 6][mx3];
    return {
      title: 'Rampa amb y = mx', ctx: 'A l\'editor del joc, una rampa segueix la recta <b>y = ' + fmt(m) + 'x</b> (x i y en metres) des de x = 0 fins a x = ' + fmt(L3) + '.',
      fig: G.plot({ x0: 0, x1: L3 + 1, y0: 0, y1: Math.max(1, dv3 + 0.3), sx: 1, sy: 0.1, ly: 0.2, xl: 'x (m)', yl: 'y (m)', fns: [{ f: function (x) { return m * x; }, a: 0, b: L3 }], dots: [{ x: 0, y: 0 }, { x: L3, y: dv3 }] }),
      steps: [
        { q: 'Pendent de la rampa en %:', parts: [{ ans: Math.round(m * 100), w: 4 }, ' %'], hint: 'El pendent és la m de la recta; passa-la a %.', show: 'm = ' + fmt(m) + ' → ' + Math.round(m * 100) + ' %' },
        { q: 'Desnivell total que salva:', parts: [{ ans: dv3, tol: 0.006, w: 5 }, ' m'], hint: 'Calcula y quan x = ' + fmt(L3) + '.', show: 'y(' + fmt(L3) + ') = ' + fmt(dv3) + ' m' },
        { q: 'Pendent màxim del CTE per a aquesta longitud:', parts: ['màxim ', { sel: CTE, ans: CTE[mx3] }], hint: 'Menys de 3 m → 10 % · de 3 a menys de 6 m → 8 % · 6 m o més → 6 %.', show: 'Màxim ' + CTE[mx3] },
        { q: 'Compleix la norma?', choices: ['Sí', 'No'], ans: ok3 ? 0 : 1, hint: 'Compara.', show: ok3 ? 'Sí compleix' : 'No compleix' }
      ]
    };
  }

  var FASES = [genF1, genF2, genF3, genF4, genF5];
  CGS.NIVELLS = CGS.NIVELLS || [];
  CGS.NIVELLS.push({
    id: 'N6', temporada: 2, obre: 20270225, bossDia: 'dc 10/3', estudiFile: 'estudi-2a.html',
    nom: 'Nivell 6 · El mapa del joc', sub: 'Mesura: Pitàgores, semblança i escales, Tales, altures inaccessibles i pendents',
    missions: [
      { id: 'N6M1', fase: 1, titol: 'Pitàgores al món real', sabers: 'Diagonals de pantalles, distàncies al mapa, és rectangle?', n: 4, gen: genF1, estudi: 'n6-pitagores',
        teoria: 'Triangle rectangle: a² = b² + c² (a = hipotenusa, el costat més llarg). Per a un catet, es resta: b² = a² − c².<br>És rectangle? Si (costat més llarg)² = suma dels quadrats dels altres dos.' },
      { id: 'N6M2', fase: 2, titol: 'Sprites, maquetes i plànols', sabers: 'Raó de semblança, escales i àrees ×k²', n: 4, gen: genF2, estudi: 'n6-semblanca',
        teoria: 'k = longitud nova / longitud original. Longituds × k · àrees × k².<br>Escala 1 : n → realitat = plànol · n (en la mateixa unitat). 1 m = 100 cm · 1 m² = 10 000 cm².' },
      { id: 'N6M3', fase: 3, titol: 'El teorema de Tales', sabers: 'Posició de Tales i segments proporcionals', n: 4, gen: genF3, estudi: 'n6-tales',
        teoria: 'Rectes paral·leles tallen segments proporcionals: ' + U.frac('AB', 'AD') + ' = ' + U.frac('AC', 'AE') + ' = ' + U.frac('BC', 'DE') + '.<br>Compte: AD és el segment sencer (AB + BD).' },
      { id: 'N6M4', fase: 4, titol: 'Altures inaccessibles', sabers: 'Mètode de les ombres i del mirall', n: 4, gen: genF4, estudi: 'n6-altures',
        teoria: 'Ombres (mateixa hora): ' + U.frac('h', 'ombra') + ' = ' + U.frac('alçada pal', 'ombra pal') + '.<br>Mirall: ' + U.frac('h', 'mirall–objecte') + ' = ' + U.frac('alçada dels ulls', 'persona–mirall') + '.' },
      { id: 'N6M5', fase: 5, titol: 'Pendents i rampes', sabers: 'Pendent en % i norma de rampes del CTE', n: 4, gen: genF5, estudi: 'n6-pendent',
        teoria: 'pendent = desnivell / distància horitzontal; en % × 100.<br>CTE (itineraris accessibles): menys de 3 m → màx. 10 % · de 3 a menys de 6 m → 8 % · 6 m o més → 6 %.' },
      { id: 'N6B', fase: 6, boss: true, titol: 'BOSS del Nivell 6', sabers: 'Entrenament del boss: un exercici de cada fase, sense pistes', n: 5,
        gen: function (r, i, used) { return FASES[i](r, r.int(0, 3), used); },
        teoria: 'Al boss no hi ha pistes. Pots fer servir el formulari i la calculadora. Posa les unitats a totes les mesures.' }
    ]
  });
})(CGS);
