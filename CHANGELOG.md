# Changelog

Todos los cambios importantes de **mi-web** se anotan en este archivo.

El formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y el proyecto usa [versionado semántico](https://semver.org/lang/es/):

- **MAYOR:** cambios grandes que rompen lo anterior.
- **MENOR:** funciones nuevas.
- **PARCHE:** correcciones.

Las versiones anteriores a la 1.0.0 se han reconstruido a partir del historial de commits.

## [Sin publicar]

### Añadido
- **Proyecto Páginas:** tarjeta de mi app Android de biblioteca (estantería con temas y adornos, escáner de ISBN, rachas y notas). Como el repositorio es privado, el botón «Ver capturas» abre una galería con 9 capturas (flechas, teclado y pies en ES/VA). Capturas en `images/paginas/` en WebP.
- **Proyecto Navaja:** tarjeta de mi caja de herramientas de terminal en Python, con enlace al repositorio `Proyecto-CLI`.
- Farolillo responde sobre Páginas y Navaja, y la pregunta del quiz sobre el gestor pasa a ser sobre Navaja.

### Cambiado
- La tarjeta «Gestor de biblioteca» (Próximamente) se sustituye por Páginas, también en las respuestas de Farolillo.
- Farolillo incluye Python entre los lenguajes de Sergio.

## [1.4.0] — 2026-11-10

El buscador de videojuegos vuelve a funcionar: RAWG dejó de responder y se cambia por IGDB, a través de una Edge Function de Supabase. Además, la ficha de cada juego trae tráiler, capturas, duración y juegos parecidos, y la búsqueda es más precisa.

### Añadido
- **Ficha ampliada en el buscador de videojuegos:** tráiler de YouTube (se carga solo al pulsar «Ver tráiler»), galería de 4 capturas con visor (flechas y teclado), estudio, editora, modos de juego, duración (historia y al 100 %) y 4 juegos parecidos que se buscan con un clic.
- El buscador funciona como el de anime: muestra 5 resultados (caben en una fila), un botón «Ver más» añade hasta 5 más y la ficha solo se abre al pulsar uno.
- Ficha rediseñada: casillas para la nota, la crítica y la duración; plataformas, géneros y modos como etiquetas; fecha legible y sinopsis separada.
- La ficha usa la portada vertical del juego y se traduce al cambiar de idioma; los avisos del buscador también salen en valenciano.
- Nueva guía `docs/BUSCADOR_JUEGOS.md`: cómo crear la app de Twitch, desplegar la función y cómo se eligen los resultados.

### Cambiado
- **Buscador de videojuegos:** RAWG dejó de responder y se sustituye por **IGDB** (Twitch). La consulta pasa por la Edge Function `juegos` de Supabase, que guarda las claves de Twitch en los Secrets y devuelve los datos con el mismo formato que antes.
- **Búsqueda más precisa:** se descartan DLC, packs, ports y fangames; los resultados se ordenan por popularidad con un plus para el título exacto (con «god of war» ya sale el de 2005). Si solo hay 2 o 3 juegos que encajan, salen 2 o 3. También encuentra títulos escritos a medias («god of war ascen»).
- La función reintenta una vez si IGDB responde «demasiadas peticiones».
- Créditos actualizados de RAWG a IGDB en `juegos.html`, la política de privacidad y el caso de estudio.
- README y `docs/PROMPTS.md` actualizados.

### Corregido
- El buscador ya no se queda colgado si la API no responde: corta a los 8 s y muestra un aviso claro (ES/VA).

### Seguridad
- Eliminada del código la API key de RAWG, que estaba publicada en `js/script.js`. Las claves de Twitch solo están en los Secrets de Supabase.

## [1.3.0] — 2026-10-22

Minijuego con animaciones nuevas, un enemigo nuevo y escenario pintado. Farolillo pasa de la portada a 7 páginas, con quiz, minijuegos, trucos animados y reacciones nuevas.

### Añadido

**Minijuego**
- **Animaciones nuevas del héroe** generadas con IA: daño, magia, Límite y victoria (`assets/combat/heroe_*.webp`).
- **Soldado de Élite**, enemigo nuevo: ráfaga de fusil a distancia y «Asalto táctico» con la espada. Entra en el combate por defecto (Bug Fatal + Soldado).
- **Reactor Mako pintado en 3 capas** con parallax, escenario por defecto. `?stage=reactor` vuelve al reactor dibujado por código.
- Pose de guardia mientras el héroe está en Defensa y pose propia al caer K.O.
- `tools/stage_layer.py`: prepara capas de fondo (croma, niebla, centro despejado y WebP).
- `tools/sprite_repack.py --strip-lines`: borra las rejillas, marcos y líneas de suelo que dibuja la IA.

**Farolillo**
- **En 7 páginas:** además de la portada, en juegos, cine, anime, libros, caso de estudio y privacidad. Cada página tiene su saludo, su pista y sus sugerencias, y da contexto a las recomendaciones («recomiéndame algo» en `juegos.html` recomienda un juego). «¿Qué hay aquí?» describe la página.
- **Más respuestas:** de 116 a 256 intenciones y 2 660 frases reconocidas, en castellano y valenciano.
- **Quiz de Sergio** (37 preguntas) y **«¿Quién lo dijo?»** (24 frases míticas): 5 preguntas al azar por partida, con respuesta por botón, número, letra o texto.
- **Minijuegos en el chat:** piedra, papel o tijera (a 3 puntos), adivina el número (1–100, con pistas de frío y calor) y ahorcado friki (32 títulos, 6 vidas y pista).
- **Pilla-pilla:** con «juega conmigo», huye del cursor durante 15 s con cuenta atrás y burlas.
- **19 trucos animados** que se activan con frases de películas, series, anime y juegos: espada láser, varita, kamehameha, lluvia de Matrix, caja de cartón, kamikaze…
- **Se puede lanzar:** si se suelta con fuerza, sale volando, rebota en los bordes de la ventana y vuelve mareado.
- **Código Konami y modo 8 bits:** ↑↑↓↓←→←→BA lo convierte en un sprite de pixel art. Se puede teclear, escribir en el chat o escribir con palabras.
- **Modo escondido:** botón del ojo o «escóndete». Queda una pestañita en el borde y se recuerda entre páginas.
- **Reacciones nuevas:** al llegar al final de la página, al copiar texto, al rellenar y enviar el formulario «¿Te llamo?» y al agitar el móvil.
- `docs/FAROLILLO.md`: qué hace Farolillo, cómo funciona por dentro y cómo editar sus respuestas.

### Cambiado

**Minijuego**
- El animador reproduce tramos de una hoja y mantiene poses: el Límite va por fases (carga, embestida, impacto, aterrizaje) sin volver al idle entre golpes.
- `tools/simulate.mjs` usa los mismos enemigos que el juego; antes simulaba Bug Fatal + Larva.
- Equilibrio del Soldado ajustado con la simulación: quien solo ataca gana el 85 % y quien usa las habilidades, el 100 %. Cifras del caso de estudio actualizadas.

**Farolillo**
- Las sugerencias cambian después de cada respuesta y proponen la siguiente pregunta.
- Las respuestas largas se muestran desde el principio, sin que el chat salte al final.

**Portada y documentación**
- Texto del hero y de «Sobre mí» reescrito, más natural (castellano y valenciano).
- Caso de estudio: +75 commits, +25 000 líneas, quinta fase en el proceso («Pulido», 16–21 oct.), Farolillo entre los componentes compartidos y en los resultados, y 256 intenciones.
- README: Farolillo tiene su propio apartado en «Qué hace» y enlaza a la guía nueva.

### Corregido

**Minijuego**
- Tras lanzar una magia, el héroe se quedaba en la postura de magia. Ahora vuelve al idle en el impacto, y al terminar cada acción se sueltan todas las poses.
- La cámara se quedaba con zoom después de un hechizo.
- Al caer el último héroe, un enemigo podía intentar atacar y lanzaba un error en la consola.
- El nombre de los enemigos se cortaba en el móvil.

**Farolillo**
- En el caso de estudio decía que era «el caso de estudio del minijuego». Ahora habla del caso de estudio de la web.

**Idiomas**
- La elección de Matrix (`matrix_pills.html`) seguía en castellano con la web en valenciano. Ahora se traducen el título, las pastillas, el enlace de volver y el mensaje final.
- El minijuego se traducía, pero la página seguía marcada como castellano (`lang="es"`) y el lector de pantalla leía el valenciano con pronunciación castellana. Ahora el atributo `lang` cambia con el idioma.

## [1.2.0] — 2026-10-20

Privacidad y protección de datos (RGPD) del formulario «¿Te llamo?». Hecho en la rama `privacidad-rgpd` y fusionado con un Pull Request.

### Añadido
- **Política de privacidad** (`privacidad.html`, en castellano y valenciano): responsable, datos que recoge el formulario, finalidad y base legal, plazo de conservación, encargados (Supabase y Gmail), derechos y reclamación ante la AEPD, almacenamiento local sin cookies y servicios externos.
- **Información básica de protección de datos** en el formulario «¿Te llamo?», justo encima de «Enviar solicitud», con enlace a la política completa.
- Enlace «Privacidad» en el pie de todas las páginas con pie.
- `supabase/retencion.sql`: tarea diaria con `pg_cron` que borra las solicitudes con más de 6 meses.
  - Activada en el proyecto de Supabase el 20-10-2026 (tarea `borrar-mensajes-antiguos`, a las 03:00 UTC).
  - Al activarla no se borró nada: la solicitud más antigua es del 28-09-2026.
- `js/page-i18n.js`: cambio de idioma compartido por las páginas de texto (caso de estudio y privacidad).

### Cambiado
- `js/caso.js` usa `page-i18n.js` en lugar de su propia copia de la lógica de idioma.
- Caso de estudio: 10 páginas en las cifras, el resultado y el esquema de arquitectura.
- README: versión actual v1.2.0.

### Corregido
- README: el último commit de la 1.1.0 (`5f83c4d`) lo sustituyó por una copia antigua. Se recuperan desde el historial:
  - la sección «Decisiones de diseño»;
  - la línea de versión actual;
  - la estructura con `docs/`, `CHANGELOG.md` y el logo;
  - las notas de imágenes por tamaño de pantalla;
  - la tabla de PageSpeed de la web publicada y la cifra de rendimiento de la portada (92 / 99).

## [1.1.0] — 2026-10-20

Mejoras a partir de la revisión con la rúbrica. Hechas en la rama `mejoras-rubrica` y fusionadas con un Pull Request.

### Añadido
- `docs/PROMPTS.md`: las órdenes clave a la IA, con qué salió de cada una, qué decidí yo y en qué commit quedó.
- **Logo SC propio en SVG** (`images/logo.svg`): favicon de todas las páginas y logo del menú. Al pasar el ratón o llegar con el teclado, el eco parpadea como un neón.
- Sección **«Decisiones de diseño»** en el README: paleta, tipografía, logo, relieve, microinteracciones, ambientación por página y móvil.
- **Minicaso del minijuego** en el caso de estudio (`caso-estudio.html#minijuego`):
  - problema → solución → resultado;
  - cifras de la simulación en Node: 300 combates por estrategia, 86 % y 100 % de victorias, 0 bloqueos y el mismo resultado a 30, 60, 144 y 240 Hz.
- Tarjeta «Minijuego JRPG» en Proyectos, con enlaces para jugar y al minicaso.
- **Imagen para compartir** (`images/og-portada.jpg`, 1200 × 630) y etiquetas Open Graph en las 8 páginas públicas, también en `matrix_pills.html` y `minijuego.html`.
- Versiones de imagen por tamaño de pantalla: `hero-N-2240.webp`, `juegoN-360.webp`, `cineN-360.webp` y `animeN-320.webp`.

### Cambiado
- Proyectos en rejilla de 2 × 2 en ordenador.
- **Hero:** en móvil, recortes 9:16 más ligeros; en ordenador, `srcset` que solo baja la foto de 3168 px en pantallas grandes.
- Imágenes recomprimidas:
  - miniaturas de anime a 104 px;
  - portadas del grimorio a 420 px;
  - póster del vídeo a 768 px.
- Sprites y retratos del minijuego en WebP.
- El CSS del panel `admin.html` pasa a `css/admin.css`: ninguna página tiene ya bloques `<style>`.
- Cifra de commits del caso de estudio: de «+40» a «+50».

### Eliminado
- Imágenes sin uso:
  - `images/perfil.webp` y `images/cine42.webp`;
  - `assets/Monstruo.png`;
  - tres hojas PNG del combate, ya en WebP.

### Rendimiento
- Carga diferida (`loading="lazy"`) en las láminas del grimorio y en las cartas del carrusel que no están delante.
- Lighthouse en local, rendimiento en móvil:
  - videojuegos y cine: de 79 a 85;
  - portada: de 75 a 80.
- Sin avisos de imágenes en el grimorio ni en el minijuego. Los avisos que quedan en los carruseles 3D están explicados en el README.

## [1.0.0] — 2026-10-17

Primera versión estable: la web completa, segura, accesible, documentada y optimizada.

### Añadido
- **Caso de estudio** (`caso-estudio.html`, en castellano y valenciano): reto, proceso, arquitectura, problemas y soluciones, y aprendizajes.
- **Vídeo demo** de 1:46 con subtítulos en castellano y valenciano, imagen de portada y transcripción.
- **Correo de contacto:** la Edge Function de Supabase `contacto` guarda el mensaje, me avisa por correo y envía una respuesta automática al visitante en su idioma.
  - Gmail por SMTP (puerto 465). La contraseña está en los *Secrets* de Supabase, no en el código.
  - Validación en el servidor, *honeypot*, límite de envíos (3 por email y 20 por hora) y CORS restringido.
  - 15 pruebas automáticas con Deno (`supabase/functions/contacto/index.test.ts`).
  - Plan B: si la función no responde, el formulario guarda el mensaje directamente.
- **Accesibilidad:**
  - Un `h1` por página.
  - Enlace «Saltar al contenido» en todas las páginas.
  - Carrusel 3D, tarjeta de anime y resultados de búsqueda manejables con teclado.
  - Ventanas modales con foco atrapado, Esc para cerrar y vuelta del foco al botón que las abrió (`js/a11y.js`).
- Postal animada en la tarjeta «Desconexión».
- Enlace a LinkedIn.
- Recortes verticales del hero para móvil (`images/hero-N-movil.webp`).
- Miniaturas del selector de anime (`images/thumbs/`).
- Fuentes alojadas en la propia web (`css/fonts.css` y `assets/fonts/`).
- Descripción y etiquetas Open Graph en las páginas de juegos, cine, anime y libros.
- README con instalación, Supabase, decisiones técnicas, pruebas y resultados de Lighthouse.
- Guía paso a paso del correo de contacto (`docs/CONTACTO_CORREO.md`).
- Este CHANGELOG.

### Cambiado
- Proyecto reorganizado en carpetas `css/`, `js/` y `data/`, con componentes compartidos (`theme.js`, `nav-i18n.js`, `particles.js`, `carousel3d.js`, `a11y.js`, `mobile.js`) y sin estilos en línea.
- Minijuego JRPG reescrito en 29 módulos ES por capas: lógica, datos, render e interfaz.
- Textos más naturales y personales en «Me gusta», «Desconexión» y las respuestas de Farolillo.
- Imágenes del hero renombradas de `new hero N.webp` a `hero-1…8.webp` (sin espacios).
- En móvil, el hero no muestra las fotos 3 y 8 (no se me ve bien en pantalla estrecha).
- Farolillo, las partículas y el giro del carrusel arrancan cuando la página ya ha cargado.

### Corregido
- Campos del formulario «¿Te llamo?» desalineados (faltaba `box-sizing: border-box`).
- Esc no cerraba el visor de certificados si se había abierto con el ratón.
- Fondo difuminado del póster de anime en móvil (404 por una ruta relativa dentro de `var()`).
- Saltos de diseño al cargar (CLS): menú de las páginas secundarias, texto de la portada y cabecera de la tarjeta de anime.
- Contraste insuficiente en el filtro activo de proyectos, en los controles del minijuego y en su botón «Jugar».
- Código de idioma inválido: ahora `ca-ES-valencia`.
- Textos:
  - «Construïsc» en valenciano;
  - «las hermanas Wachowski»;
  - eliminado «como desarrollador de IA».
- Placeholders olvidados (`og:url` y enlaces de proyectos) y errores en la consola.

### Seguridad
- Políticas RLS en la tabla `mensajes`: los visitantes solo insertan; solo el administrador lee, edita y borra (`supabase/rls.sql`).
- Datos de TMDB y AniList escapados antes de insertarlos en la página (XSS).
- El panel `admin.html` escapa todo lo que muestra.

### Rendimiento
- Imágenes de 9,4 MB a unos 2 MB, al tamaño al que se ven.
- Sin bloqueo por Google Fonts. Las fuentes de la primera pantalla se piden con `preload`.
- PageSpeed Insights en la web publicada (17-10-2026): rendimiento **90** en móvil y **100** en ordenador; **100** en accesibilidad, buenas prácticas y SEO.

## [0.3.0] — 2026-10-12

### Añadido
- Elección «pastilla roja / azul» con lluvia digital (`matrix_pills.html`).
- Página de cine con carrusel 3D y explorador con la API de TMDB (con tráiler).
- Página de anime con vitrina giratoria, citas y explorador con la API GraphQL de AniList.
- «Grimorio 3D» de libros con GSAP y St.PageFlip.
- Farolillo, la mascota-chatbot, con buscador difuso propio y respuestas en JSON.
- Carrusel dinámico en el hero.

### Corregido
- Tema claro y tarjetas que no cargaban.
- Errores de diseño responsive.

## [0.2.0] — 2026-10-06

### Añadido
- Página de videojuegos con carrusel 3D.
- Certificados de Cisco con visor (sustituyen a la sección «Colección»).
- Actividad de GitHub en directo.
- Buscador de videojuegos con la API de RAWG, con *debounce* y caché.
- Animaciones en «Me gusta» y minijuego adaptado a móvil.

## [0.1.0] — 2026-09-29

### Añadido
- Portada, sobre mí, trayectoria, proyectos y contacto.
- Formulario «¿Te llamo?» con Supabase y panel privado `admin.html` con inicio de sesión.
- Versión en valenciano.
- Selector de color de acento y modo claro/oscuro.
- Primer prototipo del minijuego JRPG.

[Sin publicar]: https://github.com/SergioCHP/mi-web/compare/v1.4.0...HEAD
[1.4.0]: https://github.com/SergioCHP/mi-web/compare/v1.3.0...v1.4.0
[1.3.0]: https://github.com/SergioCHP/mi-web/compare/v1.2.0...v1.3.0
[1.2.0]: https://github.com/SergioCHP/mi-web/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/SergioCHP/mi-web/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/SergioCHP/mi-web/releases/tag/v1.0.0
