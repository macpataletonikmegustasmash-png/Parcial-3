# ReparaTec

Plataforma para **recuperar, reparar y donar equipos tecnológicos** (computadoras, tabletas y teléfonos).
Empresas, instituciones y ciudadanos registran sus donaciones; los técnicos diagnostican y reparan los equipos;
y estudiantes, escuelas y organizaciones solicitan un equipo y evalúan el que recibieron.

Este repositorio es el **frontend**: un sitio de varias páginas con HTML, CSS y JavaScript (Vite) que obtiene
todos sus datos de nuestra API de Spring Boot.

## Enlaces

| | Dirección |
| --- | --- |
| Sitio publicado (Vercel) | https://parcial-3-olive.vercel.app/ |
| API publicada (Render) | https://reparatec.onrender.com |
| Repositorio de la API | https://github.com/macpataletonikmegustasmash-png/Parcial-3-Java |

> La API está en el plan gratuito de Render: si nadie la usa se duerme y la primera petición puede tardar cerca de un minuto.

## Integrantes

- Marco Patricio Gutiérrez Amor — macpat109@hotmail.com
- Manuel Rodríguez Moran — manumoran212@gmail.com

## Tecnologías

- HTML5 semántico y CSS3 (una hoja por página que importa `global.css`; responsive con `@media`).
- JavaScript (módulos ES, `type="module"`), sin frameworks.
- Vite para el servidor de desarrollo y el build.
- Vercel para publicar y SonarQube Cloud para revisar la calidad del código.

## Pantallas

| Pantalla | Archivos |
| --- | --- |
| Portada | `index.html` |
| Inicio de sesión | `login.html` |
| Inicio | `home.html` |
| Usuarios | `usuarios.html`, `usuario.html`, `usuario-form.html` |
| Roles | `roles.html`, `rol-form.html` |
| Categorías | `categorias.html`, `categoria-form.html` |
| Donadores | `donadores.html`, `donador.html`, `donador-form.html` |
| Donaciones | `donaciones.html`, `donacion.html` (con sus equipos), `donacion-form.html` |
| Equipos | `equipos.html`, `equipo.html` (con su historial), `equipo-form.html` |
| Historial de equipos | `historial.html` |
| Técnicos | `tecnicos.html`, `tecnico.html`, `tecnico-form.html` |
| Componentes | `componentes.html`, `componente.html`, `componente-form.html` |
| Diagnósticos | `diagnosticos.html`, `diagnostico.html` (con sus reparaciones), `diagnostico-form.html` |
| Reparaciones | `reparaciones.html`, `reparacion.html` (con sus componentes), `reparacion-form.html` |
| Beneficiarios | `beneficiarios.html`, `beneficiario.html`, `beneficiario-form.html` |
| Solicitudes | `solicitudes.html`, `solicitud.html`, `solicitud-form.html` |
| Asignaciones | `asignaciones.html`, `asignacion.html`, `asignacion-form.html` |
| Evaluaciones | `evaluaciones.html`, `evaluacion.html`, `evaluacion-form.html` |

Cada módulo tiene su **lista**, su **detalle** y un **formulario** que sirve para crear y para editar
(si la URL trae `?id=` está editando).

## Roles y qué puede hacer cada uno

| Rol | Qué puede hacer |
| --- | --- |
| `administrador` | Todo: además de los módulos de operación, administra **Usuarios** y **Roles**. |
| `tecnico` | Consultar, registrar y editar donaciones, equipos, diagnósticos, reparaciones, componentes, solicitudes, asignaciones y evaluaciones. No ve Usuarios ni Roles. |
| `donador`, `beneficiario`, `voluntario` | Lo mismo que el técnico: todo menos Usuarios y Roles. |

- Las opciones de **Usuarios** y **Roles** se quitan del menú si el rol no es administrador, y si alguien escribe
  la ruta (por ejemplo `usuarios.html`) la página lo regresa a `home.html`. Las reglas están en `src/js/permisos.js`.
- Esto coincide con la API: esos endpoints llevan `@RequiereRol(Roles.ADMIN)` y responden 403 a los demás roles.
- Desde **Usuarios** solo se crean administradores y voluntarios: donador, técnico y beneficiario tienen su propio módulo.

## Cómo funciona la conexión con la API

| Archivo | Para qué |
| --- | --- |
| `src/js/api.js` | Todas las peticiones pasan por aquí. Agrega `Authorization: Bearer <token>`, convierte los errores en el mensaje `{message}` de la API y, si la API responde 401, cierra la sesión y manda a `login.html`. |
| `src/js/sesion.js` | Guarda el token y el usuario en `localStorage`, y cierra la sesión. |
| `src/js/main.js` | En cada página protegida: si no hay sesión manda al login, revisa el permiso de la página, muestra al usuario en el header y quita del menú lo que no le corresponde. |
| `src/js/permisos.js` | Qué roles pueden entrar a cada página. |
| `src/js/datos.js` | Una función por petición: `obtenerEquipos()`, `obtenerEquipo(id)`, `crearEquipo(datos)`, `actualizarEquipo(id, datos)`... |
| `src/js/helpers.js` | Funciones comunes: llenar una lista, un detalle o un formulario, y mostrar el mensaje de la API cuando algo falla o la lista está vacía. |

Los nombres de los campos son los mismos en la base de datos, la API y el frontend
(`marcaEquipo`, `ID_donacion`...), y la llave primaria siempre se llama `id`.

## Variables de entorno

| Variable | Dónde | Valor |
| --- | --- | --- |
| `VITE_API_URL` | `.env.local` (no se sube) | `http://localhost:8080` |
| `VITE_API_URL` | Vercel → Settings → Environment Variables | `https://reparatec.onrender.com` |

En el repositorio está `.env.example` como guía. La dirección va **sin `/` al final**.

## Cómo correrlo

Necesitas Node.js 20.19 o más nuevo, y la API corriendo (en local o la de Render).

```
npm install
cp .env.example .env.local
npm run dev
```

Abre la dirección que muestra Vite (normalmente http://localhost:5173) e inicia sesión con un usuario registrado en la API.

Para generar la versión de producción: `npm run build` (se crea la carpeta `dist`, que es la que publica Vercel).

## Flujo de trabajo en GitHub

- `main`: la versión publicada (Vercel despliega esta rama). `develop`: donde se integra el trabajo.
- Las ramas de trabajo salen de `develop` (`feature/…`, `fix/…`, `docs/…`) y regresan por pull request aprobado por el otro integrante.
- Commits con la convención `tipo: descripción` (por ejemplo `feat: conectar datos.js con la api`).