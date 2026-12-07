/**
 * Genera la estructura del entregable QA en la planilla activa:
 *  - 5 pestañas con encabezados
 *  - validaciones de datos (Estado, Severidad, Prioridad, Estado de bug, Reproducible)
 *  - formato condicional
 *  - matriz de responsividad
 *  - fórmulas del Tablero de Métricas
 *
 * Uso:
 *   1. Abrir el Google Sheets del proyecto.
 *   2. Extensiones > Apps Script.
 *   3. Pegar este archivo y guardar.
 *   4. Ejecutar la función crearEstructuraEntregableQA (autorizar permisos).
 *
 * NOTA: las fórmulas internas del script usan sintaxis en-US (comas).
 * Google Sheets las muestra localizadas según el idioma de la planilla.
 */
function crearEstructuraEntregableQA() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  const encabezados = {
    'User Stories y Criterios': [
      'ID', 'Épica', 'Feature', 'User Story', 'Criterios funcionales',
      'Criterios no funcionales', 'Manejo de errores', 'Prioridad', 'Jira ID',
      'Feature/Sección', 'Estado', 'Evidencia',
    ],
    'Casos de Prueba (TC)': [
      'ID', 'US vinculada', 'Título', 'Feature/Sección', 'Tipo',
      'Positivo/Negativo', 'Prioridad', 'Precondiciones', 'Datos de prueba',
      'Pasos detallados', 'Resultado esperado', 'Zephyr ID', 'CA vinculado',
    ],
    'Ejecución y Responsividad': [
      'ID TC', 'Título', 'US', 'Feature/Sección', 'Ambiente / URL',
      'Navegador', 'Dispositivo', 'Resolución', 'Fecha', 'Tester',
      'Estado', 'Resultado obtenido', 'Evidencia', 'Bug ID', 'Notas',
    ],
    'Reporte de Bugs': [
      'Bug ID', 'TC vinculado', 'US vinculada', 'Resumen', 'Feature/Sección',
      'Pasos para reproducir', 'Resultado esperado', 'Resultado obtenido',
      'Severidad', 'Prioridad', 'Estado', 'Evidencia', 'Ambiente',
      'Navegador / SO', 'Dispositivo / Resolución', 'Reproducible', 'Fecha',
      'Tester', 'Asignado', 'Re-test', 'Comentarios / causa', 'Fecha cierre',
    ],
    'Tablero de Métricas': [
      'Métrica', 'Valor', 'Fórmula / fuente', 'Meta', 'Estado', 'Comentario',
    ],
  };

  // 1. Crear hojas + encabezados
  Object.keys(encabezados).forEach(function (nombre) {
    const hoja = ss.getSheetByName(nombre) || ss.insertSheet(nombre);
    const fila = encabezados[nombre];
    hoja.getRange(1, 1, 1, fila.length).setValues([fila]);
    hoja.getRange(1, 1, 1, fila.length)
      .setFontWeight('bold')
      .setBackground('#1a73e8')
      .setFontColor('#ffffff')
      .setWrap(true);
    hoja.setFrozenRows(1);
    hoja.autoResizeColumns(1, fila.length);
  });

  // Borrar hoja por defecto si sigue vacía
  const hojaDefault = ss.getSheetByName('Hoja 1') || ss.getSheetByName('Sheet1');
  if (hojaDefault && ss.getSheets().length > 5) {
    ss.deleteSheet(hojaDefault);
  }

  // 2. Validaciones + formato condicional: Ejecución
  const ejecucion = ss.getSheetByName('Ejecución y Responsividad');
  ejecucion.getRange('K2:K50').setDataValidation(
    SpreadsheetApp.newDataValidation()
      .requireValueInList(['Pass', 'Fail', 'Blocked', 'Not Run'], true)
      .build()
  );

  ejecucion.setConditionalFormatRules([
    reglaTexto('Pass', '#34a853', ejecucion.getRange('K2:K50')),
    reglaTexto('Fail', '#ea4335', ejecucion.getRange('K2:K50')),
    reglaTexto('Blocked', '#f9ab00', ejecucion.getRange('K2:K50')),
    reglaTexto('Not Run', '#9aa0a6', ejecucion.getRange('K2:K50')),
  ]);

  // 3. Matriz de responsividad (a partir de A55)
  const matriz = [
    ['Matriz de Responsividad', '', '', '', '', '', '', '', ''],
    ['Sección / elemento', 'Desktop 1920x1080', 'Tablet 768x1024', 'Móvil 390x844',
     'Evidencia Desktop', 'Evidencia Tablet', 'Evidencia Móvil', 'Bug IDs', 'Notas'],
    ['Header / navegación', '', '', '', '', '', '', '', ''],
    ['Menú hamburguesa', '', '', '', '', '', '', '', ''],
    ['Sin scroll horizontal no deseado', '', '', '', '', '', '', '', ''],
    ['Servicios — grilla / tarjetas', '', '', '', '', '', '', '', ''],
    ['Nuestros Clientes — carrusel', '', '', '', '', '', '', '', ''],
    ['Contacto — formulario', '', '', '', '', '', '', '', ''],
    ['Regístrate — formulario', '', '', '', '', '', '', '', ''],
    ['Carga de CV — control + botón', '', '', '', '', '', '', '', ''],
    ['Áreas táctiles >= 44 px', '', '', '', '', '', '', '', ''],
    ['Imágenes alt + contraste 4.5:1', '', '', '', '', '', '', '', ''],
    ['Footer / CTAs', '', '', '', '', '', '', '', ''],
  ];
  ejecucion.getRange(55, 1, matriz.length, 9).setValues(matriz);
  ejecucion.getRange('A55:I56').setFontWeight('bold');
  ejecucion.getRange('B57:D67').setDataValidation(
    SpreadsheetApp.newDataValidation()
      .requireValueInList(['Pass', 'Fail', 'N/A'], true)
      .build()
  );

  // 4. Validaciones + formato condicional: Bugs
  const bugs = ss.getSheetByName('Reporte de Bugs');
  bugs.getRange('I2:I100').setDataValidation(
    SpreadsheetApp.newDataValidation()
      .requireValueInList(['Crítico', 'Mayor', 'Menor', 'Trivial'], true).build()
  );
  bugs.getRange('J2:J100').setDataValidation(
    SpreadsheetApp.newDataValidation()
      .requireValueInList(['P0', 'P1', 'P2', 'P3'], true).build()
  );
  bugs.getRange('K2:K100').setDataValidation(
    SpreadsheetApp.newDataValidation()
      .requireValueInList(
        ['Open', 'In Progress', 'Code Review', 'Testing', 'Closed', 'Reopened', 'Blocked', 'Deferred'],
        true
      ).build()
  );
  bugs.getRange('P2:P100').setDataValidation(
    SpreadsheetApp.newDataValidation()
      .requireValueInList(['Siempre', 'A veces', 'Una vez'], true).build()
  );

  bugs.setConditionalFormatRules([
    reglaTexto('Crítico', '#ea4335', bugs.getRange('I2:I100')),
    reglaTexto('Mayor', '#f9ab00', bugs.getRange('I2:I100')),
    reglaTexto('Menor', '#fbbc04', bugs.getRange('I2:I100')),
    reglaTexto('Trivial', '#9aa0a6', bugs.getRange('I2:I100')),
    reglaTexto('Closed', '#34a853', bugs.getRange('K2:K100')),
    reglaTexto('Open', '#ea4335', bugs.getRange('K2:K100')),
    reglaTexto('In Progress', '#4285f4', bugs.getRange('K2:K100')),
    reglaTexto('Testing', '#a142f4', bugs.getRange('K2:K100')),
  ]);

  // 5. Tablero de Métricas (filas 2 a 22)
  const metricas = ss.getSheetByName('Tablero de Métricas');
  const bloque = [
    ['Porcentaje de ejecución de TC', '=IFERROR(B18/B17,0)', 'Casos ejecutados / Casos planeados × 100', '100%', '=IF(B2>=1,"OK","Revisar")', ''],
    ['Tasa de defectos', '=IFERROR(COUNTA(\'Reporte de Bugs\'!A2:A100)/B18,0)', 'Defectos reportados / Casos ejecutados × 100', 'Real; indicar definición', '', 'Definir variante usada'],
    ['Cobertura funcional', '=IFERROR(COUNTUNIQUE(FILTER(\'Casos de Prueba (TC)\'!B2:B100,\'Casos de Prueba (TC)\'!B2:B100<>""))/COUNTA(\'User Stories y Criterios\'!A2:A100),0)', 'US con al menos un TC / US totales × 100', '>= 90%', '=IF(B4>=0.9,"OK","Revisar")', ''],
    ['Desviación de tiempo', '=IFERROR((B16-B15)/B15,0)', '(Tiempo real − planeado) / planeado × 100', '0%; explicar', '=IF(ABS(B5)>0.1,"Revisar","OK")', ''],
    ['Bugs Crítico (n)', '=COUNTIF(\'Reporte de Bugs\'!I2:I100,"Crítico")', 'Conteo por severidad', '0 abiertos', '', ''],
    ['Bugs Mayor (n)', '=COUNTIF(\'Reporte de Bugs\'!I2:I100,"Mayor")', 'Conteo por severidad', 'Real; analizar', '', ''],
    ['Bugs Menor (n)', '=COUNTIF(\'Reporte de Bugs\'!I2:I100,"Menor")', 'Conteo por severidad', 'Real; analizar', '', ''],
    ['Bugs Trivial (n)', '=COUNTIF(\'Reporte de Bugs\'!I2:I100,"Trivial")', 'Conteo por severidad', 'Real; analizar', '', ''],
    ['% Crítico', '=IFERROR(B6/COUNTA(\'Reporte de Bugs\'!A2:A100),0)', 'B6 / total bugs', 'Distribución real', '', ''],
    ['% Mayor', '=IFERROR(B7/COUNTA(\'Reporte de Bugs\'!A2:A100),0)', 'B7 / total bugs', 'Distribución real', '', ''],
    ['% Menor', '=IFERROR(B8/COUNTA(\'Reporte de Bugs\'!A2:A100),0)', 'B8 / total bugs', 'Distribución real', '', ''],
    ['% Trivial', '=IFERROR(B9/COUNTA(\'Reporte de Bugs\'!A2:A100),0)', 'B9 / total bugs', 'Distribución real', '', ''],
    ['Bugs abiertos Crítico/Mayor', '=COUNTIFS(\'Reporte de Bugs\'!I2:I100,"Crítico",\'Reporte de Bugs\'!K2:K100,"<>Closed")+COUNTIFS(\'Reporte de Bugs\'!I2:I100,"Mayor",\'Reporte de Bugs\'!K2:K100,"<>Closed")', 'Severidad + estado ≠ Closed', '0 o condición documentada', '=IF(B14=0,"OK","Revisar")', ''],
    ['Tiempo planeado (horas)', '', 'Ingresar manualmente', '', '', ''],
    ['Tiempo real (horas)', '', 'Ingresar manualmente', '', '', ''],
    ['Total casos planeados', '=COUNTA(\'Casos de Prueba (TC)\'!A2:A100)', 'Conteo de TC diseñados', '', '', ''],
    ['Total casos ejecutados', '=B19+B20+B21', 'Pass + Fail + Blocked', '= B17 si todo ejecutado', '=IF(B18=B17,"OK","Revisar")', ''],
    ['Pass', '=COUNTIFS(\'Ejecución y Responsividad\'!A2:A50,"TC-*",\'Ejecución y Responsividad\'!K2:K50,"Pass")', 'Conteo por estado', '', '', ''],
    ['Fail', '=COUNTIFS(\'Ejecución y Responsividad\'!A2:A50,"TC-*",\'Ejecución y Responsividad\'!K2:K50,"Fail")', 'Conteo por estado', 'Analizar', '', ''],
    ['Blocked', '=COUNTIFS(\'Ejecución y Responsividad\'!A2:A50,"TC-*",\'Ejecución y Responsividad\'!K2:K50,"Blocked")', 'Conteo por estado', 'Analizar', '', ''],
    ['Not Run', '=B17-B18', 'Planeados − ejecutados', '0 si completo', '=IF(B22=0,"OK","Revisar")', ''],
  ];
  metricas.getRange(1, 1, bloque.length + 1, 6).setValues([encabezados['Tablero de Métricas']].concat(bloque));
  metricas.getRange('B2:B5').setNumberFormat('0.0%');
  metricas.getRange('B10:B13').setNumberFormat('0.0%');
  metricas.setFrozenRows(1);

  SpreadsheetApp.getActive().toast('Estructura QA creada correctamente.');
}

/**
 * Arma una regla de formato condicional "texto igual a".
 * @param {string} texto Valor a comparar.
 * @param {string} fondo Color de fondo hex.
 * @param {GoogleAppsScript.Spreadsheet.Range} rango Rango donde aplicar.
 * @return {GoogleAppsScript.Spreadsheet.ConditionalFormatRule}
 */
function reglaTexto(texto, fondo, rango) {
  return SpreadsheetApp.newConditionalFormatRule()
    .whenTextEqualTo(texto)
    .setBackground(fondo)
    .setFontColor('#ffffff')
    .setRanges([rango])
    .build();
}
