---
description: Corre las partidas simuladas de equilibrio y entrega el informe para Claude
---

1. Abre una terminal en `game/tools/sim`.
2. Si no existe la carpeta `game/tools/sim/node_modules`, ejecuta `npm run setup` (instala Playwright y Chromium; solo la primera vez).
3. Ejecuta `npm run sim`. Tarda entre 5 y 25 minutos; no lo interrumpas aunque parezca detenido en una oleada (eso es un "muro" y es parte del resultado).
4. Cuando termine, muestra el contenido completo de `game/tools/sim/out/informe.md` sin resumirlo ni modificarlo, para que el usuario lo copie y se lo pegue a Claude.
5. No cambies código del juego ni de los scripts. Si aparece un error que dice "La puerta de simulación cambió" o "no tiene la puerta de simulación", detente y muestra el mensaje tal cual.
