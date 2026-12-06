# Respuestas a las preguntas de la Parte 1

### 1. ¿Qué hace `??` en `req.body.titulo ?? tarea.titulo`? ¿Qué pasaría con `||` si envías `"completada": false`?

`??` (operador de fusión nula) devuelve el valor de la izquierda, salvo que sea `null` o `undefined`; en ese caso devuelve el de la derecha. Si el cliente no envía `titulo`, se conserva el título actual.

`||` devuelve el de la derecha cuando el de la izquierda es cualquier valor *falsy* (`false`, `0`, `''`, `null`, `undefined`). Con `tarea.completada = req.body.completada || tarea.completada`, si se envía `"completada": false` para desmarcar una tarea completada, `false || true` da `true` y la tarea nunca se podría volver a marcar como pendiente. Con `??`, `false ?? true` da `false`, que es lo que se pidió.

### 2. ¿Por qué `DELETE` responde `204` y no `200`? ¿Por qué `res.status(204).send()` no lleva JSON?

`204 No Content` significa que la operación salió bien y que no hay nada que devolver: el recurso ya no existe, así que no hay un objeto que mostrar. `200` se usa cuando la respuesta trae un cuerpo. Por definición del protocolo HTTP, una respuesta `204` no puede tener cuerpo, por eso se usa `send()` sin argumentos y no `json(...)`.

### 3. ¿Qué hace `splice(indice, 1)`?

Modifica el arreglo original: a partir de la posición `indice`, elimina `1` elemento. Se usa junto con `findIndex`, que devuelve la posición del elemento con ese `id` (o `-1` si no existe; por eso antes se revisa `-1` y se responde `404`).

### 4. ¿En qué se diferencian `PUT` y `PATCH`?

`PUT` está pensado para reemplazar el recurso completo con lo que se envía. `PATCH` es para cambios parciales, por ejemplo solo `completada`. En esta API el `PUT` acepta cambios parciales (lo que no se envía se conserva con `??`), que en la práctica es el comportamiento de un `PATCH`.

### 5. ¿Por qué `Number(req.params.id)` y no `parseInt(req.params.id)`?

`parseInt('1abc')` lee los dígitos del inicio y se detiene en la primera letra: devuelve `1`. Entonces `DELETE /tareas/1abc` borraría la tarea 1 aunque el id no sea válido. `Number('1abc')` devuelve `NaN`, que no es igual a ningún id, y la API responde `404`, que es lo correcto.
