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

// Mostrar resultados
console.log('=== SISTEMA DE MONITOREO DE TRANSFORMADORES DE POTENCIA ===\n');

console.log('Matriz de Temperaturas Actuales:');
console.log(`(${CANTIDAD_TRANSFORMADORES} transformadores x ${PUNTOS_MEDICION} puntos de medición)`);
console.table(formatearMatrizParaTabla(matrizTemperaturas, 'Transformador ', 'Punto '));

console.log('\nTemperaturas Máximas Permitidas por Transformador:');
console.table(formatearVectorParaTabla(vectorTemperaturasMaximas, 'Transformador '));

console.log('\n=== DATOS CRUDOS PARA VERIFICACIÓN ===\n');
console.log('Matriz de Temperaturas (array):');
console.table(matrizTemperaturas);
console.log('\nVector de Temperaturas Máximas (array):');
console.table(vectorTemperaturasMaximas);
