// coworking/reservas.js

const { api } = require('../api');
const { separador, mostrarRespuesta } = require('../utils/consola');

// Reservar un espacio de co-working
async function crearReserva(espacioId) {
    separador('POST /reservas (Reservar un espacio)');

    const reserva = {
        espacioId: espacioId,
        usuario: 'María López',
        horaInicio: '12:00',
        horaFin: '14:00'
    };

    try {
        const response = await api.post('/reservas', reserva, {
    params: {
        apidogApiId: 47898947
    }
});

        console.log('Código HTTP:', response.status);
        mostrarRespuesta(response.data);

    } catch (error) {
        console.log('Código HTTP:', error.response?.status);
        mostrarRespuesta(error.response?.data ?? error.message);
    }
}
// Liberar un espacio de co-working
async function liberarEspacio(id) {
    separador(`DELETE /reservas/${id} (Liberar un espacio)`);

    try {
        const response = await api.delete(`/reservas/${id}`, {
    params: {
        apidogApiId: 47898948
    }
});

        console.log('Código HTTP:', response.status);
        mostrarRespuesta(response.data);

    } catch (error) {
        console.log('Código HTTP:', error.response?.status);
        mostrarRespuesta(error.response?.data ?? error.message);
    }
}
module.exports = { crearReserva, liberarEspacio };