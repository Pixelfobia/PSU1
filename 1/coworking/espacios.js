// coworking/espacios.js

const { api } = require('../api');
const { separador, mostrarRespuesta } = require('../utils/consola');

// 1. Consultar todos los espacios
async function obtenerEspacios() {

    separador('GET /espacios (Consultar todos los espacios)');

    try {
        const response = await api.get(
            'https://mock.apidog.com/m1/1422119-1435716-1539251/espacios'
        );

        console.log('Código HTTP:', response.status);
        mostrarRespuesta(response.data);

    } catch (error) {
        console.log('Error:', error.message);
        console.log('Código HTTP:', error.response?.status);
    }
}
// Consultar un espacio por su ID
async function obtenerEspacioPorId(id) {
    separador(`GET /espacios/${id} (Consultar un espacio por ID)`);

    try {
        const response = await api.get(
            `https://mock.apidog.com/m1/1422119-1435716-1539251/espacios/${id}`
        );

        console.log('Código HTTP:', response.status);
        mostrarRespuesta(response.data);

    } catch (error) {
    console.log('Código HTTP:', error.response?.status);
    mostrarRespuesta(error.response?.data ?? error.message);
    }
}
// Exportar funciones
module.exports = { obtenerEspacios, obtenerEspacioPorId };