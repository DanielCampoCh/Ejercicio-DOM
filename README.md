# API REST de Tareas y Contactos

API REST hecha con Node.js y Express que administra una lista de **tareas** y una lista de **contactos**, con una página web (HTML, CSS y JavaScript que manipula el DOM) que consume la API con `fetch`.

El código está organizado en tres capas: **rutas**, **controladores** y **modelos**. Los datos se guardan en memoria, así que al reiniciar el servidor vuelven a los datos de ejemplo.

## Autores

- Daniel Campo
- Sebastián Medellín

## Requisitos

- [Node.js](https://nodejs.org/) 22.13 o superior (incluye npm). Se necesita esa versión porque `npm run sql` usa el módulo `node:sqlite`.
- Opcional: la extensión **REST Client** de VS Code para ejecutar `api.http`.

## Cómo ejecutar el proyecto

```bash
npm install      # instala las dependencias
npm start        # inicia el servidor en http://localhost:3000
npm run dev      # lo mismo, pero se reinicia solo al guardar cambios (nodemon)
npm test         # corre las pruebas automáticas (detén el servidor antes)
npm run sql      # ejecuta docs/sql/practica.sql en una base SQLite en memoria
```

Con el servidor iniciado:

- **Página web:** [http://localhost:3000](http://localhost:3000)
- **Pruebas manuales:** abre `api.http` en VS Code y usa *Send Request* en cada bloque.

## Estructura

```
src/
├── server.js                      crea la app, middlewares y monta las rutas
├── routes/                        verbo + URL → función del controlador
│   ├── tareas.routes.js
│   └── contactos.routes.js
├── controllers/                   leen req, validan, llaman al modelo y responden
│   ├── tareas.controller.js
│   └── contactos.controller.js
└── models/                        único lugar que lee y escribe los datos
    ├── tarea.model.js
    └── contacto.model.js
public/                            página web (index.html, styles.css, script.js)
docs/
├── sql/practica.sql               práctica de SQL (onboarding de base de datos)
├── modelo-datos.md                diseño de las tablas tareas y contactos
└── respuestas.md                  respuestas a las preguntas de la Parte 1
api.http                           pruebas de éxito y de error
tests/                             pruebas del docente (no se modifican)
```

## Endpoints

### Tareas

Recurso: `{ "id": 1, "titulo": "Aprender Express", "fechaLimite": "2026-11-25", "completada": false }`

| Método | Ruta | Qué hace | Respuesta OK | Errores |
| --- | --- | --- | --- | --- |
| `GET` | `/tareas` | Lista todas las tareas | `200` + arreglo | — |
| `GET` | `/tareas/:id` | Devuelve una tarea por su id | `200` + tarea | `404` si no existe |
| `POST` | `/tareas` | Crea una tarea (`titulo` obligatorio, `fechaLimite` opcional) | `201` + tarea creada | `400` si falta `titulo` o no es texto |
| `PUT` | `/tareas/:id` | Actualiza `titulo`, `fechaLimite` y/o `completada` | `200` + tarea actualizada | `400` si los datos no son válidos, `404` si no existe |
| `DELETE` | `/tareas/:id` | Elimina una tarea | `204` sin cuerpo | `404` si no existe |

### Contactos

Recurso: `{ "id": 1, "nombre": "Ana", "apellido": "Gómez", "telefono": "3001234567", "email": "ana.gomez@correo.com", "ciudad": "Cali" }`

| Método | Ruta | Qué hace | Respuesta OK | Errores |
| --- | --- | --- | --- | --- |
| `GET` | `/contactos` | Lista todos los contactos | `200` + arreglo | — |
| `GET` | `/contactos/:id` | Devuelve un contacto por su id | `200` + contacto | `404` si no existe |
| `POST` | `/contactos` | Crea un contacto | `201` + contacto creado | `400` con el campo que falla |
| `PUT` | `/contactos/:id` | Actualiza los campos que se envíen | `200` + contacto actualizado | `400` si los datos no son válidos, `404` si no existe |
| `DELETE` | `/contactos/:id` | Elimina un contacto | `204` sin cuerpo | `404` si no existe |

Validaciones de contactos:

- `nombre` y `telefono` son obligatorios; el mensaje de error dice cuál falta.
- `telefono`: solo dígitos, entre 7 y 10 (`/^\d{7,10}$/`).
- `email` es opcional, pero si viene debe contener `@`.
- `apellido` y `ciudad` son opcionales.
- El `id` lo genera el servidor; si llega en el body se ignora.

### Otras rutas

| Método | Ruta | Qué hace |
| --- | --- | --- |
| `GET` | `/` | Página web (archivos de `public/`) |
| `GET` | `/api` | Mensaje de bienvenida con los recursos disponibles |
| Cualquiera | Ruta inexistente | `404` con un JSON `{ "error": ... }` |

Si el body no es un JSON válido, la API responde `400`.

## Aprendizajes

<!-- Revisen y ajusten esta sección con sus propias palabras: el profesor pide poder explicar todo en clase. -->

- **Qué aprendimos:** cómo funciona una API REST (métodos HTTP, rutas con parámetros como `/:id`, códigos de estado), cómo Express procesa una petición con middlewares (`express.json()`, archivos estáticos, el 404 general) y cómo el navegador se comunica con la API usando `fetch` y JSON.
- **Separar en capas:** al principio toda la lógica estaba dentro de los archivos de rutas. Al pasarla a controladores y modelos entendimos que cada capa tiene una sola responsabilidad y que, si cambia la forma de guardar los datos, solo se toca el modelo.
- **Qué nos costó:** las validaciones. Por ejemplo, un `POST` sin body hacía que `req.body` fuera `undefined`; se resolvió con `req.body ?? {}`. También, enviar `{ "titulo": 123 }` rompía la API al llamar `.trim()` sobre un número; se resolvió comprobando el tipo con `typeof` antes.
- **`parseInt` vs `Number`:** con `parseInt`, `/tareas/1abc` encontraba la tarea 1. Con `Number` el resultado es `NaN` y la API responde `404`.
- **Bases de datos:** con la práctica de SQL entendimos tablas, tipos, `NOT NULL`, `CREATE`, `INSERT`, `SELECT`, `UPDATE` y `DELETE`, y por qué un `UPDATE` o `DELETE` sin `WHERE` afecta todas las filas.

## Uso de inteligencia artificial

<!-- Ajusten esta sección para que refleje exactamente cómo usaron la IA cada uno. -->

- **Herramientas:** Claude (Anthropic).
- **Para qué:** resolver dudas sobre la conexión de la página con la API, revisar el proyecto contra los requisitos de la guía, separar el código en rutas, controladores y modelos, y redactar las pruebas de `api.http` y la práctica de SQL.
- **Ejemplos de lo que pedimos:**
  - "¿Qué le falta a este proyecto según la guía del profesor?"
  - "Ayúdame a separar las rutas en controladores y modelos sin romper la página web."
  - "Escribe pruebas de éxito y de error en api.http para todos los endpoints."
- **Qué corregimos o verificamos:**
  - Corrimos `npm test` con las pruebas del docente hasta que pasaron todas.
  - Ejecutamos cada bloque de `api.http` y comprobamos que el código de estado fuera el esperado.
  - Corrimos `npm run sql` para confirmar que todos los TODO dan `OK` y que el TODO 9 falla por `NOT NULL`.
  - Revisamos que la página web siguiera funcionando con los nuevos campos de contactos (`apellido`, `ciudad`) y con la tarea con `fechaLimite`, que no venía en la guía.
- La preparación del entorno con Node.js y la estructura e integración del DOM las hizo el equipo.
