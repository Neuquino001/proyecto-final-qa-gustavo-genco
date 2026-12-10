# Informe Ejecutivo de Proyecto Final de Testing QA

**Plataforma bajo prueba:** Talento Lab (web y móvil)  
**URL:** https://talentolab-test.netlify.app

---

## Portada

- **Título del proyecto:** Proyecto Final de Testing QA — Talento Lab
- **Plataforma bajo prueba:** Talento Lab
- **URL de la plataforma:** https://talentolab-test.netlify.app
- **Alumno/a:** Gustavo Genco
- **Fecha de entrega:** [DD/MM/AAAA]
- **Enlace público a Google Sheets:** [Pegar link]
- **Enlace a Jira / Zephyr:** [Pegar links]
- **Repositorio GitHub:** https://github.com/Neuquino001/proyecto-final-qa-gustavo-genco

## Índice

| N.º | Sección | Página |
|---|---|---:|
| 1 | Storytelling | [ ] |
| 2 | Requerimientos Ágiles | [ ] |
| 3 | Plan de Pruebas | [ ] |
| 4 | Casos de Prueba | [ ] |
| 5 | Ejecución de Pruebas | [ ] |
| 6 | Gestión de Defectos | [ ] |
| 7 | Métricas y Cobertura | [ ] |
| 8 | Jira & Zephyr | [ ] |

---

## 1. Storytelling

María es una profesional que busca trabajo y llega a Talento Lab desde una búsqueda en Google. Lo primero que ve es la propuesta de valor de la plataforma: oportunidades de empleo en un solo lugar. Recorre la portada, donde reconoce las secciones principales (**Servicios**, **Nuestros Clientes**, **Contacto** y **Regístrate**), y decide dar el paso clave: crear su cuenta en **Regístrate** completando sus datos personales.

Con el formulario completo, María adjunta su CV en formato PDF (menos de 5 MB) desde el selector de archivo y, antes de confirmar, revisa que el documento esté correctamente cargado. Al pulsar **Registrarse**, espera llegar a su perfil y recibir una confirmación clara de que su postulación quedó lista.

Este es el flujo principal que voy a validar: **entrada → registro → carga de CV → confirmación**, verificando tanto el camino feliz como los errores esperables (email duplicado, CV con formato o tamaño inválido, campos vacíos).

> **Captura pendiente:** `Desktop_FlujoPrincipal.png` — formulario de registro completo con los datos cargados y el archivo PDF del CV seleccionado, antes de pulsar Registrarse.
>
> `<!-- INSERTAR CAPTURA AQUÍ -->`

---

## 2. Requerimientos Ágiles

| Épica | Feature | User Story | Aceptación Funcional | Aceptación No Funcional | Error Handling |
|---|---|---|---|---|---|
| Registro y Perfil | Registro de usuario | **US-01** — Como visitante, quiero registrarme con datos válidos para crear mi perfil. | Campos obligatorios completos; email con formato válido; registro exitoso; confirmación visible. | Carga < 2–3 s; labels accesibles; contraste ≥ 4.5:1; responsive. | Campos vacíos; email inválido; **email duplicado**; caracteres especiales `@#$%`; mensaje claro por campo. |
| Registro y Perfil | Carga de CV | **US-02** — Como usuario registrado, quiero cargar mi CV para postularme. | Acepta PDF (y DOCX si corresponde) < 5 MB; archivo listado y reemplazable; confirmación de carga. | Touch targets ≥ 44 px; respuesta < 3 s; accesible por teclado. | Rechazo de `.exe`/`.jpg`; rechazo > 5 MB; archivo vacío; mensaje específico; no se pierde el formulario. |
| Contenido | Servicios | **US-03** — Como visitante, quiero ver las tarjetas de servicios para conocer la oferta. | Tarjetas visibles con título, descripción e imagen; acciones si aplican. | Grid 2 columnas en tablet / 1 en móvil; imágenes con `alt`; < 3 s. | Contenido faltante; imagen rota; estado vacío con mensaje. |
| Contenido | Nuestros Clientes | **US-04** — Como visitante, quiero navegar el carrusel de clientes. | Flechas siguiente/anterior; contenido por slide; swipe en móvil. | Swipe táctil; touch targets; `alt`; sin desbordes horizontales. | Primer/último slide; swipe corto; imágenes rotas; estado vacío. |
| Contacto | Contacto | **US-05** — Como visitante, quiero enviar un mensaje de contacto. | Campos obligatorios; email válido; envío exitoso; confirmación. | < 3 s; responsive; labels y contraste; teclado móvil. | Campos vacíos; email inválido; `@#$%` donde corresponda; mensaje claro; no perder lo escrito. |
| Búsqueda y Postulación | Búsqueda | **US-06** — Como usuario, quiero buscar ofertas por palabra clave. | Resultados filtrados; estado sin resultados; limpiar búsqueda. | < 3 s; responsive; labels. | Búsqueda vacía; caracteres especiales; sin resultados con mensaje. |
| Búsqueda y Postulación | Postulación | **US-07** — Como usuario, quiero postularme a una oferta con mi CV. | Confirmación de postulación; CV vinculado; sin duplicados si aplica. | Accesible; respuesta < 3 s. | Sin CV → solicitarlo; CV inválido; error claro. |

> **Nota:** El alcance de Búsqueda y Postulación (US-06/US-07) se confirma contra la web real. Jira ID por historia: `[JIRA-XX]`.

---

## 3. Plan de Pruebas

### 3.1 Alcance y Objetivos

**Secciones a probar:** Servicios, Nuestros Clientes, Contacto, Regístrate (Registro), Carga de CV y Búsqueda/Postulación si existe.

**Objetivos:**
- Verificar los requisitos funcionales y no funcionales contra los criterios de aceptación.
- Diseñar y ejecutar **12 Test Cases** (positivos y negativos).
- Validar responsividad en Escritorio, Tableta y Celular.
- Medir rendimiento con Lighthouse (objetivo orientativo < 2–3 s).
- Validar accesibilidad básica (contraste ≥ 4.5:1, `alt`, labels, teclado, touch ≥ 44 px).
- Registrar, triar y re-testear defectos en Jira; sincronizar la ejecución en Zephyr.
- Calcular métricas (meta de cobertura ≥ 90%).

**Fuera de alcance:** pagos, APIs internas, panel de administración, integraciones externas, datos reales, pruebas de carga, pen testing.

### 3.2 Estrategia

| Tipo | Qué se hace | Evidencia |
|---|---|---|
| Funcional (manual) | Casos positivos y negativos por requisito | Pass/Fail; capturas; bugs |
| Exploratoria | Charters por sección; caracteres `@#$%`; límites de archivo; doble envío; navegación atrás | Notas; capturas; hallazgos |
| No funcional | Lighthouse: tiempo de carga < 2–3 s; accesibilidad (contraste ≥ 4.5:1, `alt`, touch ≥ 44 px); compatibilidad Chrome/Firefox/Safari | Reportes Lighthouse; DevTools |
| Responsividad | Todas las secciones en **Escritorio 1920×1080**, **Tableta 768×1024**, **Celular 390×844**; menú hamburguesa; grids; swipe; teclado móvil | Matriz comparativa; capturas por breakpoint |

### 3.3 Recursos y Roles

| Rol | Responsabilidad |
|---|---|
| QA Tester | Diseño y ejecución de casos; evidencias; bugs; métricas |
| Product Owner | Requisitos; historias; criterios; priorización |
| Scrum Master | Sprint; tablero; reportes; ceremonias |
| Dev (si aplica) | Corrección de bugs; code review |

| Recurso | Detalle |
|---|---|
| Navegadores | Chrome; Firefox; Safari si hay macOS |
| Dispositivos | Escritorio 1920×1080; Tableta 768×1024; Celular 390×844 (real o emulado) |
| Herramientas | Jira; Zephyr; Google Sheets/Docs; Lighthouse; DevTools; GitHub |
| Datos de prueba | 5 usuarios `qa.userN+<fecha>@example.test`; CV PDF/DOCX válido, CV > 5 MB, `.exe`/`.jpg` |

### 3.4 Cronograma (5 días)

| Día | Fase | Entregables |
|---|---|---|
| 1 | Preparación y planificación | Storytelling; US; Plan de Pruebas; Jira + Sprint; datos de prueba |
| 2 | Diseño | 12 Test Cases; carga en Zephyr; matriz de cobertura |
| 3 | Ejecución funcional | Registro; CV; Servicios; Clientes; Contacto; evidencias; bugs |
| 4 | No funcional y exploratoria | Responsividad 3 breakpoints; Lighthouse; accesibilidad; exploratorias |
| 5 | Defectos y cierre | Triage; re-test; métricas; Sprint cerrado; informes; documento final |

---

## 4. Casos de Prueba

| ID | User Story | Tipo | Pasos | Datos de Prueba | Resultado Esperado |
|---|---|---|---|---|---|
| TC-01 | US-01 | Funcional (+) | 1. Abrir Regístrate. 2. Completar campos obligatorios. 3. Enviar. 4. Verificar confirmación. | Email único `qa.user1+<fecha>@example.test`; password de test. | Registro exitoso; confirmación visible; sin errores. |
| TC-02 | US-01 | Funcional (−) | 1. Registrar un email. 2. Reintentar el registro con el mismo email. 3. Enviar. | Email ya registrado. | Rechazo con mensaje de email duplicado; no se duplica el perfil. |
| TC-03 | US-01 | Funcional (−) | 1. Abrir Regístrate. 2. Dejar vacíos los requeridos. 3. Enviar. | Campos requeridos vacíos. | Errores por campo; no envía. |
| TC-04 | US-01 | Exploratorio (−) | 1. Ingresar `@#$%` en los campos. 2. Enviar. 3. Observar mensajes. | `@#$%`; email inválido. | La página no se rompe; validación correcta; mensajes claros. |
| TC-05 | US-02 | Funcional (+) | 1. Abrir carga de CV. 2. Seleccionar PDF. 3. Enviar. 4. Verificar. | `CV_Valido.pdf` < 5 MB. | Aceptado; archivo visible; confirmación. |
| TC-06 | US-02 | Funcional (+) | 1. Seleccionar DOCX. 2. Enviar. 3. Verificar. | `CV_Valido.docx` < 5 MB. | Aceptado si el formato está permitido; confirmación. |
| TC-07 | US-02 | Funcional (−) | 1. Seleccionar archivo no permitido. 2. Intentar enviar. | `CV_Invalido.exe`; `CV_Invalido.jpg`. | Rechazo con mensaje de formato; no se procesa. |
| TC-08 | US-02 | Funcional (−) | 1. Seleccionar archivo pesado. 2. Intentar enviar. | `CV_Grande.pdf` > 5 MB. | Rechazo con mensaje de tamaño; no se procesa. |
| TC-09 | US-03 | Funcional (+) | 1. Abrir Servicios. 2. Revisar tarjetas. 3. Verificar contenido. | — | Tarjetas con título, descripción e imagen; `alt` presente. |
| TC-10 | US-04 | Funcional (+) | 1. Abrir Nuestros Clientes. 2. Clic siguiente. 3. Clic anterior. 4. Verificar límites. | — | Slides avanzan y retroceden; contenido correcto en los extremos. |
| TC-11 | US-04 | No funcional (+) | 1. Abrir en celular. 2. Swipe. 3. Verificar slide. 4. Revisar overflow. | Celular 390×844. | Swipe funciona; sin desborde; touch targets correctos. |
| TC-12 | US-05 | Funcional (+) | 1. Completar Contacto. 2. Enviar. 3. Verificar confirmación. | Nombre; email válido; mensaje; `@#$%` donde sea válido. | Envío correcto; confirmación; datos correctos. |

> Casos extra opcionales: TC-13 (Contacto con validaciones negativas) y TC-14 (Responsividad + accesibilidad por breakpoint).

---

## 5. Ejecución de Pruebas

### 5.1 Ejecución Manual

| ID | Caso de Prueba | Resultado (Pass/Fail) | Evidencia (nombre de captura) |
|---|---|---|---|
| TC-01 | Registro válido | [PENDIENTE] | `escritorio_registro.png` |
| TC-02 | Email duplicado | [PENDIENTE] | `escritorio_registro_email_duplicado.png` |
| TC-03 | Campos vacíos | [PENDIENTE] | `escritorio_registro_campos_vacios.png` |
| TC-04 | Caracteres `@#$%` | [PENDIENTE] | `escritorio_registro_caracteres.png` |
| TC-05 | CV PDF < 5 MB | [PENDIENTE] | `escritorio_carga_cv_pdf.png` |
| TC-06 | CV DOCX < 5 MB | [PENDIENTE] | `escritorio_carga_cv_docx.png` |
| TC-07 | Formato inválido | [PENDIENTE] | `escritorio_carga_cv_invalido.png` |
| TC-08 | CV > 5 MB | [PENDIENTE] | `escritorio_carga_cv_grande.png` |
| TC-09 | Servicios | [PENDIENTE] | `escritorio_servicios.png` |
| TC-10 | Carrusel flechas | [PENDIENTE] | `escritorio_clientes.png` |
| TC-11 | Swipe celular | [PENDIENTE] | `movil_clientes_swipe.png` |
| TC-12 | Contacto | [PENDIENTE] | `escritorio_contacto.png` |

> Completar tras ejecutar contra la web real. No marcar Pass sin evidencia.

### 5.2 Matriz de Responsividad

| Sección | Escritorio 1920×1080 | Tableta 768×1024 | Celular 390×844 | Observaciones |
|---|---|---|---|---|
| Header / navegación | [PENDIENTE] | [PENDIENTE] | [PENDIENTE] | `escritorio_menu.png`, `tableta_menu.png`, `movil_menu.png` |
| Menú hamburguesa | [N/A o PENDIENTE] | [PENDIENTE] | [PENDIENTE] | `movil_menu_hamburguesa.png` |
| Servicios (grilla) | [PENDIENTE] | [PENDIENTE] | [PENDIENTE] | Esperado: 2 columnas en tableta, 1 en celular |
| Nuestros Clientes (carrusel) | [PENDIENTE] | [PENDIENTE] | [PENDIENTE] | Flechas en escritorio/tableta; swipe en celular |
| Contacto (formulario) | [PENDIENTE] | [PENDIENTE] | [PENDIENTE] | Teclado móvil no debe tapar inputs |
| Regístrate (formulario) | [PENDIENTE] | [PENDIENTE] | [PENDIENTE] | |
| Carga de CV | [PENDIENTE] | [PENDIENTE] | [PENDIENTE] | Touch targets ≥ 44 px en móvil |
| Footer / CTAs | [PENDIENTE] | [PENDIENTE] | [PENDIENTE] | |

> Capturas de respaldo pendientes: `escritorio_*`, `tableta_*`, `movil_*`.

---

## 6. Gestión de Defectos

### 6.1 Proceso de Reporte y Ciclo de Vida en Jira/Zephyr

1. **Detección:** el caso de prueba o la exploración revela un comportamiento inesperado.
2. **Reproducción:** se confirman los pasos mínimos; se descarta que sea un error de datos o de entorno.
3. **Registro en Jira** como tipo **Bug**: resumen, pasos, esperado vs. obtenido, severidad, prioridad, ambiente, navegador, dispositivo y evidencia.
4. **Vinculación:** Bug ↔ Test Case (Zephyr) ↔ User Story (Jira). El TC queda marcado como `Fail`.
5. **Triage:** el equipo confirma severidad, prioridad y responsable.
6. **Open → In Progress → Code Review → Testing:** el desarrollador corrige y QA re-ejecuta el mismo caso con los mismos datos.
7. **Closed** si re-test pasa y no hay regresión; **Reopened** si vuelve a fallar.
8. **Regresión puntual** de las áreas relacionadas antes de cerrar.

### 6.2 Tabla de Bug Reports

| Bug ID | User Story | Resumen | Pasos para Reproducir | Resultado Esperado | Resultado Obtenido | Severidad | Prioridad | Estado Actual | TC Vinculado | Evidencia |
|---|---|---|---|---|---|---|---|---|---|---|
| [BUG-01] | [US-XX] | [PENDIENTE: se completa tras la ejecución] | 1. ... 2. ... | ... | ... | [Crítico/Mayor/Menor/Trivial] | [P0–P3] | [Open] | [TC-XX] | `[archivo.png]` |

> Sin ejecución no hay bugs verificados: esta tabla se llena con defectos reales observados.

### 6.3 Ciclo de Vida de un Bug (ejemplo a completar con un bug real)

Tomar el primer bug reportado y narrar:

1. **Detección:** `[TC-XX]` en `[sección]`, `[navegador]`, `[resolución]`, `[fecha]`.
2. **Reproducción:** `[n]` intentos; reproducible `[Siempre/A veces]`.
3. **Registro:** `[BUG-XX]` con evidencia `[archivo.png]`.
4. **Open → In Progress** (`[fecha]`, responsable `[...]`).
5. **Code Review** (`[fecha]`, observaciones `[...]`).
6. **Testing** (`[fecha]`): re-test con los mismos pasos.
7. **Closed** (`[fecha]`, evidencia de re-test) o **Reopened** si falla.

---

## 7. Métricas y Cobertura

| Métrica | Fórmula | Valor | Meta |
|---|---|---|---|
| % Ejecución de TC | Ejecutados / Planeados × 100 | [PENDIENTE] | 100% o justificar |
| Tasa de defectos | Defectos / Ejecutados × 100 | [PENDIENTE] | Real; indicar definición |
| Distribución por severidad | % Crítico / Mayor / Menor / Trivial | [PENDIENTE] | 0 críticos abiertos |
| Desviación de tiempo | (Real − Planeado) / Planeado × 100 | [PENDIENTE] | Reportar causa |
| Cobertura funcional | US con al menos un TC / US totales × 100 | [PENDIENTE] | ≥ 90% |
| Pass / Fail / Blocked / Not Run | Conteo por estado | [PENDIENTE] | Real |

### Interpretación y mejoras propuestas

- **Interpretación:** [PENDIENTE: completar con los valores reales; qué funcionó, qué falló, riesgos y nivel de confianza.]
- **Mejoras para el próximo sprint:**
  - Checklist reusable por breakpoint (escritorio/tableta/celular).
  - Automatizar el smoke de registro + carga de CV + contacto.
  - Mensajes de error más específicos y accesibles.
  - Sincronizar Google Sheets ↔ Zephyr ↔ Jira con IDs únicos.
  - Limpieza de datos `qa.*` y usuarios únicos por corrida.
  - Repetir Lighthouse tras cada corrección de rendimiento/accesibilidad.

---

## 8. Jira & Zephyr

> Pegar las capturas obligatorias en orden. Cada figura con su pie.

**Figura 8.1 — Backlog inicial**  
`<!-- INSERTAR CAPTURA: jira_backlog.png -->`  
Pie: Backlog de Jira con las historias creadas, épicas, prioridades y estado inicial.

**Figura 8.2 — Sprint activo (1 semana, 4 Stories)**  
`<!-- INSERTAR CAPTURA: jira_sprint.png -->`  
Pie: Tablero del Sprint de 1 semana con 4 Stories activas y su estado.

**Figura 8.3 — Test Cycle en Zephyr**  
`<!-- INSERTAR CAPTURA: zephyr_test_cycle.png -->`  
Pie: Test Cycle con casos vinculados a User Stories, pasos y evidencia adjunta.

**Figura 8.4 — Diagrama de Flujo Acumulado (CFD)**  
`<!-- INSERTAR CAPTURA: jira_cfd.png -->`  
Pie: Diagrama de Flujo Acumulado generado por Jira al cerrar el sprint.

**Figura 8.5 — Sprint Report final**  
`<!-- INSERTAR CAPTURA: jira_sprint_report.png -->`  
Pie: Sprint Report tras completar el sprint: trabajo comprometido vs. completado.

**Enlaces:** Jira `[ ]` · Zephyr `[ ]` · Google Sheets `[ ]` · GitHub https://github.com/Neuquino001/proyecto-final-qa-gustavo-genco
