# Invitación Alex's & Alan's Birthday Party

Archivos: `index.html`, `styles.css`, `script.js` y la carpeta `assets/` (deben quedar juntos).

## Cómo correrlo en VS Code
1. Abre la carpeta `invitacion-alex` en VS Code (Archivo > Abrir carpeta).
2. Instala la extensión **Live Server** (VS Code te la sugiere al abrir la carpeta).
3. Clic derecho en `index.html` > **Open with Live Server**.

También funciona abriendo `index.html` con doble clic en el navegador.

## Notas
- La foto, el pastel, los globos y las estrellas están en `assets/` como PNG con fondo transparente.
- El formulario pide **Nombre** y **Asistencia** (`Sí vendrá` / `No vendrá`) y los envía a Formspree (`https://formspree.io/f/xjygapew`); requiere internet. Para usar tu propio formulario cambia el ID en el `action` del `<form>` de `index.html`.
- Las tipografías vienen de Google Fonts y también requieren internet.
- La canción está en `assets/cancion-22.mp3` y suena en bucle sin botón. Los navegadores solo permiten el sonido después del primer toque o clic de la persona, así que empieza en ese momento.
- **Dress Code:** sección al final de la página (`<section class="dress">` en `index.html`). El texto está en el párrafo `.dress-text`; la paleta son 10 `<li class="sw">` (blanco a negro) y cada tono se cambia en su `--c`.
