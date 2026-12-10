# Marcha de Legiones

Juego idle de ejércitos en pixel art (gacha, héroes, servidores).

- `game/` — el juego (HTML5 canvas). `src/` es el código fuente; `python3 game/build.py` genera `game/dist/index.html`. `dist/` también tiene todas las imágenes, sonidos y `credits.json`.
- `game/tools/` — scripts para procesar sprites (por ejemplo `sidehero.py` recorta hojas de Nano Banana con fondo verde o magenta).
- `server/` — API en Cloudflare Workers + base de datos D1 (cuentas, servidores, guardado en la nube, ranking, compras). Ver `server/README.md`.

API publicada: https://marcha-api.marcha-backend.workers.dev

Licencias del arte: ver `game/dist/credits.json` y la pestaña Créditos del juego.
