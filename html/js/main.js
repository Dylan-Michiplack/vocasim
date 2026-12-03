/* VocaSim – Landing Page: idioma, menú móvil, formulario de demo y términos. */
(function () {
  'use strict';
  var I18N = window.VOCASIM_I18N;
  var STORAGE_KEY = 'vocasim.lang';
  var LANG_TAG = { es: 'es-419', en: 'en-US' };

  function savedLang() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }
  function saveLang(lang) {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* almacenamiento no disponible */ }
  }
  function initialLang() {
    var stored = savedLang();
    if (stored && I18N[stored]) return stored;
    return 'es'; // idioma por defecto: español latinoamericano (es_419)
  }

  function applyLang(lang) {
    var dict = I18N[lang] || I18N.es;
    document.documentElement.lang = LANG_TAG[lang];
    document.title = dict.title;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-alt');
      if (dict[key] !== undefined) el.setAttribute('alt', dict[key]);
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria');
      if (dict[key] !== undefined) el.setAttribute('aria-label', dict[key]);
    });
    document.querySelectorAll('[data-lang]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === lang));
    });
    saveLang(lang);
    currentLang = lang;
    document.dispatchEvent(new CustomEvent('vocasim:lang', { detail: lang }));
  }

  var currentLang = initialLang();
  window.VocaSimLang = function () { return currentLang; };
  applyLang(currentLang);

  document.querySelectorAll('[data-lang]').forEach(function (btn) {
    btn.addEventListener('click', function () { applyLang(btn.getAttribute('data-lang')); });
  });

  // Menú móvil
  var toggle = document.querySelector('.menu-toggle');
  var menu = document.getElementById('menu');
  toggle.addEventListener('click', function () {
    var open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  menu.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Formulario de demo: con cualquier nombre, colegio y correo se entra a la demostración interactiva
  var form = document.getElementById('demo-form');
  var error = document.getElementById('form-error');
  var REQ_KEY = 'vocasim.solicitudes';

  function saveRequest(req) {
    try {
      var list = JSON.parse(localStorage.getItem(REQ_KEY) || '[]');
      list.push(req);
      localStorage.setItem(REQ_KEY, JSON.stringify(list));
    } catch (e) { /* almacenamiento no disponible: la demo funciona igual */ }
  }

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var data = {
      nombre: form.nombre.value.trim(),
      colegio: form.colegio.value.trim(),
      correo: form.correo.value.trim(),
      cargo: form.cargo.options[form.cargo.selectedIndex].text,
      fecha: new Date().toISOString()
    };
    var valid = data.nombre && data.colegio && data.correo;
    error.hidden = !!valid;
    [form.nombre, form.colegio, form.correo].forEach(function (input) {
      input.setAttribute('aria-invalid', String(!input.value.trim()));
    });
    if (!valid) return;
    saveRequest(data);
    window.VocaSimDemo.open({ nombre: data.nombre, colegio: data.colegio, correo: data.correo, rol: 'estudiante' });
  });

  // Ingresar: modo demostración. Cualquier correo y contraseña entra como estudiante;
  // solo la cuenta del administrador (rol tomado de la cuenta, sin selector de rol, HU02) abre la gestión de carreras.
  var ADMIN = { correo: 'dylan@vocasim.pe', clave: 'dypa' };
  // Único profesor de la demo: ve los resultados de los estudiantes del Colegio Max Planck.
  var PROFESOR = { correo: 'profesor@maxplanck.edu.pe', clave: 'maxplanck', colegio: 'Colegio Max Planck' };
  var login = document.getElementById('login');
  var loginForm = document.getElementById('login-form');
  function closeLogin() { if (typeof login.close === 'function') login.close(); else login.removeAttribute('open'); }
  var adminHint = document.getElementById('login-admin-hint');
  var adminError = document.getElementById('login-admin-error');
  function openLogin(asAdmin) {
    adminHint.hidden = !asAdmin;
    document.getElementById('login-teacher-hint').hidden = !!asAdmin;
    adminError.hidden = true;
    document.getElementById('login-error').hidden = true;
    if (asAdmin) loginForm.correo.value = ADMIN.correo;
    if (typeof login.showModal === 'function') login.showModal(); else login.setAttribute('open', '');
  }
  document.querySelectorAll('[data-open="login"]').forEach(function (btn) {
    btn.addEventListener('click', function () { openLogin(false); });
  });
  // Botón «Administrador»: abre el mismo ingreso con la cuenta de administrador de la demo.
  document.querySelectorAll('[data-open="admin"]').forEach(function (btn) {
    btn.addEventListener('click', function () { openLogin(true); });
  });
  document.getElementById('login-close').addEventListener('click', closeLogin);
  loginForm.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var correo = loginForm.correo.value.trim(), clave = loginForm.clave.value;
    var valid = correo && clave;
    document.getElementById('login-error').hidden = !!valid;
    adminError.hidden = true;
    if (!valid) return;
    if (correo.toLowerCase() === PROFESOR.correo) {
      if (clave !== PROFESOR.clave) { adminError.hidden = false; loginForm.clave.value = ''; return; }
      closeLogin();
      loginForm.reset();
      window.VocaSimDemo.open({ nombre: currentLang === 'en' ? 'Teacher' : 'Profesor', colegio: PROFESOR.colegio, correo: PROFESOR.correo, rol: 'profesor' });
      return;
    }
    if (correo.toLowerCase() === ADMIN.correo) {
      if (clave !== ADMIN.clave) { adminError.hidden = false; loginForm.clave.value = ''; return; }
      closeLogin();
      loginForm.reset();
      window.VocaSimDemo.open({ nombre: currentLang === 'en' ? 'Administrator' : 'Administrador', colegio: 'Universidad demo', rol: 'admin' });
      return;
    }
    // «carla.mendoza@...» → «Carla Mendoza»
    var nombre = correo.split('@')[0].split(/[._-]+/).filter(Boolean).map(function (w) {
      return w.charAt(0).toUpperCase() + w.slice(1);
    }).join(' ') || correo;
    closeLogin();
    loginForm.reset();
    // Los estudiantes que ingresan con «Ingresar» pertenecen al Colegio Max Planck.
    window.VocaSimDemo.open({ nombre: nombre, colegio: PROFESOR.colegio, correo: correo, rol: 'estudiante' });
  });

  // Términos y condiciones
  var terms = document.getElementById('terms');
  document.querySelectorAll('[data-open="terms"]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (typeof terms.showModal === 'function') terms.showModal(); else terms.setAttribute('open', '');
    });
  });
})();
