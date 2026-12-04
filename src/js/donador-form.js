import { obtenerDonador, crearDonador, actualizarDonador } from './datos.js'
import { leerId, prepararFormulario } from './helpers.js'

if (leerId()) {
    document.querySelector('#titulo-formulario').textContent = 'Editar donador'
}

await prepararFormulario({
    obtener: obtenerDonador,
    crear: crearDonador,
    actualizar: actualizarDonador,
    destino: 'donadores.html',
})