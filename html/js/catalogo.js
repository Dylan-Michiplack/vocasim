/* VocaSim – Catálogo de carreras de la demostración (HU22, HU23, RF-34 a RF-36).
   Solo el administrador de universidad puede registrar o editar carreras, agregar tareas y
   publicar o despublicar; el estudiante solo ve las carreras publicadas y las simula.
   Las carreras nuevas se registran como datos, sin programar. En la demo se guardan en el
   navegador (localStorage); en las pruebas se usa un almacenamiento en memoria. */
(function (root) {
  'use strict';

  var MIN_TAREAS = 3;          // RF-35: una carrera se publica solo con al menos 3 tareas completas
  var CLAVE = 'vocasim.catalogo.v1';

  function copia(x) { return JSON.parse(JSON.stringify(x)); }
  function texto(v) { return typeof v === 'string' && v.trim().length > 0; }

  /* ---------- Almacenamiento ---------- */
  function almacenNavegador() {
    return {
      leer: function () { try { return JSON.parse(localStorage.getItem(CLAVE)); } catch (e) { return null; } },
      guardar: function (v) { try { localStorage.setItem(CLAVE, JSON.stringify(v)); } catch (e) { /* sin almacenamiento: queda en memoria */ } },
      borrar: function () { try { localStorage.removeItem(CLAVE); } catch (e) { /* nada */ } }
    };
  }
  function almacenMemoria() {
    var dato = null;
    return { leer: function () { return dato ? copia(dato) : null; }, guardar: function (v) { dato = copia(v); }, borrar: function () { dato = null; } };
  }

  /* ---------- Reglas ---------- */
  function exigirAdmin(usuario, accion) {
    if (!usuario || usuario.rol !== 'admin') throw new Error('Acceso denegado: solo el administrador puede ' + accion + '.');
  }

  // Devuelve la lista de errores de una tarea (vacía si está completa).
  function validarTarea(t) {
    var e = [];
    if (!t || !t.comp || !texto(t.comp.es)) e.push('competencia');
    if (!t || !t.text || !texto(t.text.es)) e.push('situacion');
    var opts = (t && t.opts) || [];
    if (opts.length < 2) e.push('opciones');
    opts.forEach(function (o, i) {
      if (!o || !o[0] || !texto(o[0].es)) e.push('opcion' + (i + 1));
      var p = o && o[1];
      if (typeof p !== 'number' || p % 1 !== 0 || p < 0 || p > 10) e.push('puntaje' + (i + 1));
    });
    if (t && t.limite !== undefined && (typeof t.limite !== 'number' || t.limite < 30 || t.limite > 600)) e.push('limite');
    return e;
  }

  function validarCarrera(c) {
    var e = [];
    if (!c || !c.name || !texto(c.name.es)) e.push('nombre');
    if (!c || !c.desc || !texto(c.desc.es)) e.push('descripcion');
    var p = (c && c.perfil) || {};
    if (typeof p.alfa !== 'number' || p.alfa < 0 || p.alfa > 1) e.push('alfa');
    if (typeof p.umbralAlto !== 'number' || typeof p.umbralMedio !== 'number' ||
        p.umbralMedio < 0 || p.umbralAlto > 100 || p.umbralMedio >= p.umbralAlto) e.push('umbrales');
    return e;
  }

  // RF-35: errores que impiden publicar.
  function validarPublicacion(c) {
    var e = validarCarrera(c);
    var tareas = (c && c.tasks) || [];
    if (tareas.length < MIN_TAREAS) e.push('minimoTareas');
    if (tareas.some(function (t) { return validarTarea(t).length > 0; })) e.push('tareaIncompleta');
    return e;
  }

  /* ---------- Catálogo ---------- */
  function crear(base, almacen) {
    almacen = almacen || almacenNavegador();
    var inicial = base.map(function (c) {
      var x = copia(c);
      x.base = true;
      x.published = true;
      x.perfil = x.perfil || { alfa: 0.6, umbralAlto: 75, umbralMedio: 50 };
      x.tasks.forEach(function (t) { t.base = true; });
      return x;
    });
    var carreras = almacen.leer() || copia(inicial);

    function guardar() { almacen.guardar(carreras); }
    function buscar(id) {
      var c = carreras.filter(function (x) { return x.id === id; })[0];
      if (!c) throw new Error('No existe la carrera ' + id);
      return c;
    }

    return {
      MIN_TAREAS: MIN_TAREAS,

      // El estudiante solo ve lo publicado; el administrador ve todo.
      lista: function (usuario) {
        var esAdmin = usuario && usuario.rol === 'admin';
        return carreras.filter(function (c) { return esAdmin || c.published; });
      },
      obtener: function (id) { return buscar(id); },

      registrarCarrera: function (usuario, datos) {
        exigirAdmin(usuario, 'registrar carreras');
        var c = {
          id: 'c' + Date.now().toString(36) + Math.floor(Math.random() * 1000),
          icon: (datos.name.es.trim().charAt(0) || '?').toUpperCase(), color: 'cu',
          name: { es: datos.name.es.trim(), en: (datos.name.en || '').trim() },
          desc: { es: datos.desc.es.trim(), en: (datos.desc.en || '').trim() },
          perfil: datos.perfil, tasks: [], published: false, base: false
        };
        var e = validarCarrera(c);
        if (e.length) throw new Error('Datos incompletos: ' + e.join(', '));
        carreras.push(c); guardar();
        return c;
      },

      editarCarrera: function (usuario, id, datos) {
        exigirAdmin(usuario, 'editar carreras');
        var c = buscar(id), prueba = copia(c);
        prueba.name = { es: datos.name.es.trim(), en: (datos.name.en || '').trim() };
        prueba.desc = { es: datos.desc.es.trim(), en: (datos.desc.en || '').trim() };
        prueba.perfil = datos.perfil;
        var e = validarCarrera(prueba);
        if (e.length) throw new Error('Datos incompletos: ' + e.join(', '));
        c.name = prueba.name; c.desc = prueba.desc; c.perfil = prueba.perfil;
        if (!c.base) c.icon = (c.name.es.charAt(0) || '?').toUpperCase();
        guardar();
        return c;
      },

      agregarTarea: function (usuario, id, tarea) {
        exigirAdmin(usuario, 'agregar tareas');
        var e = validarTarea(tarea);
        if (e.length) throw new Error('Tarea incompleta: ' + e.join(', '));
        var t = copia(tarea); t.base = false;
        buscar(id).tasks.push(t); guardar();
        return t;
      },

      // Solo se eliminan tareas agregadas por el administrador; las del MVP se conservan.
      eliminarTarea: function (usuario, id, indice) {
        exigirAdmin(usuario, 'eliminar tareas');
        var c = buscar(id), t = c.tasks[indice];
        if (!t) throw new Error('No existe la tarea');
        if (t.base) throw new Error('Las tareas del MVP no se eliminan');
        if (c.published && c.tasks.length - 1 < MIN_TAREAS) throw new Error('La carrera publicada quedaría con menos de ' + MIN_TAREAS + ' tareas');
        c.tasks.splice(indice, 1); guardar();
      },

      publicar: function (usuario, id) {
        exigirAdmin(usuario, 'publicar carreras');
        var c = buscar(id), e = validarPublicacion(c);
        if (e.length) throw new Error('No se puede publicar: ' + e.join(', '));
        c.published = true; guardar();
        return c;
      },

      // RF-36: despublicar no borra la carrera, sus tareas ni los resultados ya obtenidos.
      despublicar: function (usuario, id) {
        exigirAdmin(usuario, 'despublicar carreras');
        buscar(id).published = false; guardar();
      },

      restablecer: function (usuario) {
        exigirAdmin(usuario, 'restablecer el catálogo');
        carreras = copia(inicial); almacen.borrar();
      }
    };
  }

  var api = {
    MIN_TAREAS: MIN_TAREAS, crear: crear, validarTarea: validarTarea, validarCarrera: validarCarrera,
    validarPublicacion: validarPublicacion, almacenNavegador: almacenNavegador, almacenMemoria: almacenMemoria
  };
  root.VocaSimCatalogo = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
