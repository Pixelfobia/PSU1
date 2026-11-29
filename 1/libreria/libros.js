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

async function obtenerLibrosConFiltros() {
    separador('GET /api/v1/libreria/libros?editorial=Anaya&anio=1967');
    try {
        const { data } = await api.get('/api/v1/libreria/libros', {
            params: { anio: 1967, editorial: 'Anaya' },
        });
        console.log('Libros filtrados por año de publicación y editorial:');
        mostrarRespuesta(data);
    } catch (error) {
        console.error('Error:', error.response?.status, error.response?.data || error.message);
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
    obtenerLibrosConFiltros,
    obtenerDetalleLibro,
};