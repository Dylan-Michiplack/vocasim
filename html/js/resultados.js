/* VocaSim – Resultados de los estudiantes y panel del profesor en la demostración (HU18, RF-28 a RF-30).
   Hay un solo profesor, del Colegio Max Planck. Solo él puede ver los resultados, y solo los de los
   estudiantes de su colegio (aislamiento por colegio). Cada reporte que abre queda en la bitácora.
   En la demo los datos se guardan en el navegador (localStorage); en las pruebas, en memoria. */
(function (root) {
  'use strict';

  var COLEGIO = 'Colegio Max Planck';
  var CLAVE = 'vocasim.resultados.v1';

  function copia(x) { return JSON.parse(JSON.stringify(x)); }
  function normal(s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');
  }
  // Un estudiante pertenece al colegio si el nombre que dio contiene «Max Planck» (con o sin espacio).
  function esDelColegio(colegio) { return normal(colegio).indexOf('maxplanck') >= 0; }

  function almacenNavegador() {
    return {
      leer: function () { try { return JSON.parse(localStorage.getItem(CLAVE)); } catch (e) { return null; } },
      guardar: function (v) { try { localStorage.setItem(CLAVE, JSON.stringify(v)); } catch (e) { /* queda en memoria */ } },
      borrar: function () { try { localStorage.removeItem(CLAVE); } catch (e) { /* nada */ } }
    };
  }
  function almacenMemoria() {
    var dato = null;
    return { leer: function () { return dato ? copia(dato) : null; }, guardar: function (v) { dato = copia(v); }, borrar: function () { dato = null; } };
  }

  function C(es, en) { return { es: es, en: en }; }
  var SW = C('Ingeniería de Software', 'Software Engineering'), MD = C('Medicina Humana', 'Medicine');
  // Resultados de ejemplo para que el panel no empiece vacío (se marcan como «ejemplo»).
  var EJEMPLOS = [
    { id: 'e1', estudiante: 'Lucía Torres', correo: 'lucia.torres@maxplanck.edu.pe', colegio: COLEGIO, carreraId: 'sw', carrera: SW,
      d: 87.5, i: 75, a: 82.5, nivel: 'alta', alfa: 0.6,
      fortalezas: [C('Análisis de problemas', 'Problem analysis'), C('Programación', 'Programming'), C('Pruebas', 'Testing')],
      dificultades: [C('Gestión del tiempo', 'Time management')], fecha: '2026-11-05T15:20:00', ejemplo: true },
    { id: 'e2', estudiante: 'Diego Salas', correo: 'diego.salas@maxplanck.edu.pe', colegio: COLEGIO, carreraId: 'md', carrera: MD,
      d: 60, i: 62.5, a: 61, nivel: 'media', alfa: 0.6,
      fortalezas: [C('Comunicación', 'Communication'), C('Ética', 'Ethics')],
      dificultades: [C('Diagnóstico', 'Diagnosis')], fecha: '2026-11-06T10:05:00', ejemplo: true },
    { id: 'e3', estudiante: 'Valeria Ríos', correo: 'valeria.rios@maxplanck.edu.pe', colegio: COLEGIO, carreraId: 'sw', carrera: SW,
      d: 45, i: 43.8, a: 44.5, nivel: 'baja', alfa: 0.6,
      fortalezas: [C('Trabajo en equipo', 'Teamwork')],
      dificultades: [C('Programación', 'Programming'), C('Seguridad', 'Security')], fecha: '2026-11-07T11:40:00', ejemplo: true }
  ];

  function exigirProfesor(usuario) {
    if (!usuario || usuario.rol !== 'profesor') throw new Error('Acceso denegado: solo el profesor del colegio puede ver los resultados.');
  }

  function crear(almacen) {
    almacen = almacen || almacenNavegador();
    var datos = almacen.leer() || { resultados: [], bitacora: [] };
    function guardar() { almacen.guardar(datos); }

    return {
      COLEGIO: COLEGIO,
      esDelColegio: esDelColegio,

      // Lo llama la demo cuando un estudiante termina una simulación.
      registrar: function (usuario, r) {
        if (!usuario || usuario.rol !== 'estudiante') return null;
        var reg = copia(r);
        reg.id = 'r' + Date.now().toString(36) + Math.floor(Math.random() * 1000);
        reg.estudiante = usuario.nombre; reg.correo = usuario.correo || ''; reg.colegio = usuario.colegio;
        reg.fecha = new Date().toISOString();
        datos.resultados.push(reg); guardar();
        return reg;
      },

      // RF-29: el profesor ve solo a los estudiantes de su colegio, del más reciente al más antiguo.
      lista: function (usuario) {
        exigirProfesor(usuario);
        return datos.resultados.filter(function (r) { return esDelColegio(r.colegio); }).reverse()
          .concat(EJEMPLOS.map(copia));
      },

      // RF-30: abrir un reporte es de solo lectura y queda registrado en la bitácora.
      abrirReporte: function (usuario, id) {
        var r = this.lista(usuario).filter(function (x) { return x.id === id; })[0];
        if (!r) throw new Error('El reporte no existe o es de otro colegio');
        datos.bitacora.push({ usuario: usuario.correo, estudiante: r.estudiante, carrera: r.carrera, fecha: new Date().toISOString() });
        guardar();
        return r;
      },

      bitacora: function (usuario) {
        exigirProfesor(usuario);
        return copia(datos.bitacora).reverse();
      },

      borrar: function (usuario) {
        exigirProfesor(usuario);
        datos = { resultados: [], bitacora: [] }; almacen.borrar();
      }
    };
  }

  var api = { COLEGIO: COLEGIO, crear: crear, esDelColegio: esDelColegio, almacenNavegador: almacenNavegador, almacenMemoria: almacenMemoria };
  root.VocaSimResultados = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
