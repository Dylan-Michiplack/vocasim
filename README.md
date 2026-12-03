# VocaSim – Artefactos del Trabajo Final (TF)

Para ver la landing y los prototipos, descargar el repositorio (**Code › Download ZIP**) y extraerlo antes de abrir los `.html`; si se abren desde dentro del .zip, el navegador no encuentra los estilos ni los scripts.

| Carpeta | Contenido |
|---|---|
| `docs/` | Informe del TB4 (Word) y presentación (PowerPoint). |
| `html/` | Landing page (HTML5, CSS3 y JavaScript, sin bibliotecas externas, i18n es_419 / en_US). Abrir `index.html`. `VocaSim-landing-un-solo-archivo.html` es la misma página en un solo archivo y se puede abrir directamente. |
| `html/js/afinidad.js` | Regla del índice de afinidad (sección 4.3.1 del informe). La usan la demo (`js/demo.js`) y las pruebas. |
| `html/js/catalogo.js` | Catálogo de carreras y reglas del administrador (HU22, HU23, RF-34 a RF-36). |
| `html/js/resultados.js` | Resultados de los estudiantes y panel del profesor del Colegio Max Planck (HU18, RF-28 a RF-30). |
| `html/pruebas/` | Pruebas realizadas (sección 11 del informe). |
| `prototipos/` | Prototipos de alta fidelidad. Abrir cada `.html` en el navegador a 1366 × 768. |
| `api/openapi.yaml` | Contrato OpenAPI 3.0.3 de la API REST (25 rutas, 33 operaciones). Visualizar en https://editor.swagger.io |
| `diagramas/` | Diagramas del informe en PNG: UML (clases, secuencia, estados), módulos, C4 (contexto, contenedores, componentes) y DDD (subdominios, bounded contexts, context map). En `diagramas/drawio_editables/` está el Bounded Context Canvas editable (draw.io). El Event Storming se hizo en Miro: https://miro.com/app/board/uXjVEK3yr1I=/ |

## Estructura de la landing

```
html/
├── index.html
├── VocaSim-landing-un-solo-archivo.html
├── css/styles.css
├── img/            (logo.svg, hero.svg)
├── js/
│   ├── i18n.js     textos es_419 y en_US
│   ├── main.js     idioma, menú, formulario de demo e ingreso
│   ├── afinidad.js regla de afinidad y calificadores
│   ├── catalogo.js carreras, tareas y permisos del administrador
│   ├── resultados.js resultados y permisos del profesor
│   └── demo.js     demostración interactiva
└── pruebas/
    ├── pruebas.html        pruebas unitarias U01-U39 y O01-O02
    ├── integracion.html    pruebas de integración I01-I15 y O03-O11
    ├── verificar_api.ps1   pruebas O12-O13 del contrato OpenAPI
    ├── runner.js, unitarias.js, integracion.js, pruebas.css
```

## Demostración interactiva

En la landing, pulsar «Solicitar demo» y completar el formulario con cualquier nombre, colegio y correo, o pulsar «Ingresar» con cualquier correo y contraseña. Se abre una versión de muestra sin servidor: catálogo con 2 carreras, tutorial, 6 tareas de opción (límite de 120 s cada una), una valoración de interés de 1 a 5 al terminar todas las tareas y resultado de afinidad con fortalezas, dificultades y aviso orientativo. Los datos se quedan en el navegador. No reemplaza a la Aplicación Web.

## Cuentas de la demostración

| Cuenta | Cómo entrar | Qué puede hacer |
|---|---|---|
| Estudiante | «Ingresar» con cualquier correo y contraseña (queda en el Colegio Max Planck), o «Solicitar demo» con cualquier nombre, colegio y correo | Simular las carreras publicadas y ver su resultado |
| Profesor (uno solo) | «Ingresar» con **profesor@maxplanck.edu.pe** y la contraseña **maxplanck** | Ver los resultados de los estudiantes del Colegio Max Planck y abrir sus reportes en solo lectura |
| Administrador | «Administrador» con **dylan@vocasim.pe** y la contraseña **dypa** | Registrar carreras y tareas, publicarlas y despublicarlas |

## Profesor del Colegio Max Planck

Ve un panel con las simulaciones completadas, el número de estudiantes, el porcentaje con afinidad alta y la carrera más explorada, y una tabla filtrable por carrera, nivel y nombre. «Ver reporte» abre el resultado del estudiante en solo lectura y cada acceso queda en la bitácora. Solo ve a los estudiantes cuyo colegio es Max Planck: quien entra por «Solicitar demo» con otro colegio no aparece. El panel incluye 3 resultados marcados como «ejemplo» para que no empiece vacío. El profesor no simula ni administra carreras.

## Cuenta de administrador de universidad

Pulsar «Administrador» en el menú e ingresar con **dylan@vocasim.pe** y la contraseña **dypa**. El rol se toma de la cuenta: cualquier otro correo entra como estudiante.

Solo el administrador puede:

- Registrar una carrera nueva (nombre, descripción y perfil de evaluación: peso α y umbrales Alta y Media), sin programar.
- Agregar tareas a cualquier carrera: competencia, situación, 3 opciones con puntaje de 0 a 10 y tiempo límite (opcionalmente en inglés). Las tareas del MVP no se pueden eliminar.
- Publicar una carrera, solo si tiene al menos 3 tareas completas (RF-35), y despublicarla sin perder sus tareas (RF-36).
- Ver el catálogo como lo ve un estudiante y restablecer el catálogo original.

El estudiante solo ve las carreras publicadas y las simula; no tiene ningún control de administración. Los cambios del administrador se guardan en el navegador (localStorage).

## Cómo ejecutar las pruebas (no hay que instalar nada)

1. **Unitarias:** abrir `html/pruebas/pruebas.html` en Chrome o Edge. Se ejecutan solas y muestran la tabla con el resultado.
2. **Integración, i18n y accesibilidad:** abrir `html/pruebas/integracion.html`. Abre la landing real en modo de pruebas (`index.html?pruebas=integracion`), recorre la demo completa y muestra el resultado arriba de la página.
3. **Contrato de la API:** en PowerShell, desde la carpeta raíz del proyecto:

   ```
   powershell -ExecutionPolicy Bypass -File html\pruebas\verificar_api.ps1
   ```

Resultado esperado: 41 de 41 en `pruebas.html`, 24 de 24 en `integracion.html` y 2 de 2 en `verificar_api.ps1` (67 verificaciones). Las pruebas guardan todo en memoria, así que no borran las carreras ni los resultados guardados en el navegador.
