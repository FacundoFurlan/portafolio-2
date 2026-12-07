# Plan de mejora del portfolio

## Objetivo

Modernizar el portfolio de Facundo Furlan para priorizar oportunidades en desarrollo de videojuegos, manteniendo visibles sus capacidades para roles web y desktop.

## Dirección actual

- Prioridad: game development; también abierto a web y desktop. Disponible full-time, remoto o presencial.
- Diseñar primero el modo oscuro y revisarlo con Facundo. Después decidir si se adapta el modo claro o se conserva solo el oscuro; el selector queda mientras tanto.
- Proyectos destacados: Ironvow (Unity) primero y Pollos, Bifes y Achicoria segundo. Ironvow aún no está publicado; mostrarlo como próximo hasta contar con enlaces reales.
- Tecnologías principales: Unity y C#. Secundarias destacadas: C++, TypeScript, Godot y Blender; mantener las demás tecnologías existentes para revisión posterior.
- Formación: Ingeniería en Software pausada; licenciatura iniciada en 2023 y próxima a finalizar. Título intermedio obtenido: Técnico Universitario en Desarrollo de Videojuegos y Narrativa Interactiva (2023–2026).
- Inglés fluido, con escritura y gramática profesionales mejoradas; confirmar la formulación para el CV.
- Pendientes: CV actualizado en PDF y material visual, tráileres o pitch de Ironvow y PByA cuando Facundo pueda compartirlos.

## Nuevo orden de trabajo

1. [ ] Portada en modo oscuro: dirección estética inicial aprobada; completar e iterar “This is me” con Facundo hasta aprobar la página.
2. [ ] Proyectos en modo oscuro: destacar Ironvow y PByA, mejorar fichas e incorporar material real cuando esté disponible.
3. [ ] Perfil y CV: actualizar estudios, tecnologías e idiomas con datos confirmados y agregar el PDF cuando esté disponible.
4. [ ] Resto de la experiencia: unificar navegación y páginas, revisar enlaces, accesibilidad y móvil.
5. [ ] Tema claro: decidir si se adapta o se retira después de aprobar el modo oscuro.
6. [ ] Base técnica y validación: actualizar dependencias con soporte, optimizar imágenes y completar las comprobaciones pendientes.

La dirección estética inicial de la portada fue aprobada. Se preparó una primera propuesta para Projects, pendiente de revisión visual con Facundo; el CV queda en pausa. El espacio de Ironvow sigue siendo provisional hasta contar con material real. El plan anterior se conserva abajo como referencia y para no perder sus comprobaciones pendientes.

## Plan anterior: diagnóstico inicial

- El sitio usa Next.js 14, React 18, TypeScript, Tailwind CSS y NextUI. Tiene páginas de inicio, proyectos y CV, con contenido cargado en el código y recursos locales.
- Hay proyectos web, juegos jugables y trabajo en equipo que pueden comunicar mejor sus resultados y aportes individuales.
- El contraste puede fallar con el tema claro del dispositivo; el contacto es menos accesible en móvil y hay problemas de semántica, accesibilidad y textos.
- Hay enlaces y datos personales que necesitan revisión. Nexus tiene un enlace de demo que apunta a `#`.
- Next.js 14 está fuera de soporte y los paquetes `@nextui-org` fueron discontinuados. Algunas imágenes son pesadas y el README es el predeterminado.
- El sitio ya se ejecutó localmente y Facundo recorrió las tres páginas y probó el selector de tema. Quedan pendientes las comprobaciones específicas en móvil, consola, enlaces externos, contraste y auditorías técnicas.

## Etapas

1. **Funcionamiento y accesibilidad:** corregir navegación, contacto y enlaces; comprobar el comportamiento en móvil, teclado y consola. Mantener la legibilidad actual.
2. **Base técnica:** actualizar Next.js y dependencias a versiones compatibles con soporte, resolver el uso de NextUI, ordenar los datos de proyectos y optimizar imágenes. Verificar el build y los cambios.
3. **Rediseño:** crear una portada y un sistema visual responsive. Propuesta inicial: estética oscura y editorial, con un acento de color y detalles sutiles inspirados en videojuegos.
4. **Contenido para contratación:** actualizar textos y CV; preparar casos de estudio, imágenes o videos, aportes individuales y recorridos para Web Development y Game Development.
5. **Validación final:** revisar escritorio y móvil, teclado, enlaces, build, rendimiento y presentación al compartir.

## Etapa 1: funcionamiento y accesibilidad, paso a paso

Cada paso es una unidad pequeña que se puede hacer y revisar por separado. Las casillas permanecen sin marcar hasta completar y verificar el trabajo.

### ~~1.1. Preparar una referencia del estado actual~~ ✅

Marcado como completado a pedido de Facundo. El sitio se levantó y se recorrieron las tres secciones; quedan pendientes la revisión independiente de consola y la comprobación específica en móvil.

- [x] Instalar las dependencias según el lockfile y levantar el sitio localmente.
- [ ] Completar la revisión específica en móvil de inicio, proyectos y CV.
- [ ] Registrar los problemas visibles y comprobar si hay errores en consola.

**Terminado cuando:** las tres páginas se pueden inspeccionar y hay una referencia concreta para comparar los cambios. Si la instalación o ejecución falla, registrar el motivo antes de continuar con las comprobaciones afectadas.

### ~~1.2. Asegurar la legibilidad~~ ✅

Marcado como completado a pedido de Facundo: el selector funciona y los estilos se ven legibles. Quedan pendientes la medición formal de contraste y la revisión específica en móvil; el acabado estético se trabajará en el rediseño.

- [x] Corregir los colores globales y agregar un selector de tema.
- [x] Revisar visualmente la legibilidad de los temas con Facundo.
- [ ] Medir el contraste de texto y completar la revisión específica en móvil.

**Terminado cuando:** el contenido es legible en ambos temas y no hay texto oscuro sobre fondos oscuros. Verificar el contraste de texto normal y grande con una herramienta apropiada.

### ~~1.3. (antes 1.5) Corregir navegación y accesibilidad básica~~ ✅

Marcado como completado a pedido de Facundo. La validación con teclado y lector de pantalla sigue pendiente y se retomará en la verificación general.

- [x] Corregir «Proyects» por «Projects» en los textos visibles, conservando la ruta `/proyects`.
- [x] Usar enlaces para navegar, sin anidar enlaces dentro de botones; incorporar títulos y regiones semánticas donde correspondan.
- [x] Identificar las imágenes de proyectos y dar nombres accesibles a los enlaces que solo contienen íconos.
- [ ] Revisar foco visible, orden de tabulación y apertura/cierre del menú con teclado.

El menú móvil admite apertura y cierre mediante botón y Escape, y se agregaron estilos de foco y un enlace para saltar al contenido. Falta comprobar el recorrido real con teclado y lector de pantalla.

**Terminado cuando:** las páginas y el menú se pueden recorrer con teclado, los controles tienen nombres comprensibles y la navegación existente sigue funcionando.

### ~~1.4. Facilitar el contacto~~ ✅

- [x] Agregar un enlace de correo `mailto:` en la navegación de escritorio y móvil, con una plantilla editable.
- [x] Reemplazar Telegram por el acceso al correo y adaptar los íconos a ambos temas.
- [x] Corregir los `target` de los enlaces de redes en la navegación.

Marcado como completado a pedido de Facundo. La comprobación de los destinos externos y del recorrido completo con teclado y lector de pantalla queda para la verificación general.

**Terminado cuando:** una persona puede encontrar y activar el correo y las redes tanto en móvil como en escritorio, incluso usando teclado o lector de pantalla.

### 1.5. Revisar enlaces y proyectos

- [ ] Abrir cada demo y repositorio desde el sitio y registrar cuáles funcionan, fallan o necesitan actualización.
- [ ] Resolver la demo de Nexus: agregar una URL válida o quitar/deshabilitar ese enlace hasta que exista.
- [ ] Comprobar que las imágenes y enlaces a GitHub de cada proyecto se muestren y conduzcan al destino esperado.

**Terminado cuando:** ningún enlace presentado como funcional lleva a `#` o a un destino conocido como roto; los problemas externos pendientes quedan documentados.

### 1.6. Verificación de cierre

- [ ] Ejecutar lint y build disponibles, y registrar resultados o bloqueos.
- [ ] Completar el recorrido pendiente de las tres páginas en móvil y escritorio; probar tema, contacto, enlaces y teclado.
- [ ] Revisar la consola y medir el contraste en ambos temas; registrar cualquier problema.
- [ ] Documentar lo que queda pendiente para la etapa 2 o requiere información de Facundo.

**Terminado cuando:** las comprobaciones aplicables pasan o sus limitaciones están registradas, y el sitio se puede compartir con confianza.

## Orden anterior

El nuevo orden de trabajo al comienzo de este documento reemplaza la prioridad anterior.

## Contenido pendiente para la etapa 4: textos y CV

- [ ] Corregir ortografía y redacción en inglés, nombres de tecnologías y descripciones evidentes sin inventar datos.
- [ ] Confirmar con Facundo el estado actual de estudios, nivel de idiomas, tecnologías, ubicación y tipo de trabajo buscado antes de modificar datos personales inciertos.
- [ ] Revisar que la presentación y el CV describan los mismos perfiles y habilidades demostrables.
- [ ] Incorporar un CV descargable si Facundo proporciona una versión actualizada.

**Terminado cuando:** no quedan errores evidentes en los textos revisados y la información profesional publicada fue confirmada. Las decisiones o materiales pendientes se anotan explícitamente.

## Datos por confirmar

- Formulación del nivel de inglés.
- Descripción, rol, características y enlaces reales de Ironvow; material audiovisual de Ironvow y PByA.
- CV actualizado en PDF.
