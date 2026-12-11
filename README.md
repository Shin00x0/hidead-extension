# Ocultar elementos

Extensión para Chrome, Edge y otros navegadores compatibles con extensiones de Chrome.

## Instalación local

1. Abre `chrome://extensions` o `edge://extensions`.
2. Activa el modo de desarrollador.
3. Pulsa **Cargar descomprimida** y selecciona esta carpeta. Si ya estaba instalada, pulsa el botón de recarga de la extensión y recarga la página que quieras usar.
4. Pulsa el icono de la extensión y elige **Selección inteligente** o **Selección libre**.
5. Pasa el cursor por un elemento, haz clic y confirma para ocultarlo.
6. Para volver a usar los enlaces y botones normalmente, elige **Desactivar selección**.

La insignia verde `ON` indica selección inteligente; la azul `LIB`, selección libre. Sin insignia, la selección está desactivada. El estado es independiente para cada pestaña y se reinicia al navegar o recargar.

La selección inteligente busca elementos de navegación, diálogos, ventanas emergentes y posibles anuncios. La selección libre permite elegir cualquier elemento visible, excepto la página completa. Al ocultar un diálogo, la extensión intenta quitar fondos de pantalla completa y restaurar el desplazamiento; no todos los sitios utilizan las mismas técnicas, por lo que puede ser necesario seleccionar elementos adicionales manualmente. Los elementos ocultos reaparecen al recargar. Los clics seleccionados no ejecutan su acción habitual, incluso si se cancela la confirmación.

No funciona en páginas internas del navegador, tiendas de extensiones ni dentro de marcos (iframes) de otras páginas.
