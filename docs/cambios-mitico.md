# Informe de cambios — equilibrio de héroes míticos y legendarios

Continúa la revisión anterior del sistema de héroes de *Marcha de Legiones*. Se aplicó el "paquete A" de tus recomendaciones. Los cambios están en una rama de prueba y **todavía no están publicados**. Pido que revises si son correctos y si queda algún hueco.

## 1. Qué se cambió

| Parámetro | Antes | Ahora | Por qué |
|---|---|---|---|
| Rareza mítica (`RMULT`) | 2,4 | **2,8** | Era menor que la legendaria (2,45) |
| Aumento por estrella del mítico (`HSTAR`) | +12% | **+18%** | Era menor que el del resto (+15%) |
| Pasiva base de los míticos | +40% ataque y vida | **+30%** | Mover poder de la pasiva (invisible) a la ficha y al combate (visible) |
| Pasiva base de los legendarios (Aldric, Asterión) | +30% ataque y vida | **+25%** | Compensa la subida de su ajuste fino |
| Ajuste fino (`HADJ`) Aldric | 0,55 | **0,85** | Ningún legendario o mítico baja de 0,85 |
| Ajuste fino Asterión | 0,7 | **0,85** | Ídem |
| Ajuste fino Oriel | 0,8 | **0,85** | Ídem |
| Ajuste fino Pip y Garra | 0,75 | **0,85** | Ídem |
| Ajuste fino Vorthak | 1,15 | **1,0** | Ya no lo necesita: ahora es Guerrero |
| Rol de Vorthak | Mago (150 vida / 46 ataque base, a distancia) | **Guerrero** (320 / 42, cuerpo a cuerpo) | Su dibujo pelea con lanza |
| Efecto extra de Vorthak | ninguno | **Cada enemigo que cae explota y daña a los cercanos con el 30% de su vida máxima** | Los míticos humanos ya tenían efecto extra |

Sin cambios: el aumento por estrella de las demás rarezas (+15%), el nivel (+7% por nivel, tope 10 + 5 × rareza), la escala por oleada (`hWave`), el crecimiento de la pasiva por estrella (`SPAS`: 0,25 en general, 0,07 en el mítico) y +2% por nivel.

Detalles técnicos del efecto de Vorthak:
- Radio de 34 px; no se activa con jefes.
- Máximo 10 explosiones por cuadro, para evitar reacciones en cadena infinitas y caídas de rendimiento.
- Solo funciona mientras Vorthak está vivo en el campo.

El servidor (que calcula el poder para la Arena) usa los mismos números y se actualizará junto con el juego.

## 2. Resultado en la ficha (5★, nivel 0, oleada 40)

| Héroe | Rareza / rol | Vida antes → ahora | Ataque antes → ahora |
|---|---|---|---|
| Vorthak | Mítico, Guerrero | 4.294 → **11.449** | 1.317 → **1.503** |
| Pip y Garra | Mítico, Tanque | 9.708 → **15.815** | 411 → **669** |
| La Novia de Hierro | Mítico, Tanque | 11.908 → **17.117** | 504 → **724** |
| Maese Tinta | Mítico, Mago | 3.361 → **4.830** | 1.031 → **1.481** |
| Oriel | Mítico, Mago | 2.987 → **4.562** | 916 → **1.399** |
| Aldric | Legendario, Tanque | 8.077 → **12.481** | 342 → **528** |
| Asterión | Legendario, Guerrero | 6.326 → **7.680** | 830 → **1.008** |
| Gorrak (sin cambios) | Épico, Tanque | 12.580 | 532 |

- Multiplicador total a 5★: mítico 2,8 × 1,18⁴ = **×5,43**, antes 2,4 × 1,12⁴ = ×3,78. Legendario sin ajuste fino: 2,45 × 1,15⁴ = ×4,29.
- El daño de las habilidades se calcula como ataque del héroe × (1 + 0,3 × rareza): el mítico multiplica su ataque × 2,2. Como su ataque subió entre 15% y 60%, sus habilidades pegan proporcionalmente más.

## 3. Pasiva resultante (lo que aportan al ejército)

| Estrellas | Mítico antes | Mítico ahora | Legendario antes | Legendario ahora |
|---|---|---|---|---|
| 1★ | +40% | +30% | +30% | +25% |
| 5★ (nivel 0) | +51% | **+38%** | +60% | **+50%** |
| 5★ nivel tope | +82% (nivel 30) | **+61%** | +90% (nivel 25) | **+75%** |

**Inconsistencia detectada (sin resolver):** a 5★ la pasiva del legendario (+50%) supera a la del mítico (+38%). La causa es que la pasiva del mítico sube 7% por estrella y la del resto 25%. Antes ya ocurría (+60% contra +51%).

## 4. Cómo se está midiendo

- El simulador juega partidas completas con un jugador automático y mide cuánto acelera cada compra hasta la oleada 40, comparado con jugar gratis.
- Medición anterior (equilibrio viejo), mítico 5★: Humanos ×2,7 y Monstruos ×3,7, contra una meta de ×2,4.
- Ahora corren 3 partidas con el equilibrio nuevo: Vorthak 5★, Pip 5★ y Asterión 1★.
- La medición completa (40 partidas en GitHub) está pausada porque se acabaron los minutos gratis del mes.
- Hipótesis: el total debería quedar parecido o un poco más alto, porque la menor pasiva compensa las mejores estadísticas. Falta confirmarlo.

## 5. Pendiente (no aplicado todavía)

- Pase Mítico de 4,99 US$ (150 fragmentos en 30 días).
- Copias por estrella escalonadas para comunes y raros (2, 4, 8 y 15).
- Hitos de estrella: a 3★ mejora la pasiva y a 5★ mejora la habilidad.
- 1–2 míticos nuevos para Monstruos; hoy Humanos tiene 4 y Monstruos 1.
- Habilidades propias para Monstruos, en vez de las espejadas de Humanos.
- Mítico más grande en pantalla: tamaño ×1,45 en vez de ×1,3, con un aura más marcada.

## 6. Preguntas

1. ¿Corrijo la pasiva del mítico para que a 5★ supere a la del legendario? Por ejemplo, que crezca 15% por estrella: 30% × 1,6 = +48% a 5★. Otra opción es dar al legendario un crecimiento menor.
2. ¿Es razonable que un mítico 5★ tenga ~×1,3 las estadísticas de un legendario 5★ sin ajuste? ¿O la diferencia debería ser mayor?
3. Con tanques míticos de 15–17 mil de vida, ¿falta algo para que no se vuelvan inmortales contra los jefes? Por ejemplo, que el daño de los jefes escale distinto.
4. La explosión de Vorthak usa el 30% de la vida del enemigo que muere. ¿Es buena base, o conviene ligarla a su ataque o a sus estrellas para que crezca al subirlo?
5. ¿Hay algún efecto secundario que no estoy viendo? Por ejemplo, en la Arena PvP, donde ambos jugadores tienen héroes.
