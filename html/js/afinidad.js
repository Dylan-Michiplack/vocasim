/* VocaSim – Regla del índice de afinidad (sección 4.3.1 del informe, RF-16 a RF-25).
   La usan la demostración (js/demo.js) y las pruebas (pruebas/pruebas.html), así ambas
   ejecutan exactamente el mismo código.

   p  = puntaje de la tarea / 10 (0 a 1)
   f  = 1 si tiempo <= límite; si no, máx(0.5; 1 − 0.5 × (tiempo − límite) / límite)
   D  = 100 × Σ(w × p × f) / Σw
   I  = 100 × (v − 1) / 4, con v = promedio de las valoraciones (1 a 5)
   A  = α × D + (1 − α) × I   (α = 0.6 por defecto)
   Nivel: Alta si A >= umbralAlto (75); Media si A >= umbralMedio (50); si no, Baja.
   Por competencia: fortaleza si >= 80 %; dificultad si < 50 %. */
(function (root) {
  'use strict';

  var PERFIL_POR_DEFECTO = { alfa: 0.6, umbralAlto: 75, umbralMedio: 50, fortaleza: 80, dificultad: 50 };
  var F_MIN = 0.5;

  function perfil(p) {
    var r = {}, k;
    for (k in PERFIL_POR_DEFECTO) r[k] = PERFIL_POR_DEFECTO[k];
    if (p) for (k in p) if (p[k] !== undefined) r[k] = p[k];
    return r;
  }

  function redondear(x, dec) {
    var m = Math.pow(10, dec === undefined ? 1 : dec);
    return Math.round((x + 1e-9) * m) / m;
  }

  /* ---------- Calificadores por tipo de tarea (RF-16, RF-17, HU11). Devuelven 0 a 10. ---------- */
  function calificar(tarea, respuesta) {
    switch (tarea.tipo) {
      case 'opcion': {
        var op = (tarea.opciones || []).filter(function (o) { return o.id === respuesta; })[0];
        if (!op) throw new Error('Opción inexistente: ' + respuesta);
        return op.puntaje;
      }
      case 'arrastre': {
        // Proporcional a los elementos ubicados en su lugar correcto.
        var total = Object.keys(tarea.solucion).length, ok = 0;
        Object.keys(tarea.solucion).forEach(function (el) { if (respuesta[el] === tarea.solucion[el]) ok++; });
        return 10 * ok / total;
      }
      case 'clic': {
        // Cada acierto suma y cada clic incorrecto resta lo mismo; el mínimo es 0.
        var correctos = tarea.correctos, aciertos = 0, errores = 0;
        respuesta.forEach(function (x) { if (correctos.indexOf(x) >= 0) aciertos++; else errores++; });
        return Math.max(0, 10 * (aciertos - errores) / correctos.length);
      }
      default:
        throw new Error('Tipo de tarea no soportado: ' + tarea.tipo);
    }
  }

  /* ---------- Factor de tiempo (RF-21) ---------- */
  function factorTiempo(segundos, limite) {
    if (segundos <= limite) return 1;
    return Math.max(F_MIN, 1 - 0.5 * (segundos - limite) / limite);
  }

  /* ---------- Desempeño D (RF-21). decisiones: [{ puntaje: 0-10, segundos, limite, peso }] ---------- */
  function desempeno(decisiones) {
    if (!decisiones || !decisiones.length) throw new Error('No hay decisiones para calcular el desempeño');
    var num = 0, den = 0;
    decisiones.forEach(function (d) {
      var w = d.peso === undefined ? 1 : d.peso;
      num += w * (d.puntaje / 10) * factorTiempo(d.segundos || 0, d.limite || Infinity);
      den += w;
    });
    return 100 * num / den;
  }

  /* ---------- Interés I (RF-19, RF-22) ---------- */
  function validarValoracion(v) {
    if (typeof v !== 'number' || v % 1 !== 0 || v < 1 || v > 5) throw new Error('La valoración debe ser un entero de 1 a 5');
    return v;
  }
  function interes(valoraciones) {
    if (!valoraciones || !valoraciones.length) throw new Error('No hay valoraciones');
    var suma = valoraciones.reduce(function (s, v) { return s + validarValoracion(v); }, 0);
    return 100 * (suma / valoraciones.length - 1) / 4;
  }

  /* ---------- Afinidad A y nivel (RF-23, RNF-14) ---------- */
  function nivel(a, p) {
    p = perfil(p);
    if (a >= p.umbralAlto) return 'alta';
    if (a >= p.umbralMedio) return 'media';
    return 'baja';
  }
  function afinidad(d, i, p) {
    p = perfil(p);
    var a = p.alfa * d + (1 - p.alfa) * i;
    return { valor: a, nivel: nivel(a, p) };
  }

  /* ---------- Fortalezas y dificultades por competencia (RF-25) ---------- */
  function clasificar(porcentaje, p) {
    p = perfil(p);
    if (porcentaje >= p.fortaleza) return 'fortaleza';
    if (porcentaje < p.dificultad) return 'dificultad';
    return 'neutra';
  }
  function competencias(decisiones, p) {
    var grupos = {}, orden = [];
    decisiones.forEach(function (d) {
      var c = d.competencia;
      if (!grupos[c]) { grupos[c] = []; orden.push(c); }
      grupos[c].push(d);
    });
    var fortalezas = [], dificultades = [], detalle = [];
    orden.forEach(function (c) {
      var pct = desempeno(grupos[c]);
      var tipo = clasificar(pct, p);
      detalle.push({ competencia: c, porcentaje: pct, tipo: tipo });
      if (tipo === 'fortaleza') fortalezas.push(c);
      if (tipo === 'dificultad') dificultades.push(c);
    });
    return { fortalezas: fortalezas, dificultades: dificultades, detalle: detalle };
  }

  /* ---------- Cálculo completo de una simulación ---------- */
  function calcular(decisiones, p) {
    p = perfil(p);
    var d = desempeno(decisiones);
    var i = interes(decisiones.map(function (x) { return x.valoracion; }));
    var a = afinidad(d, i, p);
    var c = competencias(decisiones, p);
    return {
      d: d, i: i, a: a.valor, nivel: a.nivel, alfa: p.alfa,
      fortalezas: c.fortalezas, dificultades: c.dificultades, detalle: c.detalle
    };
  }

  var api = {
    PERFIL_POR_DEFECTO: PERFIL_POR_DEFECTO,
    calificar: calificar,
    factorTiempo: factorTiempo,
    desempeno: desempeno,
    validarValoracion: validarValoracion,
    interes: interes,
    nivel: nivel,
    afinidad: afinidad,
    clasificar: clasificar,
    competencias: competencias,
    calcular: calcular,
    redondear: redondear
  };

  root.VocaSimAfinidad = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
