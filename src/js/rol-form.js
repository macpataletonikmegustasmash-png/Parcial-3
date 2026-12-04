import { obtenerRol, crearRol, actualizarRol } from './datos.js'
import { leerId, prepararFormulario } from './helpers.js'

if (leerId()) {
    document.querySelector('#titulo-formulario').textContent = 'Editar rol'
}

await prepararFormulario({
    obtener: obtenerRol,
    crear: crearRol,
    actualizar: actualizarRol,
    destino: 'roles.html',
})