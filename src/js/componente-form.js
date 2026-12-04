import { obtenerComponente, crearComponente, actualizarComponente } from './datos.js'
import { leerId, prepararFormulario } from './helpers.js'

if (leerId()) {
    document.querySelector('#titulo-formulario').textContent = 'Editar componente'
}

await prepararFormulario({
    obtener: obtenerComponente,
    crear: crearComponente,
    actualizar: actualizarComponente,
    destino: 'componentes.html',
})
