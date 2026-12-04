import { api } from './api.js'

// Los ids que van en la URL siempre se convierten a número entero.
// Así, aunque un dato llegara alterado (por ejemplo "1/../usuarios"), no puede cambiar la ruta de la petición.
function idSeguro(id) {
    const numero = Number.parseInt(id, 10)
    if (!Number.isInteger(numero) || numero < 1) {
        throw new Error('El id no es válido')
    }
    return numero
}

export async function obtenerRoles() {
    return api.get('/api/roles')
}

export async function obtenerRol(id) {
    return api.get(`/api/roles/${idSeguro(id)}`)
}

export async function crearRol(datos) {
    return api.post('/api/roles', datos)
}

export async function actualizarRol(id, datos) {
    return api.put(`/api/roles/${idSeguro(id)}`, datos)
}

export async function obtenerUsuarios() {
    return api.get('/api/usuarios')
}

export async function obtenerUsuario(id) {
    return api.get(`/api/usuarios/${idSeguro(id)}`)
}

export async function crearUsuario(datos) {
    return api.post('/api/usuarios', datos)
}

export async function actualizarUsuario(id, datos) {
    return api.put(`/api/usuarios/${idSeguro(id)}`, datos)
}

export async function obtenerCategorias() {
    return api.get('/api/categorias')
}

export async function obtenerCategoria(id) {
    return api.get(`/api/categorias/${idSeguro(id)}`)
}

export async function crearCategoria(datos) {
    return api.post('/api/categorias', datos)
}

export async function actualizarCategoria(id, datos) {
    return api.put(`/api/categorias/${idSeguro(id)}`, datos)
}

export async function obtenerTecnicos() {
    return api.get('/api/tecnicos')
}

export async function obtenerTecnico(id) {
    return api.get(`/api/tecnicos/${idSeguro(id)}`)
}

export async function crearTecnico(datos) {
    return api.post('/api/tecnicos', datos)
}

export async function actualizarTecnico(id, datos) {
    return api.put(`/api/tecnicos/${idSeguro(id)}`, datos)
}

export async function obtenerDonadores() {
    return api.get('/api/donadores')
}

export async function obtenerDonador(id) {
    return api.get(`/api/donadores/${idSeguro(id)}`)
}

export async function crearDonador(datos) {
    return api.post('/api/donadores', datos)
}

export async function actualizarDonador(id, datos) {
    return api.put(`/api/donadores/${idSeguro(id)}`, datos)
}

export async function obtenerDonaciones() {
    return api.get('/api/donaciones')
}

export async function obtenerDonacion(id) {
    return api.get(`/api/donaciones/${idSeguro(id)}`)
}

export async function obtenerEquiposDeDonacion(idDonacion) {
    return api.get(`/api/donaciones/${idSeguro(idDonacion)}/equipos`)
}

export async function crearDonacion(datos) {
    return api.post('/api/donaciones', datos)
}

export async function actualizarDonacion(id, datos) {
    return api.put(`/api/donaciones/${idSeguro(id)}`, datos)
}

export async function obtenerEquipos() {
    return api.get('/api/equipos')
}

export async function obtenerEquipo(id) {
    return api.get(`/api/equipos/${idSeguro(id)}`)
}

export async function obtenerHistorialesDeEquipo(idEquipo) {
    return api.get(`/api/equipos/${idSeguro(idEquipo)}/historial`)
}

export async function crearEquipo(datos) {
    return api.post('/api/equipos', datos)
}

export async function actualizarEquipo(id, datos) {
    return api.put(`/api/equipos/${idSeguro(id)}`, datos)
}

export async function obtenerHistoriales() {
    return api.get('/api/historiales')
}

export async function obtenerHistorial(id) {
    return api.get(`/api/historiales/${idSeguro(id)}`)
}

export async function obtenerBeneficiarios() {
    return api.get('/api/beneficiarios')
}

export async function obtenerBeneficiario(id) {
    return api.get(`/api/beneficiarios/${idSeguro(id)}`)
}

export async function crearBeneficiario(datos) {
    return api.post('/api/beneficiarios', datos)
}

export async function actualizarBeneficiario(id, datos) {
    return api.put(`/api/beneficiarios/${idSeguro(id)}`, datos)
}

export async function obtenerComponentes() {
    return api.get('/api/componentes')
}

export async function obtenerComponente(id) {
    return api.get(`/api/componentes/${idSeguro(id)}`)
}

export async function crearComponente(datos) {
    return api.post('/api/componentes', datos)
}

export async function actualizarComponente(id, datos) {
    return api.put(`/api/componentes/${idSeguro(id)}`, datos)
}

export async function obtenerSolicitudes() {
    return api.get('/api/solicitudes')
}

export async function obtenerSolicitud(id) {
    return api.get(`/api/solicitudes/${idSeguro(id)}`)
}

export async function crearSolicitud(datos) {
    return api.post('/api/solicitudes', datos)
}

export async function actualizarSolicitud(id, datos) {
    return api.put(`/api/solicitudes/${idSeguro(id)}`, datos)
}

export async function obtenerAsignaciones() {
    return api.get('/api/asignaciones')
}

export async function obtenerAsignacion(id) {
    return api.get(`/api/asignaciones/${idSeguro(id)}`)
}

export async function crearAsignacion(datos) {
    return api.post('/api/asignaciones', datos)
}

export async function actualizarAsignacion(id, datos) {
    return api.put(`/api/asignaciones/${idSeguro(id)}`, datos)
}

export async function obtenerEvaluaciones() {
    return api.get('/api/evaluaciones')
}

export async function obtenerEvaluacion(id) {
    return api.get(`/api/evaluaciones/${idSeguro(id)}`)
}

export async function crearEvaluacion(datos) {
    return api.post('/api/evaluaciones', datos)
}

export async function actualizarEvaluacion(id, datos) {
    return api.put(`/api/evaluaciones/${idSeguro(id)}`, datos)
}

export async function obtenerDiagnosticos() {
    return api.get('/api/diagnosticos')
}

export async function obtenerDiagnostico(id) {
    return api.get(`/api/diagnosticos/${idSeguro(id)}`)
}

export async function obtenerReparacionesDeDiagnostico(idDiagnostico) {
    return api.get(`/api/diagnosticos/${idSeguro(idDiagnostico)}/reparaciones`)
}

export async function crearDiagnostico(datos) {
    return api.post('/api/diagnosticos', datos)
}

export async function actualizarDiagnostico(id, datos) {
    return api.put(`/api/diagnosticos/${idSeguro(id)}`, datos)
}

export async function obtenerReparaciones() {
    return api.get('/api/reparaciones')
}

export async function obtenerReparacion(id) {
    return api.get(`/api/reparaciones/${idSeguro(id)}`)
}

export async function obtenerDetallesDeReparacion(idReparacion) {
    return api.get(`/api/reparaciones/${idSeguro(idReparacion)}/componentes`)
}

export async function crearReparacion(datos) {
    return api.post('/api/reparaciones', datos)
}

export async function actualizarReparacion(id, datos) {
    return api.put(`/api/reparaciones/${idSeguro(id)}`, datos)
}
