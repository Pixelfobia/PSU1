// libreria/pedidos.js
const { api } = require('../api');
const { separador, mostrarRespuesta } = require('../utils/consola');

async function crearPedido() {
    separador('POST /api/v1/libreria/pedidos');
    const cuerpo = { libroId: 1, cantidad: 2, usuarioId: 42 };
    try {
        const { data, status } = await api.post('/api/v1/libreria/pedidos', cuerpo);
        console.log(`Código HTTP: ${status}`);
        console.log('Confirmación del pedido:');
        mostrarRespuesta(data);
    } catch (error) {
        console.error('Error al crear el pedido:', error.message);
    }
}

async function obtenerPedidos(usuarioId = 42) {
    separador(`GET /api/v1/libreria/pedidos?usuarioId=${usuarioId}`);
    try {
        const { data } = await api.get('/api/v1/libreria/pedidos', {
            params: { usuarioId },
        });
        console.log(`Pedidos (libros adquiridos) del usuario ${usuarioId}:`);
        mostrarRespuesta(data);
    } catch (error) {
        console.error('Error al consultar los pedidos:', error.message);
    }
}

module.exports = { crearPedido, obtenerPedidos };