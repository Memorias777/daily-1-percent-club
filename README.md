# 1% — diario de disciplina

Una foto y una nota al día, con racha. Android, iOS y web desde un solo código (Expo).
Sin cuentas ni servidor: los datos se quedan en el dispositivo.

## Arrancar

```bash
npm install
```

```bash
npx expo start
```

Para la web en tu computadora: `npm run web`.

## Mapa del código

| Qué | Dónde |
| --- | --- |
| Pantallas (Hoy, Diario, Círculo, privacidad) | `src/app/` |
| Reglas de racha y tipos | `src/database/model.ts` |
| Datos en el teléfono (SQLite + archivos) | `src/database/db.ts`, `sqlite.ts`, `src/storage/photos.ts` |
| Datos en la web (IndexedDB) | `src/database/db.web.ts` |
| Contratos para la v0.2 (Drive, Supabase) | `src/services/types.ts` |
| Material y guía para Play Store | `store/` |

Las fotos de la web y las del teléfono son independientes: no se sincronizan.

Después de cualquier cambio corre `npm run check` (revisa tipos y corre las pruebas).

## Publicar la web

Se publica en <https://memorias777.github.io/daily-1-percent-club> cuando algo entra a `main`
(ver `.github/workflows/web.yml`). En Settings > Pages, "Source" debe ser **GitHub Actions**.
Con el repositorio privado, GitHub Pages necesita un plan de pago.

## Publicar en Play Store

Ver [store/PLAY_STORE.md](store/PLAY_STORE.md).
