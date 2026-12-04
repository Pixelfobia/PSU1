// libreria/libros.js
const { api } = require('../api');
const { separador, mostrarRespuesta } = require('../utils/consola');

async function obtenerMasVendidos() {

    separador('GET /api/v1/libros/mas-vendidos?mes=2026-11');
    try {
        const { data, status } = await api.get('/api/v1/libros/mas-vendidos', {
            params: { mes: '2026-11' },
        });
        console.log(`Código HTTP: ${status}`);
        console.log(`Total de libros devueltos: ${data.length}`);
        if (data.length > 0) {
            console.log(`Mes considerado: ${data[0].mesConsiderado}`);
        }
        mostrarRespuesta(data);
    } catch (error) {
        console.error('Error al obtener los más vendidos:', error.message);
    }
}

async function obtenerLibrosConFiltros() {
    separador('GET /api/v1/libros?editorial=Anaya&anio=1967');
    try {
        const { data } = await api.get('/api/v1/libros', {
            params: { anio: 1967, editorial: 'Anaya' },
        });
        console.log('Libros filtrados por año de publicación y editorial:');
        mostrarRespuesta(data);
    } catch (error) {
        console.error('Error:', error.response?.status, error.response?.data || error.message);
    }
}

async function obtenerDetalleLibro(id = 1) {
    separador(`GET /api/v1/libros/${id}`);
    try {
        const { data } = await api.get(`/api/v1/libros/${id}`);
        mostrarRespuesta(data);
    } catch (error) {
        console.error(`Error al obtener el detalle del libro ${id}:`, error.message);
    }
}

async function obtenerLibroInexistente() {
    separador('GET /api/v1/libros/9999 (error 404)');
    try {
        const {data, status} = await api.get('/api/v1/libros/9999');
        console.log(`Código HTTP: ${status}`);
        mostrarRespuesta(data);
    } catch (error) {
        if (error.response) {
            console.log(`Código HTTP: ${error.response.status}`);
            console.log('Cuerpo del error:');
            mostrarRespuesta(error.response.data);
        } else {
            console.error('Error de red:', error.message);
        }
    }
}

module.exports = {
    obtenerMasVendidos,
    obtenerLibrosConFiltros,
    obtenerDetalleLibro,
    obtenerLibroInexistente,
};