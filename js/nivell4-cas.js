/* NIVELL 4 · Cas real: el llançament de Silksong — sessions 4.C1, 4.C2 i 4.C3 (dl 11/1, dt 12/1 i dc 13/1)
   Mateixes dades i preguntes que la fitxa «Silksong_Fitxa_alumnat» i el full «Silksong · Full de partida» del Drive.
   Font: SteamCharts, Hollow Knight: Silksong (app 1030300), consulta 4/12/2026. Mitjana i màxim mensual de jugadors simultanis a Steam. */
(function (U) {
  var fmt = U.fmt, G = CGS.G, ch = G.ch;
  var AV = [191124, 58328, 23721, 17001, 16126, 10613, 8269, 7515, 6967, 7111, 8619, 7972, 7116, 6108];   // mitjana
  var MX = [462134, 140519, 49785, 28754, 28231, 18098, 14692, 13459, 11309, 13112, 13722, 12305, 12546, 10543]; // màxim
  var MS = ['set. 2025', 'oct. 2025', 'nov. 2025', 'des. 2025', 'gen. 2026', 'febr. 2026', 'març 2026', 'abr. 2026', 'maig 2026', 'juny 2026', 'jul. 2026', 'ag. 2026', 'set. 2026', 'oct. 2026'];
  var CURT = ['S25', 'O25', 'N25', 'D25', 'G26', 'F26', 'Mç26', 'A26', 'Mg26', 'Jn26', 'Jl26', 'Ag26', 'S26', 'O26'];
  var FONT = '<p class="small">Font: SteamCharts, <i>Hollow Knight: Silksong</i> (steamcharts.com/app/1030300), consulta 4/12/2026. Jugadors connectats a la vegada a Steam, de mitjana cada mes.</p>';
  var r1 = function (x) { return U.round(x, 1); }, r2 = function (x) { return U.round(x, 2); }, r3 = function (x) { return U.round(x, 3); };
  var sg = function (v) { return (v > 0 ? '+' : '') + fmt(v); };

  // Gràfica de la mitjana: completa (en milers) o amb zoom a partir de gener de 2026
  function graf(zoom, marks) {
    var from = zoom ? 4 : 0, pts = [], k;
    for (k = from; k < 14; k++) pts.push([k, AV[k] / 1000]);
    return G.plot({ W: 420, H: 280, xrot: true, x0: from - 0.5, x1: 13.5, y0: 0, y1: zoom ? 18 : 200, sx: 1, sy: zoom ? 1 : 10, ly: zoom ? 2 : 20, xfmt: function (x) { return CURT[x] || ''; },
      xl: 'mes', yl: 'milers de jugadors (mitjana)', lines: [{ pts: pts }].concat(marks || []), dots: pts.map(function (p) { return { x: p[0], y: p[1] }; }) });
  }
  // Taula en vertical (un mes per fila): així es veu sencera també al mòbil
  function taula(ns, max) {
    return '<div class="tblscroll"><table class="tbl t2t"><tr><th>n</th><th>mes</th><th>mitjana</th>' + (max ? '<th>màxim</th>' : '') + '</tr>' +
      ns.map(function (n) { return '<tr><td>' + n + '</td><td>' + MS[n] + '</td><td>' + fmt(AV[n]) + '</td>' + (max ? '<td>' + fmt(MX[n]) + '</td>' : '') + '</tr>'; }).join('') + '</table></div>';
  }
  var TOTES = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];
  var mesSel = function (ans, from) { return { sel: MS.slice(from || 0), ans: MS[ans] }; };

  // ---------- 4.C1 · Llegeix la gràfica real ----------
  function genC1(r, i) {
    if (i === 0) {
      return {
        title: 'Les variables de la gràfica', ctx: '<i>Hollow Knight: Silksong</i> (Team Cherry) va sortir el 4 de setembre de 2025. La gràfica mostra la <b>mitjana de jugadors connectats a la vegada</b> cada mes. Fixa\'t que l\'eix vertical va en <b>milers</b>.' + FONT,
        fig: graf(false),
        steps: [
          ch(r, 'Què hi ha a l\'eix horitzontal (la variable independent)?', 'El temps: els mesos des del llançament', ['La mitjana de jugadors', 'El màxim de jugadors'], 'Llegeix l\'etiqueta de l\'eix de baix: S25, O25… què volen dir?', 'Eix horitzontal: el temps (mesos)'),
          ch(r, 'Quina variable depèn de quina?', 'Els jugadors depenen del mes', ['El mes depèn dels jugadors', 'No depenen l\'una de l\'altra'], 'La variable dependent va a l\'eix vertical.', 'Mes → jugadors (els jugadors depenen del mes)'),
          { q: 'Quants jugadors hi havia de mitjana el setembre de 2025? Llegeix-ho a la gràfica (en milers).', parts: ['uns ', { ans: 191, tol: 6, w: 4 }, ' milers'], hint: 'Busca S25 a baix, puja fins al punt i mira l\'eix de l\'esquerra. Cada ratlla són 10 milers.', show: 'Uns 191 000 jugadors (191 124)' },
          { q: 'I l\'octubre de 2025?', parts: ['uns ', { ans: 58, tol: 6, w: 4 }, ' milers'], hint: 'Ara el punt de O25.', show: 'Uns 58 000 jugadors (58 328)' }
        ]
      };
    }
    if (i === 1) {
      var cand = [4, 5, 6, 7, 8, 9, 10, 11, 12, 13].filter(function (k) { return [4, 5, 6, 7, 8, 9, 10, 11, 12, 13].every(function (j) { return j === k || Math.abs(Math.round(AV[j] / 100) - Math.round(AV[k] / 100)) > 4; }); });
      var a = r.pick([4, 5, 13]), b = r.pick(cand.filter(function (k) { return k !== a; })), vb = U.round(AV[b] / 1000, 1);
      return {
        title: 'Amb el zoom', ctx: 'A partir del gener de 2026 sembla que la gràfica «s\'aplana». Aquí tens la mateixa gràfica amb <b>zoom</b>: comença al gener i l\'eix vertical arriba a 18 milers.' + FONT,
        fig: graf(true),
        steps: [
          { q: 'Quina mitjana hi havia al mes ' + CURT[a] + ' (' + MS[a] + ')? En milers, amb una decimal.', parts: ['uns ', { ans: r1(AV[a] / 1000), tol: 0.6, w: 5 }, ' milers'], hint: 'Busca ' + CURT[a] + ' a baix. Cada ratlla horitzontal és 1 miler.', show: MS[a] + ': uns ' + fmt(AV[a]) + ' jugadors' },
          { q: 'En quin mes hi va haver uns ' + fmt(Math.round(AV[b] / 100) * 100) + ' jugadors?', parts: ['el ', mesSel(b, 4)], hint: 'Busca ' + fmt(vb) + ' a l\'eix vertical i ves cap a la dreta fins a la línia.', show: MS[b] + ' (' + fmt(AV[b]) + ')' },
          ch(r, 'Des del gener de 2026, ha deixat de baixar?', 'No: continua baixant, tot i que més a poc a poc (i puja una mica a l\'estiu)', ['Sí: des del gener es manté igual', 'No: puja tota l\'estona'], 'Compara el gener (' + fmt(AV[4]) + ') amb l\'octubre de 2026 (' + fmt(AV[13]) + ').', 'Continua baixant: de ' + fmt(AV[4]) + ' a ' + fmt(AV[13])),
          ch(r, 'Llavors, per què a la gràfica sencera sembla plana?', 'Per l\'escala: l\'eix arriba a 200 milers i els canvis de pocs milers no es veuen', ['Perquè la gràfica està mal feta', 'Perquè els jugadors no canvien'], 'Compara l\'eix vertical de les dues gràfiques.', 'L\'escala amaga els canvis petits: per això fem zoom')
        ]
      };
    }
    if (i === 2) {
      return {
        title: 'Màxim i mínim', ctx: 'Taula completa de la mitjana mensual:' + taula(TOTES) + FONT,
        steps: [
          { q: 'En quin mes hi ha el màxim de la mitjana?', parts: [mesSel(0)], hint: 'El valor més gran de la fila «mitjana».', show: 'Màxim: ' + MS[0] },
          { q: 'Quin és aquest màxim?', parts: [{ ans: AV[0], w: 7 }, ' jugadors'], hint: 'Copia el valor de la taula.', show: 'Màxim: ' + fmt(AV[0]) + ' jugadors (' + MS[0] + ')' },
          { q: 'En quin mes hi ha el mínim?', parts: [mesSel(13)], hint: 'El valor més petit de tota la fila. Compte: no és el maig.', show: 'Mínim: ' + MS[13] },
          { q: 'Quin és aquest mínim?', parts: [{ ans: AV[13], w: 7 }, ' jugadors'], hint: 'Copia el valor de la taula.', show: 'Mínim: ' + fmt(AV[13]) + ' jugadors (' + MS[13] + ')' }
        ]
      };
    }
    return {
      title: 'On puja i on baixa', ctx: 'Mira la gràfica amb zoom i la taula. Escriu els trams amb els <b>mesos</b>.' + taula(TOTES) + FONT,
      fig: graf(true),
      steps: [
        { q: 'Des del setembre de 2025, fins a quin mes baixa sense parar?', parts: ['baixa de set. 2025 fins a ', mesSel(8, 1)], hint: 'Busca el primer mes en què la mitjana és més gran que la del mes anterior; el tram de baixada acaba just abans.', show: 'Baixa de set. 2025 a maig 2026' },
        { q: 'Entre quins mesos puja?', parts: ['de ', mesSel(8, 4), ' a ', mesSel(10, 4)], hint: 'Compara cada mes amb l\'anterior a l\'estiu de 2026.', show: 'Puja de maig a jul. 2026' },
        ch(r, 'I del juliol a l\'octubre de 2026?', 'Torna a baixar', ['Continua pujant', 'Es manté igual'], 'Compara ' + fmt(AV[10]) + ', ' + fmt(AV[11]) + ', ' + fmt(AV[12]) + ' i ' + fmt(AV[13]) + '.', 'Baixa de jul. a oct. 2026'),
        ch(r, 'El joc va sortir el 4 de setembre. Per què la dada de setembre de 2025 és especial?', 'És un mes incomplet i inclou el pic del llançament', ['Perquè és el mes amb menys jugadors', 'Perquè SteamCharts no té dades de setembre'], 'Quants dies del mes es va poder jugar? Què passa els primers dies d\'un joc molt esperat?', 'Mes incomplet + pic del llançament: s\'ha de llegir amb compte')
      ]
    };
  }

  // ---------- 4.C2 · Quants jugadors perd per mes? ----------
  function perMesSteps(r, a, b) {
    var v = AV[b] - AV[a], pm = r2(v / (b - a));
    return [
      { q: 'Valor inicial (' + MS[a] + ') i valor final (' + MS[b] + '):', parts: ['inicial ', { ans: AV[a], w: 7 }, '   final ', { ans: AV[b], w: 7 }], hint: 'Busca els dos mesos a la taula.', show: 'Inicial ' + fmt(AV[a]) + ', final ' + fmt(AV[b]) },
      { q: 'Variació a l\'interval (final − inicial, amb signe):', parts: [{ ans: v, w: 8 }, ' jugadors'], hint: 'Resta sempre el final menys l\'inicial. Si surt negatiu, el joc perd jugadors.', show: fmt(AV[b]) + ' − ' + fmt(AV[a]) + ' = ' + sg(v) + ' jugadors' },
      { q: 'Variació per mes (divideix pels ' + (b - a) + ' mesos; si cal, dues decimals):', parts: [{ ans: pm, tol: 0.011, w: 9 }], hint: 'Variació de l\'interval dividida pel nombre de mesos.', show: sg(v) + ' / ' + (b - a) + ' = ' + sg(pm) },
      { q: 'Unitats de la variació per mes:', parts: [fmt(pm) + ' ', { sel: r.shuffle(['jugadors/mes', 'mesos/jugador', 'jugadors']), ans: 'jugadors/mes' }], hint: 'Unitats de la y dividides per unitats de la x.', show: sg(pm) + ' jugadors/mes (és la TVM)' }
    ];
  }
  function genC2(r, i) {
    var TB = taula(TOTES) + FONT;
    if (i === 0) {
      var k = r.int(1, 12), k2 = k === 12 ? 11 : k + 1, v1 = AV[k + 1] - AV[k], v2 = AV[k2 + 1] - AV[k2];
      return {
        title: 'D\'un mes al següent', ctx: '<b>Variació</b> = valor final − valor inicial. Exemple: d\'oct. 2025 a nov. 2025, 23.721 − 58.328 = −34.607 jugadors.' + TB,
        steps: [
          { q: 'Variació de ' + MS[k] + ' a ' + MS[k + 1] + ':', parts: [fmt(AV[k + 1]) + ' − ' + fmt(AV[k]) + ' = ', { ans: v1, w: 8 }], hint: 'Fes la resta en aquest ordre (el mes nou menys el vell).', show: sg(v1) + ' jugadors' },
          ch(r, 'Aquest mes, el joc…', v1 < 0 ? 'perd jugadors' : 'guanya jugadors', [v1 < 0 ? 'guanya jugadors' : 'perd jugadors', 'es queda igual'], 'Mira el signe de la variació.', v1 < 0 ? 'Negativa → perd' : 'Positiva → guanya'),
          { q: 'Variació de ' + MS[k2] + ' a ' + MS[k2 + 1] + ':', parts: [{ ans: v2, w: 8 }], hint: 'Valor del mes nou menys el del mes anterior.', show: fmt(AV[k2 + 1]) + ' − ' + fmt(AV[k2]) + ' = ' + sg(v2) },
          { q: 'Quin mes va perdre més jugadors de tota la taula?', parts: ['de set. 2025 a ', mesSel(1, 1)], hint: 'Busca la variació més negativa. Mira on la mitjana cau més de cop.', show: 'Set. → oct. 2025: −132.796 jugadors' }
        ]
      };
    }
    if (i === 1) {
      var opts = [[1, 4, 'A'], [4, 7, 'B'], [7, 10, 'C'], [10, 13, 'D']], o = r.pick(opts);
      return { title: 'El teu interval (' + o[2] + ')', ctx: 'Interval <b>' + o[2] + ' · ' + MS[o[0]] + ' → ' + MS[o[1]] + '</b> (3 mesos), com al full de càlcul.' + TB, steps: perMesSteps(r, o[0], o[1]) };
    }
    if (i === 2) {
      var a = r.int(1, 9), b = a + r.int(2, 4);
      return { title: 'Un interval nou', ctx: 'Ara un interval diferent: <b>' + MS[a] + ' → ' + MS[b] + '</b>.' + TB, steps: perMesSteps(r, a, b) };
    }
    var tot = AV[13] - AV[0], pmT = r2(tot / 13), pmD = r2((AV[13] - AV[10]) / 3);
    return {
      title: 'Tot el període', ctx: 'De set. 2025 a oct. 2026 hi ha <b>13 mesos</b>.' + TB,
      steps: [
        { q: 'Variació total (oct. 2026 − set. 2025):', parts: [{ ans: tot, w: 9 }, ' jugadors'], hint: 'Valor final menys valor inicial.', show: fmt(AV[13]) + ' − ' + fmt(AV[0]) + ' = ' + sg(tot) },
        { q: 'Variació per mes de tot el període (dues decimals):', parts: [{ ans: pmT, tol: 0.011, w: 10 }, ' jugadors/mes'], hint: 'Divideix entre 13.', show: sg(tot) + ' / 13 ≈ ' + sg(pmT) + ' jugadors/mes' },
        { q: 'I la variació per mes dels darrers 3 mesos (jul. → oct. 2026)?', parts: [{ ans: pmD, tol: 0.011, w: 9 }, ' jugadors/mes'], hint: '(oct. 2026 − jul. 2026) / 3.', show: '(' + fmt(AV[13]) + ' − ' + fmt(AV[10]) + ') / 3 ≈ ' + sg(pmD) + ' jugadors/mes' },
        ch(r, 'La variació per mes de tot el període, representa bé els darrers mesos?', 'No: la pèrdua es concentra al principi; als darrers mesos es perden molts menys jugadors per mes', ['Sí: cada mes perd el mateix', 'Sí, perquè és una mitjana'], 'Compara les dues variacions per mes que has calculat.', 'No: ' + sg(pmT) + ' davant de ' + sg(pmD) + ' jugadors/mes')
      ]
    };
  }

  // ---------- 4.C3 · Percentatges i decisió ----------
  function genC3(r, i) {
    var TB = taula(TOTES, i === 2) + FONT;
    if (i === 0) {
      var k = r.int(1, 13), ix = r3(AV[k] / AV[k - 1]), pc = r1((AV[k] / AV[k - 1] - 1) * 100);
      return {
        title: 'L\'índex de variació d\'un mes', ctx: '<b>Índex de variació</b> = valor nou / valor antic (Nivell 3). Si és 0,75, s\'ha perdut un 25 %; si és 1,20, s\'ha guanyat un 20 %.' + TB,
        steps: [
          { q: 'Índex de variació de ' + MS[k - 1] + ' a ' + MS[k] + ' (tres decimals):', parts: [fmt(AV[k]) + ' : ' + fmt(AV[k - 1]) + ' = ', { ans: ix, tol: 0.0011, w: 6 }], hint: 'Divideix el valor nou entre el vell.', show: 'Índex ≈ ' + fmt(ix) },
          { q: 'Quin percentatge dels jugadors conserva? (una decimal)', parts: [{ ans: r1(AV[k] / AV[k - 1] * 100), tol: 0.11, w: 6 }, ' %'], hint: 'Índex × 100.', show: 'Conserva el ' + fmt(r1(AV[k] / AV[k - 1] * 100)) + ' %' },
          { q: 'Percentatge de variació (amb signe, una decimal):', parts: [{ ans: pc, tol: 0.11, w: 6 }, ' %'], hint: '(índex − 1) · 100.', show: sg(pc) + ' %' },
          ch(r, 'Què vol dir?', pc < 0 ? 'Ha perdut el ' + fmt(Math.abs(pc)) + ' % dels jugadors del mes anterior' : 'Ha guanyat un ' + fmt(pc) + ' % més de jugadors que el mes anterior', [pc < 0 ? 'Ha perdut ' + fmt(Math.abs(pc)) + ' jugadors' : 'Ha guanyat ' + fmt(pc) + ' jugadors', 'Conserva el ' + fmt(Math.abs(pc)) + ' % dels jugadors'], 'Un percentatge no és un nombre de jugadors.', pc < 0 ? 'Pèrdua del ' + fmt(Math.abs(pc)) + ' %' : 'Guany del ' + fmt(pc) + ' %')
        ]
      };
    }
    if (i === 1) {
      var pj = r1((AV[9] / AV[8] - 1) * 100), pl = r1((AV[10] / AV[9] - 1) * 100);
      return {
        title: 'Què va passar a l\'estiu?', ctx: 'Al juny de 2026 hi va haver <b>144</b> jugadors més que al maig, i al juliol, <b>1.508</b> més que al juny.' + TB,
        steps: [
          { q: 'Índex de variació del juny (juny / maig, tres decimals):', parts: [{ ans: r3(AV[9] / AV[8]), tol: 0.0011, w: 6 }], hint: 'Valor nou entre valor vell.', show: fmt(AV[9]) + ' : ' + fmt(AV[8]) + ' ≈ ' + fmt(r3(AV[9] / AV[8])) },
          { q: 'Creixement del juny en % (una decimal):', parts: [{ ans: pj, tol: 0.11, w: 5 }, ' %'], hint: '(índex − 1) · 100.', show: sg(pj) + ' %' },
          { q: 'Creixement del juliol en % (una decimal):', parts: [{ ans: pl, tol: 0.11, w: 5 }, ' %'], hint: 'Primer l\'índex juliol / juny.', show: fmt(AV[10]) + ' : ' + fmt(AV[9]) + ' ≈ ' + fmt(r3(AV[10] / AV[9])) + ' → ' + sg(pl) + ' %' },
          ch(r, 'Per què comparem amb percentatges i no amb el nombre de jugadors?', 'Perquè guanyar o perdre 1.000 jugadors no és igual si en tens 50.000 que si en tens 7.000', ['Perquè els percentatges sempre són més grans', 'Perquè SteamCharts només dona percentatges'], 'Pensa en la mida del grup de jugadors de cada mes.', 'El percentatge té en compte quants jugadors hi havia')
        ]
      };
    }
    if (i === 2) {
      var cons = r1(AV[13] / AV[0] * 100), rat = r2(MX[13] / AV[13]);
      return {
        title: 'Quants en queden?', ctx: 'Ara la taula porta també el <b>màxim</b> (el pic de jugadors connectats a la vegada) de cada mes.' + TB,
        steps: [
          { q: 'Índex entre oct. 2026 i set. 2025 (quatre decimals):', parts: [{ ans: U.round(AV[13] / AV[0], 4), tol: 0.00011, w: 7 }], hint: 'Valor nou entre valor vell (el primer mes).', show: fmt(AV[13]) + ' : ' + fmt(AV[0]) + ' ≈ ' + fmt(U.round(AV[13] / AV[0], 4)) },
          { q: 'Quin percentatge dels jugadors de setembre de 2025 conservava l\'octubre de 2026? (una decimal)', parts: [{ ans: cons, tol: 0.11, w: 5 }, ' %'], hint: 'Índex × 100.', show: 'Conserva el ' + fmt(cons) + ' %' },
          { q: 'L\'octubre de 2026, quantes vegades és més gran el màxim que la mitjana? (dues decimals)', parts: [{ ans: rat, tol: 0.011, w: 5 }, ' vegades'], hint: 'Màxim / mitjana del mateix mes.', show: fmt(MX[13]) + ' / ' + fmt(AV[13]) + ' ≈ ' + fmt(rat) + ' vegades' },
          ch(r, 'Què ens diu que el màxim sigui ' + fmt(rat) + ' vegades la mitjana?', 'Que en alguns moments (caps de setmana, hores punta) hi ha molts més jugadors que de mitjana', ['Que SteamCharts s\'equivoca', 'Que cada jugador juga ' + fmt(rat) + ' hores'], 'La mitjana reparteix tot el mes; el màxim és el moment amb més gent.', 'Hi ha hores i dies amb molta més gent')
        ]
      };
    }
    var p1 = r1((1 - AV[1] / AV[0]) * 100), p3 = r1((1 - AV[3] / AV[0]) * 100);
    var good = 'Publicaria contingut nou abans dels 3 mesos: segons SteamCharts (consulta 4/12/2026), Silksong va perdre el ' + fmt(p1) + ' % dels jugadors el primer mes i ja havia caigut fins a ' + fmt(AV[3]) + ' de mitjana al desembre. Compte: només compta Steam i el setembre és un mes incomplet.';
    return {
      title: 'La decisió de l\'estudi', ctx: 'Corbatera Games Studio ha de decidir <b>quan publicar el primer contingut nou</b> (una actualització gratuïta o una expansió), comptant des del llançament.' + TB,
      steps: [
        { q: 'Quin percentatge de jugadors va perdre del setembre a l\'octubre de 2025? (una decimal, sense signe)', parts: [{ ans: p1, tol: 0.11, w: 5 }, ' %'], hint: '(1 − índex) · 100, amb índex = oct. / set.', show: 'Va perdre el ' + fmt(p1) + ' %' },
        { q: 'I del setembre al desembre de 2025, quin percentatge havia perdut en total?', parts: [{ ans: p3, tol: 0.11, w: 5 }, ' %'], hint: 'Ara l\'índex és des. 2025 / set. 2025.', show: 'Havia perdut el ' + fmt(p3) + ' %' },
        ch(r, 'Quina recomanació compleix les tres condicions: dues dades (una en %), la font i els límits?', good, ['Publicaria contingut nou quan el joc tingui pocs jugadors, perquè és el que fan tots els estudis.', 'Publicaria contingut nou als 12 mesos: Silksong va perdre 132.796 jugadors.'], 'Una bona recomanació fa servir almenys dues dades (una en %), cita la font i en diu els límits.', 'Dues dades (una en %), font i límits'),
        ch(r, 'Quins límits tenen aquestes dades?', 'Només compten jugadors de Steam (no de consoles) i el setembre de 2025 és un mes incomplet', ['Cap: són dades reals', 'Que són inventades'], 'Mira d\'on surten i quan va sortir el joc.', 'Només Steam · setembre incomplet')
      ]
    };
  }

  var CAS = {
    id: 'N4C', temporada: 2, obre: 20270111, bossDia: '', estudiFile: 'estudi-2a.html',
    nom: 'Nivell 4 · Cas real: el llançament de Silksong', sub: 'Sessions dl 11/1, dt 12/1 i dc 13/1 · dades reals de SteamCharts · acompanya la fitxa 4.C i el full de càlcul (no té boss)',
    missions: [
      { id: 'N4C1', fase: '4.C1', titol: 'Llegeix la gràfica real', sabers: 'Variables, valors, màxim i mínim, on puja i on baixa', n: 4, gen: genC1, estudi: 'n4-creixement',
        teoria: 'Eix horitzontal: variable independent (el mes). Eix vertical: la que en depèn (els jugadors). Mira sempre les <b>unitats</b> de l\'eix (aquí, milers).<br>Màxim i mínim: el valor més alt i el més baix, amb el mes. Llegeix d\'esquerra a dreta per dir on puja i on baixa.' },
      { id: 'N4C2', fase: '4.C2', titol: 'Quants jugadors perd per mes?', sabers: 'Variació i variació per mes (TVM) en intervals', n: 4, gen: genC2, estudi: 'n4-tvm',
        teoria: 'Variació = valor final − valor inicial (negativa: perd jugadors).<br>Variació per mes = (final − inicial) / nombre de mesos. És la TVM, en jugadors/mes.' },
      { id: 'N4C3', fase: '4.C3', titol: 'Percentatges i decisió', sabers: 'Índex i % de variació, màxim / mitjana, decidir amb dades i citar la font', n: 4, gen: genC3, estudi: 'n4-tvm',
        teoria: 'Índex de variació = valor nou / valor antic. % de variació = (índex − 1) · 100. % que conserva = índex · 100.<br>Per decidir: fes servir dades (millor en %), cita la font i digues-ne els límits.' }
    ]
  };
  CGS.NIVELLS = CGS.NIVELLS || [];
  var pos = CGS.NIVELLS.map(function (nv) { return nv.id; }).indexOf('N4');
  if (pos >= 0) CGS.NIVELLS.splice(pos, 0, CAS); else CGS.NIVELLS.push(CAS);   // al mapa, abans del Nivell 4 (són les primeres sessions)
})(CGS);
