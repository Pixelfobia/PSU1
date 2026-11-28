// peticiones.js
/**
 * Actividad 1 - DWC (UNIR)
 * Punto de entrada: ejecuta todas las peticiones de la Librería de Nexus.
 * Ejecución: node peticiones.js
 */

const { URL_BASE } = require('./api');
const libros = require('./libreria/libros');
const categorias = require('./libreria/categorias');
const pedidos = require('./libreria/pedidos');

async function main() {
    console.log('🚀 Iniciando peticiones contra la API simulada de Nexus - Librería');
    console.log(`URL base: ${URL_BASE}`);

    // 1. Landing: más vendidos
    await libros.obtenerMasVendidos();
    await libros.obtenerMasVendidosConLimite();

    // 2. Menú lateral: categorías
    await categorias.obtenerCategorias();

    // 3. Listado con filtros
    await libros.obtenerLibrosConFiltros();

    // 4. Vista individual (dos IDs para demostrar el mock dinámico)
    await libros.obtenerDetalleLibro(1);
    await libros.obtenerDetalleLibro(2);

    // 5. Compra y libros adquiridos
    await pedidos.crearPedido();
    await pedidos.obtenerPedidos(42);

    console.log('\n✅ Todas las peticiones de la Librería han finalizado.');
}

main();