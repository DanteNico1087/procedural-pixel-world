# Worldseed — Procedural Pixel Worlds

Worldseed es un generador interactivo de mapas pixel art creado con algoritmos procedurales. Permite crear mundos 2D para explorar ideas y prototipar escenarios de videojuegos, con una semilla y ajustes que permiten reproducir cada generación.

## Demo

[![DEMO](https://img.shields.io/badge/DEMO-Probar%20Worldseed-2878d0?style=for-the-badge)](https://dantenico1087.github.io/procedural-pixel-world/)

Abrí la demo en el navegador para generar y explorar mapas sin instalar nada.

## Características

- **Mundos reproducibles:** la misma semilla y configuración generan el mismo mapa.
- **Cuatro biomas:** tierras templadas, bosque encantado, tierras heladas e islas volcánicas con roca y lava.
- **Tres niveles de agua** para modificar la distribución del terreno.
- **Terreno procedural:** costas, zonas de agua, vegetación, montañas y variaciones de altura simuladas mediante ruido interpolado de varias escalas.
- **Elementos del mundo:** asentamiento, casas, ruinas, templos y torres de vigilancia.
- **Ríos, caminos y puentes** generados según la distribución del terreno.
- **Detalles animados:** reflejos sobre el agua y pequeños efectos ambientales.
- **Exportación PNG** para guardar una imagen del mapa.
- **Descarga JSON** para conservar la información del mundo y utilizarla como base en otros proyectos.
- **Compartir mundos:** enlaces que conservan la semilla, el bioma y el nivel de agua.
- **Diseño horizontal adaptable** a escritorio y dispositivos móviles.

## Cómo usarlo

1. Abrí la [demo de Worldseed](https://dantenico1087.github.io/procedural-pixel-world/).
2. Elegí un bioma y el nivel de agua.
3. Ingresá o conservá la semilla para controlar la generación.
4. Presioná **Generar mundo** para aplicar la configuración.
5. Usá **Sorpréndeme** para obtener una combinación aleatoria.
6. Descargá el resultado como PNG o JSON. Usá **Compartir mundo** para copiar un enlace que reconstruye la misma configuración.

## Exportación JSON

El archivo JSON contiene la configuración de generación, las dimensiones del mapa, la matriz de terreno, una leyenda de los tipos de terreno y los elementos generados con sus coordenadas. Los caminos y ríos incluyen sus recorridos; los puentes incluyen su posición y orientación.

El JSON está pensado como dato de partida para un prototipo o para integrarlo y adaptarlo a la lógica de otro proyecto. Worldseed no es, por sí mismo, un motor de videojuegos ni realiza una importación automática a un engine.

## Ejecutar localmente

No requiere instalación de dependencias ni proceso de compilación:

1. Cloná o descargá este repositorio.
2. Abrí `index.html` en un navegador moderno.

También podés servir la carpeta con cualquier servidor estático local.

## Tecnologías

- HTML5
- CSS3
- JavaScript (ES6+)
- Canvas 2D API

## Publicación

El proyecto se publica mediante GitHub Pages desde la rama `main`, carpeta raíz (`/(root)`).

## Licencia

No se asignó una licencia. El código permanece sujeto a los derechos de su autor.
