# PaHablar · Comunicador AAC

[English](docs/README.en.md) · [Cómo contribuir](CONTRIBUTING.md) · [Compilaciones Android](https://github.com/DburgosA/pahablar/actions/workflows/build-apk.yml) · [Licencia MIT](LICENSE)

PaHablar es una aplicación de comunicación aumentativa y alternativa (CAA) para Android. Permite preparar frases en español, mostrarlas en pantalla y pedir al dispositivo que las lea en voz alta. Cada persona decide qué frases guardar. No se necesita una cuenta.

<img src="docs/frases.png" alt="Tablero con tres frases de ejemplo y un campo para hablar sin guardar" width="270"> <img src="docs/crear.png" alt="Formulario para guardar la frase Gracias y elegir un color" width="270">

*Vista web en formato móvil. Las frases son ejemplos ficticios. El tablero comienza vacío.*

## Primera conversación

1. Para decir algo una sola vez, escribe en **Escribir una frase** y pulsa **Reproducir**. El texto no se agrega al tablero.
2. Para guardar una frase frecuente, pulsa **Crear frase**, escribe hasta 120 caracteres, elige un color si quieres y pulsa **Guardar frase**.
3. Toca una tarjeta para mostrar el texto en grande y escucharlo. Pulsa **Repetir** para volver a decirlo.
4. Mantén presionada la tarjeta para editar o borrar. También puedes abrir **Organizar frases** para acceder a esas opciones y cambiar el orden con las flechas.

## Datos y voz sin conexión

El tablero se guarda localmente con Capacitor Preferences en Android o con localStorage en la web. Borrar los datos de la aplicación puede eliminar las frases. No hay sincronización con un servidor de PaHablar.

El APK incluye la interfaz y el manifiesto generado por Capacitor declara permiso de Internet. La lectura usa el motor de voz del dispositivo en español (es-ES) o, si está disponible, la síntesis del navegador. Algunas voces necesitan red. Para usar la voz sin conexión, descarga una voz en español y prueba una frase en modo avión antes de depender de ella.

## Probar la versión web

Instala Node.js 24 con npm. Ejecuta en la raíz del repositorio:

```sh
git clone https://github.com/DburgosA/pahablar.git
cd pahablar
npm ci
npm run dev
```

Abre [localhost:5173](http://localhost:5173). La vista web sirve para desarrollo. Las pruebas de voz nativa requieren Android.

## Generar un APK de prueba

En [GitHub Actions](https://github.com/DburgosA/pahablar/actions/workflows/build-apk.yml), abre una ejecución correcta de **Build APK** y descarga **pahablar-debug** desde **Artifacts** mientras esté disponible. Es una compilación de depuración.

Para compilar localmente, instala JDK 21 y Android SDK Platform 36 con Build Tools 36.0.0. Configura ANDROID_HOME y ejecuta npm ci. En Linux o macOS usa `npm run cap:build:debug`. En Windows con PowerShell:

```powershell
npm run build
if (-not (Test-Path android)) { npm run cap:add:android }
npm run cap:sync
Set-Location android
.\gradlew.bat assembleDebug
```

El resultado queda en `android/app/build/outputs/apk/debug/app-debug.apk`. Para abrir el proyecto generado en Android Studio, ejecuta `npm run cap:open:android` desde la raíz. En Colab con los mismos requisitos instalados, usa `bash build-apk-colab.sh` desde el clon y descarga el APK desde el explorador de archivos.

## Desarrollo

React y TypeScript forman la interfaz. Vite genera la web en `dist/public` y Capacitor la integra en Android. Las funciones de [almacenamiento](src/lib/aac-storage.ts) y [voz](src/lib/aac-speech.ts) están separadas de la [interfaz](src/App.tsx).

Consulta la [guía de contribución](CONTRIBUTING.md) y las [prioridades y pruebas de Android](docs/ROADMAP.md). Para informar un problema, usa [Issues](https://github.com/DburgosA/pahablar/issues/new/choose) con frases ficticias.

El código propio de PaHablar se distribuye bajo la [licencia MIT](LICENSE). Las dependencias conservan sus respectivas licencias.
