/**
 * Sistema de Monitoreo de Transformadores de Potencia
 *
 * Este sistema genera y monitorea temperaturas de transformadores
 * en múltiples puntos de medición.
 */

/**
 * Genera un número entero aleatorio entre un rango especificado (inclusivo)
 * @param {number} min - Valor mínimo del rango
 * @param {number} max - Valor máximo del rango
 * @returns {number} Número entero aleatorio entre min y max
 */
function generarEnteroAleatorio(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Genera una matriz de temperaturas para múltiples transformadores
 * @param {number} cantidadTransformadores - Número de transformadores a monitorear
 * @param {number} puntosMedicion - Número de puntos de medición por transformador
 * @param {number} tempMin - Temperatura mínima posible
 * @param {number} tempMax - Temperatura máxima posible
 * @returns {Array<Array<number>>} Matriz de temperaturas
 */
function generarMatrizTemperaturas(cantidadTransformadores, puntosMedicion, tempMin, tempMax) {
  const matriz = [];

  for (let i = 0; i < cantidadTransformadores; i++) {
    matriz[i] = [];
    for (let j = 0; j < puntosMedicion; j++) {
      matriz[i][j] = generarEnteroAleatorio(tempMin, tempMax);
    }
  }

  return matriz;
}

/**
 * Genera un vector de temperaturas máximas permitidas por transformador
 * @param {number} cantidadTransformadores - Número de transformadores
 * @param {number} tempMaxMin - Temperatura máxima mínima permitida
 * @param {number} tempMaxMax - Temperatura máxima máxima permitida
 * @returns {Array<number>} Vector de temperaturas máximas
 */
function generarVectorTemperaturasMaximas(cantidadTransformadores, tempMaxMin, tempMaxMax) {
  const vector = [];

  for (let i = 0; i < cantidadTransformadores; i++) {
    vector[i] = generarEnteroAleatorio(tempMaxMin, tempMaxMax);
  }

  return vector;
}

/**
 * Convierte una matriz a un formato adecuado para console.table
 * @param {Array<Array<number>>} matriz - Matriz de temperaturas
 * @param {string} nombreFilas - Prefijo para los nombres de las filas
 * @param {string} nombreColumnas - Prefijo para los nombres de las columnas
 * @returns {Object} Objeto formateado para console.table
 */
function formatearMatrizParaTabla(matriz, nombreFilas, nombreColumnas) {
  const tabla = {};

  for (let i = 0; i < matriz.length; i++) {
    const nombreFila = nombreFilas + (i + 1);
    tabla[nombreFila] = {};

    for (let j = 0; j < matriz[i].length; j++) {
      const nombreColumna = nombreColumnas + (j + 1);
      tabla[nombreFila][nombreColumna] = matriz[i][j] + '°C';
    }
  }

  return tabla;
}

/**
 * Convierte un vector a un formato adecuado para console.table
 * @param {Array<number>} vector - Vector de temperaturas
 * @param {string} nombreElementos - Prefijo para los nombres de los elementos
 * @returns {Object} Objeto formateado para console.table
 */
function formatearVectorParaTabla(vector, nombreElementos) {
  const tabla = {};

  for (let i = 0; i < vector.length; i++) {
    const nombreElemento = nombreElementos + (i + 1);
    tabla[nombreElemento] = {
      'Temperatura Máxima': vector[i] + '°C'
    };
  }

  return tabla;
}

/**
 * Genera una matriz de estado térmico comparando temperaturas contra límites
 * Estado: 2 = Seguro (< 85% del límite)
 *         1 = Precaución (>= 85% y < 100% del límite)
 *         0 = Crítico (>= límite)
 * @param {Array<Array<number>>} matrizTemperaturas - Matriz de temperaturas actuales
 * @param {Array<number>} vectorLimites - Vector de temperaturas máximas permitidas
 * @returns {Array<Array<number>>} Matriz de estados térmicos
 */
function generarMatrizEstadoTermico(matrizTemperaturas, vectorLimites) {
  const matrizEstado = [];

  for (let i = 0; i < matrizTemperaturas.length; i++) {
    matrizEstado[i] = [];
    const limiteTransformador = vectorLimites[i];
    const umbralPrecaucion = limiteTransformador * 0.85;

    for (let j = 0; j < matrizTemperaturas[i].length; j++) {
      const temperatura = matrizTemperaturas[i][j];

      if (temperatura >= limiteTransformador) {
        matrizEstado[i][j] = 0; // Crítico
      } else if (temperatura >= umbralPrecaucion) {
        matrizEstado[i][j] = 1; // Precaución
      } else {
        matrizEstado[i][j] = 2; // Seguro
      }
    }
  }

  return matrizEstado;
}

/**
 * Calcula el promedio de temperatura para cada transformador
 * @param {Array<Array<number>>} matrizTemperaturas - Matriz de temperaturas
 * @returns {Array<number>} Vector de promedios de temperatura
 */
function calcularPromediosTemperatura(matrizTemperaturas) {
  const promedios = [];

  for (let i = 0; i < matrizTemperaturas.length; i++) {
    let suma = 0;
    const cantidadPuntos = matrizTemperaturas[i].length;

    for (let j = 0; j < cantidadPuntos; j++) {
      suma = suma + matrizTemperaturas[i][j];
    }

    promedios[i] = suma / cantidadPuntos;
  }

  return promedios;
}

/**
 * Encuentra el índice del transformador con la mayor temperatura promedio
 * @param {Array<number>} vectorPromedios - Vector de promedios de temperatura
 * @returns {number} Índice del transformador con mayor promedio
 */
function encontrarTransformadorMayorPromedio(vectorPromedios) {
  let indiceMayor = 0;
  let valorMayor = vectorPromedios[0];

  for (let i = 1; i < vectorPromedios.length; i++) {
    if (vectorPromedios[i] > valorMayor) {
      valorMayor = vectorPromedios[i];
      indiceMayor = i;
    }
  }

  return indiceMayor;
}

/**
 * Encuentra el índice del transformador con la menor temperatura promedio
 * @param {Array<number>} vectorPromedios - Vector de promedios de temperatura
 * @returns {number} Índice del transformador con menor promedio
 */
function encontrarTransformadorMenorPromedio(vectorPromedios) {
  let indiceMenor = 0;
  let valorMenor = vectorPromedios[0];

  for (let i = 1; i < vectorPromedios.length; i++) {
    if (vectorPromedios[i] < valorMenor) {
      valorMenor = vectorPromedios[i];
      indiceMenor = i;
    }
  }

  return indiceMenor;
}

/**
 * Encuentra el punto de temperatura máxima absoluta en toda la matriz
 * @param {Array<Array<number>>} matrizTemperaturas - Matriz de temperaturas
 * @returns {Array<number>} Vector con [transformador, punto, temperatura]
 */
function encontrarTemperaturaMaximaAbsoluta(matrizTemperaturas) {
  const resultado = [];
  resultado[0] = 0; // transformador
  resultado[1] = 0; // punto
  resultado[2] = matrizTemperaturas[0][0]; // temperatura

  for (let i = 0; i < matrizTemperaturas.length; i++) {
    for (let j = 0; j < matrizTemperaturas[i].length; j++) {
      if (matrizTemperaturas[i][j] > resultado[2]) {
        resultado[2] = matrizTemperaturas[i][j];
        resultado[0] = i;
        resultado[1] = j;
      }
    }
  }

  return resultado;
}

/**
 * Genera un reporte de mantenimiento con transformadores que tienen puntos críticos
 * @param {Array<Array<number>>} matrizEstadoTermico - Matriz de estados térmicos
 * @param {Array<Array<number>>} matrizTemperaturas - Matriz de temperaturas
 * @param {Array<number>} vectorLimites - Vector de límites de temperatura
 * @returns {Array<Array>} Matriz donde cada fila es [transformador, limite, punto, temperatura]
 */
function generarReporteMantenimiento(matrizEstadoTermico, matrizTemperaturas, vectorLimites) {
  const reporte = [];
  let contadorReporte = 0;

  for (let i = 0; i < matrizEstadoTermico.length; i++) {
    let tienePuntosCriticos = false;

    // Verificar si tiene puntos críticos (estado 0)
    for (let j = 0; j < matrizEstadoTermico[i].length; j++) {
      if (matrizEstadoTermico[i][j] === 0) {
        tienePuntosCriticos = true;
        // Agregar cada punto crítico como una fila en el reporte
        reporte[contadorReporte] = [];
        reporte[contadorReporte][0] = i; // transformador
        reporte[contadorReporte][1] = vectorLimites[i]; // límite
        reporte[contadorReporte][2] = j; // punto
        reporte[contadorReporte][3] = matrizTemperaturas[i][j]; // temperatura
        contadorReporte = contadorReporte + 1;
      }
    }
  }

  return reporte;
}

/**
 * Formatea la matriz de estado térmico para console.table con símbolos visuales
 * @param {Array<Array<number>>} matrizEstado - Matriz de estados térmicos
 * @param {string} nombreFilas - Prefijo para los nombres de las filas
 * @param {string} nombreColumnas - Prefijo para los nombres de las columnas
 * @returns {Object} Objeto formateado para console.table
 */
function formatearMatrizEstadoParaTabla(matrizEstado, nombreFilas, nombreColumnas) {
  const tabla = {};

  // Vector de símbolos indexado por estado
  const simbolos = [];
  simbolos[0] = '🔴 0 - CRÍTICO';
  simbolos[1] = '🟡 1 - PRECAUCIÓN';
  simbolos[2] = '🟢 2 - SEGURO';

  for (let i = 0; i < matrizEstado.length; i++) {
    const nombreFila = nombreFilas + (i + 1);
    tabla[nombreFila] = {};

    for (let j = 0; j < matrizEstado[i].length; j++) {
      const nombreColumna = nombreColumnas + (j + 1);
      tabla[nombreFila][nombreColumna] = simbolos[matrizEstado[i][j]];
    }
  }

  return tabla;
}

/**
 * Formatea el vector de promedios para console.table
 * @param {Array<number>} vectorPromedios - Vector de promedios
 * @param {string} nombreElementos - Prefijo para los nombres de los elementos
 * @returns {Object} Objeto formateado para console.table
 */
function formatearPromediosParaTabla(vectorPromedios, nombreElementos) {
  const tabla = {};

  for (let i = 0; i < vectorPromedios.length; i++) {
    const nombreElemento = nombreElementos + (i + 1);
    // Redondear a 2 decimales
    const promedioRedondeado = Math.round(vectorPromedios[i] * 100) / 100;
    tabla[nombreElemento] = {
      'Promedio': promedioRedondeado + '°C'
    };
  }

  return tabla;
}

/**
 * Formatea el reporte de mantenimiento para console.table
 * @param {Array<Array>} reporte - Matriz con datos de puntos críticos
 * @returns {Object} Objeto formateado para console.table
 */
function formatearReporteMantenimientoParaTabla(reporte) {
  const tabla = {};

  for (let i = 0; i < reporte.length; i++) {
    const clave = 'Alerta ' + (i + 1);
    tabla[clave] = {
      'Transformador': reporte[i][0] + 1,
      'Límite': reporte[i][1] + '°C',
      'Punto Crítico': reporte[i][2] + 1,
      'Temperatura': reporte[i][3] + '°C',
      'Exceso': (reporte[i][3] - reporte[i][1]) + '°C'
    };
  }

  return tabla;
}

/**
 * Genera un separador visual con caracteres repetidos
 * @param {number} longitud - Longitud del separador
 * @param {string} caracter - Carácter a repetir
 * @returns {string} Separador generado
 */
function generarSeparador(longitud, caracter) {
  let separador = '';
  for (let i = 0; i < longitud; i++) {
    separador = separador + caracter;
  }
  return separador;
}

/**
 * Imprime un título centrado con separadores
 * @param {string} titulo - Texto del título
 * @param {string} emoji - Emoji opcional para el título
 * @param {number} ancho - Ancho total del título
 */
function imprimirTitulo(titulo, emoji, ancho) {
  const separador = generarSeparador(ancho, '═');
  const tituloCompleto = emoji + ' ' + titulo + ' ' + emoji;
  console.log('\n' + separador);
  console.log(tituloCompleto);
  console.log(separador + '\n');
}

/**
 * Imprime una sección con título y separador
 * @param {string} titulo - Texto del título de la sección
 * @param {string} emoji - Emoji opcional para la sección
 */
function imprimirSeccion(titulo, emoji) {
  const tituloCompleto = emoji + ' ' + titulo;
  console.log('\n' + tituloCompleto);
  console.log(generarSeparador(60, '─'));
}

/**
 * Imprime la leyenda de estados térmicos
 */
function imprimirLeyendaEstados() {
  console.log('   Leyenda de Estados:');
  console.log('   🟢 2 = SEGURO      (< 85% del límite)');
  console.log('   🟡 1 = PRECAUCIÓN  (≥ 85% y < 100% del límite)');
  console.log('   🔴 0 = CRÍTICO     (≥ límite máximo)');
}

// ===== PROGRAMA PRINCIPAL =====

// Configuración del sistema
const CANTIDAD_TRANSFORMADORES = 4;
const PUNTOS_MEDICION = 3;
const TEMP_MIN = 55;
const TEMP_MAX = 120;
const TEMP_MAXIMA_MIN = 80;
const TEMP_MAXIMA_MAX = 110;

// Generar datos
const matrizTemperaturas = generarMatrizTemperaturas(
  CANTIDAD_TRANSFORMADORES,
  PUNTOS_MEDICION,
  TEMP_MIN,
  TEMP_MAX
);

const vectorTemperaturasMaximas = generarVectorTemperaturasMaximas(
  CANTIDAD_TRANSFORMADORES,
  TEMP_MAXIMA_MIN,
  TEMP_MAXIMA_MAX
);

// Análisis de datos
const matrizEstadoTermico = generarMatrizEstadoTermico(matrizTemperaturas, vectorTemperaturasMaximas);
const vectorPromedios = calcularPromediosTemperatura(matrizTemperaturas);
const indiceTransformadorMayorPromedio = encontrarTransformadorMayorPromedio(vectorPromedios);
const indiceTransformadorMenorPromedio = encontrarTransformadorMenorPromedio(vectorPromedios);
const temperaturaMaximaInfo = encontrarTemperaturaMaximaAbsoluta(matrizTemperaturas);
const reporteMantenimiento = generarReporteMantenimiento(matrizEstadoTermico, matrizTemperaturas, vectorTemperaturasMaximas);

// ═══════════════════════════════════════════════════════════════════════
// MOSTRAR RESULTADOS
// ═══════════════════════════════════════════════════════════════════════

imprimirTitulo('SISTEMA DE MONITOREO DE TRANSFORMADORES DE POTENCIA', '⚡', 70);

// ────────────────────────────────────────────────────────────────────────
// SECCIÓN 1: DATOS DE MEDICIÓN
// ────────────────────────────────────────────────────────────────────────

imprimirSeccion('DATOS DE MEDICIÓN', '📊');

console.log('\n🌡️  Matriz de Temperaturas Actuales:');
console.log('   (' + CANTIDAD_TRANSFORMADORES + ' transformadores x ' + PUNTOS_MEDICION + ' puntos de medición)');
console.table(formatearMatrizParaTabla(matrizTemperaturas, 'Transformador ', 'Punto '));

console.log('\n⚠️  Temperaturas Máximas Permitidas por Transformador:');
console.table(formatearVectorParaTabla(vectorTemperaturasMaximas, 'Transformador '));

// ────────────────────────────────────────────────────────────────────────
// SECCIÓN 2: ANÁLISIS DE ESTADO TÉRMICO
// ────────────────────────────────────────────────────────────────────────

imprimirSeccion('ANÁLISIS DE ESTADO TÉRMICO', '🔍');

console.log('');
imprimirLeyendaEstados();

console.log('\n   Matriz de Estado Térmico:');
console.table(formatearMatrizEstadoParaTabla(matrizEstadoTermico, 'Transformador ', 'Punto '));

console.log('\n📈 Promedios de Temperatura por Transformador:');
console.table(formatearPromediosParaTabla(vectorPromedios, 'Transformador '));

// ────────────────────────────────────────────────────────────────────────
// SECCIÓN 3: ESTADÍSTICAS Y ANÁLISIS
// ────────────────────────────────────────────────────────────────────────

imprimirSeccion('ESTADÍSTICAS Y ANÁLISIS', '📉');

console.log('\n🔥 Transformador con MAYOR temperatura promedio:');
console.log('   • Transformador: #' + (indiceTransformadorMayorPromedio + 1));
console.log('   • Promedio: ' + (Math.round(vectorPromedios[indiceTransformadorMayorPromedio] * 100) / 100) + '°C');

console.log('\n❄️  Transformador con MENOR temperatura promedio:');
console.log('   • Transformador: #' + (indiceTransformadorMenorPromedio + 1));
console.log('   • Promedio: ' + (Math.round(vectorPromedios[indiceTransformadorMenorPromedio] * 100) / 100) + '°C');

console.log('\n🌡️  Punto de TEMPERATURA MÁXIMA ABSOLUTA:');
console.log('   • Transformador: #' + (temperaturaMaximaInfo[0] + 1));
console.log('   • Punto de medición: #' + (temperaturaMaximaInfo[1] + 1));
console.log('   • Temperatura: ' + temperaturaMaximaInfo[2] + '°C');

// ────────────────────────────────────────────────────────────────────────
// SECCIÓN 4: REPORTE DE MANTENIMIENTO
// ────────────────────────────────────────────────────────────────────────

imprimirSeccion('REPORTE DE MANTENIMIENTO', '🔧');

console.log('');

if (reporteMantenimiento.length > 0) {
  console.log('🚨 ALERTA: Se detectaron ' + reporteMantenimiento.length + ' punto(s) crítico(s)');
  console.log('   Los siguientes puntos requieren ATENCIÓN INMEDIATA:\n');
  console.table(formatearReporteMantenimientoParaTabla(reporteMantenimiento));
  console.log('\n   ⚠️  NOTA: Los puntos marcados como CRÍTICOS (🔴 0) han superado');
  console.log('   el límite máximo permitido y requieren revisión urgente.');
} else {
  console.log('✅ ESTADO: Todos los transformadores operan dentro de rangos seguros');
  console.log('   No se requiere mantenimiento urgente en este momento.');
}

// ────────────────────────────────────────────────────────────────────────
// SECCIÓN 5: DATOS CRUDOS PARA VERIFICACIÓN
// ────────────────────────────────────────────────────────────────────────

imprimirSeccion('DATOS CRUDOS PARA VERIFICACIÓN', '🔢');

console.log('\nMatriz de Temperaturas (valores numéricos):');
console.table(matrizTemperaturas);

console.log('\nVector de Temperaturas Máximas (valores numéricos):');
console.table(vectorTemperaturasMaximas);

console.log('\nMatriz de Estado Térmico (valores numéricos):');
console.log('Código: 2=Seguro, 1=Precaución, 0=Crítico');
console.table(matrizEstadoTermico);

console.log('\nVector de Promedios (valores numéricos):');
console.table(vectorPromedios);

// ────────────────────────────────────────────────────────────────────────

console.log('\n' + generarSeparador(70, '═'));
console.log('🏁 Fin del reporte - ' + new Date().toLocaleString());
console.log(generarSeparador(70, '═') + '\n');
