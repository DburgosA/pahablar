# Contribuir a PaHablar

Puedes contribuir en español o inglés. Una barrera de accesibilidad se puede reportar sin escribir código.

## Informar un problema

Abre una [incidencia](https://github.com/DburgosA/pahablar/issues/new/choose). Describe qué querías comunicar, qué control utilizaste y en qué paso apareció el problema. Indica si usabas TalkBack, texto ampliado o modo avión cuando sea relevante. Usa ejemplos inventados. Omite nombres, diagnósticos, grabaciones privadas y datos de contacto.

## Proponer cambios

1. Crea una rama desde main en tu copia del repositorio. Mantén cada propuesta enfocada en un problema.
2. Con Node.js 24, instala las dependencias con `npm ci`. Si cambias dependencias, incluye package-lock.json.
3. Ejecuta las comprobaciones desde la raíz.

```sh
npm test
npm run typecheck
npm run build
```

4. Si cambias la interfaz, comprueba el flujo con teclado y pantalla táctil. Si cambias la voz o el almacenamiento, agrega una prueba en tests y revisa la [lista de Android](docs/ROADMAP.md).
5. Abre un pull request. Explica el comportamiento anterior, el resultado y qué probaste. Indica qué quedó sin verificar. No incluyas claves de firma ni datos de usuarios.

Las pruebas de Node simulan los motores de voz y el almacenamiento. Para validar pronunciación, permisos y persistencia nativa se necesita un dispositivo o emulador Android.
