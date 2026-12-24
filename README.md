# App de metas 2027

Planner de vida 2027 en una sola página: inicio, plan semanal y por horarios, hábitos, diario, metas, compras, cuentas, links de trabajo y de la iglesia, y un planner de contenido para Terra Gym.

- `index.html` es toda la app. Está hecha para funcionar como artifact de Claude, que es donde se guardan los datos. Abierta como archivo suelto muestra el diseño, sin datos.
- Colecciones de la base: `goals`, `blocks`, `habits`, `days`, `buys`, `spaces` (grupos de links), `terra` (publicaciones y grabaciones), `journal` (diario), y `config`, `movimientos` y `operaciones` (cuentas). Todas son privadas de la dueña.
- El diario, el contador y el coach financiero usan la capacidad `sample` del artifact para pedirle respuestas a Claude.
- Los versículos son de la Reina-Valera 1909, de dominio público.
- Los datos personales y los links no se guardan acá, porque el repositorio es público.
