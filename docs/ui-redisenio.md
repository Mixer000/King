# Rediseño de la interfaz (UI) — plan del director de arte

Objetivo: que un jugador nuevo entienda la pantalla en 5 segundos. Menos botones a la vista, un solo foco por momento, todo adaptable a cualquier pantalla.
Referencias del dueño: idle RPG verticales del género (perfil compacto arriba a la izquierda, campo de batalla limpio, barras de habilidades abajo, panel inferior con sub-pestañas). **Tomamos las convenciones de distribución, no el arte ni el aspecto de ningún juego concreto**: se mantiene el tema propio (paneles nocturnos, marcos dorados, pixel art).

Decisiones del dueño:
- Sí al **desbloqueo progresivo**.
- Lo más visible para vender: **las ofertas**.
- **Responsive**: debe verse bien en cualquier teléfono (de 320 a 480 px de ancho) y en tablets.
- Íconos: por ahora los actuales; luego se reemplazan por las hojas de Nano Banana (prompts ya entregados).

## 1. Pantalla de combate (de arriba abajo)

| Zona | Contenido | Notas |
|---|---|---|
| Perfil (arriba izq.) | Bloque compacto: avatar con nivel, nombre, **poder** en una barrita (verde si ≥ recomendado, ámbar 75–100%, rojo < 75%). Debajo, en la misma columna: oro y gemas (con "+" que abre la tienda) | Reemplaza la barra superior actual. Al tocar: perfil/cuenta |
| Ofertas (arriba der.) | **Botón "Ofertas"** destacado (cofre/regalo animado, temporizador si la oferta vence) + ⚙ ajustes pequeño | Prioridad de venta del dueño. Sonido, cuenta y créditos van dentro de ⚙ |
| Oleada (arriba, centro) | "Tundra · Oleada 40" + **una sola barra** (progreso o vida del jefe con su nombre) con el ícono de jefe al final (botón de revancha cuando corresponde) + pastilla "14/20" o "Jefe en 3" debajo | Sin "Recomendado" aparte: lo dice el color del poder |
| Campo de batalla | **Limpio**: tropas, números de daño, como máximo 1 globo. Sin columnas laterales de botones | Se eliminan sideB/sideR |
| Guía (abajo der., sobre las habilidades) | La tarjeta de misión/guía actual (con manito cuando hay recompensa) | Ya existe; queda como único elemento flotante |
| Fila de combate | `[Auto] [héroe1][héroe2][héroe3] [hab1][hab2][hab3] [x2] [☰]` en una sola fila; héroes con **anillo de carga** (sin números), brillan al estar listos | ☰ abre el menú de todo lo demás |
| Navegación | `Ejército · Héroes · **Invocar** (grande, al centro, con insignia de tiradas gratis) · Aventuras · Tienda` | Al abrir un panel, el botón central se vuelve ✕ (ya funciona así) |

**Menú ☰** (hoja inferior con íconos en cuadrícula y puntos rojos): Eventos (Pase, Diario, Ruta de 7 días, Calendario), Misiones, Ranking, Reino, Bestiario, Historia, Ajustes.
**Aventuras**: Torre, Jefe mundial, Arena (cada una como tarjeta, bloqueadas con candado hasta su oleada).

## 2. Paneles (hoja inferior)

- Ocupan ~55% de alto; el combate sigue visible arriba (la cámara ya se recentra).
- **Sub-pestañas abajo del panel** (como la convención del género), una sola acción principal grande.
- **Ejército**: `Tropas | Formación | Combos`.
  - Tropas: **una fila por tropa** (retrato con borde de rareza, nombre, Nv, estrellas de veteranía, botón grande "Mejorar · 920🪙"); al tocar la fila → detalle (rasgo, clase y contra qué es fuerte, fichas y evolución con barra, botón "3→1" explicado como "Fusionar").
  - Arriba del listado: x1/x10/x100 y "Mejorar todo" fijo abajo.
  - Reemplazar textos confusos: "2/50 tropas" → "En campo 48 · Cuartel 50"; "0 en filas" → quitar; "Fichas 7/8 · evoluciona en nv 5" → barra "Evolución: 7/8 fichas ✓ Nv 5".
- **Héroes**: `Equipo | Héroes | Vínculos`.
- **Invocar**: pantalla completa propia (fondo de portal, pestañas Tropas/Héroes/Destacado, nivel de invocación con barra, botones **Ver anuncio (3/3) · x1 · x10**).
- **Tienda**: ofertas arriba en tarjetas grandes; luego gemas; luego aspectos.

## 3. Desbloqueo progresivo

| Oleada | Aparece |
|---|---|
| inicio | Combate, Ejército, Invocar, Tienda/Ofertas |
| 3 | Héroes (y fila de héroes) |
| 5 | Misiones y guía, Diario |
| 8 | Formación |
| 10 | Combos de clase, Pase |
| 12 | Aventuras: Torre |
| 15 | Reino |
| 20 | Arena, Ranking |
| 25 | Jefe mundial |

- Lo bloqueado **no se muestra** (o en Aventuras, tarjeta con candado y "Oleada N").
- Al desbloquear: aviso "¡Nuevo!" una vez + punto rojo + flecha/manito al botón.
- Jugadores que ya pasaron esas oleadas: todo desbloqueado de inmediato, sin avisos en cadena.

## 4. Reglas de claridad

- **Una sola cola de avisos**: cartel, recompensa, globo, logro y ventanas nunca se superponen; uno a la vez. Al derrotar un jefe: el combate se oscurece y aparece **una** tarjeta de recompensa con "Continuar".
- Nada de nombres de héroe flotando sobre el título (los nombres solo en la fila de héroes o al lanzar habilidad).
- Números siempre con unidad o ícono; sin abreviaturas sin explicar.
- Corregir: nombres duplicados en la Arena ("Guardián de la Arena · Guardián de la Arena").

## 5. Responsive

- Diseñar para **360×740** y comprobar en 320×640, 412×915, 480×1000 y tablet 768×1024.
- Tamaños con `clamp()` y unidades relativas; respetar `env(safe-area-inset-*)`.
- En pantallas anchas (tablet/escritorio): la columna del juego con ancho máximo ~480 px centrada y el fondo del escenario extendido a los lados.
- Botones táctiles de al menos 44 px; texto mínimo 11 px.
- Verificar con capturas de Playwright en cada tamaño (sin superposiciones, sin texto cortado).

## 6. Orden de trabajo sugerido

1. Barra superior nueva (perfil + monedas + Ofertas + ⚙) y quitar columnas laterales → menú ☰.
2. Fila de combate única y navegación de 5 con Aventuras y Tienda.
3. Cola única de avisos y tarjeta de recompensa de jefe.
4. Panel Ejército con sub-pestañas y filas.
5. Desbloqueo progresivo.
6. Pantalla de Invocar y Tienda con ofertas primero.
7. Pasada responsive en todos los tamaños.
