# Cash flow

Tablero personal de finanzas para el teléfono: liquidez, inversiones, ingresos e historia.

- Es una sola página (`index.html`), sin servidor ni cuentas: los números se guardan solo en el teléfono donde se abre.
- Se instala desde el navegador: Compartir → «Agregar a inicio». Después abre al instante y sin conexión.
- En Ajustes se guarda y se restaura una copia de seguridad (un archivo `.json`).

Esta página no contiene datos de nadie: cada quien carga los suyos en su propio teléfono.

## Para cambiarla

- La app es `index.html`; `sw.js` es lo que la deja guardada en el teléfono para abrir al instante.
- Con cada cambio se sube en uno el número `VER` (al inicio del código de `index.html`). Por ese número los teléfonos saben que hay una versión nueva y muestran el botón «Actualizar»; también está en Ajustes → «Buscar versión nueva».
- Los números de cada quien no se tocan al actualizar: siguen en su teléfono.
