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
- **Poder recomendado:** `wavePow(w)` en `meta.js` = `e^(8.692+0.1394·w)·1.15` hasta la 40; después crece ×e^0,11 por oleada (baja 20% gradual hasta la 55). Inicio más suave, ×1.15 comandantes y ×1.2 supremos. **Medido con el simulador hasta la 100**: si cambia la dificultad, recalibrar.
- **Economía (ajustada con simulaciones):** mejorar cuesta ×1.45 por nivel (`upCost`/`upCostAt`); el oro crece ×1.05 por oleada (`incK`). "Mejorar todo" elige la mejora con más poder por moneda.
- **Bajas:** durante la oleada solo se cuentan (`waveDead`); al terminar (`settleDead`) se pierde el 15% al ganar (25% contra jefes) y el 45% al perder; la enfermería devuelve 1 cada 15 s.
- **Héroes (equilibrio dic 2026, medido con el simulador):** fuerza = `hMult(r,st,id)·hWave(best)`: `RMULT` [1,3·1,8·2,1·2,45·2,8] × `HADJ[id]` (ajuste fino por héroe) × `HSTAR` por estrella (mítico +18%, resto +15%) × `HLVL`=1,07 por nivel × `hWave`=0,18·e^(0,12·(oleada−10)) (crece al ritmo de los enemigos). Pasiva (`HEROES[...][6]`) × (1+`SPAS`·(★−1)) × (1+0,02·nivel); `SPAS` [.25,.25,.25,.2,.15] (pasiva mítica 30%, legendaria 25%). Entrenar `300·1,55^nivel`, tope `heroLvlCap`=10+5×calidad. Meta medida (modo compras): legendario ×1,4–1,6, mítico 1★ ×1,8–2, mítico 5★ ×2,4 más rápido a la 40 que jugar gratis. Mítico: despertar 150 fragmentos (paquetes 160 = 14,99 US$, 350 = 29,99). Si se cambian: `node server/tools/gen_gamedata.mjs` y desplegar el servidor (`power.js` calcula igual, incluido `hWave`).
- **Ventaja por tipo** (`ADV`, ±30%/−15%), **veteranía** (`G.vx`, ★/★★/★★★), **combos de clase** (`COMBOS`, 4 + bono de bando), **vínculos de héroes** (`SYN`).
- **Servidor:** las gemas y las invocaciones de héroes las decide el servidor (`/summon`, `/gems/*`); la Arena la resuelve el servidor (`/arena/start`); `power.js` debe calcular igual que `power()` del juego (veteranía y combos incluidos).
- **Interfaz v3** (`docs/ui-redisenio.md`): estilos nuevos en `game/src/layout.css` (se carga al final y manda). HUD v4 (final de `layout.css`): fila 1 perfil + monedas + ☰ (`#hubBtn`, abre `#hub`, Ajustes va dentro); fila 2 🎁 Ofertas compacto + título de oleada + `#qctl` (velocidad y A); fila 3 barra de oleada + cápsula de sinergias; `#skillbar` solo 3 héroes · divisor · 3 habilidades (tamaño `--cb`), navegación Ejército · Héroes · Invocar · Aventuras · Tienda, cola única de avisos (`toast`/`banner` en `script.html`), tarjeta de jefe derrotado (`koBanner`), panel Ejército con sub-pestañas (`armySheet` en `ui.js`), **desbloqueo progresivo** (`UNL`/`unl()` en `ui.js`, `G.unl`), Invocar a pantalla completa, columna de 480 px con el escenario difuminado a los lados. Capturas: herramienta en el scratchpad (`shot.js`, tamaños 320–768).
- **Árbol de esencias** (`ARB` en `script.html`, `renderTree` en `meta.js`, `G.arb`): 3 ramas (guerra/economía/héroes), nodos ★ piden 15 esencias gastadas en su rama; sobrevive al renacer. Esencia da +2% cada una. `power.js` lo calcula igual.
- **Torre con reglas** (`TWR` en `meta.js`): desde el piso 3, regla rotativa (escudo, solo un tipo, enjambre, sin héroes, gigantes, furia, regeneración); +50% gemas en pisos con regla. Meta: cada regla "cuesta" 1–3 pisos (modo `torre` del simulador).
- **Ausencia:** oro = 15% del ritmo (`OFFK`), tope 4 h (+1 h por nodo Cofre). Héroes tras la 40 crecen más lento (`HWK2`=0,09) para no desbocarse.
- **Interfaz con arte propio:** `tools/make_ui.py` procesa `tools/art/ui/*.jpg` → `dist/ui.webp` (atlas de íconos, nombres en `src/uiatlas.js`, helper `UI(nombre,clase)` en `meta.js` que reemplaza los `SV`), `ui_rar.webp` (marcos de rareza), `ui_b_*.png` (botones 9 cortes), `ui_p_*.png` (paneles), `ui_c_*.png` (tarjetas), `tx_*.webp` (texturas que se repiten), `ui_nav2.png` + `ui_crest.png` (barra de abajo). Estilos al final de `layout.css`.
- **Vigilante de pausa** (`meta.js`): si el juego queda en pausa sin ventanas abiertas 1,5 s, reanuda la marcha.

## Simulador de equilibrio

- `game/tools/sim/`: `sim40.js` (jugador automático; `--target 100`, `--heroe id:★` como si lo comprara, `--invocar-heroes no`, `--gemas-hora N`, `--semilla N` misma suerte, `--params` para probar fuerza de héroes sin rearmar), `heroes.js` (banco: qué parte del ejército vale cada héroe), `calib.js`, `run_all.js`; informes en `out/informe*.md`. El SIMAPI usa un **reloj virtual** (los `setTimeout` corren en tiempo de juego; sin eso las habilidades de héroe no funcionaban en simulación).
- El juego expone **`window.SIMAPI`** (final de `meta.js`) solo con `?sim=1`. **Es un contrato estable**: si cambian nombres internos, la economía o el combate, actualizar ese bloque, no los scripts. Los scripts lo verifican al arrancar.
- **GitHub Actions** lo corre solo en cada push a `main` que toque `game/src`, `game/build.py` o `game/tools/sim` (partida + banco de héroes). Modos a mano (`modo`): `normal`, `heroes`, `cada-heroe` (21 partidas, una por héroe), `compras` (gratis/legendario/mítico 1★/5★ × 5 semillas × 2 bandos = 40 máquinas); `target`/`real_min` para partidas largas (100 → real_min 80). Lanzar (solo REST): `gh api -X POST repos/mixer000/king/actions/workflows/simulacion.yml/dispatches -f ref=main -f inputs[modo]=compras`; se puede lanzar sobre una rama (`ref=`) para probar sin publicar. Leer resultados por los registros de cada trabajo (`gh api repos/mixer000/king/actions/jobs/<id>/logs`); los artefactos no se pueden bajar desde esta sesión.
- `sim40.js` usa por defecto la **IA lista**: fusiona hacia una mezcla equilibrada sin romper combos, mejora según lo que traen las próximas oleadas, entrena héroes, elige el mejor equipo de 3 (vínculos incluidos) y la formación con más poder, reclama misiones/ruta/calendario/pase, usa x10 gratis, gasta todo al estar trabada y **renace** tras la 40 si lleva 6 min trabada y gana ≥30% más esencias. El informe trae **diagnóstico de muros**. `--ia simple` = solo "Mejorar todo".
- Prueba de combate aislada: `SIMAPI.fightArmy(w, own[9], lvl[9])` (útil para diagnosticar muros). Capturas de habilidades: `SIMAPI.demoHero(id)`, `castNow(id)`, `frame(n)`.
- Último resultado (dic 2026, IA lista mejorada): gratis llega a la 40 en ~18–25 min (un jugador real tardará más; el dueño eligió dejarlo así) y a la 100 en ~120–130 min con 3 renacimientos. Muro principal: jefe supremo de la 40 (puerta al primer renacimiento). Pendiente de la IA: adaptar la mezcla del ejército según las oleadas (hoy siempre ~35% tiradores).

## Arte (pipeline)

- Nano Banana no hace transparencia: pedir **fondo magenta plano (#FF00FF)**, o **verde (#00FF00) si el arte lleva morado/rosado**.
- Efectos: hoja 5×3 de 200×188 por cuadro → `python3 game/tools/make_fx.py <nombre>` (quita el fondo, des-mezcla, recolorea violeta en `PURP`) → `dist/<nombre>.webp`; registrar en `LAZYFX` (`script.html`), que se carga después de entrar.
- Escenarios: `python3 game/tools/make_bgs.py` (suelo escalado a 1600 de alto + espejo para repetir + decoraciones fuera del camino).
- **PixelLab** (pixel art por IA, uso comercial permitido): API `https://api.pixellab.ai` (`/v2/...`); la clave la inyecta el proxy (`Authorization: Bearer proxy-injected`). Saldo: `GET /v2/balance`. Cuenta en prueba con 40 generaciones: no gastar en pruebas. Crédito: igual que el arte propio ("Arte propio del juego").
- Habilidades con arte: botones del ejército con íconos propios (`sk_icons.png`, 6×64, PixelLab); Aria, Sssira, Lupa, Mara y Chillido ya tienen arte de PixelLab: `fx_aria`, `fx_sssira`, `fx_lupa`, `fx_loot`).

## Mercado y diseño de enganche

- **Mercado objetivo: América** (dic 2026). Antes del lanzamiento: inglés y portugués además de español; paquetes de entrada de 0,99–1,99 US$ (precios regionales de Google Play); reinicio diario propuesto a las 00:00 UTC−5 y eventos en tarde-noche de la región.
- **Jugador:** adulto casual/midcore, 3–6 sesiones cortas al día; se engancha con ejército que crece, colección de héroes y jefes superados; se va si se traba sin pista, si no pasa nada nuevo o si se acaba el contenido. >95% no paga.
- **Metas (medidas por el "medidor de enganche" del simulador):** intentos por jefe ≤2 inicio / ≤3 medio; trabado ≤5 min inicio / ≤15 medio; sin logros ≤2 min inicio / ≤5 medio; novedad cada sesión al inicio y cada 1–2 días en el medio; cofre de ausencia lleno en 2 h (inicio) a 4 h. Etapas: inicio días 1–3 (oleadas 1–40), medio semanas 1–4 (40–150 con renacimientos), avanzado mes 2+.
- **Hoy (sim por días, 3×15 min):** demasiado rápido (oleada 90 el día 2) porque el oro de ausencia es ~90% del total; todo se desbloquea antes de la 25. Pendiente: frenar el ritmo y sumar contenido de juego medio.

## Pendientes

- Enseñar a fusionar: los jugadores que no fusionan se traban en la 34–35 (ver simulador). Idea: aviso "tu ejército tiene demasiada infantería, fusiona".
- Aviso de fichas para evolucionar ("te faltan N fichas").
- Lanzamiento: cuenta de Google Play (el dueño aún no paga los 25 USD), app TWA con PWABuilder, poner la huella SHA-256 en `wrangler.jsonc` (`ANDROID_SHA256`) para assetlinks, `TEST_SHOP="0"` cuando haya compras reales, anuncios reales, política de privacidad.
- Ideas en espera (después del lanzamiento): bajas visibles en el suelo y MVP tras el jefe, reacción al aliento del Dragón, órdenes tácticas por formación, diferencias profundas entre bandos, liderazgo de héroes.
- Igualar el poder del servidor con el del juego (el servidor no cuenta el bono de formación, ~5% menos).
