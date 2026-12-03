/* VocaSim – Pruebas unitarias (Tabla 26) y de internacionalización de los recursos (Tabla 28, O01-O02).
   Prueban js/afinidad.js, js/catalogo.js y js/i18n.js de forma aislada, sin pantalla ni servidor. */
(function () {
  'use strict';
  var P = window.Pruebas, A = window.VocaSimAfinidad, I18N = window.VOCASIM_I18N;
  var prueba = P.prueba, igual = P.igual, cerca = P.cerca, verdadero = P.verdadero, lanza = P.lanza;

  // Ejemplo de Lucía (sección 4.3.1): Ingeniería de Software, 6 tareas con peso 1 y límite de 120 s.
  // p × f por tarea: 1.0; 1.0; 1.0; 0.4 (p = 0.5 y 168 s → f = 0.8); 0.95 y 0.9.
  var LUCIA = [
    { competencia: 'Análisis de problemas', puntaje: 10, segundos: 80, limite: 120, peso: 1, valoracion: 4 },
    { competencia: 'Programación', puntaje: 10, segundos: 95, limite: 120, peso: 1, valoracion: 4 },
    { competencia: 'Pruebas', puntaje: 10, segundos: 110, limite: 120, peso: 1, valoracion: 5 },
    { competencia: 'Gestión del tiempo', puntaje: 5, segundos: 168, limite: 120, peso: 1, valoracion: 3 },
    { competencia: 'Análisis de problemas', puntaje: 9.5, segundos: 100, limite: 120, peso: 1, valoracion: 4 },
    { competencia: 'Programación', puntaje: 9, segundos: 90, limite: 120, peso: 1, valoracion: 4 }
  ];
  var vLucia = LUCIA.map(function (d) { return d.valoracion; });

  prueba('U01', 'Desempeño del ejemplo de Lucía = 87.5', 'RF-21', function () { cerca(A.desempeno(LUCIA), 87.5, 1e-9, 'D'); });
  prueba('U02', 'Interés del ejemplo de Lucía = 75.0', 'RF-22', function () { cerca(A.interes(vLucia), 75, 1e-9, 'I'); });
  prueba('U03', 'Afinidad del ejemplo de Lucía = 82.5, nivel Alta', 'RF-23', function () {
    var r = A.calcular(LUCIA); cerca(r.a, 82.5, 1e-9, 'A'); igual(r.nivel, 'alta', 'Nivel');
  });
  prueba('U04', 'A = 75 es Alta', 'RF-23', function () { igual(A.nivel(75), 'alta'); });
  prueba('U05', 'A = 74.99 es Media', 'RF-23', function () { igual(A.nivel(74.99), 'media'); });
  prueba('U06', 'A = 50 es Media', 'RF-23', function () { igual(A.nivel(50), 'media'); });
  prueba('U07', 'A = 49.99 es Baja', 'RF-23', function () { igual(A.nivel(49.99), 'baja'); });
  prueba('U08', 'Los umbrales se configuran por carrera (80/60: 75 es Media)', 'RNF-14', function () {
    igual(A.nivel(75, { umbralAlto: 80, umbralMedio: 60 }), 'media');
    igual(A.nivel(59.99, { umbralAlto: 80, umbralMedio: 60 }), 'baja');
  });
  prueba('U09', 'El peso α se configura por carrera (α = 0.5)', 'RNF-14', function () {
    cerca(A.afinidad(87.5, 75, { alfa: 0.5 }).valor, 81.25, 1e-9, 'A');
  });
  prueba('U10', 'Dentro del límite, f = 1', 'RF-21', function () { igual(A.factorTiempo(100, 120), 1); });
  prueba('U11', 'Justo en el límite, f = 1', 'RF-21', function () { igual(A.factorTiempo(120, 120), 1); });
  prueba('U12', '168 s con límite de 120 s, f = 0.8', 'RF-21', function () { cerca(A.factorTiempo(168, 120), 0.8, 1e-9, 'f'); });
  prueba('U13', 'El doble del límite, f = 0.5', 'RF-21', function () { cerca(A.factorTiempo(240, 120), 0.5, 1e-9, 'f'); });
  prueba('U14', 'f nunca baja de 0.5 (600 s)', 'RF-21', function () { igual(A.factorTiempo(600, 120), 0.5); });
  prueba('U15', 'El promedio respeta el peso de cada tarea', 'RF-21', function () {
    cerca(A.desempeno([{ puntaje: 10, segundos: 0, limite: 120, peso: 3 }, { puntaje: 0, segundos: 0, limite: 120, peso: 1 }]), 75, 1e-9, 'D');
  });
  prueba('U16', 'Sin decisiones se rechaza el cálculo', 'RF-21', function () {
    lanza(function () { A.desempeno([]); }); lanza(function () { A.calcular([]); });
  });
  prueba('U17', 'Promedio 1 equivale a 0', 'RF-22', function () { igual(A.interes([1, 1, 1]), 0); });
  prueba('U18', 'Promedio 3 equivale a 50', 'RF-22', function () { igual(A.interes([2, 3, 4]), 50); });
  prueba('U19', 'Promedio 5 equivale a 100', 'RF-22', function () { igual(A.interes([5, 5]), 100); });
  prueba('U20', 'Una valoración fuera de 1 a 5 se rechaza', 'RF-19', function () {
    lanza(function () { A.interes([0]); }, '0 debía rechazarse');
    lanza(function () { A.interes([6]); }, '6 debía rechazarse');
    lanza(function () { A.interes([3.5]); }, '3.5 debía rechazarse');
  });

  var OPCION = { tipo: 'opcion', opciones: [{ id: 'a', puntaje: 10 }, { id: 'b', puntaje: 4 }, { id: 'c', puntaje: 1 }] };
  prueba('U21', 'Opción: devuelve el puntaje de la opción elegida', 'RF-16', function () { igual(A.calificar(OPCION, 'b'), 4); });
  prueba('U22', 'Opción inexistente se rechaza', 'RF-16', function () { lanza(function () { A.calificar(OPCION, 'z'); }); });

  var ARRASTRE = { tipo: 'arrastre', solucion: { t1: 'por-hacer', t2: 'en-curso', t3: 'hecho', t4: 'en-curso' } };
  prueba('U23', 'Arrastre: 3 de 4 correctos dan 7.5 (HU11, escenario 1)', 'HU11', function () {
    igual(A.calificar(ARRASTRE, { t1: 'por-hacer', t2: 'en-curso', t3: 'hecho', t4: 'hecho' }), 7.5);
  });
  prueba('U24', 'Arrastre: 2 de 4 correctos dan 5 (tablero Kanban de Lucía)', 'HU11', function () {
    igual(A.calificar(ARRASTRE, { t1: 'por-hacer', t2: 'hecho', t3: 'hecho', t4: 'por-hacer' }), 5);
  });

  var CLIC = { tipo: 'clic', correctos: ['e1', 'e2', 'e3', 'e4'] };
  prueba('U25', 'Clic: 2 de 4 correctos dan 5', 'HU11', function () { igual(A.calificar(CLIC, ['e1', 'e3']), 5); });
  prueba('U26', 'Clic: un incorrecto resta lo mismo que suma un correcto', 'HU11', function () {
    igual(A.calificar(CLIC, ['e1', 'e2', 'e3', 'x1']), A.calificar(CLIC, ['e1', 'e2']));
  });
  prueba('U27', 'Clic: el puntaje mínimo es 0', 'HU11', function () { igual(A.calificar(CLIC, ['x1', 'x2', 'x3']), 0); });
  prueba('U28', 'Un tipo de tarea no soportado se rechaza', 'RF-17', function () {
    lanza(function () { A.calificar({ tipo: 'voz' }, null); });
  });
  prueba('U29', '80 % es fortaleza', 'RF-25', function () { igual(A.clasificar(80), 'fortaleza'); });
  prueba('U30', '79.99 % no es fortaleza ni dificultad', 'RF-25', function () { igual(A.clasificar(79.99), 'neutra'); });
  prueba('U31', '50 % no es dificultad', 'RF-25', function () { igual(A.clasificar(50), 'neutra'); });
  prueba('U32', '49.99 % es dificultad', 'RF-25', function () { igual(A.clasificar(49.99), 'dificultad'); });
  prueba('U33', 'Reporte de Lucía: 3 fortalezas y «Gestión del tiempo» como dificultad', 'HU15', function () {
    var r = A.calcular(LUCIA);
    igual(r.fortalezas.length, 3, 'Fortalezas');
    igual(r.dificultades.join(', '), 'Gestión del tiempo', 'Dificultades');
  });

  // ---------- Catálogo y rol de administrador (js/catalogo.js) ----------
  var C = window.VocaSimCatalogo;
  var ADMIN = { rol: 'admin' }, ALUMNO = { rol: 'estudiante' };
  function tareaOk(n) { return { comp: { es: 'Competencia ' + n }, text: { es: 'Situación ' + n }, opts: [[{ es: 'A' }, 10], [{ es: 'B' }, 5], [{ es: 'C' }, 0]], limite: 120 }; }
  function catalogoNuevo() { return C.crear([], C.almacenMemoria()); }
  function carreraNueva(cat) { return cat.registrarCarrera(ADMIN, { name: { es: 'Arquitectura' }, desc: { es: 'Diseña espacios' }, perfil: { alfa: 0.6, umbralAlto: 75, umbralMedio: 50 } }); }

  prueba('U34', 'Una carrera con menos de 3 tareas no se publica; con 3 completas sí', 'RF-35', function () {
    var cat = catalogoNuevo(), c = carreraNueva(cat);
    cat.agregarTarea(ADMIN, c.id, tareaOk(1)); cat.agregarTarea(ADMIN, c.id, tareaOk(2));
    lanza(function () { cat.publicar(ADMIN, c.id); }, 'Se publicó con 2 tareas');
    cat.agregarTarea(ADMIN, c.id, tareaOk(3));
    igual(cat.publicar(ADMIN, c.id).published, true, 'Publicada');
  });
  prueba('U35', 'Una tarea incompleta o con puntaje fuera de 0 a 10 se rechaza', 'RF-34, RF-35', function () {
    var cat = catalogoNuevo(), c = carreraNueva(cat);
    var sinTexto = tareaOk(1); sinTexto.text.es = ' ';
    var puntaje = tareaOk(2); puntaje.opts[0][1] = 11;
    verdadero(C.validarTarea(sinTexto).indexOf('situacion') >= 0, 'No detectó la situación vacía');
    verdadero(C.validarTarea(puntaje).indexOf('puntaje1') >= 0, 'No detectó el puntaje 11');
    lanza(function () { cat.agregarTarea(ADMIN, c.id, puntaje); }, 'Se agregó una tarea inválida');
    igual(cat.obtener(c.id).tasks.length, 0, 'Tareas guardadas');
  });
  prueba('U36', 'Un estudiante no puede registrar carreras, agregar tareas ni publicar', 'HU22, RNF-11', function () {
    var cat = catalogoNuevo(), c = carreraNueva(cat);
    lanza(function () { cat.registrarCarrera(ALUMNO, { name: { es: 'X' }, desc: { es: 'Y' }, perfil: { alfa: 0.6, umbralAlto: 75, umbralMedio: 50 } }); }, 'Registró una carrera');
    lanza(function () { cat.agregarTarea(ALUMNO, c.id, tareaOk(1)); }, 'Agregó una tarea');
    lanza(function () { cat.publicar(ALUMNO, c.id); }, 'Publicó');
    lanza(function () { cat.despublicar(null, c.id); }, 'Despublicó sin sesión');
    igual(cat.lista(ADMIN).length, 1, 'Carreras');
  });
  prueba('U37', 'Despublicar oculta la carrera al estudiante sin borrar sus tareas', 'RF-36', function () {
    var cat = catalogoNuevo(), c = carreraNueva(cat);
    [1, 2, 3].forEach(function (n) { cat.agregarTarea(ADMIN, c.id, tareaOk(n)); });
    cat.publicar(ADMIN, c.id);
    igual(cat.lista(ALUMNO).length, 1, 'Visible tras publicar');
    cat.despublicar(ADMIN, c.id);
    igual(cat.lista(ALUMNO).length, 0, 'Visible tras despublicar');
    igual(cat.obtener(c.id).tasks.length, 3, 'Tareas conservadas');
  });

  // ---------- Resultados y profesor del Colegio Max Planck (js/resultados.js) ----------
  var Rs = window.VocaSimResultados;
  var PROFE = { rol: 'profesor', correo: 'profesor@maxplanck.edu.pe' };
  function resultado() { return { carreraId: 'sw', carrera: { es: 'Ingeniería de Software' }, d: 80, i: 75, a: 78, nivel: 'alta', alfa: 0.6, fortalezas: [], dificultades: [] }; }

  prueba('U38', 'Solo el profesor puede ver los resultados y la bitácora', 'HU18, RF-29', function () {
    var rs = Rs.crear(Rs.almacenMemoria());
    lanza(function () { rs.lista({ rol: 'estudiante' }); }, 'Un estudiante vio los resultados');
    lanza(function () { rs.lista({ rol: 'admin' }); }, 'El administrador vio los resultados');
    lanza(function () { rs.bitacora(null); }, 'Se vio la bitácora sin sesión');
    verdadero(rs.lista(PROFE).length > 0, 'El profesor no ve resultados');
  });
  prueba('U39', 'El profesor solo ve a estudiantes del Colegio Max Planck y cada reporte abierto queda en la bitácora', 'RF-29, RF-30', function () {
    var rs = Rs.crear(Rs.almacenMemoria()), base = rs.lista(PROFE).length;
    var mio = rs.registrar({ rol: 'estudiante', nombre: 'Ana', correo: 'ana@x.pe', colegio: 'I.E. Max-Planck' }, resultado());
    rs.registrar({ rol: 'estudiante', nombre: 'Luis', correo: 'luis@x.pe', colegio: 'Colegio San Juan' }, resultado());
    igual(rs.lista(PROFE).length, base + 1, 'Resultados visibles');
    igual(rs.lista(PROFE)[0].estudiante, 'Ana', 'Primer resultado');
    rs.abrirReporte(PROFE, mio.id);
    igual(rs.bitacora(PROFE).length, 1, 'Accesos en la bitácora');
  });

  // ---------- Internacionalización de los recursos ----------
  prueba('O01', 'es_419 y en_US tienen exactamente las mismas claves', 'RNF-15', function () {
    var es = Object.keys(I18N.es).sort(), en = Object.keys(I18N.en).sort();
    var soloEs = es.filter(function (k) { return en.indexOf(k) < 0; });
    var soloEn = en.filter(function (k) { return es.indexOf(k) < 0; });
    verdadero(!soloEs.length && !soloEn.length, 'Solo en es: ' + soloEs.join(', ') + ' · Solo en en: ' + soloEn.join(', '));
    return es.length + ' claves en cada idioma';
  });
  prueba('O02', 'Ningún texto está vacío en ninguno de los dos idiomas', 'RNF-15', function () {
    var vacios = [];
    ['es', 'en'].forEach(function (l) {
      Object.keys(I18N[l]).forEach(function (k) { if (!String(I18N[l][k]).trim()) vacios.push(l + ':' + k); });
    });
    verdadero(!vacios.length, 'Vacíos: ' + vacios.join(', '));
  });
})();
