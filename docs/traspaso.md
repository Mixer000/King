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

## Pendiente inmediato
1. Leer las simulaciones de GitHub sobre `claude/mitico-v2`. Usar los 2 runs más recientes de esa rama (modo `compras` y `dias`); en compras, sacar el promedio del tiempo hasta la 40 por caso y bando.
   - Meta (frente a gratis): legendario ×1,4–1,6; mítico 1★ ×1,8–2; mítico 5★ ×2,4.
   - **Revisar especialmente "mitico5 Humanos" (Pip 5★):** en una prueba local quedó pegado 30 min en el jefe de la oleada 20 (Escorpión Rey) sin perder; no se pudo reproducir. Si se repite, corregir antes de publicar.
2. Si sale bien: **el usuario pidió publicar la rama.**
   - Fusionar en `main` y rearmar con `python3 game/build.py`.
   - Desplegar el servidor (`cd server && source .cfenv && export CLOUDFLARE_API_TOKEN=proxy-injected CLOUDFLARE_ACCOUNT_ID WRANGLER_SEND_METRICS=false && npx wrangler deploy -c wrangler.toml`; `gamedata.js` ya está regenerado en la rama).
   - Hacer push y verificar `/version.json`.
   - Avisar al usuario.
3. Cuando el usuario mande el arte de Zzarya y Bael'Gor:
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
