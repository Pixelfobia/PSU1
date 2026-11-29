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
const espacios = require('./coworking/espacios');
const reservas = require('./coworking/reservas');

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

    // 7. Co-working: consultar todos los espacios
    await espacios.obtenerEspacios();

    // 8. Co-working: consultar un espacio por ID
    await espacios.obtenerEspacioPorId(1);
    await espacios.obtenerEspacioPorId(2);

    // 9. Co-working: espacio inexistente. Error 404
    await espacios.obtenerEspacioPorId(9999);

    // 10. Co-working: reservar un espacio disponible
    await reservas.crearReserva(1);

    // 11. Co-working: reservar un espacio ocupado. Error 409
    await reservas.crearReserva(2);

    // 12. Co-working: liberar un espacio reservado
    await reservas.liberarEspacio(1);

    // 13. Co-working: liberar una reserva inexistente. Error 404
    await reservas.liberarEspacio(9999);

    console.log('\n Todas las peticiones han finalizado.');
}

main();