## Digital Lookbook – Manifiesto de Diseño
/ ## Blue Lock Edition – Isagi Yoichi

---

## Descripción del Proyecto

Este proyecto consiste en el desarrollo de un sitio web tipo Digital Lookbook interactivo, inspirado en el personaje Isagi Yoichi del anime Blue Lock.

El sitio fue construido aplicando arquitectura semántica en HTML5 y layouts modernos mediante CSS Grid, cumpliendo con los criterios establecidos en la actividad académica.

La finalidad del proyecto es demostrar dominio en la creación de componentes Front-End de acuerdo con un diseño estructurado y metodologías de desarrollo.

---

## Competencia

Desarrollar la solución de software de acuerdo con el diseño y metodologías de desarrollo.

## Resultado de Aprendizaje

Crear componentes Front-End del software de acuerdo con el diseño.

---

/# 1. Estructura (HTML5 Semántico)

Se implementaron correctamente las siguientes etiquetas semánticas:

- <header>: Contiene el título principal y subtítulo del sitio.
- <main>: Contenedor principal del contenido.
- <section>: Agrupa bloques temáticos (Hero y Galería).
- <article>: Representa cada bloque independiente de contenido.
- <aside>: Contiene información complementaria sobre el proyecto Blue Lock.
- <footer>: Información final del sitio.

El uso de estas etiquetas mejora la organización del contenido, la accesibilidad y el posicionamiento SEO.

---

/# 2. Layout (CSS Grid – 6 Columnas)

Se implementó una grilla principal utilizando:

grid-template-columns: repeat(6, 1fr);

Distribución del layout:

- Hero: ocupa las 6 columnas.
- Galería: ocupa 4 columnas.
- Aside: ocupa 2 columnas.
- Video: ocupa las 6 columnas.
- Una tarjeta utiliza traslape artístico mediante margin-top negativo y control de grid-column.

Este diseño genera una composición asimétrica moderna sin errores de desbordamiento.

---

/# 3. Estilo (Variables CSS)

Se definió una paleta de colores utilizando Custom Properties:

:root {
  --primary-color;
  --secondary-color;
  --accent-color;
  --card-bg;
}

Esto permite mantener coherencia visual y facilita modificaciones globales en el diseño.

---

/# 4. Tipografía (Google Fonts)

Se integraron fuentes externas desde Google Fonts:

- Cinzel: utilizada en títulos para aportar fuerza visual.
- Inter: utilizada en el cuerpo del texto para garantizar legibilidad.

Se aplicó emparejamiento tipográfico diferenciando títulos y texto.

---

/# 5. Elementos Multimedia

El Lookbook incluye:

- Tres imágenes:
  - Stile1
  - Stile2
  - Stile3
- Un video:
  - Style4

Se aplicaron propiedades como object-fit: cover para mantener proporciones adecuadas, además de transiciones y efectos hover para mejorar la experiencia visual.

---

/# 6. Animaciones y Experiencia de Usuario

Se implementaron animaciones mediante CSS:

- @keyframes fadeUp para entrada progresiva.
- @keyframes float para movimiento continuo.
- transform: scale() en hover para dinamismo.
- Sombras dinámicas para profundidad visual.

Estas animaciones aportan fluidez y mejoran la experiencia del usuario.

---

/# 7. Jerarquía Visual

La jerarquía visual del sitio se estructuró de la siguiente manera:

1. El título principal genera impacto inicial.
2. El Hero ocupa el ancho completo para establecer la narrativa visual.
3. La galería utiliza asimetría para crear dinamismo.
4. El aside complementa la información sin romper la composición.
5. El video refuerza la experiencia multimedia.

---

/*# 8. Criterios de Evaluación Cumplidos

- Uso correcto de etiquetas HTML5.
- Implementación de una grilla compleja de 6 columnas.
- Diseño asimétrico sin errores de desbordamiento.
- Uso adecuado de variables CSS.
- Integración correcta de Google Fonts.
- Coherencia visual y buena legibilidad.
- Inclusión de elementos multimedia.

---

/*# Conclusión

El proyecto demuestra dominio en arquitectura semántica, layouts modernos con CSS Grid, gestión eficiente de estilos mediante variables, integración tipográfica y desarrollo de una experiencia visual coherente.

Se cumplen todos los requerimientos establecidos en la actividad.
