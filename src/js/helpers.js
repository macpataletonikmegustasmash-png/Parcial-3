export function leerId() {
    const id = new URLSearchParams(location.search).get('id')
    return id ? Number(id) : null
}
 
export async function mostrarLista({ obtener, columnas, detalle, vacio, transformar, tabla = '#tabla', mensaje = '#mensaje' }) {
    const elTabla = document.querySelector(tabla)
    const cuerpo = elTabla.querySelector('tbody')
    const elMensaje = document.querySelector(mensaje)
 
    try {
        let registros = await obtener()
        if (transformar) registros = await Promise.all(registros.map(transformar))
 
        if (registros.length === 0) {
            elMensaje.textContent = vacio
            return
        }
 
        for (const registro of registros) {
            const fila = document.createElement('tr')
            for (const campo of columnas) {
                const celda = document.createElement('td')
                celda.textContent = registro[campo] ?? ''
                fila.append(celda)
            }
            if (detalle) {
                const enlace = document.createElement('a')
                enlace.href = `${detalle}?id=${registro.id}`
                enlace.textContent = fila.cells[0].textContent
                fila.cells[0].replaceChildren(enlace)
            }
            cuerpo.append(fila)
        }
 
        elMensaje.hidden = true
        elTabla.hidden = false
    } catch (error) {
        elMensaje.textContent = error.message
        elMensaje.classList.add('mensaje--error')
    }
}
 
export async function mostrarDetalle({ obtener, noExiste, transformar }) {
    const mensaje = document.querySelector('#mensaje')
    const detalle = document.querySelector('#detalle')
 
    try {
        let registro = await obtener(leerId())
        if (!registro) {
            mensaje.textContent = noExiste
            return null
        }
        if (transformar) registro = await transformar(registro)
 
        for (const elemento of detalle.querySelectorAll('[data-campo]')) {
            elemento.textContent = registro[elemento.dataset.campo] ?? ''
        }
 
        mensaje.hidden = true
        detalle.hidden = false
        return registro
    } catch (error) {
        mensaje.textContent = error.message
        mensaje.classList.add('mensaje--error')
        return null
    }
}

export function llenarSelect(selector, registros, texto) {
    const select = document.querySelector(selector)
    for (const registro of registros) {
        select.append(new Option(texto(registro), registro.id))
    }
}
 
// Arma el objeto que se manda a la API con los campos del formulario (por su name).
// Los campos numéricos y las llaves foráneas (ID_...) se mandan como número; los vacíos, como null.
function leerFormulario(formulario) {
    const datos = {}
    for (const campo of formulario.elements) {
        if (!campo.name) continue
        const numerico = campo.type === 'number' || campo.inputMode === 'numeric' || campo.name.startsWith('ID_')
        if (campo.value === '') {
            datos[campo.name] = null
        } else {
            datos[campo.name] = numerico ? Number(campo.value) : campo.value
        }
    }
    return datos
}

function mostrarError(mensaje, texto) {
    mensaje.textContent = texto
    mensaje.classList.add('mensaje--error')
}

export async function prepararFormulario({ obtener, crear, actualizar, destino }) {
    const formulario = document.querySelector('#formulario')
    const mensaje = document.querySelector('#mensaje')
    const boton = formulario.querySelector('[type="submit"]')
    const id = leerId()

    if (id) {
        try {
            const registro = await obtener(id)
            for (const campo of formulario.elements) {
                if (campo.name in registro) campo.value = registro[campo.name] ?? ''
            }
        } catch (error) {
            mostrarError(mensaje, error.message)
            boton.disabled = true
            return
        }
    }

    formulario.addEventListener('submit', async (evento) => {
        evento.preventDefault()
        if (!formulario.checkValidity()) {
            mostrarError(mensaje, 'Revisa los campos marcados.')
            formulario.reportValidity()
            return
        }

        // Se desactiva el botón para que un doble clic no guarde dos veces
        boton.disabled = true
        try {
            const datos = leerFormulario(formulario)
            if (id) {
                await actualizar(id, datos)
            } else {
                await crear(datos)
            }
            location.href = destino
        } catch (error) {
            mostrarError(mensaje, error.message)
            boton.disabled = false
        }
    })
}
