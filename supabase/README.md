# Supabase — Control Figus

## Cómo encaja con la app

| Hoy (local) | En Supabase |
|-------------|-------------|
| `figus-mundial-2026.json` (Electron) | columna `counts` (JSON) |
| `localStorage` clave `figus-mundial-2026-v1` | misma columna `counts` |
| `figus-sheet-view-filter-v1` | columna `sheet_view_filter` |

Cada usuario autenticado tiene **una fila** en `figus_collections`. La app (fase 2) leerá y guardará ahí para sincronizar en PC, Android y navegador.

---

## Paso 1 — Proyecto Supabase

La app ya incluye la URL y la clave pública en `supabase-config.js` (raíz del proyecto).

Si cambiás de proyecto, editá ese archivo y volvé a empaquetar la app.

---

## Paso 2 — Activar login (recomendado: email)

1. **Authentication** → **Providers** → activá **Email**.
2. Opcional: desactivá “Confirm email” en desarrollo para probar más rápido.
3. Creá tu usuario: **Authentication** → **Users** → **Add user** (email + contraseña).

Copiá el **User UID** (UUID) de ese usuario: lo necesitás para importar datos viejos.

---

## Paso 3 — Crear la tabla

1. **SQL** → **New query**.
2. Pegá y ejecutá todo el contenido de `schema.sql`.

---

## Paso 4 — Importar figuritas actuales

1. Abrí en el navegador: `tools/migrar-figus-supabase.html` (doble clic o “Abrir con”).
2. Cargá tu JSON:
   - Archivo de PC: `%APPDATA%\control-figus-mundial-2026\figus-mundial-2026.json`
   - O pegá el JSON / exportá desde localStorage (la herramienta explica cómo).
3. Pegá tu **User UID** de Supabase.
4. Copiá el SQL generado.
5. En Supabase → **SQL** → pegá y **Run** (como admin del proyecto, RLS no bloquea el editor SQL).

---

## Paso 5 — Verificar

En **Table Editor** → `figus_collections` deberías ver una fila con tu `user_id` y el JSON en `counts`.

---

## Fase 2 (siguiente)

Integrar en `renderer.js`:

- `@supabase/supabase-js`
- Pantalla de login (email/contraseña)
- Al iniciar sesión: `select` de tu fila; al cambiar figuritas: `upsert` con debounce
- Caché local opcional si no hay red

No subas la **service_role key** a la app; solo la **anon key** en el cliente (con RLS activo).
