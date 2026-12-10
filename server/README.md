# Marcha de Legiones — servidor (Cloudflare Workers + D1)

API publicada: https://marcha-api.marcha-backend.workers.dev

## Qué hace
- Cuentas invitado (y Google cuando se configure `GOOGLE_CLIENT_ID`)
- Servidores (tabla `servers`), personaje por servidor con bando permanente
- Guardado en la nube con versión (evita pisar partidas entre dispositivos)
- Antitrampas: `ANTICHEAT="flag"` (marca) / `"block"` (rechaza, para lanzamiento)
- Ranking por servidor (poder / mejor oleada)
- Validación de compras de Google Play (requiere secreto `GOOGLE_SA`) y entrega por `grants`

## Comandos
    npm run dev                  # servidor local en :8787
    npm run db:local             # tablas en la base local
    npm test                     # 21 pruebas (API=https://... para probar el real)
    npx wrangler deploy          # publicar la API
    npx wrangler d1 migrations apply marcha --remote

## Abrir un servidor nuevo
    npx wrangler d1 execute marcha --remote --command "INSERT INTO servers (id,name,opened_at,cap) VALUES ('s3','Ceniza',strftime('%s','now')*1000,5000)"

## Marcar una cuenta como desarrollador (puede cambiar de bando)
    npx wrangler d1 execute marcha --remote --command "UPDATE accounts SET is_dev=1 WHERE id='ID_DEL_JUGADOR'"

## Arena: el servidor decide los combates
- `POST /s/:id/arena/start {opp}`: calcula el poder de ambos ejércitos desde las partidas guardadas (`src/power.js`), decide el resultado con esa probabilidad, gasta el intento y aplica los puntos. El teléfono solo muestra la batalla.
- `src/gamedata.js` se genera desde el juego: `node server/tools/gen_gamedata.mjs` (ejecutar si cambian estadísticas de tropas o héroes).
- Publicar siempre con `-c wrangler.toml` (en la raíz hay otra configuración, la del juego).
