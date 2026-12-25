# 1% — app móvil (v0.1)

Diario visual de disciplina, local-first. Sin backend: las fotos viven en el
dispositivo (`expo-file-system`) y los metadatos en SQLite (`expo-sqlite`).

## Arrancar

```bash
npm install
```

```bash
npx expo start
```

## Estructura

```
src/
  app/              Rutas (Expo Router)
    _layout.tsx     SQLiteProvider + tema oscuro
    (tabs)/
      index.tsx     Hoy
      diario.tsx    Diario (pendiente)
      circulo.tsx   Círculo / Ajustes (pendiente)
  components/       UI reutilizable
  database/db.ts    Esquema, migraciones y consultas
  storage/photos.ts Fotos en el dispositivo
  services/types.ts Contratos para la v0.2 (Drive, Supabase)
  theme.ts          Colores
```
