# Simulaciones de equilibrio

Dos scripts que juegan **el juego real** (el mismo `game/dist/index.html`) en un Chrome invisible y con el tiempo acelerado. No tocan el servidor ni tu cuenta: crean una partida local nueva cada vez.

| Script | Qué hace | Tarda |
|---|---|---|
| `sim40.js` | Un jugador automático juega desde la oleada 1 hasta la meta (40) y anota tiempos, muros, poder, niveles, veteranía y combos | 3–10 min |
| `calib.js` | Para cada oleada busca el nivel mínimo con el que se gana y lo compara con el "poder recomendado" | ~30 s por oleada |

## Preparar (una sola vez)

Requisitos: **Node.js 18+** y **Python 3**.

```bash
cd game/tools/sim
npm run setup      # instala Playwright y Chromium
```

## Ejecutar

```bash
cd game/tools/sim
npm run sim          # arma el juego y simula Humanos y Monstruos hasta la oleada 40 (5–25 min)
npm run sim:rapida   # versión corta, hasta la oleada 20
npm run calib        # calibración de dificultad, oleadas 2 a 40
```

El resultado completo queda en `out/informe.md`: **eso es lo que hay que pegarle a Claude.**

Comandos sueltos, con opciones:

```bash
node sim40.js --fac 0 --target 40 --max-min 150   # 0 = Humanos, 1 = Monstruos
node sim40.js --fac 0 --ia simple                  # IA antigua (no fusiona ni entrena héroes), para comparar
node calib.js --fac 1 --waves 10,20,30            # o --waves 2-40
```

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

Si el simulador se detiene diciendo que "la puerta de simulación cambió", pídele a Claude que actualice el bloque SIMAPI de `game/src/meta.js`.
