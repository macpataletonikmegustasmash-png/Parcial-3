import { obtenerUsuario, obtenerRoles, crearUsuario, actualizarUsuario } from './datos.js'
import { leerId, llenarSelect, prepararFormulario } from './helpers.js'

// Estos roles tienen su propia tabla (Donadores, Tecnicos, Beneficiarios) con sus propios datos,
// así que se registran desde su módulo. Desde Usuarios solo se eligen los demás roles.
const ROLES_CON_MODULO = ['donador', 'tecnico', 'beneficiario']

function tieneModulo(rol) {
    return ROLES_CON_MODULO.includes(rol.nombreRol.toLowerCase())
}

const id = leerId()
const editando = id !== null
const roles = await obtenerRoles()
const usuario = editando ? await obtenerUsuario(id) : null
const rolActual = usuario ? roles.find((rol) => rol.id === usuario.ID_rol) : null

// Primero se llena el select, para que en modo editar ya exista la opción a marcar.
if (rolActual && tieneModulo(rolActual)) {
    // Un usuario que ya es donador, técnico o beneficiario conserva su rol: solo se muestra el suyo, bloqueado.
    llenarSelect('#ID_rol', [rolActual], (rol) => rol.nombreRol)
    document.querySelector('#ID_rol').disabled = true
    document.querySelector('#ayuda-rol').textContent = `Este usuario es ${rolActual.nombreRol}: su rol no se cambia desde Usuarios.`
} else {
    llenarSelect('#ID_rol', roles.filter((rol) => !tieneModulo(rol)), (rol) => rol.nombreRol)
}

const contrasena = document.querySelector('#contrasenaUsuario')

if (editando) {
    document.querySelector('#titulo-formulario').textContent = 'Editar usuario'
    // Al editar, la contraseña es opcional: si se deja vacía, se conserva la actual.
    contrasena.required = false
    document.querySelector('#ayuda-contrasena').textContent = 'Déjala vacía para conservar la contraseña actual.'
}

await prepararFormulario({
    obtener: obtenerUsuario,
    crear: crearUsuario,
    actualizar: actualizarUsuario,
    destino: 'usuarios.html',
})

// El helper llenó el campo con el hash guardado; la contraseña nunca se muestra.
contrasena.value = ''