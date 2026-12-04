import { obtenerTecnico, crearTecnico, actualizarTecnico } from './datos.js'
import { leerId, prepararFormulario } from './helpers.js'

if (leerId()) {
    document.querySelector('#titulo-formulario').textContent = 'Editar técnico'
}

await prepararFormulario({
    obtener: obtenerTecnico,
    crear: crearTecnico,
    actualizar: actualizarTecnico,
    destino: 'tecnicos.html',
})
