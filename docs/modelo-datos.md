# Modelo de datos

La API maneja dos recursos independientes: **tareas** y **contactos**. No hay relaciones entre las dos tablas.

## Tabla: tareas
| Columna     | Tipo    | Obligatoria | Notas                                                   |
| ----------- | ------- | ----------- | ------------------------------------------------------- |
| id          | INTEGER | sí          | PRIMARY KEY, AUTOINCREMENT                              |
| titulo      | TEXT    | sí          | NOT NULL. La API exige texto no vacío                   |
| fechaLimite | TEXT    | no          | Fecha en formato `AAAA-MM-DD` (la usa la página web)    |
| completada  | INTEGER | sí          | DEFAULT 0. 0 = pendiente, 1 = completada (la API responde `true`/`false`) |

## Tabla: contactos
| Columna  | Tipo    | Obligatoria | Notas                                                      |
| -------- | ------- | ----------- | ---------------------------------------------------------- |
| id       | INTEGER | sí          | PRIMARY KEY, AUTOINCREMENT. Lo genera la base de datos      |
| nombre   | TEXT    | sí          | NOT NULL. La API exige texto no vacío                      |
| apellido | TEXT    | no          |                                                            |
| telefono | TEXT    | sí          | NOT NULL. Solo dígitos, entre 7 y 10 (`/^\d{7,10}$/`). Es TEXT y no INTEGER para no perder ceros a la izquierda |
| email    | TEXT    | no          | Si viene, debe contener `@`                                |
| ciudad   | TEXT    | no          | Permite filtrar, por ejemplo `WHERE ciudad = 'Cali'`        |

## Decisiones

- El `id` nunca lo envía el cliente: `AUTOINCREMENT` lo asigna al insertar.
- SQLite no tiene tipo booleano, por eso `completada` se guarda como `INTEGER` (0/1) y el modelo lo convierte a `true`/`false` antes de responder.
- Las reglas de formato (teléfono, email) se validan en el controlador y responden `400`. Las restricciones `NOT NULL` de la tabla son una segunda protección.
