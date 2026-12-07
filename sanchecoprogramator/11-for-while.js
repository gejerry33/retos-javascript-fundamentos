/*
  Bucle for clásico:
  for (inicialización; condición de continuidad; expresión de actualización)

  La estructura del for clásico controla el flujo mediante un contador:
  1. Se inicializa una variable de control (generalmente let i = 0).
  2. Antes de cada vuelta, se evalúa la condición; mientras sea verdadera, el bloque se ejecuta.
  3. Al finalizar cada vuelta, se actualiza el contador (incremento i++ o decremento i--).
  Al recorrer un array, los corchetes [i] permiten acceder dinámicamente al elemento
  ubicado en la posición numérica que marca el índice actual.
*/

for (let i = 0; i < 5; i++) {
    console.log(i);
}

const notas = ['Nota 1', 'Nota 2', 'Nota 3'];

for (let i = 0; i < notas.length; i++) {
    console.log(`Indice ${i}: ${notas[i]}`);
}

/*
  Bucle for...of:
  for (const elemento of iterable)

  for...of es una sentencia de control de flujo diseñada para recorrer estructuras iterables
  (como arrays o strings) extrayendo directamente el VALOR de cada elemento en cada vuelta,
  sin necesidad de gestionar índices manualmente. Es ideal cuando solo interesa leer el contenido
  y aplicar lógica condicional (como un if) sobre cada elemento.
*/

const frutas = ['manzana', 'pera', 'plátano'];

for (const fruta of frutas) {
    console.log(fruta);
    if (fruta === 'manzana') {
        console.log('es una rica manzana');
    }
}

/*
  Bucle for...in:
  for (const clave in objeto)

  for...in es una sentencia de control de flujo diseñada para recorrer las propiedades
  enumerables de un objeto. En cada iteración, la variable declarada recibe el nombre
  de la CLAVE (como string), no su valor. Para leer el valor asociado a esa clave,
  se utiliza la notación de corchetes dinámicos (objeto[clave]).
*/

const persona = { nombre: "Gerardo", edad: 18 };

for (const clave in persona) {
    console.log(`${clave}: ${persona[clave]}`);
}

/*
  while: Es una sentencia de control de flujo (estructura de iteración) que ejecuta
  repetidamente un bloque de código mientras su condición se evalúe como true.
  Evalúa la condición antes de cada ejecución; si es false desde el inicio, nunca entra.

  Estructura:
  while (condición) {
    // Bloque de código a ejecutar en cada iteración
    // Actualización de la variable de control para evitar un bucle infinito
  }
*/

let contador = 0;

while (contador < 3) {
  console.log(contador);
  contador++;
}

/*
  do...while: Es una sentencia de control de flujo que garantiza la ejecución del
  bloque de código al menos una vez, ya que evalúa la condición booleana al final
  de cada iteración.

  Estructura:
  do {
    // Bloque de código a ejecutar (corre al menos una vez)
    // Actualización de la variable de control para evitar un bucle infinito
  } while (condición);
*/

let contadorDos = 0;

do {
  console.log(`Entra en: ${contadorDos}`);
  contadorDos++;
} while (contadorDos < 3);

console.log(contadorDos);

