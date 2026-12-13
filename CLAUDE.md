# Marcha de Legiones — guía para Claude

Juego **comercial** idle de ejércitos en pixel art (gacha, héroes, jefes, Arena PvP) para Google Play, con micropagos.
El dueño no programa ni dibuja: el arte lo genera con Nano Banana (Gemini) y Claude lo procesa e integra.

## Reglas de trabajo

- **Responder siempre en español**, corto y claro, sin jerga técnica innecesaria.
- **Licencias:** el juego se vende. Solo usar assets **CC0, CC-BY, OGA-BY o CC-BY-SA**, siempre con crédito en `game/dist/credits.json`. El arte generado por el dueño va como `"licenses": ["Arte propio del juego"], "authors": ["Autor de Marcha de Legiones"]`.
- **Secretos:** nunca pegar tokens ni claves en el chat ni en el código. El token de Cloudflare lo inyecta el proxy (`CLOUDFLARE_API_TOKEN=proxy-injected`). El "secreto del cliente" de Google y la clave de firma de Android son del dueño y no se comparten. El ID de cliente OAuth de Google es público (está en `server/wrangler.toml`).
- **Ahorro de créditos:** preferir modelos más baratos (Sonnet/Haiku) para tareas mecánicas; no monitorear procesos largos con muchos avisos (usar una sola espera); usar GitHub Actions para simular.
- **Antes de sumar sistemas nuevos**, priorizar estabilidad, equilibrio y lanzamiento (ver "Pendientes").

## Estructura

| Ruta | Qué es |
|---|---|
| `game/src/` | Código fuente del juego: `head2.html` (HTML+CSS base), `script.html` (motor; tiene los marcadores `/*@@UI@@*/` y `/*@@LOOP@@*/`), `ui.js`, `meta.js` (sistemas, red, economía de servidor, arena, SIMAPI), `loop.js`, `theme.css` (tema visual v2) |
| `game/build.py` | `python3 game/build.py` → `game/dist/index.html` (+ `version.json` con hash del build) |
| `game/dist/` | Lo publicado: index.html, sprites, sonidos, `bg/*.webp` (escenarios), `fx_*.png/webp` (efectos), `credits.json`, `sw.js` (PWA), manifest |
| `game/worker.js` + `wrangler.jsonc` (raíz) | Worker **kinggame**: sirve `game/dist` y reenvía `/api/*` al servidor (service binding). **Se despliega solo con cada push a `main`** |
| `server/` | API **marcha-api** (Cloudflare Worker + D1 "marcha"). `src/index.js` (rutas), `power.js` (poder de ejército), `economy.js` (gemas/invocaciones en el servidor), `gamedata.js` (generado) |
| `game/tools/` | Procesado de arte: `make_bgs.py` (escenarios), `make_fx.py` (efectos 5×3), `sidehero.py`, etc. Originales en `game/tools/art/` |
| `game/tools/sim/` | Simulador de equilibrio (ver abajo) |
| `.github/workflows/simulacion.yml` | Simulación automática en GitHub Actions |

Sitio: https://kinggame.marcha-backend.workers.dev · API: https://marcha-api.marcha-backend.workers.dev (el juego usa `/api` del mismo origen).

## Comandos

```bash
# Juego
python3 game/build.py                     # siempre después de editar game/src
# chequeo de sintaxis de los <script> de dist/index.html (new Function por bloque)

# Servidor (SIEMPRE con -c wrangler.toml: el wrangler.jsonc de la raíz es del juego)
cd server && source .cfenv && export CLOUDFLARE_API_TOKEN=proxy-injected CLOUDFLARE_ACCOUNT_ID WRANGLER_SEND_METRICS=false
npx wrangler deploy -c wrangler.toml
npx wrangler d1 migrations apply marcha --remote -c wrangler.toml
npx wrangler dev -c wrangler.toml --local --port 8787     # local
node test/smoke.mjs && node test/google.mjs              # pruebas (50 + Google)
node tools/gen_gamedata.mjs   # regenerar src/gamedata.js si cambian TIERS/héroes en script.html
```

Publicar el juego = commit + push a `main` (Cloudflare lo despliega; verificar con `/version.json`). No subir `server/.wrangler/` ni `game/dist/dbg.html` (están en `.gitignore`).

## Sistemas clave (dónde están)

- **Partida:** objeto global `G` (guardado en localStorage y en la nube con `/s/:id/save`, con control de versión y antitrampas en modo `block`).
- **Combate:** `step(dt)` en `script.html`; rejilla espacial, partículas recicladas, ahorro de batería.
- **Oleadas:** `planWave(w)` (composición determinista con tema; tema mago/tanque con poca probabilidad, **tope de fuerza** 0,9× lo normal quitando primero las tropas más pesadas y **tope de magos 8%**, salvo supremos), `bossInfo(w)` (comandante cada 5, supremo cada 10: Dragón Rojo / Rey Calabaza alternados), capitán en oleadas normales.
- **Poder recomendado:** `wavePow(w)` en `meta.js` = `e^(8.692+0.1394·w)·1.15`, más suave al inicio, ×1.15 comandantes y ×1.5 supremos. **Medido con el simulador**: si cambia la dificultad, recalibrar.
- **Economía (ajustada con simulaciones):** mejorar cuesta ×1.45 por nivel (`upCost`/`upCostAt`); el oro crece ×1.05 por oleada (`incK`). "Mejorar todo" elige la mejora con más poder por moneda.
- **Bajas:** durante la oleada solo se cuentan (`waveDead`); al terminar (`settleDead`) se pierde el 15% al ganar (25% contra jefes) y el 45% al perder; la enfermería devuelve 1 cada 15 s.
- **Héroes:** `RMULT` 1/1,7/2,8/4,5/7 por calidad; bonos al ejército (`HEROES[...][6]`) × (1+0,25·(★−1)) × (1+0,02·nivel); entrenar cuesta `300·1,55^nivel` con tope `heroLvlCap` = 10+5×calidad. Si se cambian, regenerar `server/src/gamedata.js` y desplegar el servidor (`power.js` debe calcular igual).
- **Ventaja por tipo** (`ADV`, ±30%/−15%), **veteranía** (`G.vx`, ★/★★/★★★), **combos de clase** (`COMBOS`, 4 + bono de bando), **vínculos de héroes** (`SYN`).
- **Servidor:** las gemas y las invocaciones de héroes las decide el servidor (`/summon`, `/gems/*`); la Arena la resuelve el servidor (`/arena/start`); `power.js` debe calcular igual que `power()` del juego (veteranía y combos incluidos).
- **Interfaz v3** (`docs/ui-redisenio.md`): estilos nuevos en `game/src/layout.css` (se carga al final y manda). Barra superior (perfil con barra de poder, monedas con +, **Ofertas**, ⚙), menú ☰ (`#hub`), fila de combate única en `#skillbar`, navegación Ejército · Héroes · Invocar · Aventuras · Tienda, cola única de avisos (`toast`/`banner` en `script.html`), tarjeta de jefe derrotado (`koBanner`), panel Ejército con sub-pestañas (`armySheet` en `ui.js`), **desbloqueo progresivo** (`UNL`/`unl()` en `ui.js`, `G.unl`), Invocar a pantalla completa, columna de 480 px con el escenario difuminado a los lados. Capturas: herramienta en el scratchpad (`shot.js`, tamaños 320–768).
- **Vigilante de pausa** (`meta.js`): si el juego queda en pausa sin ventanas abiertas 1,5 s, reanuda la marcha.

## Simulador de equilibrio

- `game/tools/sim/`: `sim40.js` (jugador automático 1→40), `calib.js` (dificultad real por oleada), `run_all.js`; informes en `out/informe*.md`.
- El juego expone **`window.SIMAPI`** (final de `meta.js`) solo con `?sim=1`. **Es un contrato estable**: si cambian nombres internos, la economía o el combate, actualizar ese bloque, no los scripts. Los scripts lo verifican al arrancar.
- **GitHub Actions** lo corre solo en cada push que toque `game/src`, `game/build.py` o `game/tools/sim` (un bando por máquina, corte tras 30 min sin avanzar). Lanzar a mano: `gh workflow run simulacion.yml -R Mixer000/King`; leer: `gh run list -R Mixer000/King --workflow simulacion.yml` y el resumen o el artefacto `informe-simulacion`.
- `sim40.js` usa por defecto la **IA lista** (`--ia lista`): fusiona hacia una composición equilibrada sin romper combos, mejora según lo que traen las próximas oleadas (ventaja por tipo) y entrena héroes. `--ia simple` = jugador que solo usa "Mejorar todo" y no fusiona.
- Prueba de combate aislada: `SIMAPI.fightArmy(w, own[9], lvl[9])` (útil para diagnosticar muros). Capturas de habilidades: `SIMAPI.demoHero(id)`, `castNow(id)`, `frame(n)`.
- Último resultado (dic 2026, tras reequilibrar héroes): IA lista: Humanos 56 min, Monstruos 68 min hasta la 40; IA simple: Humanos llega (59 min), Monstruos queda en la 37. Antes del cambio de héroes: Humanos ~58–77 min, Monstruos ~66–76 min. Muros que quedan: 34–36 (8–17 min). Calibración 20–40: casi todo entre 0,75 y 1,1; el Dragón de la 30 es algo duro para Monstruos (1,17). La IA simple (sin fusionar ni entrenar héroes) se traba en la 34–35: **un ejército con la mezcla natural de invocaciones (casi todo infantería) no pasa de ahí**.

## Arte (pipeline)

- Nano Banana no hace transparencia: pedir **fondo magenta plano (#FF00FF)**, o **verde (#00FF00) si el arte lleva morado/rosado**.
- Efectos: hoja 5×3 de 200×188 por cuadro → `python3 game/tools/make_fx.py <nombre>` (quita el fondo, des-mezcla, recolorea violeta en `PURP`) → `dist/<nombre>.webp`; registrar en `LAZYFX` (`script.html`), que se carga después de entrar.
- Escenarios: `python3 game/tools/make_bgs.py` (suelo escalado a 1600 de alto + espejo para repetir + decoraciones fuera del camino).
- **PixelLab** (pixel art por IA, uso comercial permitido): API `https://api.pixellab.ai` (`/v2/...`); la clave la inyecta el proxy (`Authorization: Bearer proxy-injected`). Saldo: `GET /v2/balance`. Cuenta en prueba con 40 generaciones: no gastar en pruebas. Crédito: igual que el arte propio ("Arte propio del juego").
- Habilidades con arte: botones del ejército con íconos propios (`sk_icons.png`, 6×64, PixelLab); Aria, Sssira, Lupa, Mara y Chillido ya tienen arte de PixelLab: `fx_aria`, `fx_sssira`, `fx_lupa`, `fx_loot`).

## Pendientes

- Enseñar a fusionar: los jugadores que no fusionan se traban en la 34–35 (ver simulador). Idea: aviso "tu ejército tiene demasiada infantería, fusiona".
- Aviso de fichas para evolucionar ("te faltan N fichas").
- Lanzamiento: cuenta de Google Play (el dueño aún no paga los 25 USD), app TWA con PWABuilder, poner la huella SHA-256 en `wrangler.jsonc` (`ANDROID_SHA256`) para assetlinks, `TEST_SHOP="0"` cuando haya compras reales, anuncios reales, política de privacidad.
- Ideas en espera (después del lanzamiento): bajas visibles en el suelo y MVP tras el jefe, reacción al aliento del Dragón, órdenes tácticas por formación, diferencias profundas entre bandos, liderazgo de héroes.
- Igualar el poder del servidor con el del juego (el servidor no cuenta el bono de formación, ~5% menos).
