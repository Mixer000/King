# Traspaso de sesión (2026-12-14)

## Estado
- `main` (publicado):
  - HUD v4 con correcciones y carga completa con barra.
  - Nueva animación de Maese Tinta.
  - 5 jefes supremos con mecánicas y arte de Escorpión, Reina y Gigante.
  - Ajustes de torre y música propia.
- Rama **`claude/mitico-v2`** (NO publicada):
  - Equilibrio mítico: `RMULT` mítico 2,8; `HSTAR` mítico 1,18; pasivas míticas 30% y legendarias 25%; `SPAS` [.25,.25,.25,.2,.15]; `HADJ` mínimo 0,85 (Aldric 0,9).
  - Vorthak pasa a Guerrero, con explosión al caer enemigos (100% de su ataque, +25% por estrella).
  - Golpe anti-estancamiento de jefes (20% de la vida cada 6 s, ignora defensas).
  - Fatiga de Arena desde los 25 s.
  - Míticos nuevos de Monstruos, Zzarya y Bael'Gor (sin arte: usan el sprite de Vorthak; `MYTH_READY` sin ellos).
  - `SIMAPI.bossState()`.
  - Informes para Gemini: `docs/sistema-heroes.md` y `docs/cambios-mitico.md`.
- El repositorio ahora es **público** (Actions gratis).

## Publicado (14-dic)
- `claude/mitico-v2` fusionada en `main`, servidor desplegado, build e809ca4a75.
- Simulación compras (minutos a la 40, promedio H/M): gratis 32/36 · legendario 24/38 · mítico 1★ 15/11 · mítico 5★ 9/9. Hasta la 35 todos van parejos (7–11 min); la diferencia es el supremo de la 40 (gratis/legendario se traban 15–30 min). Legendario queda bajo la meta (×1,1 en vez de ×1,4–1,6) y mítico sobre la meta (×2,6 y ×3,8). Pip 5★ no se pegó en la 20 (5/5).
- Simulación días (14 días): Humanos 225, Monstruos 150–160 → Monstruos va bastante más lento. Muros de 2 h en el juego medio.

## Pendiente inmediato
1. Decidir con el usuario si ajustar legendario (más fuerte contra jefes) y mítico (algo menos), y revisar por qué Monstruos va más lento.
2. Cuando el usuario mande el arte de Zzarya y Bael'Gor:
   - Hoja de 5 filas × 6 (quieto, caminar, atacar, lanzar, golpe recibido), de perfil mirando a la derecha. Procesarla con `game/tools/sidehero.py`.
   - Retratos `h_<id>_por`.
   - Efectos 5×3 con `make_fx.py`.
   - Agregarlos a `MYTH_READY` y, si corresponde, a `HPOR`/`CASTK`.

## Pendientes de diseño (aprobados o propuestos)
- Pase Mítico de 4,99 US$: 150 fragmentos en 30 días.
- Copias por estrella escalonadas para común y raro (2, 4, 8, 15); hitos de estrella.
- Habilidades propias de Monstruos (hoy espejadas de Humanos).
- Comandantes de las oleadas 45 y 55 traban 17–18 min sin pista.
- Sin renacer, el juego se frena del todo pasada la 70: avisar claro cuándo renacer.
- Reglas de torre escudo, gigantes, furia y regen: medirlas mejor (modo `torre`).
- Paleta "Enseñar a fusionar" (propuesta sin aprobar).
- Íconos de héroes con PixelLab (16 de 40 generaciones, en pausa).
