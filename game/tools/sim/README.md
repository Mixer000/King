# Simulaciones de equilibrio

Dos scripts que juegan **el juego real** (el mismo `game/dist/index.html`) en un Chrome invisible y con el tiempo acelerado. No tocan el servidor ni tu cuenta: crean una partida local nueva cada vez.

| Script | Qué hace | Tarda |
|---|---|---|
| `sim40.js` | Un jugador automático juega desde la oleada 1 hasta la meta (40) y anota tiempos, muros, poder, niveles, veteranía y combos | 3–10 min |
| `calib.js` | Para cada oleada busca el nivel mínimo con el que se gana y lo compara con el "poder recomendado" | ~30 s por oleada |

## Preparar (una sola vez)

Requisitos: Node.js 18 o más nuevo.

```bash
cd game/tools/sim
npm init -y        # solo si no hay package.json
npm i -D playwright
npx playwright install chromium
```

Antes de simular, arma el juego para que `game/dist` esté al día:

```bash
python3 game/build.py
```

## Ejecutar

Desde la raíz del repositorio:

```bash
# Partida completa, Humanos (0) y Monstruos (1)
node game/tools/sim/sim40.js --fac 0
node game/tools/sim/sim40.js --fac 1

# Calibración de dificultad, oleadas 2 a 40
node game/tools/sim/calib.js --fac 0 --waves 2-40
```

Opciones:

- `--fac 0|1`: bando (0 = Humanos, 1 = Monstruos).
- `--target 40`: oleada meta (`sim40.js`).
- `--max-min 150`: minutos de juego simulados como máximo (`sim40.js`).
- `--waves 10,20,30` o `--waves 2-40`: oleadas a medir (`calib.js`).
- `--out carpeta`: dónde guardar los resultados (por defecto `game/tools/sim/out`).

Las dos simulaciones pueden correr al mismo tiempo en terminales distintas.

## Resultados

En `game/tools/sim/out/`:

- `informe_sim_0.md`, `informe_sim_1.md`, `informe_calib_0.md`: **informes cortos para pegarle a Claude.**
- `sim_*.json`, `calib_*.json`: datos completos, por si hace falta más detalle.

### Cómo leer el informe

- **Muros:** oleadas donde el jugador se quedó trabado más de 4 minutos. Lo ideal es que solo aparezcan en algunos jefes y que duren menos de 10 minutos.
- **Relación (calibración):** poder necesario dividido por el recomendado. Lo ideal es 0,6 a 1,0. Si es mayor a 1,3, el recomendado engaña al jugador.
- **⚠ pico:** una oleada que pide 2 o más niveles por encima de sus vecinas.

## Por qué no se rompe con los cambios del juego

El juego tiene una **puerta para simulaciones** (`window.SIMAPI`, al final de `game/src/meta.js`), que solo existe si la página se abre con `?sim=1`. Los scripts usan **únicamente** esa puerta: no dependen de la pantalla de inicio, de los botones ni de los nombres internos del código.

- Si cambias equilibrio, arte, textos, pantallas, tropas, héroes o jefes, los scripts **siguen funcionando sin tocarlos**.
- Si se reescribe una parte interna (por ejemplo la economía o el combate), solo hay que ajustar ese bloque de `meta.js` para que la puerta siga respondiendo igual. Los scripts no cambian.
- Al arrancar, el simulador **revisa la puerta**. Si falta algo, se detiene con un mensaje claro, por ejemplo: *"La puerta de simulación cambió… Falta: refill"*, en vez de fallar en silencio.

## Para Antigravity (u otra herramienta)

Instrucción sugerida:

> Ejecuta `python3 game/build.py`, luego `node game/tools/sim/sim40.js --fac 0` y `node game/tools/sim/sim40.js --fac 1`. Pégame el contenido de `game/tools/sim/out/informe_sim_0.md` e `informe_sim_1.md`.

Si el juego cambia de forma importante (pantalla de inicio, botones de la cuenta o del bando), puede que haya que ajustar `startGame()` en `common.js`.
