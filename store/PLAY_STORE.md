# Publicar 1% en Google Play

## Ya está en el repositorio

- [x] Nombre de paquete `com.memorias777.unoporciento` (**no se puede cambiar** después de publicar)
- [x] Target Android 16 (API 36), lo trae Expo SDK 58
- [x] AAB de producción y número de versión automático (`eas.json`)
- [x] Sin permisos de micrófono, almacenamiento ni superposición
- [x] Iconos, splash, icono de 512 px y gráfico destacado de 1024×500 (`store/`)
- [x] Política de privacidad (`/privacidad`) y opción de borrar todos los datos

## Te toca a ti

1. **Cuenta de Google Play Console** (pago único de 25 USD) y verificación de identidad.
2. **Publicar la política de privacidad** en una URL pública. Si la web está en GitHub Pages:
   `https://memorias777.github.io/daily-1-percent-club/privacidad`.
   Revisa que el correo y el nombre de `src/app/privacidad.tsx` sean los que quieres mostrar.
3. **Cuenta de Expo** y primera compilación:

   ```bash
   npm install -g eas-cli
   ```

   ```bash
   eas login
   ```

   ```bash
   eas init
   ```

   APK para instalar y probar en tu teléfono:

   ```bash
   eas build -p android --profile preview
   ```

   AAB para la tienda:

   ```bash
   eas build -p android --profile production
   ```

4. **Capturas de pantalla:** mínimo 2, tomadas en tu teléfono con fotos tuyas.
5. **Crear la app en Play Console** y subir el primer AAB a mano.
6. **Prueba cerrada:** las cuentas personales creadas después del 13 de noviembre de 2023 necesitan
   12 probadores inscritos durante 14 días seguidos antes de pedir acceso a producción
   ([ayuda de Google](https://support.google.com/googleplay/android-developer/answer/14151465)).

## Ficha de la tienda

**Nombre:** 1% - Diario de disciplina

**Descripción breve:** Una foto al día. Tu racha, tu progreso, sin likes ni ruido.

**Descripción completa:**

> 1% es un diario visual para atletas y estudiantes que quieren mejorar un poco cada día.
>
> • Registra tu 1% con una foto, una categoría (Deporte, Código, Estudio, Otro) y una nota breve.
> • Mira crecer tu racha.
> • Repasa tu camino en una línea de tiempo.
>
> Sin cuenta, sin anuncios, sin likes ni comentarios. Tus fotos y notas se quedan en tu teléfono.
> Ten en cuenta que, si desinstalas la app o cambias de teléfono, se pierden.

**Categoría:** Productividad

## Formularios de Play Console

| Formulario | Respuesta |
| --- | --- |
| Seguridad de los datos | No se recopilan ni se comparten datos (todo se procesa en el dispositivo) |
| Anuncios | No |
| Acceso a la app | Todo disponible sin iniciar sesión |
| Clasificación de contenido | Sin violencia, compras ni contenido compartido entre usuarios |
| Público objetivo | 13 años o más |
| Apps de salud | No ofrece funciones de salud |

Estas respuestas valen para la v0.1. Si añades Drive o el feed, hay que actualizar la política y
los formularios, y el feed exigirá cuentas, borrado de cuenta y moderación (reportar y bloquear).
