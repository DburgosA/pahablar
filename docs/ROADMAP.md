# Próximos pasos

Estas prioridades están abiertas a comentarios. No hay resultados de pruebas con usuarios publicados aquí.

| Prioridad | Cómo comprobar el resultado |
| --- | --- |
| Validar el uso sin conexión | Con una voz española instalada, reproducir y repetir una frase en modo avión tras reiniciar la app. |
| Revisar la navegación con TalkBack | Poder crear, reproducir, editar y reordenar frases sin depender del color ni de mantener pulsada una tarjeta. |
| Preparar la primera distribución firmada | Documentar versión, cambios y dispositivos probados. Comprobar que una actualización firmada con la misma clave conserva las frases. |

## Prueba manual antes de distribuir

Usa un perfil de prueba con datos ficticios. Registra el commit, modelo, versión de Android, motor de voz y resultado de cada paso.

- [ ] Crear dos frases con tildes. Cambiar el orden, cerrar y abrir. Verificar texto, color y orden.
- [ ] Reproducir una frase rápida. Confirmar que no se agregó al tablero.
- [ ] Tocar una tarjeta y repetir con y sin red. Si falta la voz, comprobar que el texto sigue visible.
- [ ] Aumentar el tamaño de fuente y navegar con TalkBack. Comprobar nombres, orden del foco y acceso a Guardar.
- [ ] En Ajustes, cancelar el borrado total y comprobar que ambas frases siguen disponibles.
- [ ] Solo en el perfil de prueba, confirmar el borrado y comprobar que el tablero sigue vacío al volver a abrir.

Una compilación de depuración sirve para pruebas. Para distribuir una versión en Android Studio, usa Generate Signed App Bundle / APK y conserva la clave de firma fuera del repositorio.
