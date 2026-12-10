# UPCH · Portal Administrativo V7.8.4

**Base:** V7.8.3. Actualización para entrevistas y pruebas de usuario. Todo el funcionamiento continúa siendo una simulación frontend: no se añadió backend ni se modificó la app estudiantil 2.4.

## Cambios aplicados

### Reportes de pérdida
- El administrador general **consulta y supervisa** reportes de todas las áreas, pero **no puede registrar, modificar, cerrar, reabrir ni cambiar coincidencias**. La ficha informa expresamente el área responsable.
- Los responsables solo pueden modificar reportes asignados a su **área y sede**; los permisos se verifican también en las operaciones JavaScript, no solamente ocultando botones.
- La búsqueda ahora incluye **nombre y código institucional del estudiante**, además de código, objeto, descripción, categoría y área.
- La exportación CSV usa **solamente las filas visibles con los filtros activos**, de acuerdo con la información permitida para la sesión.
- Los listados distinguen un **vínculo ya confirmado** de una **propuesta pendiente**. Se agregó filtro por propuestas pendientes, accesible directamente desde Resumen.
- Las coincidencias históricas procedentes de la app muestran el **estado actual del objeto** por separado (incluidos objetos ya entregados). No se recalculan los porcentajes de la app ni se acredita propiedad automáticamente.
- Se normalizó la presentación de estados al entrar desde una instalación limpia: **Recibido, En atención, Atención cerrada** versus **Con/Sin coincidencias**.

### Reclamaciones y relaciones
- Se conservan las reclamaciones independientes del reporte previo, así como la confirmación presencial.
- Las sugerencias de reportes priorizan al mismo estudiante según categoría, marca, color, nombre y características compatibles, además de sede. El selector explica por qué se prioriza un reporte y permite revisar manualmente los demás del mismo estudiante.
- La propuesta entre áreas debe confirmarla **el responsable del reporte**. El administrador general supervisa sin sustituir al responsable.

### Resumen e Historial
- Las propuestas pendientes de otras áreas aparecen como una **tarea visible** en Resumen y en el listado de Reportes, sin crear un módulo adicional.
- El Historial muestra, para responsables, actividades de su área/sede y acciones compartidas **identificables mediante códigos de casos** que afectan a sus objetos, reportes o reclamaciones. El administrador general mantiene vista completa.
- Movimientos antiguos sin código de caso o metadatos suficientemente precisos se restringen por precaución a su autor y a registros que identifican sede y área. Esto evita atribuir a una sede movimientos de otra.

### Diseño y accesibilidad
- Reportes y Reclamaciones muestran **tablas en escritorio** y **tarjetas compactas en móvil**, con un único acceso principal por tarjeta y datos ordenados por importancia.
- Navegación existente conservada, sin menú hamburguesa.
- Se mejoraron tamaños táctiles para dispositivos de puntero grueso, foco visible, colores de texto auxiliar y jerarquía de casos pendientes.
- Se conservaron las fotografías del catálogo contenidas dentro de sus tarjetas.
- Se eliminaron **18 definiciones JavaScript duplicadas**, conservando las definiciones activas; se unificaron 23 declaraciones de peso tipográfico a 600. La hoja CSS conserva algunas reglas históricas no duplicadas, para evitar regresiones visuales.

## Ejemplo de entrevista entre áreas
- Ingresar como **Seguridad · La Molina** con `seguridad.lm@upch.edu.pe` y contraseña `demo123`.
- En Resumen aparece una propuesta pendiente: **RP-2201** (botella térmica turquesa) con **AT-1040** (reclamación bajo custodia de Administración · La Molina).
- Abrir Reportes, filtrar por **Por confirmar** y abrir **RP-2201**. Confirmar o descartar la relación en su ficha.
- Entrar como **Administrador general** (`admin@upch.edu.pe`) y verificar que puede supervisar, pero no editar Reportes.
- Entrar como **Administración · La Molina** (`administracion.lm@upch.edu.pe`) y revisar la reclamación **AT-1040**. No requiere un reporte previo para tramitar una reclamación distinta.

## Validación
- Sintaxis de `app.js` y estructura CSS comprobadas.
- Enlaces internos comprobados para 14 páginas HTML.
- Navegación renderizada en escritorio (1440 px) y móvil (390 px), sin desbordamiento horizontal de documento ni errores JavaScript durante la prueba automática.
- Pruebas automatizadas: permisos de supervisión, filtro y búsqueda, exportación CSV, visibilidad contextual del historial, propuestas entre áreas, vinculación confirmada, entrega física con cierre del reporte y conservación del cierre anterior.
- **No se declara conformidad certificada WCAG 2.2 AA:** las mejoras no sustituyen una auditoría con tecnologías de asistencia y dispositivos reales.

## Limitaciones del prototipo
- La información del navegador se almacena localmente; no existe intercambio real con la app estudiantil ni autenticación institucional.
- Los casos `RP-2201` y `AT-1040` son ficticios para entrevistas y se incorporan únicamente cuando su objeto no tiene una entrega o reclamación incompatible ya registrada.
- Si los casos de demostración no se muestran por datos previos personalizados, probar en una ventana limpia o restablecer los datos locales del prototipo.
