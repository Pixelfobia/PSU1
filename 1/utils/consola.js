// utils/consola.js
const separador = (titulo) => {
    console.log('\n' + '='.repeat(70));
    console.log(`▶ ${titulo}`);
    console.log('='.repeat(70));
};

const mostrarRespuesta = (datos) => {
    console.log(JSON.stringify(datos, null, 2));
};

module.exports = { separador, mostrarRespuesta };