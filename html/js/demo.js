/* VocaSim – Demostración interactiva: catálogo, tutorial, tareas de opción, una valoración de interés
   al final y resultado de afinidad. El cálculo lo hace js/afinidad.js (sección 4.3.1 del informe),
   el mismo código que verifican las pruebas de html/pruebas/. Funciona solo en el navegador. */
(function () {
  'use strict';

  var UI = {
    es: {
      exit: 'Salir de la demo', hello: 'Hola, {nombre}', school: '{colegio} · modo demostración',
      catTitle: 'Elige una carrera para simular', catLead: 'Vas a vivir un día de trabajo con tareas reales. Al final verás tu índice de afinidad.',
      tasks: '{n} tareas', minutes: '{m} min aprox.', simulate: 'Simular',
      tutTitle: 'Antes de empezar', tut1: 'Lee la situación de cada tarea y elige lo que harías.', tut2: 'El tiempo cuenta: cada tarea tiene un tiempo límite.',
      tut3: 'Al terminar todas las tareas dirás cuánto te gustaron, de 1 a 5.', tut4: 'Al final verás tu afinidad, tus fortalezas y tus dificultades.',
      start: 'Empezar', back: 'Volver al catálogo',
      taskOf: 'Tarea {n} de {t}', time: 'Tiempo', limit: 'límite', confirm: 'Confirmar decisión', choose: 'Elige una opción para continuar.',
      likeQ: '¿Cuánto te gustaron las tareas de {carrera}?', likeLead: 'Terminaste todas las tareas. Antes de ver tu resultado, cuéntanos qué tanto te gustaron.', rate: 'Elige una valoración para ver tu resultado.', like1: 'Nada', like5: 'Mucho', finish: 'Ver mi resultado', last: 'Último resultado: {a} ({nivel})',
      resTitle: 'Tu resultado en {carrera}', affinity: 'Índice de afinidad', level: 'Nivel', perf: 'Desempeño (D)', interest: 'Interés (I)',
      formula: 'A = {al} × D + {be} × I = {al} × {d} + {be} × {i} = {a}',
      high: 'Alta', mid: 'Media', low: 'Baja', strengths: 'Fortalezas', difficulties: 'Dificultades', none: 'Ninguna en esta simulación.',
      notice: 'Este resultado es orientativo: no es un diagnóstico ni decide tu carrera. Conversa con tu tutor.',
      again: 'Volver al catálogo de carreras', print: 'Imprimir reporte',
      score: 'puntaje', sec: 's',
      // ---- Administrador de universidad (HU22, HU23) ----
      adminSub: 'Administrador de universidad · modo demostración',
      admTitle: 'Gestión de carreras', admLead: 'Registra carreras y tareas nuevas, sin programar. Solo las carreras publicadas aparecen en el catálogo de los estudiantes.',
      admNew: '+ Nueva carrera', admPreview: 'Ver catálogo como estudiante', admBackPanel: 'Volver a la gestión de carreras', admPreviewBar: 'Vista previa: así ven el catálogo los estudiantes.',
      admPublished: 'Publicada', admDraft: 'Borrador', admEdit: 'Editar y agregar tareas', admPublish: 'Publicar', admUnpublish: 'Despublicar',
      admReset: 'Restablecer catálogo original', admResetSure: '¿Seguro? Pulsa otra vez para borrar los cambios',
      admBaseTag: 'Carrera del MVP', admNewTag: 'Carrera nueva',
      edNewTitle: 'Nueva carrera', edTitle: 'Editar: {carrera}', edData: '1. Datos de la carrera', edProfile: '2. Perfil de evaluación', edTasks: '3. Tareas ({n})', edAddTask: '4. Agregar una tarea',
      edName: 'Nombre de la carrera', edDesc: 'Descripción breve', edEn: 'Traducción al inglés (opcional)', edNameEn: 'Nombre en inglés', edDescEn: 'Descripción en inglés',
      edAlfa: 'Peso del desempeño α (0 a 1)', edAlto: 'Umbral de afinidad Alta', edMedio: 'Umbral de afinidad Media',
      edSave: 'Guardar datos', edSaveNew: 'Registrar carrera', edSaved: 'Datos guardados.', edCreated: 'Carrera registrada como borrador. Ahora agrega sus tareas.',
      edNoTasks: 'Todavía no tiene tareas.', edBaseTask: 'Tarea del MVP', edDelete: 'Eliminar', edLimitShort: 'límite {s} s',
      tkComp: 'Competencia que mide', tkText: 'Situación o pregunta', tkOpt: 'Opción {n}', tkScore: 'Puntaje de la opción {n}', tkLimit: 'Tiempo límite (segundos)',
      tkCompEn: 'Competencia en inglés', tkTextEn: 'Situación en inglés', tkOptEn: 'Opción {n} en inglés',
      tkAdd: 'Agregar tarea', tkAdded: 'Tarea agregada.', tkHelp: 'Escribe 3 opciones y dale a cada una un puntaje de 0 a 10 (10 = la mejor decisión).',
      pubOk: 'Carrera publicada: ya aparece en el catálogo de los estudiantes.', unpubOk: 'Carrera despublicada: los estudiantes ya no la ven, pero se conservan sus tareas y resultados.',
      errNeedMin: 'Para publicar, la carrera necesita al menos {n} tareas completas.', errFields: 'Completa los campos marcados.', errProfile: 'Revisa el perfil: α entre 0 y 1 y umbral Media menor que umbral Alta.',
      errDenied: 'Acceso denegado: esta acción es solo para el administrador.', back2: 'Volver',
      // ---- Profesor del Colegio Max Planck (HU18, RF-28 a RF-30) ----
      teacherSub: 'Profesor · {colegio} · modo demostración',
      thTitle: 'Resultados de mis estudiantes · {colegio}', thLead: 'Solo ves a los estudiantes de tu colegio. Los reportes se abren en modo solo lectura y cada acceso queda registrado.',
      kSims: 'Simulaciones completadas', kStudents: 'Estudiantes', kHigh: 'Con afinidad alta', kTop: 'Carrera más explorada',
      fCareer: 'Carrera', fAll: 'Todas', fLevel: 'Nivel', fAllLevels: 'Todos', fSearch: 'Buscar estudiante', fSearchPh: 'Nombre o correo…',
      cStudent: 'Estudiante', cCareer: 'Carrera', cAff: 'Afinidad', cDate: 'Fecha', cAction: 'Acción', viewReport: 'Ver reporte', sample: 'ejemplo',
      noRows: 'No hay resultados con esos filtros.', thNote: 'Los resultados de ejemplo se muestran para que el panel no empiece vacío. Las simulaciones que terminen los estudiantes del Colegio Max Planck en este navegador aparecen arriba.',
      logTitle: 'Bitácora de accesos ({n})', logEmpty: 'Todavía no has abierto ningún reporte.', logRow: '{fecha} · {estudiante} · {carrera}',
      repTitle: 'Reporte de {estudiante}', repMeta: '{carrera} · {fecha} · solo lectura', repBack: 'Volver a los resultados', clear: 'Borrar resultados de la demo', clearSure: '¿Seguro? Pulsa otra vez para borrar',
      none2: '—'
    },
    en: {
      exit: 'Exit demo', hello: 'Hi, {nombre}', school: '{colegio} · demo mode',
      catTitle: 'Choose a career to simulate', catLead: 'You will live a workday with real tasks. At the end you will see your affinity index.',
      tasks: '{n} tasks', minutes: 'about {m} min', simulate: 'Simulate',
      tutTitle: 'Before you start', tut1: 'Read each task and choose what you would do.', tut2: 'Time counts: each task has a time limit.',
      tut3: 'After all the tasks you will rate how much you liked them, from 1 to 5.', tut4: 'At the end you will see your affinity, strengths and difficulties.',
      start: 'Start', back: 'Back to catalog',
      taskOf: 'Task {n} of {t}', time: 'Time', limit: 'limit', confirm: 'Confirm decision', choose: 'Choose an option to continue.',
      likeQ: 'How much did you like the {carrera} tasks?', likeLead: 'You finished all the tasks. Before you see your result, tell us how much you liked them.', rate: 'Choose a rating to see your result.', like1: 'Not at all', like5: 'A lot', finish: 'See my result', last: 'Last result: {a} ({nivel})',
      resTitle: 'Your result in {carrera}', affinity: 'Affinity index', level: 'Level', perf: 'Performance (D)', interest: 'Interest (I)',
      formula: 'A = {al} × D + {be} × I = {al} × {d} + {be} × {i} = {a}',
      high: 'High', mid: 'Medium', low: 'Low', strengths: 'Strengths', difficulties: 'Difficulties', none: 'None in this simulation.',
      notice: 'This result is for guidance only: it is not a diagnosis and does not decide your career. Talk to your counselor.',
      again: 'Back to the career catalog', print: 'Print report',
      score: 'score', sec: 's',
      adminSub: 'University administrator · demo mode',
      admTitle: 'Career management', admLead: 'Register new careers and tasks without coding. Only published careers appear in the students\' catalog.',
      admNew: '+ New career', admPreview: 'View catalog as a student', admBackPanel: 'Back to career management', admPreviewBar: 'Preview: this is how students see the catalog.',
      admPublished: 'Published', admDraft: 'Draft', admEdit: 'Edit and add tasks', admPublish: 'Publish', admUnpublish: 'Unpublish',
      admReset: 'Reset original catalog', admResetSure: 'Are you sure? Click again to delete the changes',
      admBaseTag: 'MVP career', admNewTag: 'New career',
      edNewTitle: 'New career', edTitle: 'Edit: {carrera}', edData: '1. Career details', edProfile: '2. Evaluation profile', edTasks: '3. Tasks ({n})', edAddTask: '4. Add a task',
      edName: 'Career name', edDesc: 'Short description', edEn: 'English translation (optional)', edNameEn: 'Name in English', edDescEn: 'Description in English',
      edAlfa: 'Performance weight α (0 to 1)', edAlto: 'High affinity threshold', edMedio: 'Medium affinity threshold',
      edSave: 'Save details', edSaveNew: 'Register career', edSaved: 'Details saved.', edCreated: 'Career registered as a draft. Now add its tasks.',
      edNoTasks: 'It has no tasks yet.', edBaseTask: 'MVP task', edDelete: 'Delete', edLimitShort: 'limit {s} s',
      tkComp: 'Competency it measures', tkText: 'Situation or question', tkOpt: 'Option {n}', tkScore: 'Score of option {n}', tkLimit: 'Time limit (seconds)',
      tkCompEn: 'Competency in English', tkTextEn: 'Situation in English', tkOptEn: 'Option {n} in English',
      tkAdd: 'Add task', tkAdded: 'Task added.', tkHelp: 'Write 3 options and give each a score from 0 to 10 (10 = the best decision).',
      pubOk: 'Career published: it now appears in the students\' catalog.', unpubOk: 'Career unpublished: students no longer see it, but its tasks and results are kept.',
      errNeedMin: 'To publish, the career needs at least {n} complete tasks.', errFields: 'Complete the highlighted fields.', errProfile: 'Check the profile: α between 0 and 1 and the Medium threshold below the High one.',
      errDenied: 'Access denied: this action is for the administrator only.', back2: 'Back',
      teacherSub: 'Teacher · {colegio} · demo mode',
      thTitle: 'My students\' results · {colegio}', thLead: 'You only see students from your school. Reports open in read-only mode and every access is logged.',
      kSims: 'Completed simulations', kStudents: 'Students', kHigh: 'With high affinity', kTop: 'Most explored career',
      fCareer: 'Career', fAll: 'All', fLevel: 'Level', fAllLevels: 'All', fSearch: 'Search student', fSearchPh: 'Name or email…',
      cStudent: 'Student', cCareer: 'Career', cAff: 'Affinity', cDate: 'Date', cAction: 'Action', viewReport: 'View report', sample: 'sample',
      noRows: 'No results match these filters.', thNote: 'Sample results are shown so the panel does not start empty. Simulations finished by Max Planck students in this browser appear at the top.',
      logTitle: 'Access log ({n})', logEmpty: 'You have not opened any report yet.', logRow: '{fecha} · {estudiante} · {carrera}',
      repTitle: '{estudiante}\'s report', repMeta: '{carrera} · {fecha} · read only', repBack: 'Back to results', clear: 'Delete demo results', clearSure: 'Are you sure? Click again to delete',
      none2: '—'
    }
  };

  // Cada opción tiene su puntaje (0 a 10). Cada tarea mide una competencia, tiene un límite de LIMITE s (si no indica otro) y pesa 1.
  // Estas son las carreras del MVP; el administrador puede agregar otras desde la demo (js/catalogo.js).
  var LIMITE = 120;
  var CAREERS = [
    {
      id: 'sw', icon: '</>', color: 'sw',
      name: { es: 'Ingeniería de Software', en: 'Software Engineering' },
      desc: { es: 'Analiza, programa y prueba soluciones para un cliente.', en: 'Analyze, code and test solutions for a client.' },
      tasks: [
        { comp: { es: 'Análisis de problemas', en: 'Problem analysis' },
          text: { es: 'Un cliente escribe: «La app no guarda mis notas». ¿Qué haces primero?', en: 'A client writes: "The app does not save my notes." What do you do first?' },
          opts: [[{ es: 'Pido los pasos para reproducir el error y reviso los registros', en: 'Ask for the steps to reproduce the bug and check the logs' }, 10],
                 [{ es: 'Le digo que desinstale y vuelva a instalar la app', en: 'Tell them to uninstall and reinstall the app' }, 4],
                 [{ es: 'Reescribo todo el módulo de notas', en: 'Rewrite the whole notes module' }, 2]] },
        { comp: { es: 'Programación', en: 'Programming' },
          text: { es: 'Una función tarda mucho cuando la lista tiene miles de datos.', en: 'A function is very slow when the list has thousands of items.' },
          opts: [[{ es: 'Mido dónde se demora y optimizo esa parte', en: 'Measure where it is slow and optimize that part' }, 10],
                 [{ es: 'Pido un servidor más potente', en: 'Ask for a more powerful server' }, 4],
                 [{ es: 'Lo dejo así: con pocos datos funciona', en: 'Leave it: it works with little data' }, 1]] },
        { comp: { es: 'Pruebas', en: 'Testing' },
          text: { es: 'Mañana se publica una nueva versión. ¿Qué haces hoy?', en: 'A new version is released tomorrow. What do you do today?' },
          opts: [[{ es: 'Ejecuto las pruebas automáticas y reviso los casos límite', en: 'Run the automated tests and check edge cases' }, 10],
                 [{ es: 'Pruebo solo la pantalla principal', en: 'Test only the main screen' }, 5],
                 [{ es: 'Publico y espero los reportes de los usuarios', en: 'Release and wait for user reports' }, 1]] },
        { comp: { es: 'Trabajo en equipo', en: 'Teamwork' },
          text: { es: 'Tu compañero y tú cambiaron el mismo archivo y Git muestra un conflicto.', en: 'You and a teammate changed the same file and Git shows a conflict.' },
          opts: [[{ es: 'Reviso los cambios con él y los combinamos', en: 'Review the changes with them and merge them' }, 10],
                 [{ es: 'Espero a que él lo resuelva', en: 'Wait for them to fix it' }, 4],
                 [{ es: 'Borro sus cambios y dejo los míos', en: 'Delete their changes and keep mine' }, 1]] },
        { comp: { es: 'Planificación', en: 'Planning' },
          text: { es: 'El cliente pide una función nueva «para mañana».', en: 'The client asks for a new feature "for tomorrow".' },
          opts: [[{ es: 'La estimo con el equipo y la prioriza el cliente en el backlog', en: 'Estimate it with the team and let the client prioritize it in the backlog' }, 10],
                 [{ es: 'Le prometo que estará mañana', en: 'Promise it will be ready tomorrow' }, 3],
                 [{ es: 'La rechazo sin analizarla', en: 'Reject it without analysis' }, 2]] },
        { comp: { es: 'Seguridad', en: 'Security' },
          text: { es: 'Descubres que las contraseñas se guardan como texto plano.', en: 'You find out that passwords are stored as plain text.' },
          opts: [[{ es: 'Las guardo con un hash seguro y aviso al equipo', en: 'Store them with a secure hash and tell the team' }, 10],
                 [{ es: 'Oculto esa tabla en la base de datos', en: 'Hide that table in the database' }, 3],
                 [{ es: 'Lo dejo así: nadie lo ha notado', en: 'Leave it: nobody has noticed' }, 0]] }
      ]
    },
    {
      id: 'md', icon: '+', color: 'md',
      name: { es: 'Medicina Humana', en: 'Medicine' },
      desc: { es: 'Atiende pacientes en un consultorio y en emergencia.', en: 'Care for patients in a clinic and in the emergency room.' },
      tasks: [
        { comp: { es: 'Entrevista clínica', en: 'Clinical interview' },
          text: { es: 'Llega un paciente con fiebre y dolor de garganta. ¿Qué haces primero?', en: 'A patient arrives with fever and a sore throat. What do you do first?' },
          opts: [[{ es: 'Pregunto sus síntomas, desde cuándo los tiene y sus antecedentes', en: 'Ask about symptoms, how long they have had them and their history' }, 10],
                 [{ es: 'Le receto antibióticos de inmediato', en: 'Prescribe antibiotics right away' }, 2],
                 [{ es: 'Lo envío a casa sin examinarlo', en: 'Send them home without an exam' }, 1]] },
        { comp: { es: 'Diagnóstico', en: 'Diagnosis' },
          text: { es: 'Al examinarlo ves placas en las amígdalas y ganglios inflamados.', en: 'On examination you see plaques on the tonsils and swollen lymph nodes.' },
          opts: [[{ es: 'Pido una prueba rápida de estreptococo', en: 'Order a rapid strep test' }, 10],
                 [{ es: 'Doy el diagnóstico sin más pruebas', en: 'Give a diagnosis without more tests' }, 5],
                 [{ es: 'Pido una tomografía', en: 'Order a CT scan' }, 2]] },
        { comp: { es: 'Comunicación', en: 'Communication' },
          text: { es: 'La madre del paciente está muy preocupada.', en: 'The patient\'s mother is very worried.' },
          opts: [[{ es: 'Le explico con palabras sencillas el diagnóstico y el tratamiento', en: 'Explain the diagnosis and treatment in simple words' }, 10],
                 [{ es: 'Uso términos técnicos para que confíe en mí', en: 'Use technical terms so she trusts me' }, 3],
                 [{ es: 'Evito hablar con ella', en: 'Avoid talking to her' }, 1]] },
        { comp: { es: 'Urgencias', en: 'Emergency care' },
          text: { es: 'En emergencia llegan dos pacientes: uno con dolor en el pecho y otro con un corte leve.', en: 'Two patients arrive at the ER: one with chest pain and one with a minor cut.' },
          opts: [[{ es: 'Atiendo primero al del dolor en el pecho', en: 'See the chest pain patient first' }, 10],
                 [{ es: 'Los atiendo por orden de llegada', en: 'See them in order of arrival' }, 3],
                 [{ es: 'Atiendo primero el corte porque es más rápido', en: 'Treat the cut first because it is faster' }, 2]] },
        { comp: { es: 'Ética', en: 'Ethics' },
          text: { es: 'Un amigo te pide ver la historia clínica de un paciente que conoce.', en: 'A friend asks to see the medical record of a patient they know.' },
          opts: [[{ es: 'Me niego: la información es confidencial', en: 'Refuse: the information is confidential' }, 10],
                 [{ es: 'Le muestro solo un resumen', en: 'Show only a summary' }, 2],
                 [{ es: 'Le envío una foto', en: 'Send a photo' }, 1]] },
        { comp: { es: 'Prevención', en: 'Prevention' },
          text: { es: 'Notas que varios niños del barrio no tienen sus vacunas completas.', en: 'You notice several children in the area are missing vaccines.' },
          opts: [[{ es: 'Coordino una campaña de vacunación con el centro de salud', en: 'Organize a vaccination campaign with the health center' }, 10],
                 [{ es: 'Espero a que los padres los traigan', en: 'Wait for the parents to bring them' }, 4],
                 [{ es: 'No es mi responsabilidad', en: 'It is not my responsibility' }, 0]] }
      ]
    }
  ];

  var A = window.VocaSimAfinidad;
  // En modo de pruebas el catálogo vive en memoria, para no tocar lo que el visitante guardó.
  var store = window.VocaSimCatalogo.crear(CAREERS,
    /[?&]pruebas=/.test(location.search) ? window.VocaSimCatalogo.almacenMemoria() : window.VocaSimCatalogo.almacenNavegador());
  var results = window.VocaSimResultados.crear(
    /[?&]pruebas=/.test(location.search) ? window.VocaSimResultados.almacenMemoria() : window.VocaSimResultados.almacenNavegador());
  var ESTUDIANTE = { rol: 'estudiante' };
  var app, view, who, sub, timerId;
  var clock = function () { return Date.now(); };   // reemplazable en las pruebas de integración
  var state = { user: null, career: null, idx: 0, choice: null, start: 0, secs: 0, results: [], like: null, phase: 'catalog', history: {} };

  function lang() { return (window.VocaSimLang && window.VocaSimLang()) || 'es'; }
  function t(key, data) {
    var s = (UI[lang()] || UI.es)[key] || key;
    return data ? s.replace(/\{(\w+)\}/g, function (_, k) { return data[k] !== undefined ? data[k] : ''; }) : s;
  }
  function L(obj) { return (obj && (obj[lang()] || obj.es)) || ''; }
  function isAdmin() { return !!state.user && state.user.rol === 'admin'; }
  function isTeacher() { return !!state.user && state.user.rol === 'profesor'; }
  function limitOf(task) { return task.limite || LIMITE; }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  function toTop() { if (app) app.scrollTop = 0; }
  function round1(x) { return Math.round(x * 10) / 10; }

  // ---------- pantallas ----------
  function renderHeader() {
    who.textContent = t('hello', { nombre: state.user.nombre });
    sub.textContent = isAdmin() ? t('adminSub') : isTeacher() ? t('teacherSub', { colegio: state.user.colegio }) : t('school', { colegio: state.user.colegio });
    document.getElementById('app-exit').textContent = t('exit');
  }

  function renderCatalog() {
    if (isTeacher()) { renderTeacher(); return; }   // el profesor no simula: solo ve resultados
    state.phase = 'catalog';
    toTop();
    // El catálogo del estudiante solo muestra carreras publicadas (también en la vista previa del administrador).
    var careers = store.lista(ESTUDIANTE);
    view.innerHTML = (isAdmin() ? '<div class="adm-preview"><span>' + esc(t('admPreviewBar')) + '</span>' +
        '<button class="btn btn-ghost" id="adm-back">' + esc(t('admBackPanel')) + '</button></div>' : '') +
      '<h2>' + esc(t('catTitle')) + '</h2><p class="app-lead">' + esc(t('catLead')) + '</p>' +
      '<div class="app-cards">' + careers.map(function (c) {
        return '<article class="card app-career"><div class="career-band ' + c.color + '">' + esc(c.icon) + '</div>' +
          '<h3>' + esc(L(c.name)) + '</h3><p>' + esc(L(c.desc)) + '</p>' +
          '<p class="tags"><span>' + esc(t('tasks', { n: c.tasks.length })) + '</span><span>' + esc(t('minutes', { m: Math.max(5, c.tasks.length * 4) })) + '</span></p>' +
          (state.history[c.id] ? '<p class="app-last">' + esc(t('last', { a: state.history[c.id].a, nivel: t(state.history[c.id].level) })) + '</p>' : '') +
          '<button class="btn btn-primary" data-career="' + c.id + '">' + esc(t('simulate')) + '</button></article>';
      }).join('') + '</div>';
    view.querySelectorAll('[data-career]').forEach(function (b) {
      b.addEventListener('click', function () { state.career = store.obtener(b.getAttribute('data-career')); renderTutorial(); });
    });
    var back = document.getElementById('adm-back');
    if (back) back.addEventListener('click', renderAdmin);
  }

  function renderTutorial() {
    state.phase = 'tutorial';
    toTop();
    view.innerHTML = '<div class="card app-panel"><h2>' + esc(t('tutTitle')) + '</h2><ol class="app-steps">' +
      ['tut1', 'tut2', 'tut3', 'tut4'].map(function (k) { return '<li>' + esc(t(k)) + '</li>'; }).join('') + '</ol>' +
      '<div class="ok-actions"><button class="btn btn-ghost" id="tut-back">' + esc(t('back')) + '</button>' +
      '<button class="btn btn-primary" id="tut-start">' + esc(t('start')) + '</button></div></div>';
    document.getElementById('tut-back').addEventListener('click', renderCatalog);
    document.getElementById('tut-start').addEventListener('click', function () {
      state.idx = 0; state.results = []; renderTask(true);
    });
  }

  function sceneSVG(c) {
    if (c.color === 'cu') {   // carreras registradas por el administrador: escena genérica de trabajo
      return '<svg viewBox="0 0 220 160" role="img" aria-hidden="true"><rect x="10" y="125" width="200" height="10" rx="3" fill="#9AA3C7"/>' +
        '<rect x="30" y="40" width="80" height="58" rx="6" fill="#FFFFFF" stroke="#7A4FD6" stroke-width="3"/>' +
        '<rect x="40" y="52" width="40" height="6" rx="3" fill="#7A4FD6"/><rect x="40" y="66" width="58" height="6" rx="3" fill="#C9B8F2"/><rect x="40" y="80" width="50" height="6" rx="3" fill="#C9B8F2"/>' +
        '<circle cx="160" cy="58" r="14" fill="#F2C9A0"/><rect x="146" y="74" width="28" height="44" rx="10" fill="#7A4FD6"/>' +
        '<circle cx="120" cy="108" r="12" fill="#FFB547"/><path d="M114 108 l4 4 l8 -8" fill="none" stroke="#1D2433" stroke-width="2.5"/></svg>';
    }
    if (c.id === 'sw') {
      return '<svg viewBox="0 0 220 160" role="img" aria-hidden="true"><rect x="10" y="125" width="200" height="10" rx="3" fill="#9AA3C7"/>' +
        '<rect x="45" y="60" width="90" height="62" rx="6" fill="#1D2433"/><rect x="52" y="67" width="76" height="46" rx="3" fill="#6C7BFF"/>' +
        '<polyline points="58,104 72,92 84,98 100,80 118,86" fill="none" stroke="#FFB547" stroke-width="4" stroke-linecap="round"/>' +
        '<rect x="80" y="122" width="20" height="5" fill="#1D2433"/><circle cx="170" cy="58" r="14" fill="#F2C9A0"/>' +
        '<rect x="156" y="74" width="28" height="44" rx="10" fill="#3B4CCA"/><rect x="150" y="98" width="30" height="24" rx="4" fill="#FFB547"/></svg>';
    }
    return '<svg viewBox="0 0 220 160" role="img" aria-hidden="true"><rect x="10" y="125" width="200" height="10" rx="3" fill="#9AA3C7"/>' +
      '<rect x="30" y="95" width="100" height="30" rx="6" fill="#B2DFDB"/><circle cx="55" cy="90" r="12" fill="#F2C9A0"/>' +
      '<circle cx="165" cy="50" r="14" fill="#F2C9A0"/><rect x="150" y="66" width="30" height="52" rx="10" fill="#FFFFFF" stroke="#00897B" stroke-width="3"/>' +
      '<path d="M158 72 q7 22 14 0" fill="none" stroke="#1D2433" stroke-width="2.5"/><circle cx="165" cy="96" r="4" fill="#1D2433"/>' +
      '<rect x="185" y="30" width="22" height="22" rx="4" fill="#00897B"/><rect x="194" y="34" width="4" height="14" fill="#fff"/><rect x="189" y="39" width="14" height="4" fill="#fff"/></svg>';
  }

  function taskHead(c, total) {
    var pct = Math.round(state.idx / total * 100);
    return '<div class="app-task-head"><strong>' + esc(L(c.name)) + '</strong>' +
      '<span>' + esc(t('taskOf', { n: state.idx + 1, t: total })) + '</span>' +
      '<span class="app-timer">' + esc(t('time')) + ': <b id="app-time">' + Math.floor(elapsed()) + ' ' + t('sec') + '</b> / ' +
      esc(t('limit')) + ' ' + limitOf(c.tasks[state.idx]) + ' ' + t('sec') + '</span></div>' +
      '<div class="app-progress"><i style="width:' + pct + '%"></i></div>';
  }

  function elapsed() { return (clock() - state.start) / 1000; }

  function renderTask(fresh) {
    state.phase = 'task';
    var c = state.career, task = c.tasks[state.idx], total = c.tasks.length;
    if (fresh) { state.choice = null; state.start = clock(); toTop(); }
    view.innerHTML = taskHead(c, total) +
      '<div class="app-task card"><div class="app-scene">' + sceneSVG(c) +
      '<p class="app-comp">' + esc(L(task.comp)) + '</p></div>' +
      '<div class="app-q"><p class="app-text">' + esc(L(task.text)) + '</p><div class="app-opts" role="radiogroup">' +
      task.opts.map(function (o, i) {
        return '<button type="button" role="radio" aria-checked="' + (state.choice === i) + '" class="app-opt' +
          (state.choice === i ? ' sel' : '') + '" data-opt="' + i + '">' + esc(L(o[0])) + '</button>';
      }).join('') + '</div><p class="form-error" id="app-err" hidden>' + esc(t('choose')) + '</p>' +
      '<button class="btn btn-primary btn-lg" id="app-confirm">' + esc(t('confirm')) + '</button></div></div>';
    view.querySelectorAll('[data-opt]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.choice = +b.getAttribute('data-opt');
        document.getElementById('app-err').hidden = true;
        view.querySelectorAll('[data-opt]').forEach(function (x) {
          var on = +x.getAttribute('data-opt') === state.choice;
          x.classList.toggle('sel', on); x.setAttribute('aria-checked', String(on));
        });
      });
    });
    document.getElementById('app-confirm').addEventListener('click', confirmTask);
    clearInterval(timerId);
    timerId = setInterval(tick, 1000);
  }

  function tick() {
    var el = document.getElementById('app-time');
    if (el && state.phase === 'task') el.textContent = Math.floor(elapsed()) + ' ' + t('sec');
  }

  // Confirmar la decisión detiene el reloj y pasa a la siguiente tarea. La valoración de interés
  // se pide una sola vez, al terminar todas las tareas.
  function confirmTask() {
    if (state.choice === null) { document.getElementById('app-err').hidden = false; return; }
    clearInterval(timerId);
    var task = state.career.tasks[state.idx];
    state.results[state.idx] = {
      tarea: state.idx,
      puntaje: A.calificar({ tipo: 'opcion', opciones: task.opts.map(function (o, i) { return { id: i, puntaje: o[1] }; }) }, state.choice),
      segundos: elapsed(), limite: limitOf(task), peso: 1
    };
    if (state.idx < state.career.tasks.length - 1) { state.idx += 1; renderTask(true); }
    else { state.like = null; renderLike(); }
  }

  function renderLike() {
    state.phase = 'like';
    toTop();
    var c = state.career;
    view.innerHTML = '<div class="card app-panel"><h2>' + esc(t('likeQ', { carrera: L(c.name) })) + '</h2>' +
      '<p class="app-lead">' + esc(t('likeLead')) + '</p>' +
      '<div class="app-like" role="radiogroup" aria-label="' + esc(t('likeQ', { carrera: L(c.name) })) + '">' + [1, 2, 3, 4, 5].map(function (n) {
        return '<button type="button" role="radio" aria-checked="' + (state.like === n) + '" class="app-star' + (state.like === n ? ' sel' : '') +
          '" data-like="' + n + '">' + n + '</button>';
      }).join('') + '</div><div class="app-like-legend"><span>1 · ' + esc(t('like1')) + '</span><span>5 · ' + esc(t('like5')) + '</span></div>' +
      '<p class="form-error" id="app-err" hidden>' + esc(t('rate')) + '</p>' +
      '<div class="ok-actions"><button class="btn btn-primary btn-lg" id="app-next">' + esc(t('finish')) + '</button></div></div>';
    view.querySelectorAll('[data-like]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.like = +b.getAttribute('data-like');
        document.getElementById('app-err').hidden = true;
        view.querySelectorAll('[data-like]').forEach(function (x) {
          var on = +x.getAttribute('data-like') === state.like;
          x.classList.toggle('sel', on); x.setAttribute('aria-checked', String(on));
        });
      });
    });
    document.getElementById('app-next').addEventListener('click', function () {
      if (!state.like) { document.getElementById('app-err').hidden = false; return; }
      // La misma valoración final se aplica a la simulación completa (I = 100 × (v − 1) / 4).
      state.results.forEach(function (r) { r.valoracion = state.like; });
      saveForTeacher();
      renderResult();
    });
  }

  // Guarda el resultado para el panel del profesor (solo si quien simula es un estudiante).
  function saveForTeacher() {
    var c = state.career;
    var dec = state.results.map(function (x) {
      var o = {}, k; for (k in x) o[k] = x[k];
      o.competencia = c.tasks[x.tarea].comp.es;
      return o;
    });
    var r = A.calcular(dec, c.perfil);
    function comp(es) { return c.tasks.filter(function (tk) { return tk.comp.es === es; })[0].comp; }
    results.registrar(state.user, {
      carreraId: c.id, carrera: { es: c.name.es, en: c.name.en || '' },
      d: A.redondear(r.d), i: A.redondear(r.i), a: A.redondear(r.a), nivel: r.nivel, alfa: r.alfa,
      fortalezas: r.fortalezas.map(comp), dificultades: r.dificultades.map(comp)
    });
  }

  var LEVEL_KEY = { alta: 'high', media: 'mid', baja: 'low' };

  function compute() {
    var c = state.career;
    var dec = state.results.map(function (x) {   // el nombre de la competencia se toma en el idioma actual
      var o = {}, k; for (k in x) o[k] = x[k];
      o.competencia = L(c.tasks[x.tarea].comp);
      return o;
    });
    var r = A.calcular(dec, c.perfil);
    return {
      d: A.redondear(r.d), i: A.redondear(r.i), a: A.redondear(r.a), level: LEVEL_KEY[r.nivel], alfa: r.alfa,
      fortalezas: r.fortalezas, dificultades: r.dificultades
    };
  }

  function renderResult() {
    state.phase = 'result';
    toTop();
    var c = state.career;
    var res = compute();
    state.history[c.id] = { a: res.a, level: res.level };
    var R = 54, C = 2 * Math.PI * R, off = C * (1 - res.a / 100);
    function list(arr) { return arr.length ? '<ul>' + arr.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '<p>' + esc(t('none')) + '</p>'; }
    view.innerHTML = '<h2>' + esc(t('resTitle', { carrera: L(c.name) })) + '</h2>' +
      '<div class="app-result"><div class="card app-score">' +
      '<svg viewBox="0 0 140 140" class="app-donut" role="img" aria-label="' + esc(t('affinity')) + ' ' + res.a + '">' +
      '<circle cx="70" cy="70" r="' + R + '" fill="none" stroke="#E8EBF6" stroke-width="14"/>' +
      '<circle cx="70" cy="70" r="' + R + '" fill="none" stroke="#FFB547" stroke-width="14" stroke-linecap="round" stroke-dasharray="' +
      C.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '" transform="rotate(-90 70 70)"/>' +
      '<text x="70" y="78" text-anchor="middle" font-size="28" font-weight="800" fill="#1D2433" id="res-a">' + res.a + '</text></svg>' +
      '<p class="app-score-label">' + esc(t('affinity')) + '</p><span class="badge lvl-' + res.level + '" id="res-level" data-level="' + res.level + '">' + esc(t('level')) + ': ' + esc(t(res.level)) + '</span></div>' +
      '<div class="card app-detail">' +
      '<div class="meter"><span>' + esc(t('perf')) + '</span><span class="bar"><i style="width:' + res.d + '%"></i></span><span id="res-d">' + res.d + '</span></div>' +
      '<div class="meter"><span>' + esc(t('interest')) + '</span><span class="bar"><i class="amber" style="width:' + res.i + '%"></i></span><span id="res-i">' + res.i + '</span></div>' +
      '<p class="formula">' + esc(t('formula', { al: res.alfa, be: A.redondear(1 - res.alfa, 2), d: res.d, i: res.i, a: res.a })) + '</p>' +
      '<div class="app-sd"><div><h3>' + esc(t('strengths')) + '</h3><div id="res-str">' + list(res.fortalezas) + '</div></div><div><h3>' + esc(t('difficulties')) + '</h3><div id="res-dif">' + list(res.dificultades) + '</div></div></div>' +
      '<p class="note" id="res-notice">' + esc(t('notice')) + '</p></div></div>' +
      '<div class="ok-actions"><button class="btn btn-primary" id="res-again">' + esc(t('again')) + '</button>' +
      '<button class="btn btn-ghost" id="res-print">' + esc(t('print')) + '</button></div>';
    document.getElementById('res-again').addEventListener('click', renderCatalog);
    document.getElementById('res-print').addEventListener('click', function () { window.print(); });
  }

  // ================= Administrador de universidad (HU22, HU23, RF-34 a RF-36) =================
  // Cada acción vuelve a verificar el rol; el catálogo (js/catalogo.js) también lo exige.
  function guard() {
    if (isAdmin()) return true;
    renderCatalog();
    return false;
  }

  function flash(msg, ok) {
    var el = document.getElementById('adm-msg');
    if (!el) return;
    el.textContent = msg;
    el.className = 'adm-msg ' + (ok ? 'ok' : 'ko');
    el.hidden = false;
  }

  function errorText(e) {
    var m = String(e && e.message || e);
    if (/minimoTareas|tareaIncompleta/.test(m)) return t('errNeedMin', { n: store.MIN_TAREAS });
    if (/alfa|umbrales/.test(m)) return t('errProfile');
    if (/Acceso denegado/.test(m)) return t('errDenied');
    return t('errFields');
  }

  function renderAdmin(msg, ok) {
    if (!guard()) return;
    clearInterval(timerId);
    state.phase = 'admin';
    toTop();
    var list = store.lista(state.user);
    view.innerHTML = '<div class="adm-head"><div><h2>' + esc(t('admTitle')) + '</h2><p class="app-lead">' + esc(t('admLead')) + '</p></div>' +
      '<div class="adm-head-actions"><button class="btn btn-primary" id="adm-new">' + esc(t('admNew')) + '</button>' +
      '<button class="btn btn-ghost" id="adm-preview">' + esc(t('admPreview')) + '</button></div></div>' +
      '<p class="adm-msg" id="adm-msg" role="status" hidden></p>' +
      '<div class="adm-list">' + list.map(function (c) {
        return '<article class="card adm-row" data-row="' + c.id + '"><div class="career-band mini ' + c.color + '">' + esc(c.icon) + '</div>' +
          '<div class="adm-info"><h3>' + esc(L(c.name)) + '</h3><p>' + esc(t('tasks', { n: c.tasks.length })) + ' · ' + esc(t(c.base ? 'admBaseTag' : 'admNewTag')) + '</p></div>' +
          '<span class="state ' + (c.published ? 'pub' : 'draft') + '" data-state="' + (c.published ? 'pub' : 'draft') + '">' + esc(t(c.published ? 'admPublished' : 'admDraft')) + '</span>' +
          '<div class="adm-actions"><button class="btn btn-ghost" data-edit="' + c.id + '">' + esc(t('admEdit')) + '</button>' +
          (c.published ? '<button class="btn btn-ghost" data-unpub="' + c.id + '">' + esc(t('admUnpublish')) + '</button>'
                       : '<button class="btn btn-primary" data-pub="' + c.id + '">' + esc(t('admPublish')) + '</button>') +
          '</div></article>';
      }).join('') + '</div>' +
      '<p class="adm-reset"><button class="linklike" id="adm-reset">' + esc(t('admReset')) + '</button></p>';
    if (msg) flash(msg, ok);
    document.getElementById('adm-new').addEventListener('click', function () { renderEditor(null); });
    document.getElementById('adm-preview').addEventListener('click', function () { if (guard()) renderCatalog(); });
    view.querySelectorAll('[data-edit]').forEach(function (b) { b.addEventListener('click', function () { renderEditor(b.getAttribute('data-edit')); }); });
    view.querySelectorAll('[data-pub]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (!guard()) return;
        try { store.publicar(state.user, b.getAttribute('data-pub')); renderAdmin(t('pubOk'), true); }
        catch (e) { flash(errorText(e), false); }
      });
    });
    view.querySelectorAll('[data-unpub]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (!guard()) return;
        store.despublicar(state.user, b.getAttribute('data-unpub'));
        renderAdmin(t('unpubOk'), true);
      });
    });
    var reset = document.getElementById('adm-reset'), armed = false;
    reset.addEventListener('click', function () {
      if (!guard()) return;
      if (!armed) { armed = true; reset.textContent = t('admResetSure'); return; }
      store.restablecer(state.user); state.history = {}; renderAdmin();
    });
  }

  function field(id, label, value, attrs) {
    return '<div class="adm-field"><label for="' + id + '">' + esc(label) + '</label><input id="' + id + '" value="' + esc(value === undefined ? '' : value) + '"' + (attrs || '') + '></div>';
  }
  function area(id, label, value) {
    return '<div class="adm-field"><label for="' + id + '">' + esc(label) + '</label><textarea id="' + id + '" rows="2">' + esc(value || '') + '</textarea></div>';
  }
  function val(id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; }
  function num(id) { var v = val(id); return v === '' ? NaN : Number(v.replace(',', '.')); }
  function mark(ids) {
    view.querySelectorAll('[aria-invalid]').forEach(function (el) { el.removeAttribute('aria-invalid'); });
    ids.forEach(function (id) { var el = document.getElementById(id); if (el) el.setAttribute('aria-invalid', 'true'); });
  }

  function renderEditor(id, keep) {
    if (!guard()) return;
    state.phase = 'adminEdit';
    state.editId = id;
    if (!keep) toTop();
    var c = id ? store.obtener(id) : null;
    var p = (c && c.perfil) || { alfa: 0.6, umbralAlto: 75, umbralMedio: 50 };
    var tasksHtml = c ? (c.tasks.length ? '<ol class="adm-tasks">' + c.tasks.map(function (tk, i) {
      return '<li><div><strong>' + esc(L(tk.comp)) + '</strong> · <span class="muted">' + esc(t('edLimitShort', { s: limitOf(tk) })) + '</span><br>' + esc(L(tk.text)) +
        '<ul class="adm-opts">' + tk.opts.map(function (o) { return '<li>' + esc(L(o[0])) + ' <b>(' + o[1] + ')</b></li>'; }).join('') + '</ul></div>' +
        (tk.base ? '<span class="state base">' + esc(t('edBaseTask')) + '</span>' : '<button class="btn btn-ghost btn-sm" data-del="' + i + '">' + esc(t('edDelete')) + '</button>') + '</li>';
    }).join('') + '</ol>' : '<p class="muted">' + esc(t('edNoTasks')) + '</p>') : '';

    view.innerHTML = '<p><button class="linklike" id="ed-back">← ' + esc(t('admBackPanel')) + '</button></p>' +
      '<h2>' + esc(c ? t('edTitle', { carrera: L(c.name) }) : t('edNewTitle')) + '</h2>' +
      '<p class="adm-msg" id="adm-msg" role="status" hidden></p>' +
      '<form class="card adm-form" id="ed-form" novalidate><h3>' + esc(t('edData')) + '</h3>' +
      field('ed-name', t('edName'), c ? c.name.es : '') + area('ed-desc', t('edDesc'), c ? c.desc.es : '') +
      '<details' + (c && (c.name.en || c.desc.en) ? ' open' : '') + '><summary>' + esc(t('edEn')) + '</summary>' +
      field('ed-name-en', t('edNameEn'), c ? c.name.en : '') + area('ed-desc-en', t('edDescEn'), c ? c.desc.en : '') + '</details>' +
      '<h3>' + esc(t('edProfile')) + '</h3><div class="adm-grid3">' +
      field('ed-alfa', t('edAlfa'), p.alfa, ' inputmode="decimal"') + field('ed-alto', t('edAlto'), p.umbralAlto, ' inputmode="numeric"') +
      field('ed-medio', t('edMedio'), p.umbralMedio, ' inputmode="numeric"') + '</div>' +
      '<div class="ok-actions"><button class="btn btn-primary" type="submit" id="ed-save">' + esc(t(c ? 'edSave' : 'edSaveNew')) + '</button></div></form>' +
      (c ? '<section class="card adm-form"><h3>' + esc(t('edTasks', { n: c.tasks.length })) + '</h3>' + tasksHtml + '</section>' +
        '<form class="card adm-form" id="tk-form" novalidate><h3>' + esc(t('edAddTask')) + '</h3><p class="muted">' + esc(t('tkHelp')) + '</p>' +
        field('tk-comp', t('tkComp'), '') + area('tk-text', t('tkText'), '') +
        [1, 2, 3].map(function (n) {
          return '<div class="adm-opt-row">' + field('tk-o' + n, t('tkOpt', { n: n }), '') +
            field('tk-s' + n, t('tkScore', { n: n }), '', ' inputmode="numeric" class="score"') + '</div>';
        }).join('') +
        field('tk-lim', t('tkLimit'), LIMITE, ' inputmode="numeric"') +
        '<details><summary>' + esc(t('edEn')) + '</summary>' + field('tk-comp-en', t('tkCompEn'), '') + area('tk-text-en', t('tkTextEn'), '') +
        [1, 2, 3].map(function (n) { return field('tk-o' + n + '-en', t('tkOptEn', { n: n }), ''); }).join('') + '</details>' +
        '<div class="ok-actions"><button class="btn btn-primary" type="submit" id="tk-add">' + esc(t('tkAdd')) + '</button></div></form>' +
        '<div class="ok-actions">' + (c.published ? '<button class="btn btn-ghost" data-unpub="' + c.id + '">' + esc(t('admUnpublish')) + '</button>'
          : '<button class="btn btn-primary btn-lg" data-pub="' + c.id + '">' + esc(t('admPublish')) + '</button>') + '</div>' : '');

    document.getElementById('ed-back').addEventListener('click', function () { renderAdmin(); });

    document.getElementById('ed-form').addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (!guard()) return;
      var datos = {
        name: { es: val('ed-name'), en: val('ed-name-en') }, desc: { es: val('ed-desc'), en: val('ed-desc-en') },
        perfil: { alfa: num('ed-alfa'), umbralAlto: num('ed-alto'), umbralMedio: num('ed-medio') }
      };
      var bad = [];
      if (!datos.name.es) bad.push('ed-name');
      if (!datos.desc.es) bad.push('ed-desc');
      var errs = window.VocaSimCatalogo.validarCarrera(datos);
      if (errs.indexOf('alfa') >= 0) bad.push('ed-alfa');
      if (errs.indexOf('umbrales') >= 0) bad.push('ed-alto', 'ed-medio');
      mark(bad);
      if (bad.length) { flash(errorText({ message: errs.join(',') }), false); return; }
      try {
        if (c) { store.editarCarrera(state.user, c.id, datos); renderEditor(c.id, true); flash(t('edSaved'), true); }
        else { var nueva = store.registrarCarrera(state.user, datos); renderEditor(nueva.id); flash(t('edCreated'), true); }
      } catch (e) { flash(errorText(e), false); }
    });

    if (!c) return;

    document.getElementById('tk-form').addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (!guard()) return;
      var tarea = {
        comp: { es: val('tk-comp'), en: val('tk-comp-en') }, text: { es: val('tk-text'), en: val('tk-text-en') },
        opts: [1, 2, 3].map(function (n) { return [{ es: val('tk-o' + n), en: val('tk-o' + n + '-en') }, num('tk-s' + n)]; }),
        limite: num('tk-lim')
      };
      var errs = window.VocaSimCatalogo.validarTarea(tarea), bad = [];
      errs.forEach(function (e) {
        var m = { competencia: 'tk-comp', situacion: 'tk-text', limite: 'tk-lim' }[e];
        if (m) bad.push(m);
        var o = e.match(/^(opcion|puntaje)(\d)$/);
        if (o) bad.push((o[1] === 'opcion' ? 'tk-o' : 'tk-s') + o[2]);
      });
      mark(bad);
      if (bad.length) { flash(t('errFields'), false); return; }
      try { store.agregarTarea(state.user, c.id, tarea); renderEditor(c.id, true); flash(t('tkAdded'), true); }
      catch (e) { flash(errorText(e), false); }
    });

    view.querySelectorAll('[data-del]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (!guard()) return;
        try { store.eliminarTarea(state.user, c.id, +b.getAttribute('data-del')); renderEditor(c.id, true); }
        catch (e) { flash(errorText(e), false); }
      });
    });
    view.querySelectorAll('[data-pub]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (!guard()) return;
        try { store.publicar(state.user, c.id); renderAdmin(t('pubOk'), true); }
        catch (e) { flash(errorText(e), false); toTop(); }
      });
    });
    view.querySelectorAll('[data-unpub]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (!guard()) return;
        store.despublicar(state.user, c.id); renderAdmin(t('unpubOk'), true);
      });
    });
  }

  // ================= Profesor del Colegio Max Planck (HU18, RF-28 a RF-30) =================
  var filters = { career: '', level: '', q: '' };

  function fmtDate(iso) {
    var d = new Date(iso);
    return isNaN(d) ? '' : d.toLocaleDateString(lang() === 'en' ? 'en-US' : 'es-PE', { day: '2-digit', month: 'short', year: 'numeric' });
  }
  function levelKey(n) { return LEVEL_KEY[n] || n; }

  function renderTeacher() {
    if (!isTeacher()) { renderCatalog(); return; }
    clearInterval(timerId);
    state.phase = 'teacher';
    var all = results.lista(state.user);
    var careers = {};
    all.forEach(function (r) { careers[r.carreraId] = r.carrera; });
    var count = {};
    all.forEach(function (r) { count[r.carreraId] = (count[r.carreraId] || 0) + 1; });
    var top = Object.keys(count).sort(function (a, b) { return count[b] - count[a]; })[0];
    var students = {};
    all.forEach(function (r) { students[(r.correo || r.estudiante).toLowerCase()] = 1; });
    var high = all.filter(function (r) { return r.nivel === 'alta'; }).length;

    var q = filters.q.toLowerCase();
    var rows = all.filter(function (r) {
      return (!filters.career || r.carreraId === filters.career) && (!filters.level || r.nivel === filters.level) &&
        (!q || (r.estudiante + ' ' + r.correo).toLowerCase().indexOf(q) >= 0);
    });
    var log = results.bitacora(state.user);

    view.innerHTML = '<h2>' + esc(t('thTitle', { colegio: state.user.colegio })) + '</h2><p class="app-lead">' + esc(t('thLead')) + '</p>' +
      '<div class="th-kpis">' +
      kpi(t('kSims'), all.length) + kpi(t('kStudents'), Object.keys(students).length) +
      kpi(t('kHigh'), all.length ? Math.round(high / all.length * 100) + ' %' : '0 %') + kpi(t('kTop'), top ? L(careers[top]) : t('none2')) + '</div>' +
      '<div class="card th-table-card"><div class="th-filters">' +
      '<div class="adm-field"><label for="th-career">' + esc(t('fCareer')) + '</label><select id="th-career"><option value="">' + esc(t('fAll')) + '</option>' +
      Object.keys(careers).map(function (id) { return '<option value="' + esc(id) + '"' + (filters.career === id ? ' selected' : '') + '>' + esc(L(careers[id])) + '</option>'; }).join('') + '</select></div>' +
      '<div class="adm-field"><label for="th-level">' + esc(t('fLevel')) + '</label><select id="th-level"><option value="">' + esc(t('fAllLevels')) + '</option>' +
      ['alta', 'media', 'baja'].map(function (n) { return '<option value="' + n + '"' + (filters.level === n ? ' selected' : '') + '>' + esc(t(levelKey(n))) + '</option>'; }).join('') + '</select></div>' +
      '<div class="adm-field th-search"><label for="th-q">' + esc(t('fSearch')) + '</label><input id="th-q" type="search" placeholder="' + esc(t('fSearchPh')) + '" value="' + esc(filters.q) + '"></div></div>' +
      '<div class="th-scroll"><table class="th-table"><thead><tr><th scope="col">' + esc(t('cStudent')) + '</th><th scope="col">' + esc(t('cCareer')) + '</th><th scope="col">' +
      esc(t('cAff')) + '</th><th scope="col">' + esc(t('cDate')) + '</th><th scope="col">' + esc(t('cAction')) + '</th></tr></thead><tbody id="th-rows">' +
      (rows.length ? rows.map(function (r) {
        return '<tr data-result="' + esc(r.id) + '"><td><strong>' + esc(r.estudiante) + '</strong>' + (r.ejemplo ? ' <span class="state base">' + esc(t('sample')) + '</span>' : '') +
          '<br><span class="muted">' + esc(r.correo) + '</span></td><td>' + esc(L(r.carrera)) + '</td>' +
          '<td><span class="badge lvl-' + levelKey(r.nivel) + '">' + esc(t(levelKey(r.nivel))) + ' · ' + r.a + '</span></td>' +
          '<td>' + esc(fmtDate(r.fecha)) + '</td><td><button class="linklike" data-report="' + esc(r.id) + '">' + esc(t('viewReport')) + '</button></td></tr>';
      }).join('') : '<tr><td colspan="5" class="muted">' + esc(t('noRows')) + '</td></tr>') +
      '</tbody></table></div><p class="muted th-note">' + esc(t('thNote')) + '</p></div>' +
      '<details class="card th-log"><summary>' + esc(t('logTitle', { n: log.length })) + '</summary>' +
      (log.length ? '<ul>' + log.slice(0, 20).map(function (x) {
        return '<li>' + esc(t('logRow', { fecha: new Date(x.fecha).toLocaleString(lang() === 'en' ? 'en-US' : 'es-PE'), estudiante: x.estudiante, carrera: L(x.carrera) })) + '</li>';
      }).join('') + '</ul>' : '<p class="muted">' + esc(t('logEmpty')) + '</p>') + '</details>' +
      '<p class="adm-reset"><button class="linklike" id="th-clear">' + esc(t('clear')) + '</button></p>';

    document.getElementById('th-career').addEventListener('change', function (e) { filters.career = e.target.value; renderTeacher(); });
    document.getElementById('th-level').addEventListener('change', function (e) { filters.level = e.target.value; renderTeacher(); });
    var qi = document.getElementById('th-q');
    qi.addEventListener('input', function (e) {
      filters.q = e.target.value; var pos = e.target.selectionStart;
      renderTeacher();
      var n = document.getElementById('th-q'); n.focus(); try { n.setSelectionRange(pos, pos); } catch (er) { /* nada */ }
    });
    view.querySelectorAll('[data-report]').forEach(function (b) {
      b.addEventListener('click', function () { renderReport(b.getAttribute('data-report')); });
    });
    var clear = document.getElementById('th-clear'), armed = false;
    clear.addEventListener('click', function () {
      if (!armed) { armed = true; clear.textContent = t('clearSure'); return; }
      results.borrar(state.user); renderTeacher();
    });
  }

  function kpi(label, value) {
    return '<div class="card th-kpi"><span>' + esc(label) + '</span><strong>' + esc(value) + '</strong></div>';
  }

  // Reporte en solo lectura: no tiene ningún control para cambiar el resultado.
  function renderReport(id, again) {
    if (!isTeacher()) { renderCatalog(); return; }
    state.phase = 'teacherReport';
    state.reportId = id;
    toTop();
    var r = again ? results.lista(state.user).filter(function (x) { return x.id === id; })[0] : results.abrirReporte(state.user, id);
    var lv = levelKey(r.nivel), R = 54, Cc = 2 * Math.PI * R, off = Cc * (1 - r.a / 100);
    function list(arr) { return arr.length ? '<ul>' + arr.map(function (x) { return '<li>' + esc(L(x)) + '</li>'; }).join('') + '</ul>' : '<p>' + esc(t('none')) + '</p>'; }
    view.innerHTML = '<p><button class="linklike" id="rep-back">← ' + esc(t('repBack')) + '</button></p>' +
      '<h2 id="rep-title">' + esc(t('repTitle', { estudiante: r.estudiante })) + '</h2>' +
      '<p class="app-lead">' + esc(t('repMeta', { carrera: L(r.carrera), fecha: fmtDate(r.fecha) })) + '</p>' +
      '<div class="app-result"><div class="card app-score">' +
      '<svg viewBox="0 0 140 140" class="app-donut" role="img" aria-label="' + esc(t('affinity')) + ' ' + r.a + '">' +
      '<circle cx="70" cy="70" r="' + R + '" fill="none" stroke="#E8EBF6" stroke-width="14"/>' +
      '<circle cx="70" cy="70" r="' + R + '" fill="none" stroke="#FFB547" stroke-width="14" stroke-linecap="round" stroke-dasharray="' +
      Cc.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '" transform="rotate(-90 70 70)"/>' +
      '<text x="70" y="78" text-anchor="middle" font-size="28" font-weight="800" fill="#1D2433">' + r.a + '</text></svg>' +
      '<p class="app-score-label">' + esc(t('affinity')) + '</p><span class="badge lvl-' + lv + '">' + esc(t('level')) + ': ' + esc(t(lv)) + '</span></div>' +
      '<div class="card app-detail">' +
      '<div class="meter"><span>' + esc(t('perf')) + '</span><span class="bar"><i style="width:' + r.d + '%"></i></span><span>' + r.d + '</span></div>' +
      '<div class="meter"><span>' + esc(t('interest')) + '</span><span class="bar"><i class="amber" style="width:' + r.i + '%"></i></span><span>' + r.i + '</span></div>' +
      '<p class="formula">' + esc(t('formula', { al: r.alfa, be: A.redondear(1 - r.alfa, 2), d: r.d, i: r.i, a: r.a })) + '</p>' +
      '<div class="app-sd"><div><h3>' + esc(t('strengths')) + '</h3>' + list(r.fortalezas) + '</div><div><h3>' + esc(t('difficulties')) + '</h3>' + list(r.dificultades) + '</div></div>' +
      '<p class="note">' + esc(t('notice')) + '</p></div></div>' +
      '<div class="ok-actions"><button class="btn btn-ghost" id="rep-print">' + esc(t('print')) + '</button></div>';
    document.getElementById('rep-back').addEventListener('click', renderTeacher);
    document.getElementById('rep-print').addEventListener('click', function () { window.print(); });
  }

  function rerender() {
    if (!app || app.hidden) return;
    renderHeader();
    if (state.phase === 'catalog') renderCatalog();
    else if (state.phase === 'tutorial') renderTutorial();
    else if (state.phase === 'task') renderTask(false);
    else if (state.phase === 'like') renderLike();
    else if (state.phase === 'result') renderResult();
    else if (state.phase === 'admin') renderAdmin();
    else if (state.phase === 'adminEdit') renderEditor(state.editId, true);
    else if (state.phase === 'teacher') renderTeacher();
    else if (state.phase === 'teacherReport') renderReport(state.reportId, true);
  }

  function open(user) {
    app = document.getElementById('app');
    view = document.getElementById('app-view');
    who = document.getElementById('app-who');
    sub = document.getElementById('app-sub');
    // El rol viene de la cuenta (HU02): main.js solo pasa rol 'admin' con las credenciales del administrador.
    var rol = user.rol === 'admin' || user.rol === 'profesor' ? user.rol : 'estudiante';
    state.user = { nombre: user.nombre || 'Estudiante', colegio: user.colegio || 'Colegio demo', correo: user.correo || '', rol: rol };
    state.history = {};
    app.hidden = false;
    document.body.classList.add('app-open');
    renderHeader();
    if (isAdmin()) renderAdmin(); else if (isTeacher()) renderTeacher(); else renderCatalog();
    window.scrollTo(0, 0);
    app.focus();
  }

  function close() {
    clearInterval(timerId);
    if (app) app.hidden = true;
    document.body.classList.remove('app-open');
  }

  document.addEventListener('DOMContentLoaded', function () {
    var exit = document.getElementById('app-exit');
    if (exit) exit.addEventListener('click', close);
  });
  document.addEventListener('vocasim:lang', rerender);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && app && !app.hidden && !/INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName)) close();
  });

  window.VocaSimDemo = {
    open: open, close: close,
    // Solo para las pruebas de integración: permite simular el paso del tiempo.
    setClock: function (fn) { clock = fn || function () { return Date.now(); }; },
    state: function () { return state; },
    catalogo: function () { return store; },
    resultados: function () { return results; }
  };
})();
