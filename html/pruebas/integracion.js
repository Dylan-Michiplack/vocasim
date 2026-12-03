/* VocaSim – Pruebas de integración de la demostración (Tabla 27) y de internacionalización y
   accesibilidad de la página (Tabla 28, O03-O11). Se ejecutan sobre la landing real: integracion.html
   abre index.html?pruebas=integracion, que carga este archivo después de i18n.js, main.js, afinidad.js
   y demo.js. Así se prueba la misma página que ve el visitante, también al abrirla como archivo local. */
(function () {
  'use strict';
  var P = window.Pruebas, I18N = window.VOCASIM_I18N;
  var prueba = P.prueba, igual = P.igual, verdadero = P.verdadero;

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esperar(ms) { return new Promise(function (ok) { setTimeout(ok, ms || 0); }); }
  function visible(el) { return !!el && !el.hidden && el.offsetParent !== null; }
  function pagina() { return document.body; }   // el panel de resultados (#panel-pruebas) se excluye en cada revisión
  // Dispara el envío como lo hace el navegador (el script de la página valida los campos).
  function enviar(f) { f.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true })); }

  // Reloj simulado para la demo: cada tarea "dura" lo que indique segPorTarea.
  var ahora = 0;
  function reloj() { return ahora; }

  function abrirDemo() {
    var f = $('#demo-form');
    f.nombre.value = 'Lucía'; f.colegio.value = 'Colegio Prueba'; f.correo.value = 'lucia@prueba.pe';
    enviar(f);
  }
  function cerrarDemo() { window.VocaSimDemo.close(); }

  // Recorre una simulación completa: índice de opción por tarea, segundos por tarea y la valoración final.
  async function simular(carrera, opciones, valoracion, segPorTarea) {
    $('[data-career="' + carrera + '"]').click();
    $('#tut-start').click();
    for (var k = 0; k < opciones.length; k++) {
      verdadero(!$('[data-like]'), 'Se pidió la valoración antes de terminar (tarea ' + (k + 1) + ')');
      $('[data-opt="' + opciones[k] + '"]').click();
      ahora += segPorTarea * 1000;
      $('#app-confirm').click();
    }
    verdadero(!!$('[data-like]'), 'No se pidió la valoración al final');
    $('[data-like="' + valoracion + '"]').click();
    $('#app-next').click();
    await esperar(0);
    return {
      d: $('#res-d').textContent, i: $('#res-i').textContent, a: $('#res-a').textContent,
      nivel: $('#res-level').getAttribute('data-level'),
      fortalezas: $$('#res-str li').length, dificultades: $$('#res-dif li').length,
      aviso: ($('#res-notice') || {}).textContent || ''
    };
  }

  // ---------------- Tabla 27: integración de la demostración ----------------
  prueba('I01', 'Con el formulario vacío no se abre la demo y se muestra el error', 'Landing', async function () {
    var f = $('#demo-form'); f.reset();
    enviar(f);
    await esperar(0);
    verdadero(!$('#form-error').hidden, 'No se mostró el mensaje de error');
    verdadero($('#app').hidden, 'La demo se abrió con el formulario vacío');
  });

  prueba('I02', 'Con datos válidos se abre la demo y se muestra el catálogo con 2 carreras', 'Landing', async function () {
    window.VocaSimDemo.setClock(reloj);
    abrirDemo();
    await esperar(0);
    verdadero(!$('#app').hidden, 'La demo no se abrió');
    igual($$('[data-career]').length, 2, 'Carreras en el catálogo');
  });

  prueba('I03', 'No se puede confirmar una tarea sin elegir una opción', 'HU10', async function () {
    $('[data-career="sw"]').click();
    $('#tut-start').click();
    $('#app-confirm').click();
    verdadero(!$('#app-err').hidden, 'No se mostró el aviso «Elige una opción»');
    igual(window.VocaSimDemo.state().phase, 'task', 'Fase');
    igual(window.VocaSimDemo.state().idx, 0, 'Tarea actual');
  });

  prueba('I04', 'La valoración de interés se pide una sola vez, al final, y es obligatoria', 'HU12, RF-19', async function () {
    for (var k = 0; k < 6; k++) {
      $('[data-opt="0"]').click();
      $('#app-confirm').click();
      if (k < 5) {
        verdadero(!$('[data-like]'), 'Se pidió la valoración después de la tarea ' + (k + 1));
        igual(window.VocaSimDemo.state().idx, k + 1, 'No pasó a la tarea ' + (k + 2));
      }
    }
    igual($$('[data-like]').length, 5, 'Botones de valoración al final');
    $('#app-next').click();
    verdadero(!$('#app-err').hidden, 'Se pudo ver el resultado sin valorar');
    verdadero(!$('#res-a'), 'Se mostró el resultado sin valoración');
    $('[data-like="3"]').click();
    $('#app-next').click();
    verdadero(!!$('#res-a'), 'Tras valorar no se mostró el resultado');
    $('#app-exit').click();
    await esperar(0);
  });

  prueba('I05', 'Mejores opciones y valoración final 4: D = 100, I = 75, A = 90, Alta', 'RF-21 a RF-23', async function () {
    abrirDemo(); await esperar(0);
    var r = await simular('sw', [0, 0, 0, 0, 0, 0], 4, 30);
    igual(r.d, '100', 'D'); igual(r.i, '75', 'I'); igual(r.a, '90', 'A'); igual(r.nivel, 'high', 'Nivel');
    window.__avisos = [r.aviso];
    return 'D = ' + r.d + ', I = ' + r.i + ', A = ' + r.a;
  });

  prueba('I06', 'Peores opciones y valoración 1: D = 11.7, I = 0, A = 7, Baja, con 6 dificultades', 'RF-21 a RF-25', async function () {
    $('#res-again').click();
    var r = await simular('sw', [2, 2, 2, 2, 2, 2], 1, 30);
    igual(r.d, '11.7', 'D'); igual(r.i, '0', 'I'); igual(r.a, '7', 'A'); igual(r.nivel, 'low', 'Nivel');
    igual(r.dificultades, 6, 'Dificultades');
    window.__avisos.push(r.aviso);
    return 'D = ' + r.d + ', I = ' + r.i + ', A = ' + r.a + ', ' + r.dificultades + ' dificultades';
  });

  prueba('I07', 'Tardar 240 s por tarea reduce el desempeño a 50 (Media con valoración 5) y no marca dificultad', 'RF-21, RF-25', async function () {
    $('#res-again').click();
    var r = await simular('sw', [0, 0, 0, 0, 0, 0], 5, 240);
    igual(r.d, '50', 'D'); igual(r.a, '70', 'A'); igual(r.nivel, 'mid', 'Nivel');
    igual(r.dificultades, 0, 'Dificultades');
    window.__avisos.push(r.aviso);
    return 'D = ' + r.d + ', A = ' + r.a;
  });

  prueba('I08', 'Al volver al catálogo se conserva el último resultado de la carrera', 'RF-27', async function () {
    $('#res-again').click();
    var card = $('[data-career="sw"]').closest('.app-career');
    var last = $('.app-last', card);
    verdadero(!!last, 'No se muestra el último resultado');
    verdadero(/70/.test(last.textContent), 'El último resultado no es 70: ' + last.textContent);
    verdadero(!$('.app-last', $('[data-career="md"]').closest('.app-career')), 'Medicina muestra un resultado que no tiene');
  });

  prueba('I09', 'El resultado siempre muestra el aviso orientativo', 'RF-24', function () {
    igual(window.__avisos.length, 3, 'Resultados revisados');
    window.__avisos.forEach(function (a) { verdadero(/orientativo|guidance/i.test(a), 'Falta el aviso en un resultado'); });
  });

  prueba('I10', 'El ingreso de demostración exige correo y contraseña', 'Landing', async function () {
    cerrarDemo();
    $('[data-open="login"]').click();
    var lf = $('#login-form'); lf.reset();
    enviar(lf);
    verdadero(!$('#login-error').hidden, 'No se mostró el error de ingreso');
    verdadero($('#app').hidden, 'La demo se abrió sin datos');
    lf.correo.value = 'tutor@colegio.pe'; lf.clave.value = 'demo';
    enviar(lf);
    await esperar(0);
    verdadero(!$('#app').hidden, 'Con correo y contraseña no se abrió la demo');
    cerrarDemo();
  });

  // ---------------- Administrador de universidad (HU22, HU23) ----------------
  function ingresar(correo, clave) {
    $('[data-open="login"]').click();
    var lf = $('#login-form'); lf.correo.value = correo; lf.clave.value = clave;
    enviar(lf);
  }
  async function agregarTarea(n) {
    $('#tk-comp').value = 'Competencia ' + n; $('#tk-text').value = 'Situación de prueba ' + n;
    $('#tk-o1').value = 'Mejor'; $('#tk-s1').value = '10';
    $('#tk-o2').value = 'Media'; $('#tk-s2').value = '5';
    $('#tk-o3').value = 'Peor'; $('#tk-s3').value = '0';
    enviar($('#tk-form')); await esperar(0);
  }

  prueba('I11', 'Solo la cuenta de administrador abre la gestión de carreras; con otra contraseña no entra', 'HU02, HU22', async function () {
    $('[data-open="admin"]').click();
    verdadero(!$('#login-admin-hint').hidden, 'No se muestra la cuenta de administrador');
    var lf = $('#login-form'); lf.clave.value = 'incorrecta'; enviar(lf); await esperar(0);
    verdadero(!$('#login-admin-error').hidden, 'No se mostró el error de contraseña');
    verdadero($('#app').hidden, 'Entró con una contraseña incorrecta');
    lf.clave.value = 'dypa'; enviar(lf); await esperar(0);
    verdadero(!$('#app').hidden && !!$('#adm-new'), 'No se abrió la gestión de carreras');
    igual(window.VocaSimDemo.state().user.rol, 'admin', 'Rol');
  });

  prueba('I12', 'El administrador registra una carrera con 3 tareas, la publica y el estudiante la simula', 'HU22, RF-34, RF-35', async function () {
    $('#adm-new').click();
    $('#ed-name').value = 'Arquitectura'; $('#ed-desc').value = 'Diseña espacios y supervisa una obra.';
    enviar($('#ed-form')); await esperar(0);
    var id = window.VocaSimDemo.state().editId;
    verdadero(!!id, 'No se registró la carrera');
    $('[data-pub]').click(); await esperar(0);
    verdadero(/al menos 3/.test($('#adm-msg').textContent), 'Se pudo publicar sin tareas');
    for (var n = 1; n <= 3; n++) await agregarTarea(n);
    $('[data-pub]').click(); await esperar(0);
    igual($('[data-row="' + id + '"] [data-state]').getAttribute('data-state'), 'pub', 'Estado');
    cerrarDemo();
    ingresar('ana@colegio.pe', '123'); await esperar(0);
    igual($$('[data-career]').length, 3, 'Carreras en el catálogo del estudiante');
    // Puntajes 10, 5 y 0 → D = 50; valoración final 4 → I = 75; A = 0.6 × 50 + 0.4 × 75 = 60 (Media).
    var r = await simular(id, [0, 1, 2], 4, 30);
    igual(r.d, '50', 'D'); igual(r.i, '75', 'I'); igual(r.a, '60', 'A'); igual(r.nivel, 'mid', 'Nivel');
    return 'Simulación del estudiante: D = ' + r.d + ', I = ' + r.i + ', A = ' + r.a;
  });

  prueba('I13', 'El estudiante no ve las opciones de administración ni las carreras en borrador', 'HU22, RNF-11', async function () {
    cerrarDemo();
    ingresar('dylan@vocasim.pe', 'dypa'); await esperar(0);
    $('#adm-new').click();
    $('#ed-name').value = 'Carrera en borrador'; $('#ed-desc').value = 'Sin publicar'; enviar($('#ed-form')); await esperar(0);
    cerrarDemo();
    ingresar('luis@colegio.pe', 'abc'); await esperar(0);
    igual($$('#adm-new,#adm-preview,#adm-back,[data-pub],[data-edit]').length, 0, 'Controles de administración visibles');
    verdadero(!/borrador/i.test($('#app-view').textContent), 'El estudiante ve la carrera en borrador');
    var cat = window.VocaSimDemo.catalogo(), denegado = false;
    try { cat.registrarCarrera(window.VocaSimDemo.state().user, { name: { es: 'X' }, desc: { es: 'Y' }, perfil: { alfa: 0.6, umbralAlto: 75, umbralMedio: 50 } }); }
    catch (e) { denegado = /Acceso denegado/.test(e.message); }
    verdadero(denegado, 'El catálogo aceptó una carrera registrada por un estudiante');
    cerrarDemo();
  });

  // ---------------- Profesor del Colegio Max Planck (HU18) ----------------
  prueba('I14', 'El profesor ve el resultado de un estudiante del Colegio Max Planck y abre su reporte en solo lectura', 'HU18, RF-29, RF-30', async function () {
    cerrarDemo();
    ingresar('carla.mendoza@maxplanck.edu.pe', '1'); await esperar(0);
    var r = await simular('md', [0, 0, 0, 0, 0, 0], 4, 30);
    cerrarDemo();
    ingresar('profesor@maxplanck.edu.pe', 'maxplanck'); await esperar(0);
    igual(window.VocaSimDemo.state().user.rol, 'profesor', 'Rol');
    igual($$('[data-career]').length, 0, 'El profesor ve el catálogo para simular');
    var fila = $('#th-rows tr');
    verdadero(/Carla Mendoza/.test(fila.textContent) && fila.textContent.indexOf(r.a) >= 0, 'No aparece el resultado de Carla: ' + fila.textContent);
    $('[data-report]', fila).click(); await esperar(0);
    verdadero(/Carla Mendoza/.test($('#rep-title').textContent), 'No se abrió el reporte');
    igual($$('#app-view input, #app-view select, #app-view textarea, [data-like], [data-opt]').length, 0, 'El reporte tiene controles para editar');
    $('#rep-back').click(); await esperar(0);
    verdadero(/\(1\)/.test($('.th-log summary').textContent), 'El acceso no quedó en la bitácora');
    return 'Carla Mendoza · A = ' + r.a;
  });

  prueba('I15', 'Los estudiantes de otro colegio no aparecen en el panel del profesor', 'RF-29', async function () {
    cerrarDemo();
    var f = $('#demo-form');
    f.nombre.value = 'Pedro Ruiz'; f.colegio.value = 'Colegio San Juan'; f.correo.value = 'pedro@sanjuan.pe'; enviar(f); await esperar(0);
    await simular('sw', [0, 0, 0, 0, 0, 0], 5, 30);
    cerrarDemo();
    ingresar('profesor@maxplanck.edu.pe', 'maxplanck'); await esperar(0);
    verdadero(!/Pedro Ruiz/.test($('#th-rows').textContent), 'Aparece un estudiante de otro colegio');
    cerrarDemo();
  });

  // ---------------- Tabla 28: internacionalización y accesibilidad ----------------
  function clavesUsadas() {
    var set = {};
    $$('[data-i18n],[data-i18n-alt],[data-i18n-aria]', pagina()).forEach(function (el) {
      ['data-i18n', 'data-i18n-alt', 'data-i18n-aria'].forEach(function (a) { if (el.hasAttribute(a)) set[el.getAttribute(a)] = 1; });
    });
    return Object.keys(set);
  }

  prueba('O03', 'Todas las claves usadas en la página existen en los dos idiomas', 'RNF-15', function () {
    var usadas = clavesUsadas();
    var faltan = usadas.filter(function (k) { return !(k in I18N.es) || !(k in I18N.en); });
    verdadero(!faltan.length, 'Faltan: ' + faltan.join(', '));
    return usadas.length + ' claves en uso';
  });

  prueba('O04', 'El selector cambia los textos y el atributo lang sin recargar', 'RNF-15', async function () {
    window.__sinRecargar = true;
    $('[data-lang="en"]').click(); await esperar(0);
    igual(document.documentElement.lang, 'en-US', 'lang');
    igual($('[data-i18n="hero.title"]').textContent, I18N.en['hero.title'], 'Título en inglés');
    $('[data-lang="es"]').click(); await esperar(0);
    igual(document.documentElement.lang, 'es-419', 'lang');
    igual($('[data-i18n="hero.title"]').textContent, I18N.es['hero.title'], 'Título en español');
    verdadero(window.__sinRecargar === true, 'La página se recargó');
  });

  prueba('O05', 'La demo también cambia de idioma', 'RNF-15', async function () {
    abrirDemo(); await esperar(0);
    var es = $('#app-view h2').textContent;
    $('[data-lang="en"]').click(); await esperar(0);
    var en = $('#app-view h2').textContent;
    $('[data-lang="es"]').click(); await esperar(0);
    cerrarDemo();
    verdadero(es !== en && /career/i.test(en), 'El catálogo de la demo no cambió: «' + es + '» / «' + en + '»');
    return '«' + es + '» → «' + en + '»';
  });

  prueba('O06', 'Todas las imágenes tienen atributo alt', 'RNF-05', function () {
    var imgs = $$('img', pagina()), sin = imgs.filter(function (i) { return !i.hasAttribute('alt'); });
    verdadero(!sin.length, sin.length + ' imágenes sin alt');
    return imgs.length + ' imágenes';
  });

  prueba('O07', 'Todos los campos del formulario tienen su etiqueta', 'RNF-05', function () {
    var campos = $$('input:not([type=hidden]),select,textarea', pagina());
    var sin = campos.filter(function (c) {
      return !(c.id && $('label[for="' + c.id + '"]', pagina())) && !c.getAttribute('aria-label') && !c.closest('label');
    });
    verdadero(!sin.length, 'Sin etiqueta: ' + sin.map(function (c) { return c.name || c.id; }).join(', '));
    return campos.length + ' campos';
  });

  prueba('O08', 'Existe el enlace para saltar al contenido y su destino', 'RNF-05', function () {
    var a = $('.skip-link', pagina());
    verdadero(!!a, 'No hay enlace para saltar al contenido');
    var destino = a.getAttribute('href').slice(1);
    verdadero(!!document.getElementById(destino), 'No existe el destino #' + destino);
  });

  prueba('O09', 'La página tiene un solo h1 y cada sección tiene encabezado', 'RNF-05', function () {
    igual($$('h1', pagina()).length, 1, 'Cantidad de h1');
    var sinTitulo = $$('main section', pagina()).filter(function (s) { return !$('h1,h2,h3', s); });
    verdadero(!sinTitulo.length, 'Secciones sin encabezado: ' + sinTitulo.map(function (s) { return s.id; }).join(', '));
    return $$('main section', pagina()).length + ' secciones';
  });

  // ----- Contraste (WCAG 2.1, 1.4.3): 4.5:1 en texto normal y 3:1 en texto grande -----
  function rgba(str) {
    var m = str.match(/rgba?\(([^)]+)\)/); if (!m) return null;
    var p = m[1].split(',').map(function (x) { return parseFloat(x); });
    return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
  }
  function lum(c) {
    function ch(v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }
    return 0.2126 * ch(c.r) + 0.7152 * ch(c.g) + 0.0722 * ch(c.b);
  }
  function fondo(el) {
    for (var n = el; n && n.nodeType === 1; n = n.parentElement) {
      var cs = getComputedStyle(n);
      if (cs.backgroundImage && cs.backgroundImage !== 'none') return null;          // degradado o imagen
      var bg = rgba(cs.backgroundColor);
      if (bg && bg.a > 0 && bg.a < 1) return null;                                    // translúcido
      if (bg && bg.a === 1) return bg;
    }
    return { r: 255, g: 255, b: 255, a: 1 };
  }
  function textoPropio(el) {
    return Array.prototype.some.call(el.childNodes, function (n) { return n.nodeType === 3 && n.textContent.trim(); });
  }
  function revisarContraste(raiz) {
    var revisados = 0, noEval = 0, fallas = [];
    $$('*', raiz).forEach(function (el) {
      if (!textoPropio(el) || el.closest('#panel-pruebas,dialog:not([open]),[hidden],svg,script,style')) return;
      var r = el.getBoundingClientRect(); if (!r.width || !r.height) return;
      var cs = getComputedStyle(el); if (cs.visibility === 'hidden' || +cs.opacity === 0) return;
      var fg = rgba(cs.color), bg = fondo(el);
      if (!bg || fg.a < 1) { noEval++; return; }
      revisados++;
      var l1 = lum(fg), l2 = lum(bg), ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
      var px = parseFloat(cs.fontSize), grande = px >= 24 || (px >= 18.66 && +cs.fontWeight >= 700);
      if (ratio < (grande ? 3 : 4.5)) fallas.push('«' + el.textContent.trim().slice(0, 30) + '» ' + ratio.toFixed(2) + ':1');
    });
    return { revisados: revisados, noEval: noEval, fallas: fallas };
  }

  prueba('O10', 'Contraste mínimo de 4.5:1 (3:1 en texto grande) en la landing', 'RNF-05', function () {
    var r = revisarContraste(pagina());
    verdadero(!r.fallas.length, r.fallas.length + ' textos con contraste insuficiente: ' + r.fallas.join('; '));
    return r.revisados + ' textos revisados; ' + r.noEval + ' sobre fondo con degradado o translúcido no se pudieron evaluar';
  });

  prueba('O11', 'Contraste mínimo en la pantalla de resultado de la demo', 'RNF-05', async function () {
    abrirDemo(); await esperar(0);
    await simular('sw', [0, 1, 0, 2, 0, 1], 4, 60);
    await esperar(50);
    var r = revisarContraste($('#app'));
    cerrarDemo();
    verdadero(!r.fallas.length, r.fallas.length + ' textos con contraste insuficiente: ' + r.fallas.join('; '));
    return r.revisados + ' textos revisados' + (r.noEval ? '; ' + r.noEval + ' no evaluables' : ', todos evaluables');
  });

  // ---------------- Panel de resultados y ejecución ----------------
  function iniciar() {
    var css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'pruebas/pruebas.css';
    document.head.appendChild(css);
    var panel = document.createElement('aside');
    panel.id = 'panel-pruebas';
    panel.setAttribute('aria-label', 'Resultado de las pruebas');
    panel.innerHTML = '<p class="titulo"><strong>VocaSim · Pruebas de integración (Tabla 27) y de i18n y accesibilidad (Tabla 28)</strong>' +
      ' <button type="button" id="panel-cerrar">Ocultar</button></p><div id="resultado"><p>Ejecutando…</p></div>';
    document.body.insertBefore(panel, document.body.firstChild);
    document.getElementById('panel-cerrar').addEventListener('click', function () { panel.classList.toggle('mini'); });
    P.ejecutar('resultado').then(function () { window.VocaSimDemo.setClock(null); window.scrollTo(0, 0); });
  }
  if (document.readyState === 'complete') setTimeout(iniciar, 50);
  else window.addEventListener('load', function () { setTimeout(iniciar, 50); });
})();
