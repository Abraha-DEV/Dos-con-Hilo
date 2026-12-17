# Dos Con Hilo — Creaciones a crochet

Página estática con HTML, CSS y JavaScript. Abre `index.html` o sírvela desde un alojamiento estático; no requiere instalación ni compilación.

## Contacto y condiciones

Los contactos se configuran en `CONFIG`, al inicio de `js/script.js`. Los enlaces HTML también tienen destinos funcionales sin JavaScript: actualízalos si cambias de contacto.

La sección «Cómo pedir» de `index.html` contiene las condiciones confirmadas: entregas locales en Ciudad Madero, Tampico y Altamira, anticipo del 50% y elaboración a partir de 2 días, sujeta al diseño y disponibilidad.

## Catálogo y exposiciones

Las tarjetas, fechas, descripciones y portadas están en `index.html`. Las galerías y el orden de sus fotos están centralizados en `js/galleries.js`; el atributo `data-exhibition-gallery` de cada tarjeta coincide con su clave. La primera entrada es la primera foto del carrusel.

Las imágenes originales se conservan en `assets/`. La página usa las versiones WebP de `assets/optimized/`: miniaturas para las tarjetas y versiones grandes para la ampliación. Al cambiar una imagen, crea ambas versiones, actualiza sus rutas y dimensiones y revisa el texto alternativo. El atributo `data-full-src` señala la ampliación.

## Antes de publicar

Los metadatos de compartir están en el `<head>`. Reemplaza la ruta relativa de `og:image` por la URL HTTPS absoluta de `assets/social-preview.jpg` en el dominio real y agrega `og:url` y el enlace canonical con ese dominio. No se configura un dominio supuesto.

Las opiniones solo deben añadirse con texto real verificado, su fuente y atribución. No hay opiniones de muestra, puntuaciones inventadas ni conexiones automáticas con redes sociales.

## Verificación

- `node --check js/script.js`
- `node --check js/galleries.js`
- Revisar móvil y escritorio, menú, enlaces, apertura/cierre de fotos y navegación por botones, teclado y gestos.

## Brochure digital de enlaces

`enlaces/index.html` es una tarjeta digital independiente para la biografía de Instagram o para compartir por WhatsApp. Usa el logo y las fotos locales, enlaza al sitio y al catálogo con rutas relativas e incluye WhatsApp, Instagram y Facebook. El botón de compartir usa el menú nativo cuando está disponible, o copia el enlace con una alternativa manual.

Publica la carpeta `enlaces/` junto con el sitio y `assets/`. La dirección será `/enlaces/` bajo el dominio del sitio. El botón de compartir requiere abrir esa dirección publicada; no comparte rutas locales `file:`. Al configurar el dominio, sustituye también el `og:image` de esta página por su URL HTTPS absoluta.
