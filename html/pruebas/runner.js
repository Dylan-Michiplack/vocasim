/* VocaSim – Mini ejecutor de pruebas para el navegador (sin dependencias).
   prueba(id, descripción, requisito, función); la función puede ser async.
   Al terminar pinta una tabla con el resultado y deja window.RESULTADOS para revisarlo. */
(function () {
  'use strict';
  var pruebas = [];

  function prueba(id, desc, req, fn) { pruebas.push({ id: id, desc: desc, req: req, fn: fn }); }

  function igual(real, esperado, msg) {
    if (real !== esperado) throw new Error((msg || 'Valor') + ': se esperaba ' + JSON.stringify(esperado) + ' y se obtuvo ' + JSON.stringify(real));
  }
  function cerca(real, esperado, tol, msg) {
    if (Math.abs(real - esperado) > (tol === undefined ? 1e-9 : tol)) throw new Error((msg || 'Valor') + ': se esperaba ' + esperado + ' y se obtuvo ' + real);
  }
  function verdadero(cond, msg) { if (!cond) throw new Error(msg || 'La condición no se cumple'); }
  function lanza(fn, msg) {
    try { fn(); } catch (e) { return; }
    throw new Error(msg || 'Se esperaba un error y no se produjo');
  }

  function navegador() {
    var ua = navigator.userAgent, m;
    if ((m = ua.match(/Edg\/(\d+)/))) return 'Edge ' + m[1];
    if ((m = ua.match(/Firefox\/(\d+)/))) return 'Firefox ' + m[1];
    if ((m = ua.match(/Chrome\/(\d+)/))) return 'Chrome ' + m[1];
    return ua;
  }

  function esc(s) { return String(s).replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); }

  async function ejecutar(destino) {
    var filas = [], ok = 0;
    for (var k = 0; k < pruebas.length; k++) {
      var p = pruebas[k], r = { id: p.id, desc: p.desc, req: p.req, ok: true, detalle: '' };
      try {
        var extra = await p.fn();
        if (typeof extra === 'string') r.detalle = extra;
      } catch (e) { r.ok = false; r.detalle = e && e.message ? e.message : String(e); }
      if (r.ok) ok++;
      filas.push(r);
    }
    window.RESULTADOS = { total: filas.length, aprobadas: ok, filas: filas };
    var el = document.getElementById(destino || 'resultado');
    if (el) {
      el.innerHTML =
        '<p class="resumen ' + (ok === filas.length ? 'ok' : 'ko') + '">' + ok + ' de ' + filas.length + ' pruebas aprobadas · ' +
        new Date().toLocaleString('es-PE') + ' · ' + esc(navegador()) + '</p>' +
        '<table><thead><tr><th>ID</th><th>Qué se comprueba</th><th>Requisito</th><th>Resultado</th><th>Detalle</th></tr></thead><tbody>' +
        filas.map(function (f) {
          return '<tr class="' + (f.ok ? 'ok' : 'ko') + '"><td>' + esc(f.id) + '</td><td>' + esc(f.desc) + '</td><td>' + esc(f.req) +
            '</td><td>' + (f.ok ? 'Aprobada' : 'Fallida') + '</td><td>' + esc(f.detalle) + '</td></tr>';
        }).join('') + '</tbody></table>';
    }
    document.dispatchEvent(new CustomEvent('pruebas:fin', { detail: window.RESULTADOS }));
    return window.RESULTADOS;
  }

  window.Pruebas = { prueba: prueba, ejecutar: ejecutar, igual: igual, cerca: cerca, verdadero: verdadero, lanza: lanza };
})();
