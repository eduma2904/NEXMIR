# NEXMIR V6.0 — Registro de decisiones de diseño

Estado: implementado en copia V6.0, pendiente de validación visual y de producción. Este registro debe actualizarse cada vez que Eduardo apruebe una decisión nueva. Fecha inicial: 22 de diciembre de 2026.

## 1. Base y alcance

- Partir de la versión aprobada V5.1.67 (`NEXMIR_V5_1_67_TECLADO_SUBTEMAS.zip`, Library ID `libfile_b8e049f30e5c8191b3c852ae245d19ed`). Verificar y recuperar la versión exacta antes de implementar; la copia local visible no debe asumirse como V5.1.67.
- Conservar la copia anterior y preparar la V6.0 por separado. No publicar sin una revisión explícita.
- Rediseño visual y de experiencia de uso; preservar funciones, datos, contenido de estudio, autenticación, Supabase, permisos Free/Pro, restricción de dispositivos, algoritmos, avance y atajos existentes.

## 2. Identidad aprobada

- Dirección: editorial médica, académica y tecnológica premium, original, sin aspecto de plantilla genérica.
- Tipografía definitiva: **Sora** para títulos, encabezados, estadísticas y destacados; **Source Sans 3** para casos, comentarios, opciones, flashcards, navegación y controles. Sustituye la propuesta anterior Manrope + Inter. Usar fuentes locales si se dispone de archivos y verificar licencias, pesos, tildes y símbolos.
- Paleta: azul profundo `#14243A`, azul eléctrico `#2563EB`, gris nieve `#F4F6F9`, blanco `#FFFFFF`, verde de acierto `#16A34A`, rojo de error `#DC2626`. Verificar contraste y los estados equivalentes en cada tema.
- Logotipo: N geométrica original con dos trayectorias angulares, asociada a avance y paso de página. Crear recursos finales horizontal, icono/favicón y versión invertida, con pruebas a escala pequeña. La maqueta no es un archivo de logotipo definitivo.
- Motivo gráfico: trazos diagonales discretos derivados del monograma. Utilizar con moderación y fuera del contenido clínico.
- Iconografía lineal consistente; sustituir emojis decorativos, mantener etiquetas y accesibilidad.
- Identidad verbal: «Cada pregunta cuenta.»; secundaria «Preparación médica, a tu ritmo.»; tono profesional, cercano y motivador.
- Mascota: **no modificar** el lince. Conservar exactamente las cuatro imágenes existentes (Clásico, Clínico, Digital y Junior), su apariencia, preferencias, recompensas, animaciones y funcionamiento. No sustituir los recursos por las propuestas conceptuales nuevas.

## 3. Interfaz y ergonomía

- Menú lateral limpio, agrupado y plegable; conservar acceso a todos los módulos excepto Modo Focus, que se elimina por decisión expresa de Eduardo. Adaptar navegación a móvil y tablet.
- Agrupación aprobada, ajustada por eliminación de Focus: Inicio; Estudio (Estudiar, Repasos); Práctica (Banqueo, Simulacros, Mis errores, Marcadas); Mi preparación (Progreso, Mi plaza MIR, Plan de estudio); Competición (Batallas, Arcade); Perfil y Admin autorizado al pie. Menú plegable en escritorio. Barra inferior móvil: Inicio, Estudiar, Banqueo, Repasos y Más (resto de módulos). En sesiones, minimizar navegación sin eliminar la salida segura.
- Eduardo solicita que el menú lateral pueda abatirse durante flashcards y banqueo para maximizar el contenido. Diseñar modo expandido, columna de iconos y opción de ocultación durante la sesión; control visible para restaurarlo, foco de teclado y preferencia persistente sin perder progreso. La zona de estudio debe ocupar el espacio liberado.
- Visualizaciones aprobadas: Completa (menú y panel de progreso), Compacta (menú reducido a iconos), Inmersiva (contenido de estudio prácticamente a pantalla completa). Ambos paneles laterales plegables independientemente en estudio, banqueo y simulacros. Recordar preferencia por módulo cuando sea viable, sin reiniciar sesiones ni perder acceso a controles esenciales.
- Sustituir tarjetas repetitivas, degradados, sombras y pill decorativas por jerarquía tipográfica, espacios y divisores finos. Bordes discretos, colores sólidos y animaciones moderadas; respetar reducción de movimiento.
- Microinteracciones aprobadas: acierto/error mediante color y señal no cromática, aparición breve de respuesta y cambio de pregunta, confirmación de marcado, plegado fluido, indicadores de carga y resultados de simulacro. Nunca retrasar una acción de estudio; respetar reducción de movimiento y preferencias. Mantener animaciones del lince intactas.
- Diseños claro, oscuro y sepia; controles de tamaño de lectura y espaciado, con persistencia y sin alterar la lógica de estudio. Validar contraste.
- Paleta oscura aprobada: fondo `#151D2A`, menú `#101827`, superficies `#1D293A`, texto `#E8EDF5`, texto secundario `#A5B3C6`, azul de acento `#60A5FA`. Sin negro absoluto ni brillos decorativos. Verificar verde/rojo accesibles y contraste.
- Acceso aprobado: pantalla editorial de dos columnas en escritorio, formulario claro a la derecha, bloque de marca azul profundo a la izquierda con logotipo, eslogan y motivo diagonal discreto. En móvil, formulario prioritario con marca compacta. Preservar los flujos, campos, consentimiento, recuperación y verificación existentes; no añadir métodos de autenticación no disponibles.
- Casos clínicos con peso regular y negritas selectivas tal como figuren en el contenido; no alterar preguntas ni respuestas. Interlineado aproximado 1,6 y tamaños adaptables. Usar cifras tabulares en cronómetros y estadísticas.
- Flashcards y repasos: el botón de cada calificación de dificultad debe mostrar debajo el intervalo estimado hasta la próxima revisión, calculado con el algoritmo real para esa tarjeta (p. ej., «(12 horas)», «(2 días)», «(4 días)»), no valores fijos ni ilustrativos. Aplicar también a «Otra vez» cuando haya un intervalo correspondiente, respetando unidades y tratamiento actual del algoritmo. No modificar la programación de repaso. Mostrarlo en ordenador, tablet y móvil, incluso en visualización inmersiva.
- Responsive aprobado: móvil con barra inferior de cinco accesos fuera de sesiones, cabecera breve y controles principales accesibles con el pulgar; durante estudio o examen, liberar espacio y ofrecer panel de navegación/progreso mediante botón. Tablet adaptable a orientación, con columna compacta y panel de progreso plegable, sin desbordamientos; conservar progreso al rotar, zoom de imágenes y atajos de teclado externo.
- Configurar las escalas finales de tipografía y componentes mediante tokens compartidos para evitar inconsistencias entre módulos.
- Personalización aprobada: integrar en el apartado existente de Personalización las preferencias de apariencia (claro/oscuro/sepia), tamaño de fuente, espaciado, ancho de lectura, visualización completa/compacta/inmersiva y reducción de animaciones, con vista previa y restauración de valores. Guardar preferencias sin modificar lógica de evaluación ni repaso. El acceso rápido en sesión, si procede, debe abrir estos mismos ajustes y no crear un panel duplicado.

## 4. Módulos a rediseñar

| Módulo | Dirección prevista |
| --- | --- |
| Inicio | Panel de estudio: próxima sesión, estadísticas reales, gráfico de rendimiento, prioridades y progreso por especialidad. |
| Estudiar/flashcards | Contenido protagonista, respuesta visible solo cuando toca, controles de repaso existentes, progreso, subtemas y atajos. |
| Repasos | Prioridades, sesiones pendientes, progreso, navegación clara y controles de calificación coherentes. |
| Banqueo | Caso protagonista, opciones legibles, navegación, estado, tiempo, marcado, reporte y feedback; no alterar funcionamiento de bloques ni mostrar pistas en modos donde corresponda ocultarlas. |
| Simulacros | Configuración, historial, evolución de netas/percentiles, examen sin distracciones y análisis posterior. Mantener parámetros, temporización y puntuación reales. |
| Mis errores y Marcadas | Revisión clínica, filtros y acceso rápido a preguntas. |
| Progreso y Mi plaza MIR | Gráficos originales coherentes, datos reales, leyendas y unidades legibles. |
| Plan de estudio | Calendario, prioridades y tareas; mantener planificación existente. |
| Modo Focus | **Eliminar por completo** como módulo. Retirar menú, botones, vistas, rutas y dependencias exclusivas del módulo; auditar referencias compartidas antes de retirarlas y preservar cronómetros, sesiones de estudio y datos históricos. La visualización Inmersiva de banqueo/flashcards/simulacros es distinta y se conserva. No borrar datos ni tablas en Supabase. |
| Batallas | Aprobado: diseño competitivo, creación de duelo, acceso por código, sala de espera, progreso e historial; conservar reglas, temporización, ranking y revisión existentes. |
| Arcade | Aprobado: Código Vital (azul), Clasificaciones MIR (verde), Criteria Rush (ámbar); ilustraciones distintivas, acceso directo y mecánicas, recompensas, contenidos y límites sin cambios. Verificar catálogo exacto en la base. |
| Perfil, ajustes y autenticación | Aplicar identidad sin alterar cuentas, planes, seguridad o configuraciones existentes. |
| Admin | Revisar coherencia si se incluye en el alcance; preservar flujos y permisos. |

## 5. Referencias visuales aprobadas como conceptos

- Inicio: `NEXMIR: tu preparación para el MIR.png` (libfile_524930955810819193e8df0f21ef7f7a).
- Banqueo: `Banqueo MIR: pregunta de digestivo.png` (libfile_14d6c90f53f8819181ab9b151d74481b).
- Flashcards: `Estudio de Gastroenterología en NEXMIR.png` (libfile_701720e5b3d48191926994ee28964bcd).
- Simulacros: `Simulacros MIR, progreso y configuración.png` (libfile_456af07899c08191bf791ed702552d3c).
- Identidad visual: `Identidad visual NEXMIR para MIR España.png` (libfile_466539f69b048191b46f1f5aa4333900).
- Acceso: `Acceso NEXMIR para preparación MIR.png` (libfile_7a7d18805ba88191857ca8bf5c2b0815).
- Banqueo oscuro: `Banqueo MIR: caso digestivo y progreso.png` (libfile_fe4f001c3e008191bb5e07ae5bd440a3).
- Mascota: la propuesta `Lince NEXMIR: hoja de diseño.png` (libfile_e36107a909988191ab8aad80d92c0711) queda descartada; conservar los recursos originales.

Las cifras, fechas, ejemplos clínicos, intervalos y diagramas en las maquetas son ilustrativos. No copiar sus datos ni sustituir la lógica real con ellos. Las muestras de tipografía de la maqueta no son la elección definitiva: prevalecen Sora y Source Sans 3.

## 6. Secuencia y pruebas cuando se autorice la implementación

- [ ] Verificar la base V5.1.67 y respaldo; inventariar flujos, pantallas y breakpoints.
- [ ] Preparar identidad y recursos listos para producción; crear tokens y componentes compartidos.
- [ ] Rediseñar inicio y navegación.
- [ ] Rediseñar banqueo, estudio, flashcards y repasos.
- [ ] Rediseñar simulacros, resultados, estadísticas y módulos restantes.
- [ ] Revisar temas, adaptaciones móviles, teclado, foco accesible y legibilidad.
- [ ] Ejecutar pruebas de regresión funcional y visual con datos de prueba; comprobar sesiones, guardado, contenido, atajos, filtros, puntuación, planes y permisos.
- [ ] Entregar copia V6.0 para revisión; no sustituir ni publicar la versión actual automáticamente.

## 7. Decisiones pendientes

- Validar aplicación de la paleta oscura aprobada en todos los módulos mediante muestras y pruebas reales.
- Verificar en la base V5.1.67 cómo obtener el intervalo real previsto de cada calificación antes de mostrarlo; reutilizar el cálculo existente sin cambios ni mutaciones previas a que el usuario elija.
- Ajustar el tamaño exacto de títulos y controles tras probar casos largos en escritorio y móvil.
- Validar definitivamente el logotipo vectorial, las variantes de iconos y los contrastes de los tres temas.
- Revisar si el rediseño del panel Admin entra en V6.0 o se pospone.
- Confirmar autorización de iniciar cambios al código y de publicar por separado.

## Historial de decisiones

- 22/12/2026: se aprueban la dirección visual editorial médica y tecnológica, identidad de marca y mascota. Tipografías definitivas Sora + Source Sans 3. Registro creado; implementación pendiente.
- 22/12/2026: Eduardo rectifica la decisión sobre la mascota: mantener el lince original íntegramente, sin rediseñarlo. Esta decisión prevalece sobre las propuestas previas.
- 22/12/2026: Eduardo aprueba la agrupación del menú, su plegado y la barra inferior móvil.
- 22/12/2026: Eduardo aprueba el diseño de acceso y registro.
- 22/12/2026: Eduardo aprueba los colores del modo oscuro y solicita navegación lateral abatible para maximizar flashcards y banqueo.
- 22/12/2026: Eduardo aprueba las tres visualizaciones Completa, Compacta e Inmersiva.
- 22/12/2026: Eduardo aprueba la adaptación a móvil y tablet y solicita mostrar el intervalo de próxima revisión debajo de las calificaciones de flashcards.
- 22/12/2026: Eduardo aprueba Batallas y Arcade y ordena eliminar completamente el módulo Modo Focus (sin eliminar la visualización Inmersiva ni los datos históricos).
- 22/12/2026: Eduardo aprueba las microinteracciones y animaciones moderadas.
- 22/12/2026: Eduardo aprueba las preferencias de estudio y pide integrarlas en el apartado existente de Personalización.
