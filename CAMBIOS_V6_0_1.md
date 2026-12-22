# NEXMIR 6.0.1 — corrección visual
Parche incremental sobre V6.0, no sobre V5.1.67.
- Inicio: marcos con margen interno, botones Ver plan / Ver progreso legibles, columnas independientes y sin huecos forzados.
- Estudio: títulos con salto natural, búsqueda y tarjetas de temas mejor ordenadas.
- Repasos: métricas antes de configuración, controles existentes conservados.
- Flashcards: pregunta y respuesta en una sola tarjeta central, valoración con intervalos reales en una fila (dos filas en móvil), panel plegable, botón admin discreto.
- Banqueo: cabecera ordenada y barra inferior con espacio reservado; el contenido de preguntas se desplaza por separado.
- Simulacro: se conserva estructura; enunciado al ancho disponible y temporizador de color neutro, ámbar y rojo en los estados existentes.
- Se preserva la mascota, datos, lógica de repaso y base Supabase.

## GitHub
1. En la rama pruebas-v6, sube TODOS los archivos de este ZIP descomprimido a la raíz. Los archivos de igual nombre se reemplazan. No crees una subcarpeta.
2. Los nuevos bundles son nexmir.ad0b8aff03.js y nexmir.c061e76541.css. El index.html actualizado los carga; cuando compruebes que funciona, puedes eliminar los antiguos nexmir.2d28ca9af0.js y nexmir.8ebac99df8.css.
3. Espera a GitHub Pages y recarga con Ctrl+F5.
4. No hay que realizar cambios en Supabase.
5. Valida preguntas largas/cortas, con imágenes y con respuestas; navegación, reportes, modos de visualización, flashcards y simulacros.

## Comprobaciones
- Compilación JS/CSS, comprobación de sintaxis de los JS modificados, 31 hojas de estilo verificadas por la guardia de flujo de texto.
- 244 combinaciones del algoritmo de repaso y pruebas heredadas V5.1.63 aprobadas.
- Archivos de Supabase, admin, recursos y lince intactos byte a byte.
- No se pudo abrir el HTML de prueba por la política de acceso a archivos locales del navegador. Las correcciones CSS no cuentan con validación visual interactiva; revisar en la rama de pruebas antes de fusionar.
