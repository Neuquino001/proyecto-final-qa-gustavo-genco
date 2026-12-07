# Informe Final QA

> Plantilla basada en el modelo de entregable. Completar cada `[...]` con datos reales. Exportar a PDF al finalizar.

## Carátula

- **Título del proyecto:** [Nombre del proyecto / Proyecto Final QA]
- **Subtítulo:** Informe ejecutivo de pruebas — Sprint de 5 días
- **Nombre del alumno:** [Nombre y apellido]
- **URL de la plataforma bajo prueba:** [https://...]
- **Ambiente evaluado:** [Staging / Testing / Producción demo]
- **Fecha de entrega:** [DD/MM/AAAA]
- **Versión del informe:** 1.0
- **Proyecto Jira:** [URL]
- **Test Cycle Zephyr:** [URL / nombre]
- **Repositorio GitHub:** [URL]
- **Google Sheets (matrices de trabajo y ejecuciones):** [ENLACE PÚBLICO]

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

**Usuario tipo:** [Ej. persona buscando empleo]

**Situación inicial:** [Por qué el usuario necesita el flujo y qué busca.]

**Recorrido real (completar solo con lo verificado):**

1. Accede a [URL].
2. Consulta [secciones verificadas].
3. Inicia el flujo principal: [ej. registro + carga de CV].
4. Completa datos válidos: [datos no sensibles].
5. Adjunta [CV PDF/DOCX < 5 MB].
6. Confirma el envío.
7. Verifica confirmación/persistencia.
8. Registra errores o diferencias con los criterios de aceptación.

**Qué se va a testear:** [Funciones y requisitos del recorrido.]

**Por qué importa:** [Valor para usuario y negocio; riesgos de calidad.]

**Figura 1:** [Captura del flujo principal] — `escritorio_FlujoPrincipal.png`

---

## 2. Requerimientos Ágiles

| Épica | Feature | ID | User Story | CA funcionales | CA no funcionales | Manejo de errores | Prioridad | Jira / Zephyr |
|---|---|---|---|---|---|---|---|---|
| Registro y Perfil | Registro de usuario | US-01 | Como visitante, quiero registrarme con datos válidos para crear mi perfil. | [Campos obligatorios; email válido; confirmación; perfil creado.] | [< 2–3 s; accesibilidad; responsividad; labels; contraste 4.5:1.] | [Vacío; email inválido; email duplicado; `@#$%`; mensajes claros.] | Alta | [JIRA-XX / ZEP-XX] |
| Registro y Perfil | Carga de CV | US-02 | Como usuario registrado, quiero cargar mi CV para postularme. | [PDF/DOCX < 5 MB si corresponde; confirmación; reemplazo.] | [Touch ≥ 44 px; respuesta < 3 s; accesibilidad.] | [`.exe`/`.jpg`; > 5 MB; vacío; mensaje específico; no perder formulario.] | Alta | [JIRA-XX / ZEP-XX] |
| Contenido | Servicios | US-03 | Como visitante, quiero ver tarjetas de servicios para conocer la oferta. | [Tarjetas visibles; título; descripción; imagen; acción.] | [Grid: 2 col tablet / 1 col móvil; `alt`; contraste; < 3 s.] | [Contenido faltante; imagen rota; estado vacío.] | Media | [JIRA-XX] |
| Contenido | Nuestros Clientes | US-04 | Como visitante, quiero navegar el carrusel de clientes. | [Flechas siguiente/anterior; swipe móvil; teclado.] | [Touch targets; accesibilidad; sin desbordes.] | [Primer/último slide; swipe corto; imagen rota.] | Media | [JIRA-XX] |
| Contacto | Contacto | US-05 | Como visitante, quiero enviar un mensaje de contacto. | [Campos obligatorios; email válido; envío; confirmación.] | [Responsividad; accesibilidad; < 3 s.] | [Vacío; email inválido; formato; no perder contenido.] | Alta | [JIRA-XX] |
| Búsqueda y Postulación *(si aplica)* | Búsqueda | US-06 | Como usuario, quiero buscar ofertas por palabra clave. | [Resultados; filtros; sin resultados; limpiar.] | [Responsividad; < 3 s.] | [Vacía; `@#$%`; sin resultados con mensaje.] | [Confirmar] | [JIRA-XX] |
| Búsqueda y Postulación *(si aplica)* | Postulación | US-07 | Como usuario, quiero postularme a una oferta con mi CV. | [Confirmación; CV vinculado; postulación registrada.] | [Accesibilidad; respuesta.] | [Sin CV; CV inválido; duplicado si aplica.] | [Confirmar] | [JIRA-XX] |

**Backlog inicial (Figura 2):** captura de Jira con al menos 4 User Stories.

---

## 3. Plan de Pruebas

### 3.1 Alcance

**Secciones a probar:** [Servicios; Nuestros Clientes; Contacto; Regístrate; Registro; Carga de CV; Búsqueda y Postulación si aplica.]

**Incluido:** flujos positivos y negativos; validaciones de campos, formatos, tamaño, duplicados, confirmaciones; interacciones (carrusel, menú, grids, formularios); responsividad; rendimiento; accesibilidad básica; exploratorias.

**Excluido:** [Pagos; APIs internas; administración; integraciones externas; datos reales; pruebas de carga; pen testing; Safari real si no hay macOS.]

### 3.2 Objetivos

- Verificar requisitos funcionales y no funcionales contra criterios de aceptación.
- Diseñar y ejecutar **10–12 Test Cases** (positivos y negativos).
- Validar responsividad: **Escritorio 1920×1080**, **Tableta 768×1024**, **Celular 390×844**.
- Medir rendimiento con **Lighthouse** (objetivo orientativo **< 2–3 s**).
- Validar accesibilidad básica: contraste **4.5:1**, `alt`, labels, teclado, touch **≥ 44 px**.
- Registrar, triar, re-testear y cerrar defectos en **Jira**; sincronizar en **Zephyr**.
- Calcular métricas; meta **cobertura ≥ 90%**.

### 3.3 Estrategia

| Tipo | Qué se hace | Evidencia |
|---|---|---|
| Funcional | Casos positivos/negativos por requisito | Pass/Fail; screenshots; logs; bugs |
| Exploratoria | Charters; `@#$%`; límites; refresco; doble envío | Notas; capturas; bugs |
| Responsividad | 3 breakpoints; menú; grids; swipe; teclado móvil; overflow | Matriz D/T/M; capturas |
| Performance | Lighthouse en páginas clave; tiempos reales | Reportes Lighthouse |
| Accesibilidad | Contraste; `alt`; labels; teclado; focus; touch targets | Lighthouse; DevTools |
| Regresión / Re-test | Verificar fixes y áreas relacionadas | Evidencia; estado Jira |

### 3.4 Recursos y roles

| Categoría | Detalle |
|---|---|
| Navegadores | Chrome; Firefox; Safari si hay macOS |
| Dispositivos | Escritorio 1920×1080; Tableta 768×1024; Celular 390×844 (real o emulado) |
| Herramientas | DevTools; Lighthouse; Jira; Zephyr; Google Sheets/Docs; Drive; GitHub |
| Ambiente | [URL staging/testing] |

**Datos de prueba:**

| # | Tipo | Email / usuario | Resultado a verificar |
|---|---|---|---|
| 1 | Válido nuevo | `qa.user1+<fecha>@example.test` | Registro correcto |
| 2 | Válido nuevo | `qa.user2+<fecha>@example.test` | Registro correcto |
| 3 | Válido nuevo | `qa.user3+<fecha>@example.test` | Registro correcto |
| 4 | Duplicado | Repetir email del usuario 1 | Rechazo por duplicado |
| 5 | Duplicado variante | Email repetido o variante de mayúsculas | Comportamiento documentado |

| CV | Condición | Esperado |
|---|---|---|
| `CV_Valido.pdf` | < 5 MB | Aceptado |
| `CV_Valido.docx` | < 5 MB, si permitido | Aceptado |
| `CV_Invalido.exe` / `.jpg` | Formato inválido | Rechazado con mensaje |
| `CV_Grande.pdf` | > 5 MB | Rechazado con mensaje |

**Roles:** QA Tester (ejecución, evidencia, bugs, métricas); Product Owner (requisitos y aceptación); Scrum Master (sprint, tablero, reportes); Dev si hay equipo (fixes). *Modalidad individual: el alumno cubre los roles operativos.*

### 3.5 Cronograma (5 días)

| Día | Fase | Entregables | Herramientas |
|---|---|---|---|
| 1 | Configuración y relevamiento ágil | Storytelling; US; Plan; Jira + Sprint; datos de prueba; backlog inicial | Docs/Sheets; Jira |
| 2 | Diseño de pruebas | 10–12 TC; Zephyr; matriz de cobertura | Sheets; Zephyr |
| 3 | Ejecución funcional | Registro; CV; Servicios; Clientes; Contacto; evidencias; bugs | Navegadores; Zephyr; Jira |
| 4 | No funcionales y exploratorias | Responsividad; Lighthouse; a11y; exploratorias | DevTools; Lighthouse; móvil |
| 5 | Defectos y cierre | Triage; re-test; métricas; Complete Sprint; informes; documento | Jira; Zephyr; Docs |

### 3.6 Entrada / salida / riesgos

- **Entrada:** requisitos confirmados; URL; accesos; ambiente; datos; casos vinculados.
- **Salida:** casos ejecutados o justificados; bugs críticos/mayores resueltos o condición documentada; métricas reales; evidencias; informe; Sheets; Sprint cerrado.
- **Riesgos:** ambiente inestable; accesos; tiempo; dispositivos; datos sucios; cambios del sitio.
- **Mitigación:** smoke previo; emails únicos; evidencias incrementales; priorizar requisitos; comunicación temprana.

---

## 4. Casos de Prueba

> Mínimo **10**; recomendado 12. Versión completa en `Casos de Prueba (TC)` del Sheets y en Zephyr. **No completar resultados aquí sin ejecución.**

| ID | US | Tipo | Título | +/− | Datos | Pasos | Resultado esperado | Prioridad |
|---|---|---|---|---|---|---|---|---|
| TC-01 | US-01 | Funcional | Registro válido | + | Email único; campos válidos | Abrir Regístrate → completar → enviar → verificar | Registro exitoso; confirmación | Alta |
| TC-02 | US-01 | Funcional | Email duplicado | − | Email ya registrado | Registrar → reintentar mismo email → enviar | Rechazo; mensaje; sin duplicar | Alta |
| TC-03 | US-01 | Funcional | Campos obligatorios vacíos | − | Campos requeridos vacíos | Abrir → no completar → enviar | Errores por campo; no envía | Media |
| TC-04 | US-01 | Exploratorio | Caracteres especiales `@#$%` | − | `@#$%` en campos | Ingresar → enviar → observar | No rompe; validación correcta | Media |
| TC-05 | US-02 | Funcional | CV PDF válido < 5 MB | + | `CV_Valido.pdf` | Cargar → enviar → verificar | Aceptado; visible; confirmación | Alta |
| TC-06 | US-02 | Funcional | CV DOCX válido < 5 MB | + | `CV_Valido.docx` | Cargar → enviar → verificar | Aceptado si permitido | Media |
| TC-07 | US-02 | Funcional | Formato inválido `.exe`/`.jpg` | − | `CV_Invalido.exe`, `.jpg` | Seleccionar → enviar | Rechazo; error de formato | Alta |
| TC-08 | US-02 | Funcional | CV > 5 MB | − | `CV_Grande.pdf` | Seleccionar → enviar | Rechazo; error de tamaño | Alta |
| TC-09 | US-03 | Funcional | Servicios visibles | + | — | Abrir → revisar tarjetas | Tarjetas con contenido; `alt` | Media |
| TC-10 | US-04 | Funcional | Carrusel con flechas | + | — | Abrir → siguiente → anterior → límites | Slides cambian correctamente | Media |
| TC-11 | US-04 | No funcional | Swipe en móvil | + | Celular 390×844 | Swipe → verificar slide y overflow | Swipe funciona; sin desborde | Media |
| TC-12 | US-05 | Funcional | Contacto válido | + | Nombre; email; mensaje | Completar → enviar → verificar | Envío OK; confirmación | Alta |
| TC-13 *(extra)* | US-05 | Funcional | Contacto validaciones | − | Vacíos; email inválido | Enviar incompleto | Errores claros; no pierde datos | Media |
| TC-14 *(extra)* | US-03/4/5 | No funcional | Responsividad + a11y | N/A | 3 breakpoints | Checklist por breakpoint | Layout; menú; grids; contraste | Media |

---

## 5. Ejecución de Pruebas

### 5.1 Resultados — pruebas manuales

**Estados:** `Pass` / `Fail` / `Blocked` / `Not Run`. Solo resultados reales.

| ID TC | Requisito | Resultado | Obtenido | Evidencia | Bug |
|---|---|---|---|---|---|
| TC-01 | Registro válido | [Pass/Fail] | [Observación real] | `escritorio_Registro.png` | [BUG-XX / —] |
| TC-02 | Email duplicado | [Pass/Fail] | [Observación real] | `escritorio_Registro_EmailDuplicado.png` | [ ] |
| TC-03 | Campos vacíos | [Pass/Fail] | [Observación real] | `escritorio_Registro_CamposVacios.png` | [ ] |
| TC-04 | Caracteres `@#$%` | [Pass/Fail] | [Observación real] | `escritorio_Registro_Caracteres.png` | [ ] |
| TC-05 | CV PDF < 5 MB | [Pass/Fail] | [Observación real] | `escritorio_CargaCV_3MB.png` (solo si pesa ~3 MB) | [ ] |
| TC-06 | CV DOCX < 5 MB | [Pass/Fail] | [Observación real] | `escritorio_CargaCV_DOCX.png` | [ ] |
| TC-07 | Formato inválido | [Pass/Fail] | [Observación real] | `escritorio_CargaCV_Invalido.png` | [ ] |
| TC-08 | CV > 5 MB | [Pass/Fail] | [Observación real] | `escritorio_CargaCV_Grande.png` | [ ] |
| TC-09 | Servicios | [Pass/Fail] | [Observación real] | `escritorio_Servicios.png` | [ ] |
| TC-10 | Carrusel flechas | [Pass/Fail] | [Observación real] | `escritorio_Clientes.png` | [ ] |
| TC-11 | Swipe móvil | [Pass/Fail] | [Observación real] | `movil_Clientes_Swipe.png` | [ ] |
| TC-12 | Contacto | [Pass/Fail] | [Observación real] | `escritorio_Contacto.png` | [ ] |

### 5.2 Matriz comparativa de responsividad

| Sección / elemento | Escritorio 1920×1080 | Tableta 768×1024 | Celular 390×844 |
|---|---|---|---|
| Header / navegación | [Pass/Fail] | [Pass/Fail] | [Pass/Fail] |
| Menú hamburguesa | [N/A o Pass/Fail] | [Pass/Fail] | [Pass/Fail] |
| Sin scroll horizontal | [Pass/Fail] | [Pass/Fail] | [Pass/Fail] |
| Servicios — grilla | [Pass/Fail] | [Pass/Fail **2 col**] | [Pass/Fail **1 col**] |
| Nuestros Clientes — carrusel | [Flechas Pass/Fail] | [Flechas Pass/Fail] | [Swipe Pass/Fail] |
| Contacto — formulario | [Pass/Fail] | [Pass/Fail] | [Teclado Pass/Fail] |
| Regístrate — formulario | [Pass/Fail] | [Pass/Fail] | [Teclado Pass/Fail] |
| Carga de CV | [Pass/Fail] | [Pass/Fail] | [Touch Pass/Fail] |
| Touch targets ≥ 44 px | [N/A] | [Pass/Fail] | [Pass/Fail] |
| `alt` + contraste 4.5:1 | [Pass/Fail] | [Pass/Fail] | [Pass/Fail] |
| Footer / CTAs | [Pass/Fail] | [Pass/Fail] | [Pass/Fail] |

**Capturas:** `escritorio_*`, `tableta_*`, `movil_*`, `Fail_*`, `Lighthouse_*`.

---

## 6. Gestión de Defectos

### 6.1 Flujo de reporte (Jira)

1. Detectar → 2. Reproducir → 3. Registrar Bug → 4. Completar campos + evidencia → 5. Vincular TC/User Story → 6. Triar severidad/prioridad → 7. `Open` → 8. `In Progress` → 9. `Code Review` → 10. `Testing` (re-test) → 11. Regresión puntual → 12. `Closed` o `Reopened` → 13. `Blocked`/`Deferred` con condición documentada.

### 6.2 Tabla de Bug Reports

| Bug ID | TC | Resumen | Esperado vs. Obtenido | Severidad | Prioridad | Estado | Evidencia | Re-test |
|---|---|---|---|---|---|---|---|---|
| BUG-01 | [TC-XX] | [Resumen] | **Esp.:** [...] **Obt.:** [...] | [Crítico/Mayor/Menor/Trivial] | [P0–P3] | [Open…] | `[archivo.png]` | [Pendiente/Pass/Fail] |
| BUG-02 | [TC-XX] | [Resumen] | **Esp.:** [...] **Obt.:** [...] | [...] | [...] | [...] | `[archivo.png]` | [...] |

### 6.3 Ciclo de vida de un bug

1. **Detección:** [TC-XX], [sección], [navegador], [resolución], [fecha].
2. **Reproducción:** [n] intentos; reproducible [Siempre/A veces].
3. **Registro:** [BUG-XX]; evidencia `[archivo.png]`.
4. **Clasificación:** severidad [ ]; prioridad [ ].
5. **Open →** 6. **In Progress** [fecha] → 7. **Code Review** [fecha] → 8. **Testing** [fecha] → 9. **Re-test** [Pass/Fail] → 10. **Closed / Reopened**.

---

## 7. Métricas y Cobertura

| Métrica | Valor | Fórmula | Meta | Conclusión |
|---|---:|---|---|---|
| % ejecución TC | [ ] | Ejecutados / Planeados × 100 | 100% o justificar | [ ] |
| Tasa de defectos | [ ] | Defectos / Ejecutados × 100 (definir) | Real | [ ] |
| Distribución severidad | [ ] | % por Crítico/Mayor/Menor/Trivial | 0 críticos abiertos | [ ] |
| Desviación de tiempo | [ ] | (Real − Planeado) / Planeado × 100 | Reportar causa | [ ] |
| Cobertura funcional | [ ] | US con TC / US totales × 100 | ≥ 90% | [ ] |
| Pass / Fail / Blocked / Not Run | [ ] | Conteo | Real | [ ] |
| Bugs abiertos críticos/mayores | [ ] | Conteo | 0 o documentar | [ ] |

**Conclusiones:** [Nivel de confianza; riesgos; recomendación de release.]

**Propuestas de mejora:** [Checklist reusable por breakpoint; automatizar smoke; mejorar mensajes de error; sincronizar Sheets↔Zephyr↔Jira; limpieza de datos `qa.*`; repetir Lighthouse; retrospectiva.]

---

## 8. Jira & Zephyr

- **Figura:** Backlog inicial (`Jira_Backlog_Inicial.png`) — 4+ Stories.
- **Figura:** Sprint activo (`Jira_Sprint_Activo_4Stories.png`) — Sprint de 1 semana.
- **Figura:** Test Cycle Zephyr (`Zephyr_TestCycle_Evidencias.png`) — pasos, resultados y evidencias adjuntas.
- **Figura:** Diagrama de Flujo Acumulado (`Jira_Diagrama_Flujo_Acumulado.png`).
- **Figura:** Sprint Report (`Jira_Sprint_Report.png`) — luego de **Complete Sprint**.

**Enlaces:** Jira [ ]; Zephyr [ ]; Sheets [ ]; Drive [ ]; GitHub [ ].

### Checklist de capturas
- [ ] Backlog inicial
- [ ] Sprint activo (4 Stories, 1 semana)
- [ ] Test Cycle Zephyr con pasos y evidencias
- [ ] Vínculo TC ↔ User Story
- [ ] Bugs vinculados (si existen)
- [ ] Complete Sprint
- [ ] Diagrama de Flujo Acumulado
- [ ] Sprint Report
- [ ] Captions veraces; sin datos sensibles
