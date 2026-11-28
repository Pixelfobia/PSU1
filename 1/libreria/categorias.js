// libreria/categorias.js
const { api } = require('../api');
const { separador, mostrarRespuesta } = require('../utils/consola');

async function obtenerCategorias() {
    separador('GET /api/v1/libreria/categorias');
    try {
        const { data } = await api.get('/api/v1/libreria/categorias');
        console.log('Categorías y subcategorías de libros y revistas:');
        mostrarRespuesta(data);
    } catch (error) {
        console.error('Error al obtener las categorías:', error.message);
    }
}

module.exports = { obtenerCategorias };