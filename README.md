# Proyecto Final QA — Paquete de entrega

Estructura de trabajo para el entregable final: **informe ejecutivo (15–18 páginas, PDF/Google Docs)** + **Google Sheets público** con matrices de trabajo y ejecuciones + evidencias en **Jira/Zephyr**.

> Todos los resultados son plantillas a completar con datos **reales** de la ejecución. No se incluyen resultados inventados.

## Contenido

| Ruta | Descripción |
|---|---|
| `docs/informe-final.md` | Plantilla completa del informe (carátula, índice y secciones 1 a 8). Al terminarlo se exporta a PDF / Google Docs. |
| `data/user_stories.csv` | Pestaña **User Stories y Criterios** (Épicas, Features, US, criterios, prioridad, Jira ID). |
| `data/casos_de_prueba.csv` | Pestaña **Casos de Prueba (TC)** con 12 casos propuestos (positivos y negativos). |
| `data/ejecucion.csv` | Pestaña **Ejecución y Responsividad** (tabla funcional: Pass/Fail/Blocked/Not Run). |
| `data/responsividad.csv` | Matriz de responsividad Desktop 1920×1080 / Tablet 768×1024 / Móvil 390×844. |
| `data/bugs.csv` | Pestaña **Reporte de Bugs** (campos de Jira + re-test). |
| `data/metricas.csv` | Pestaña **Tablero de Métricas** con fórmulas automáticas. |
| `scripts/google_apps_script.gs` | Script que crea las 5 pestañas con encabezados, validaciones, formato condicional y fórmulas en el Google Sheets. |

## Cómo usar

### 1. Google Sheets
1. Crear un spreadsheet nuevo → **Extensiones → Apps Script**.
2. Pegar el contenido de `scripts/google_apps_script.gs`.
3. Ejecutar `crearEstructuraEntregableQA()` (autorizar permisos la primera vez).
4. Importar cada CSV en su pestaña (`Archivo → Importar`) o cargar los datos a mano.

### 2. Informe
1. Copiar `docs/informe-final.md` a Google Docs (`Archivo → Abrir → Subir` o pegar el contenido).
2. Completar cada `[...]` con datos reales.
3. Insertar capturas de Jira/Zephyr/ejecución.
4. Exportar a PDF (`Archivo → Descargar → PDF`).

### 3. Evidencias
Nomenclatura sugerida: `[Dispositivo]_[Sección]_[Detalle]_[Pass|Fail].png`
Ej.: `Desktop_Registro.png`, `Desktop_CargaCV_3MB.png`, `Mobile_Clientes_Swipe.png`, `Fail_Contacto_Validacion.png`.

Guardar en `reports/` o en Drive y enlazar desde el informe y Zephyr.

## Datos de prueba
- Usuarios `qa.userN+<fecha>@example.test` (nunca datos reales).
- CVs: válido PDF/DOCX < 5 MB, mayor a 5 MB, formato inválido (`.exe`/`.jpg`).

## Nota
Esta carpeta vive dentro del repo de la pre-entrega (Saucedemo). Es un entregable separado: se puede mover a su propio repositorio (`git init` dentro de `proyecto-final-qa/`) sin afectar el repo existente.
