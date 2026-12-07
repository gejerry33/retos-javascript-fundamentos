// BLOQUE 1: for...of, for...in

//Reto A: Catálogo de Precios.

const catalogo = {
    laptop: 1200,
    teclado: 80
}

function formatearProductos(catalogo) {
    const arreglo = []

    for (const producto in catalogo) {
        arreglo.push(`Producto: ${producto} - Precio: $${catalogo[producto]}`)
    }

    return arreglo
}

console.log(formatearProductos(catalogo))

// Reto B: Buscador de Invitados

const listaInvitados = ["Gerardo", "Gemini"]

const nombreBuscado = "Gemini"

function estaInvitado(listaInvitados, nombreBuscado) {
    for (const invitado of listaInvitados) {
        if (invitado === nombreBuscado) {
            return true
        }
    }

    return false
}

console.log(estaInvitado(listaInvitados, nombreBuscado))

// Reto C: Reporte de calificaciones

const boleta = {
    matematicas: 9,
    historia: 8
}

function reporteNotas(boleta) {
    const contenedor = []

    for (const inspector in boleta) {
        contenedor.push(`Materia: ${inspector} | Nota: ${boleta[inspector]}`)
    }

    return contenedor
}

console.log(reporteNotas(boleta))

// Reto D: Verificador de Inventario 

const productosDisponibles = ["RTX 5090", "RTX 5070", "RTX 5050" ]

const articuloBuscado = "RTX 5090 AI"

function hayStock(productosDisponibles, articuloBuscado) {
    for (const producto of productosDisponibles) {
        if (producto === articuloBuscado) {
            return true
        }
    }

    return false
}

console.log(hayStock(productosDisponibles, articuloBuscado))

// BLOQUE 2: while, do...while

// Reto A: Descarga de Batería

const bateriaInicial = 90

const consumoPorHora = 30

function simularDescarga(bateriaInicial, consumoPorHora) {

    let horasCompletasDeBateria = 0

    while (bateriaInicial >= consumoPorHora) {
        bateriaInicial -= consumoPorHora
        horasCompletasDeBateria++
    }

    return horasCompletasDeBateria
}

console.log(simularDescarga(bateriaInicial, consumoPorHora))

// Reto B: Intentos de Conexión 

const maxIntentos = 3

function intentarConexion(maxIntentos) {

    let intentos = 0

    do {
        intentos++
    } while (intentos < maxIntentos)

    return intentos
}

console.log(intentarConexion(maxIntentos))

// Reto C: Ahorro Mensual 

const metaAhorro = 10000

const ahorroMensual = 1000

function mesesParaMeta(metaAhorro, ahorroMensual) {
    let saldoAcumulado = 0
    let mesesAhorrando = 0 

    while (saldoAcumulado < metaAhorro) {
        saldoAcumulado = ahorroMensual + saldoAcumulado
        mesesAhorrando++
    }

    return mesesAhorrando
}

console.log(mesesParaMeta(metaAhorro, ahorroMensual))

// Reto D: Lectura de Páginas

const paginasTotales = 100

const paginasPorDia = 10

function leerPaginas(paginasTotales, paginasPorDia) {
    let paginasLeidas = 0
    let contadorDias = 0

    do {
        paginasLeidas += paginasPorDia
        contadorDias++
    } while (paginasLeidas < paginasTotales)
    
    return contadorDias
}

console.log(leerPaginas(paginasTotales, paginasPorDia))

// BLOQUE 3: Integrador Final

// Reto A: Resumen del carrito

const productos = [
    {
        nombre: "Monitor",
        precio: 300,

    },
    {
        nombre: "mouse",
        precio: 25 
    }
]

function generarTickets(productos) {
    const arregloAcumulador = []

    for (const producto of productos) {
        for (const product in producto) {
            arregloAcumulador.push(`${product} ${productos[product]}`)
        }
    }

    return arregloAcumulador
}

console.log(generarTickets(productos))