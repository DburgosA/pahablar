# PaHablar · Spanish AAC for Android

[Español](../README.md) · [MIT license](../LICENSE)

PaHablar is an augmentative and alternative communication (AAC) app for people who want to communicate using Spanish text and speech. The board starts empty. Users choose their own vocabulary without creating an account.

<img src="frases.png" alt="Three sample Spanish phrases below the quick speech field" width="270"> <img src="crear.png" alt="Creating a phrase and choosing a color" width="270">

*Mobile browser previews with fictional examples. The app interface is in Spanish.*

## Try it

- Type a one-time message and tap **Reproducir** to speak without adding it to the board.
- Tap **Crear frase**, enter up to 120 characters, optionally choose a color and tap **Guardar frase**.
- Tap a card to show it in large text and request speech. Tap **Repetir** to repeat it.
- Long-press a card to edit or delete it. **Organizar frases** also exposes these controls and lets you reorder cards.

The board is stored locally using Android Preferences or browser localStorage. Clearing app data can erase it. The Android build includes the interface and declares Internet permission. Speech depends on the device or browser engine. Install a Spanish voice and test in airplane mode before relying on offline speech.

## Build and contribute

Use Node.js 24. From the repository root run `npm ci` and `npm run dev`, then open [localhost:5173](http://localhost:5173). Run `npm test`, `npm run typecheck` and `npm run build` before submitting changes.

Android builds require JDK 21, SDK Platform 36 and Build Tools 36.0.0. Set ANDROID_HOME and run `npm run cap:build:debug` on Linux or macOS. See the [Windows instructions](../README.md#generar-un-apk-de-prueba). Successful [Actions builds](https://github.com/DburgosA/pahablar/actions/workflows/build-apk.yml) provide a temporary debug APK artifact.

Please report accessibility barriers and bugs in [Issues](https://github.com/DburgosA/pahablar/issues/new/choose). Include the device, steps, expected and actual behavior. Use fictional phrases and remove personal information. Contributions in English or Spanish are welcome.
