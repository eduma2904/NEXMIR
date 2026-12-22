# NEXMIR V6.0 — notas de entrega y verificación

Base: V5.1.67, ZIP original recuperado de Library. Se mantiene una copia separada.

## Alcance
- Identidad editorial, logotipo N, Sora y Source Sans 3 (Google Fonts, con fallback), colores claro/oscuro/sepia.
- Navegación agrupada, cinco accesos móviles, tres visualizaciones, panel de progreso plegable en sesiones y preferencias de lectura en Perfil > Personalización.
- Intervalos reales del próximo repaso entre paréntesis; mismo algoritmo de programación.
- Eliminación del Modo Focus como sección, rutas, sesión y lanzadores. Las rutinas compartidas de validación de intentos, XP, racha y dominio se conservan en study_engine.js; los nombres históricos de algunas funciones/SQL se mantienen deliberadamente.
- Lince, admin, arcade original, vendor y Supabase intactos byte a byte (86 archivos verificados, incluyendo recursos originales).

## Pruebas ejecutadas
- Compilación Terser/CSSO de JavaScript y CSS, comprobación sintáctica de todos los JS.
- Guardia de flujo de texto: 31 hojas CSS comprobadas.
- Prueba heredada V5.1.63: pregunta del día, cronómetro, recuperación y accesibilidad; se actualizó la expectativa de la etiqueta de versión.
- Prueba V6: 244 intervalos confrontados con el cálculo efectivo del algoritmo; referencias de archivos, ruta retirada y controles comprobados.
- No fue posible ejecutar Chrome headless en este entorno ni pruebas que requieren jsdom (dependencia no disponible). No se probó visualmente cada pantalla ni se ejecutó autenticación, escritura, sincronización, simulacro completo o partida real contra Supabase. No es una certificación de producción; validar en rama de pruebas antes de publicar.

## Publicación en GitHub
1. Guarda un respaldo de la rama actual y crea una rama de pruebas v6-0.
2. Descomprime el ZIP. Copia su contenido a la raíz de esa rama, sin crear una carpeta contenedora.
3. Reemplaza archivos homónimos; elimina focus.js y los dos bundles antiguos nexmir.4fb1619944.css y nexmir.a555d0cd1a.js, si todavía están presentes. No borres directorios SQL, recursos ajenos, contenidos o configuraciones de GitHub.
4. Haz commit y revisa la página de prueba. index.html es el archivo compilado; index.dev.html es la fuente de referencia. No hace falta npm para servir index.html.
5. Verifica login con usuarios Free/Pro, flashcards (revelar, calificar y persistir), banqueo (seleccionar, enviar, navegar), simulacro (cronómetro, entrega y resultados), errores, marcadas, batallas y Arcade, perfiles y personalización en escritorio y móvil. Si todo coincide, fusiona a la rama que publica GitHub Pages. Recarga con Ctrl+F5.

## Supabase
No hay migración SQL nueva. Si V5.1.67 tenía su esquema y funciones instaladas, no ejecutes scripts adicionales. NO borres tablas, funciones o eventos antiguos de Focus: sirven al motor compartido y al historial. No se hicieron operaciones contra el proyecto de producción.

## Archivos
Modificados: onboarding_tips.js, study_resume.js, app.js, tutorial.js, study_performance_fix.js, study_display.js, index.html, ui_refinements.js, dashboard.js, index.dev.html, tools/test-v5-1-63.mjs, mobile_nav.js, study_shortcuts.js, plan_catalog.js
Retirados: nexmir.4fb1619944.css, nexmir.a555d0cd1a.js, focus.js
Nuevos al comparar con V5.1.67: nexmir.2d28ca9af0.js, nexmir.8ebac99df8.css, nexmir_v6.css, nexmir_v6.js, study_engine.js, assets/nexmir-mark-dark.svg, assets/nexmir-mark.svg, tools/test-v6.mjs

Las preferencias de V6 de visualización se guardan en el dispositivo; no se sincronizan entre equipos. Las fuentes requieren acceso a Google Fonts; si no, se muestran fuentes del sistema. Las sesiones conservan sus diálogos originales y sus controles de salida, con panel de progreso plegable.
