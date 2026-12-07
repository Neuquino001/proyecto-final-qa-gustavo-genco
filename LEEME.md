# Proyecto Final QA — Paquete de entrega

Estructura de trabajo para el entregable final: **informe ejecutivo (15–18 páginas, PDF/Google Docs)** + **Google Sheets público** con matrices de trabajo y ejecuciones + evidencias en **Jira/Zephyr**.

> Todos los resultados son plantillas a completar con datos **reales** de la ejecución. No se incluyen resultados inventados.

## Contenido

| Ruta | Descripción |
|---|---|
| `documentos/informe-final.md` | Plantilla completa del informe (carátula, índice y secciones 1 a 8). Al terminarlo se exporta a PDF / Google Docs. |
| `datos/historias_de_usuario.csv` | Pestaña **User Stories y Criterios** (Épicas, Features, US, criterios, prioridad, Jira ID). |
| `datos/casos_de_prueba.csv` | Pestaña **Casos de Prueba (TC)** con 12 casos propuestos (positivos y negativos). |
| `datos/ejecucion.csv` | Pestaña **Ejecución y Responsividad** (tabla funcional: Pass/Fail/Blocked/Not Run). |
| `datos/responsividad.csv` | Matriz de responsividad Escritorio / Tableta / Celular. |
| `datos/defectos.csv` | Pestaña **Reporte de Bugs** (campos de Jira + re-test). |
| `datos/metricas.csv` | Pestaña **Tablero de Métricas** con fórmulas automáticas. |
| `automatizacion/automatizacion_google_sheets.gs` | Script que crea las 5 pestañas con encabezados, validaciones, formato condicional y fórmulas en el Google Sheets. |
| `reportes/capturas/` | Evidencias de pantalla organizadas por sección del informe. |
| `reportes/rendimiento/` | Reportes Lighthouse y mediciones de rendimiento. |
| `reportes/registros/` | Logs de ejecución. |

## Cómo usar

### 1. Google Sheets
1. Crear un spreadsheet nuevo → **Extensiones → Apps Script**.
2. Pegar el contenido de `automatizacion/automatizacion_google_sheets.gs`.
3. Ejecutar `crearEstructuraEntregableQA()` (autorizar permisos la primera vez).
4. Importar cada CSV en su pestaña (`Archivo → Importar`) o cargar los datos a mano.

### 2. Informe
1. Copiar `documentos/informe-final.md` a Google Docs (`Archivo → Abrir → Subir` o pegar el contenido).
2. Completar cada `[...]` con datos reales.
3. Insertar capturas de Jira/Zephyr/ejecución desde `reportes/capturas/`.
4. Exportar a PDF (`Archivo → Descargar → PDF`).

### 3. Evidencias
Nomenclatura: `[dispositivo]_[sección]_[detalle]_[resultado].png`
Ej.: `escritorio_registro.png`, `escritorio_carga_cv.png`, `movil_clientes_swipe.png`, `fallo_contacto_validacion.png`.

## Datos de prueba
- Usuarios `qa.userN+<fecha>@example.test` (nunca datos reales).
- CVs: válido PDF/DOCX < 5 MB, mayor a 5 MB, formato inválido (`.exe`/`.jpg`).

## Nota
Esta carpeta es un entregable separado del repo de la pre-entrega y tiene su propio repositorio
(`https://github.com/Neuquino001/proyecto-final-qa-gustavo-genco`).
