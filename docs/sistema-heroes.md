# Sistema de héroes — Marcha de Legiones (para revisión)

Juego idle de ejércitos en pixel art para móvil (gacha, héroes, jefes, Arena PvP, micropagos). Mercado: América. >95% de los jugadores no paga. El jugador maneja un **ejército de tropas** (hasta 150 unidades, 9 tipos que se mejoran con oro) y un **equipo de 3 héroes** que pelean junto a las tropas. Hay 2 bandos: **Humanos** y **Monstruos**, cada uno con sus propios héroes.

Pido revisar si el sistema es coherente, si cada rareza vale lo que cuesta conseguirla y si hay huecos de diseño. Al final hay preguntas concretas.

---

## 1. Lista de héroes

Rarezas: 0 Común · 1 Raro · 2 Épico · 3 Legendario · 4 Mítico.

### Humanos (11)

| Héroe | Rareza | Rol | Pasiva (al ejército) | Habilidad activa |
|---|---|---|---|---|
| Tobías | Común | Tanque | +10% vida a cuerpo a cuerpo y tanques | Muro de escudos: tus tropas reciben la mitad de daño 7 s |
| Nell | Común | Tirador | +10% daño a distancia | Lluvia certera: golpe ×4 a 10 enemigos |
| Kiri | Raro | Tirador | +25% daño a distancia | Flecha lunar: atraviesa una fila (×4) |
| Bram | Raro | Mago | +25% daño mágico | Meteoro arcano: 8 rayos en área (×3 c/u) |
| Mara | Raro | Asesino | +20% oro por enemigo | Abordaje: golpe ×4 a 6 enemigos y oro ×2 por 10 s |
| Aria | Épico | Guerrero | +20% ataque a todo el ejército | Torbellino: ×5 a los cercanos |
| Lumen | Épico | Soporte | +40% curación y +15% vida | Milagro: cura a todos y revive hasta 10 caídos |
| Aldric | Legendario | Tanque | +30% ataque y +30% vida | Juicio del Rey: ×6 a todos los enemigos |
| Maese Tinta | Mítico | Mago | +40% ataque y vida · cada oleada dibuja 3 soldados de tinta | Página en Blanco: ×5 a una fila y los ralentiza 4 s |
| Pip y Garra | Mítico | Tanque | +40% ataque y vida · Garra recibe 30% menos daño y Pip cura | ¡Garra, aplasta!: ×7 en área |
| La Novia de Hierro | Mítico | Tanque | +40% ataque y vida · absorbe el primer golpe mortal de cada oleada | Votos Eternos: nadie muere 5 s y −40% daño recibido |
| Oriel | Mítico | Mago | +40% ataque y vida · habilidades de héroes cargan 20% más rápido | Hora Cero: congela 3 s a los enemigos; al volver reciben el daño acumulado ×1,5 |

### Monstruos (9)

| Héroe | Rareza | Rol | Pasiva | Habilidad |
|---|---|---|---|---|
| Grub | Común | Tanque | +10% vida a cuerpo a cuerpo y tanques | Panza de hierro (= Muro de escudos) |
| Chillido | Común | Asesino | +10% oro por enemigo | Saqueo veloz (= Abordaje) |
| Sssira | Raro | Guerrero | +25% ataque a cuerpo a cuerpo y rápidos | Lanza venenosa (= Flecha lunar) |
| Lupa | Raro | Asesino | +25% ataque y +15% vida a rápidos | Aullido: +60% ataque y velocidad al ejército 10 s |
| Huesos | Raro | Mago | +25% daño a distancia | Lluvia de almas (= Lluvia certera) |
| Gorrak | Épico | Tanque | +20% ataque a todo el ejército | Rompecráneos (= Torbellino) |
| Morgana | Épico | Soporte | +40% curación y +15% vida | Noche eterna (= Milagro) |
| Asterión | Legendario | Guerrero | +30% ataque y +30% vida | Estampida real (= Juicio del Rey) |
| Vorthak | Mítico | Mago | +40% ataque y vida (sin efecto extra) | Corona de Sombras: ×6 a todos |

Observaciones conocidas: Humanos tiene 4 míticos y Monstruos 1; los míticos humanos tienen un efecto extra en la pasiva y Vorthak no; el dibujo de Vorthak ataca con lanza (cuerpo a cuerpo) pero su rol es Mago (a distancia y frágil).

---

## 2. Estadísticas de combate

**Estadística = base del rol × rareza × ajuste del héroe × estrellas × nivel × escala de oleada**

### 2.1 Base por rol

| Rol | Vida | Ataque | Alcance | Especial |
|---|---|---|---|---|
| Tanque | 520 | 22 | 20 | −25% daño recibido, atrae enemigos |
| Guerrero | 320 | 42 | 20 | — |
| Asesino | 200 | 38 | 16 | ataque rápido, +20% crítico |
| Tirador | 170 | 40 | 145 | — |
| Mago | 150 | 46 | 120 | daño en área |
| Soporte | 230 | 16 (+30 curación) | 110 | cura |

### 2.2 Multiplicadores

| Factor | Valor |
|---|---|
| Rareza (`RMULT`) | Común 1,3 · Raro 1,8 · Épico 2,1 · Legendario 2,45 · **Mítico 2,4** |
| Ajuste fino (`HADJ`, por héroe; 1 si no figura) | Aldric 0,55 · Asterión 0,7 · Oriel 0,8 · Pip 0,75 · Tinta 0,9 · Novia 0,92 · Morgana 0,9 · Vorthak 1,15 · Lumen 1,3 · Aria 1,3 |
| Estrellas (`HSTAR`, por estrella sobre 1★) | ×1,15 (todas las rarezas) · **×1,12 mítico** → 5★ = ×1,75 (×1,57 mítico) |
| Nivel (`HLVL`) | ×1,07 por nivel |
| Tope de nivel | 10 + 5 × rareza → Común 10 · Raro 15 · Épico 20 · Legendario 25 · Mítico 30 |
| Escala de oleada (`hWave`, según la mejor oleada alcanzada) | 0,18 · e^(0,12 · (oleada − 10)) hasta la 40; desde la 40 crece 0,09 por oleada (mínimo ×0,5). Valores: oleada 10 → 0,18 · 20 → 0,6 · 30 → 2 · 40 → 6,6 · 50 → 16 |

`hWave` existe para que los héroes crezcan al mismo ritmo que los enemigos (los enemigos suben ×1,11 por oleada). Después de la 40 crece más lento a propósito, porque si no los héroes se desbocaban.

### 2.3 Ejemplo: Vorthak (mítico, Mago, ajuste 1,15) en la oleada 40

| Estado | Vida | Ataque |
|---|---|---|
| 1★ nivel 0 | 2.730 | 840 |
| 5★ nivel 0 | 4.300 | 1.320 |
| 5★ nivel 10 | 8.450 | 2.590 |
| 5★ nivel 30 | 32.700 | 10.000 |

Comparación a 5★ nivel 0 (misma oleada, en unidades relativas): Vorthak 651 vida / 200 ataque; Gorrak (épico tanque) 1.909 / 81; Asterión (legendario guerrero) 960 / 126; Huesos (raro mago) 472 / 145. **Problema detectado:** las estadísticas propias del mítico a 5★ apenas superan a épicos y legendarios.

---

## 3. Pasiva (lo que el héroe aporta al ejército)

- Solo cuentan los 3 héroes del equipo.
- Valor = pasiva base × (1 + `SPAS` × (estrellas − 1)) × (1 + 0,02 × nivel).
- `SPAS` = 0,25 para todas las rarezas, **0,07 para míticos** (porque su base ya es alta).
- Ejemplos:
  - Aria (épica, +20% ataque) a 5★ nivel 20: 20% × 2 × 1,4 = **+56%**.
  - Vorthak (+40% ataque y vida) a 5★ nivel 30: 40% × 1,28 × 1,6 = **+82%**.
- Los bonos de distintas fuentes se suman entre sí (son aditivos) y luego multiplican la estadística de las tropas.

### Vínculos (2 héroes concretos en el equipo)

| Humanos | Bono | Monstruos | Bono |
|---|---|---|---|
| Tobías + Nell | +10% vida | Grub + Chillido | +20% oro |
| Kiri + Nell | +15% daño a distancia | Lupa + Sssira | +12% ataque |
| Bram + Lumen | +12% ataque, +20% curación | Gorrak + Asterión | +15% ataque |
| Aria + Aldric | +15% ataque | Morgana + Huesos | +12% vida, +20% curación |
| Mara + Kiri | +20% oro | Grub + Gorrak | +10% vida |

---

## 4. Habilidades activas

- Cada héroe carga energía de 0 a 100: **+7 por segundo** de combate (≈14 s). Oriel lo acelera 20% y el nodo "Energía" del árbol de esencias +5% por nivel.
- Empieza cada batalla con 35 de energía.
- Se lanza tocando el retrato o en automático.
- Daño de habilidad: **A = ataque del héroe × (1 + 0,3 × rareza)**. Los multiplicadores de la tabla (×4, ×5, ×6, ×7) se aplican sobre A.
- En la mitad de los casos los dos bandos comparten el mismo efecto con distinto nombre (ver tablas).

---

## 5. Cómo se consiguen y mejoran

### 5.1 Invocación (Común a Legendario)

- Costo: 100 gemas por 1, 900 gemas por 10. Una invocación gratis al día.
- Probabilidad base: Común 50% · Raro 35% · Épico 12% · Legendario 3%.
- Cada 40 invocaciones sube el "nivel de portal" (máximo 10): +0,2% legendario y +0,5% épico por nivel.
- **Garantía:** Legendario seguro a las 60 invocaciones sin legendario. En cada x10, al menos 1 Raro.
- Portal destacado: si sale Épico, 50% de que sea el destacado (garantizado al siguiente si falla).
- **Estrellas:** cada copia repetida sube +1★ (de 1★ a 5★ son 4 copias). Una copia extra estando en 5★ se convierte en 50 gemas.
- Las invocaciones las resuelve el servidor (contra trampas).

### 5.2 Míticos (no salen en la invocación)

- Se consiguen con **fragmentos míticos**.
- Despertar (1★): 150 fragmentos.
- Subir estrella: 50 × estrella actual (1→2: 50 · 2→3: 100 · 3→4: 150 · 4→5: 200). **De 0 a 5★: 650 fragmentos.**
- Fuentes gratis:
  - Jefe mundial: 2–10 por día según el daño.
  - Algunas recompensas: pase, eventos y torre, 5–30 cada una.
- Fuentes pagas:
  - Paquete 160 fragmentos = 14,99 US$; 350 fragmentos = 29,99 US$.
  - Pack semanal con 30 fragmentos.
- Un mítico 5★ cuesta ≈ 55–60 US$, o meses jugando gratis.

### 5.3 Entrenamiento

- Cuesta oro: 300 × 1,55^nivel (nodo "Instrucción" del árbol: −5% por nivel).
- Ejemplos: nivel 10 ≈ 24k acumulado · nivel 20 ≈ 2,1M · nivel 30 ≈ 100M de oro.

### 5.4 Otros

- **Árbol de esencias** (se gana al renacer):
  - "Mando": +5% a las pasivas por nivel.
  - "Instrucción": entrenar −5% por nivel.
  - "Energía": +5% de carga por nivel.
  - "Cuarto estandarte": el mejor héroe fuera del equipo también aporta su pasiva.
- **Renacer:** el jugador conserva sus héroes, estrellas y niveles.

---

## 6. Poder y equilibrio medido

- **Poder del ejército:** (poder de las tropas × bonos) + por cada héroe del equipo √(vida × ataque) × multiplicador × hWave × 3. Se usa para el "poder recomendado" de cada oleada y para la Arena (el servidor lo calcula igual).
- **Medición con el simulador** (jugador automático, 5 semillas × 2 bandos; tiempo hasta la oleada 40 comparado con jugar gratis):

| Caso | Humanos | Monstruos | Meta |
|---|---|---|---|
| Gratis | 27 min | 34 min | 30–37 min |
| + Legendario | ×1,7 más rápido | ×1,4 | ×1,4–1,6 |
| + Mítico 1★ | ×2,4 | ×2,7 | ×1,8–2 |
| + Mítico 5★ | ×2,7 | ×3,7 | ×2,4 |

  (Hay mucha varianza entre partidas gratis: de 13 a 49 min.)

- **Conclusión del simulador:** el mítico sí acelera mucho, pero casi todo por su **pasiva** (+40% a todo el ejército). Sus estadísticas propias en la ficha se ven débiles. Un jugador que sube a Vorthak a 5★ ve números parecidos a los de un épico y siente que su inversión no rindió.

---

## 7. Preguntas para revisar

1. ¿Las estadísticas propias de un mítico deberían destacar claramente sobre un legendario a igual estrella y nivel? Hoy la rareza mítica (2,4) es menor que la legendaria (2,45) y cada estrella le sube menos (12% contra 15%).
2. ¿Conviene que el valor del mítico esté en la pasiva (invisible en su ficha) o en sus estadísticas y habilidad (visibles en combate)?
3. ¿Es razonable que el nivel pese mucho más que las estrellas (10 niveles = ×2; 4 estrellas = ×1,57 a ×1,75)?
4. Copias repetidas = +1★ hace que los comunes lleguen a 5★ muy rápido y los legendarios muy lento. ¿Está bien esa curva?
5. Desequilibrio entre bandos: Humanos 4 míticos (con efectos extra), Monstruos 1 (sin efecto extra). ¿Cómo compensar?
6. Rol de Vorthak: es "Mago" frágil pero su arte pelea cuerpo a cuerpo. ¿Cambiarlo a Guerrero?
7. ¿El costo de un mítico 5★ (650 fragmentos ≈ 55–60 US$) es razonable para el mercado latinoamericano, con paquetes de entrada de 0,99–1,99 US$?
8. ¿Qué efecto visible o "fantasía de poder" le falta a cada rareza para que el jugador sienta el salto?

Propuesta actual (sin aplicar):
- Estrellas del mítico a +20% cada una, solo para sus estadísticas propias.
- Vorthak pasa a Guerrero.
- Compensar con un leve ajuste fino para no pasar mucho de la meta de ×2,4.
