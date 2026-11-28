// libreria/libros.js
const { api } = require('../api');
const { separador, mostrarRespuesta } = require('../utils/consola');

async function obtenerMasVendidos() {
    separador('GET /api/v1/libreria/libros/mas-vendidos');
    try {
        const { data } = await api.get('/api/v1/libreria/libros/mas-vendidos');
        console.log(`Total de libros devueltos: ${data.length}`);
        mostrarRespuesta(data);
    } catch (error) {
        console.error('Error al obtener los más vendidos:', error.message);
    }
}

async function obtenerMasVendidosConLimite() {
    separador('GET /api/v1/libreria/libros/mas-vendidos?limite=3');
    try {
        const { data } = await api.get('/api/v1/libreria/libros/mas-vendidos', {
            params: { limite: 3 },
        });
        console.log(`Total de libros devueltos con limite=3: ${data.length}`);
        mostrarRespuesta(data);
    } catch (error) {
        console.error('Error al obtener los más vendidos con límite:', error.message);
    }
}

async function obtenerLibrosConFiltros() {
    separador('GET /api/v1/libreria/libros?anio=2024&editorial=Anaya');
    try {
        const { data } = await api.get('/api/v1/libreria/libros', {
            params: { anio: 2024, editorial: 'Anaya' },
        });
        console.log('Libros filtrados por año de publicación y editorial:');
        mostrarRespuesta(data);
    } catch (error) {
        console.error('Error al obtener libros con filtros:', error.message);
    }
}

async function obtenerDetalleLibro(id = 1) {
    separador(`GET /api/v1/libreria/libros/${id}`);
    try {
        const { data } = await api.get(`/api/v1/libreria/libros/${id}`);
        mostrarRespuesta(data);
    } catch (error) {
        console.error(`Error al obtener el detalle del libro ${id}:`, error.message);
    }
}

module.exports = {
    obtenerMasVendidos,
    obtenerMasVendidosConLimite,
    obtenerLibrosConFiltros,
    obtenerDetalleLibro,
};