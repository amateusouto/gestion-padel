# Campeonato Interno de Pádel

Aplicación web estática desarrollada con **HTML5**, **CSS3** y **JavaScript (Vanilla JS)** como práctica de entorno cliente (NF1 - Actividad 3).

🔗 **Demo en vivo:** [https://gestion-padel-py7b.vercel.app/](https://gestion-padel-py7b.vercel.app/)
gi
![Vista previa de Campeonato Interno de Pádel](media/preview.jpg)

## Características
- Registro inicial de nombre y apellidos mediante `prompt`, conversión a mayúsculas y persistencia en `sessionStorage`.
- Protección de acceso en la vista de resultados si no existe un jugador guardado, con redirección a la pantalla principal.
- Cálculo y validación de edad, sexo (`M`/`F`) y ranking para asignar liguilla y categoría (`1ª`, `2ª` o `3ª Categoría`).

## Estructura principal
- `index.html` y `script.js`: captura y validación del jugador y saludo personalizado.
- `padel.html` y `padel.js`: cálculo de liguilla y categoría y visualización en el DOM.
- `style.css`: estilos y contenedor principal controlado dinámicamente desde JS.

## Tecnologías
- HTML5
- CSS3
- JavaScript (ES6+, DOM, `sessionStorage`)

## Autor
Alberto Mateu Souto — [GitHub](https://github.com/amateusouto)