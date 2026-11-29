// peticiones.js
/**
 * Actividad 1 - DWC (UNIR)
 * Ejecuta todas las peticiones de la Librería y Co-working de Nexus.
 * node peticiones.js
 */

const { URL_BASE } = require('./api');
const libros = require('./libreria/libros');
const categorias = require('./libreria/categorias');
const pedidos = require('./libreria/pedidos');

async function main() {
    console.log('Iniciando peticiones contra la API simulada de Nexus - Librería y Co-working');
    console.log(`URL base: ${URL_BASE}`);

    // 1. Landing: más vendidos
    await libros.obtenerMasVendidos();

    // 2. Menú lateral: categorías
    await categorias.obtenerCategorias();

    // 3. Listado con filtros
    await libros.obtenerLibrosConFiltros();

    // 4. Vista individual de libro
    await libros.obtenerDetalleLibro(1);

    // 5. Compra y libros adquiridos
    await pedidos.crearPedido();
    await pedidos.obtenerPedidos(42);

    // 6. Libro inexistente. Error 404
    await libros.obtenerLibroInexistente();

    console.log('\n Todas las peticiones han finalizado.');
}

main();