# NEXMIR V6.0.2
Parche incremental sobre V6.0.1. Mantiene el aspecto del módulo Repasos aprobado.

- Diagnóstico desde Estudiar: enunciado al ancho disponible, tipografía y márgenes reducidos, alternativas compactas con letra y texto en una línea cuando caben, controles de navegación separados del contenido desplazable.
- Botón Anterior: conserva selección, descartes y resaltados; permite cambiar la respuesta sin mostrar corrección. No permite avanzar sin responder ni entregar con preguntas pendientes. El indicador de temas refleja respuestas ya registradas en la sesión, incluso al retroceder.
- Justificación tipo documento para enunciados, alternativas, flashcards, teoría, comentarios y párrafos de lectura. Se excluyen encabezados, botones, tablas y textos breves de interfaz donde perjudicaría la lectura.
- No cambia el algoritmo de flashcards, recursos del lince ni Supabase.

## GitHub
Sube el contenido del ZIP descomprimido a la raíz de pruebas-v6. Mantén la carpeta tools con su archivo de prueba si deseas conservarlo. Los bundles nuevos son nexmir.b5f32a4a07.js y nexmir.300043f42d.css. El nuevo index.html los referencia. Cuando la página cargue correctamente, puedes quitar los dos bundles anteriores nexmir.ad0b8aff03.js y nexmir.c061e76541.css. No es necesario ejecutar SQL ni modificar Supabase.
Recarga con Ctrl+F5 tras publicar.

## Pruebas
Compilación Terser/CSSO, 31 hojas CSS (guardia de flujo de texto), prueba heredada V5.1.63, 244 intervalos y prueba V6.0.2 del diagnóstico: navegación hacia atrás, selección, descartes, resaltados, límites, scroll, guardado y entrega con pendientes con estado simulado. No se ha ejecutado una prueba visual en navegador ni guardado real contra producción; confirmar en la rama publicada. Los casos largos, imágenes voluminosas y tamaños de texto aumentados seguirán desplazándose, sin ocultar las acciones inferiores.
