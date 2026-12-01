/* VERSIÓN PULIDA (Gemini)
 * switch es una sentencia condicional de control de flujo en JavaScript
 * que evalúa una expresión una sola vez y busca una coincidencia exacta
 * (igualdad estricta, ===) con las etiquetas case definidas.
 *
 * Estructura conceptual:
 * const identificador = valorInicial;
 *
 * switch (identificador) {
 *   case 'valorUnico':
 *     // Código a ejecutar si identificador === 'valorUnico'
 *     break; // Detiene el flujo y sale del switch para evitar avanzar a ramas siguientes
 *   case 'grupoA':
 *   case 'grupoB':
 *     // Al no haber sentencias ni break entre case 'grupoA' y case 'grupoB',
 *     // el flujo "cae" (fallthrough) hacia el siguiente case y comparte este código.
 *     break; // Cierra este grupo y sale del switch
 *   default:
 *     // Se ejecuta únicamente si ningún case anterior coincidió con la expresión
 * }
 */

const dia = 'martes'

switch (dia) {
    case 'lunes':
        console.log('Hoy es lunes')
        break
    case 'martes':
    case 'miercoles':
    case 'jueves':
    case 'viernes':
        console.log('Día laboral')
        break
    case 'sabado':
    case 'domingo':
        console.log('Fin de semana')
        break
    default: 
        console.log('Día no valido')
}

