import { api } from './api.js'

export async function obtenerRoles() {
    return api.get('/api/roles')
}

export async function obtenerRol(id) {
    return api.get(`/api/roles/${id}`)
}

export async function crearRol(datos) {
    return api.post('/api/roles', datos)
}

export async function actualizarRol(id, datos) {
    return api.put(`/api/roles/${id}`, datos)
}

export async function obtenerUsuarios() {
    return api.get('/api/usuarios')
}

export async function obtenerUsuario(id) {
    return api.get(`/api/usuarios/${id}`)
}

export async function crearUsuario(datos) {
    return api.post('/api/usuarios', datos)
}

export async function actualizarUsuario(id, datos) {
    return api.put(`/api/usuarios/${id}`, datos)
}

export async function obtenerCategorias() {
    return api.get('/api/categorias')
}

export async function obtenerCategoria(id) {
    return api.get(`/api/categorias/${id}`)
}

export async function crearCategoria(datos) {
    return api.post('/api/categorias', datos)
}

export async function actualizarCategoria(id, datos) {
    return api.put(`/api/categorias/${id}`, datos)
}

export async function obtenerTecnicos() {
    return api.get('/api/tecnicos')
}

export async function obtenerTecnico(id) {
    return api.get(`/api/tecnicos/${id}`)
}

export async function crearTecnico(datos) {
    return api.post('/api/tecnicos', datos)
}

export async function actualizarTecnico(id, datos) {
    return api.put(`/api/tecnicos/${id}`, datos)
}

export async function obtenerDonadores() {
    return api.get('/api/donadores')
}

export async function obtenerDonador(id) {
    return api.get(`/api/donadores/${id}`)
}

export async function crearDonador(datos) {
    return api.post('/api/donadores', datos)
}

export async function actualizarDonador(id, datos) {
    return api.put(`/api/donadores/${id}`, datos)
}

export async function obtenerDonaciones() {
    return api.get('/api/donaciones')
}

export async function obtenerDonacion(id) {
    return api.get(`/api/donaciones/${id}`)
}

export async function obtenerEquiposDeDonacion(idDonacion) {
    return api.get(`/api/donaciones/${idDonacion}/equipos`)
}

export async function crearDonacion(datos) {
    return api.post('/api/donaciones', datos)
}

export async function actualizarDonacion(id, datos) {
    return api.put(`/api/donaciones/${id}`, datos)
}

export async function obtenerEquipos() {
    return api.get('/api/equipos')
}

export async function obtenerEquipo(id) {
    return api.get(`/api/equipos/${id}`)
}

export async function obtenerHistorialesDeEquipo(idEquipo) {
    return api.get(`/api/equipos/${idEquipo}/historial`)
}

export async function crearEquipo(datos) {
    return api.post('/api/equipos', datos)
}

export async function actualizarEquipo(id, datos) {
    return api.put(`/api/equipos/${id}`, datos)
}

export async function obtenerHistoriales() {
    return api.get('/api/historiales')
}

export async function obtenerHistorial(id) {
    return api.get(`/api/historiales/${id}`)
}

export async function obtenerBeneficiarios() {
    return api.get('/api/beneficiarios')
}

export async function obtenerBeneficiario(id) {
    return api.get(`/api/beneficiarios/${id}`)
}

export async function crearBeneficiario(datos) {
    return api.post('/api/beneficiarios', datos)
}

export async function actualizarBeneficiario(id, datos) {
    return api.put(`/api/beneficiarios/${id}`, datos)
}

export async function obtenerComponentes() {
    return api.get('/api/componentes')
}

export async function obtenerComponente(id) {
    return api.get(`/api/componentes/${id}`)
}

export async function crearComponente(datos) {
    return api.post('/api/componentes', datos)
}

export async function actualizarComponente(id, datos) {
    return api.put(`/api/componentes/${id}`, datos)
}

export async function obtenerSolicitudes() {
    return api.get('/api/solicitudes')
}

export async function obtenerSolicitud(id) {
    return api.get(`/api/solicitudes/${id}`)
}

export async function crearSolicitud(datos) {
    return api.post('/api/solicitudes', datos)
}

export async function actualizarSolicitud(id, datos) {
    return api.put(`/api/solicitudes/${id}`, datos)
}

export async function obtenerAsignaciones() {
    return api.get('/api/asignaciones')
}

export async function obtenerAsignacion(id) {
    return api.get(`/api/asignaciones/${id}`)
}

export async function crearAsignacion(datos) {
    return api.post('/api/asignaciones', datos)
}

export async function actualizarAsignacion(id, datos) {
    return api.put(`/api/asignaciones/${id}`, datos)
}

export async function obtenerEvaluaciones() {
    return api.get('/api/evaluaciones')
}

export async function obtenerEvaluacion(id) {
    return api.get(`/api/evaluaciones/${id}`)
}

export async function crearEvaluacion(datos) {
    return api.post('/api/evaluaciones', datos)
}

export async function actualizarEvaluacion(id, datos) {
    return api.put(`/api/evaluaciones/${id}`, datos)
}

export async function obtenerDiagnosticos() {
    return api.get('/api/diagnosticos')
}

export async function obtenerDiagnostico(id) {
    return api.get(`/api/diagnosticos/${id}`)
}

export async function obtenerReparacionesDeDiagnostico(idDiagnostico) {
    return api.get(`/api/diagnosticos/${idDiagnostico}/reparaciones`)
}

export async function crearDiagnostico(datos) {
    return api.post('/api/diagnosticos', datos)
}

export async function actualizarDiagnostico(id, datos) {
    return api.put(`/api/diagnosticos/${id}`, datos)
}

export async function obtenerReparaciones() {
    return api.get('/api/reparaciones')
}

export async function obtenerReparacion(id) {
    return api.get(`/api/reparaciones/${id}`)
}

export async function obtenerDetallesDeReparacion(idReparacion) {
    return api.get(`/api/reparaciones/${idReparacion}/componentes`)
}

export async function crearReparacion(datos) {
    return api.post('/api/reparaciones', datos)
}

export async function actualizarReparacion(id, datos) {
    return api.put(`/api/reparaciones/${id}`, datos)
}
