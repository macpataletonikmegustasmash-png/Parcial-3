import { obtenerCategoria, crearCategoria, actualizarCategoria } from './datos.js'
import { leerId, prepararFormulario } from './helpers.js'

if (leerId()) {
    document.querySelector('#titulo-formulario').textContent = 'Editar categoría'
}

await prepararFormulario({
    obtener: obtenerCategoria,
    crear: crearCategoria,
    actualizar: actualizarCategoria,
    destino: 'categorias.html',
})