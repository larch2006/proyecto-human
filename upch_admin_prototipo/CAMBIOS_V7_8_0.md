# Portal Administrativo UPCH — Versión 7.8.0

## Propósito

Rediseño y estabilización de la versión 7.7.0 para entrevistas y pruebas de usuario. Es un **prototipo interactivo sin backend ni sincronización con la app estudiantil**. Los casos de estudiantes que aparecen en el portal son entradas simuladas, pero representan el comportamiento previsto del sistema integrado.

## Qué cambia

### Procesos y reglas

- Se impide aprobar a dos reclamantes para un mismo objeto. Cuando existen varias reclamaciones, el responsable del área propone y el administrador general decide. El objeto solo queda **Aprobado para entrega** si todas las reclamaciones están resueltas y **exactamente una** fue aprobada.
- La confirmación de la entrega pasa a un formulario separado de la tabla. Comprueba permisos, resolución completa, único reclamante aprobado, datos de quien recibe, comprobación física y confirmación antes de cerrar el objeto.
- Los puntos suspendidos se identifican visualmente y no pueden emplearse para registrar nuevos objetos ni validar la publicación de un preregistro. En la ficha de objeto, un punto suspendido tampoco puede seleccionarse para guardar cambios.
- La actualización de nombre queda asociada a la cuenta simulada del usuario y no se pierde al iniciar sesión nuevamente. Cada pestaña toma el perfil de su propia sesión.
- Los identificadores de nuevos objetos se generan evitando duplicados con los códigos existentes.
- El progreso del detalle de un objeto sigue su estado y la entrega, no solo el número de reclamaciones. Un objeto en revisión sin reclamantes lo indica expresamente.

### Información y presentación

- **Resumen:** métricas orientadas a tareas (prerregistros, reclamaciones, reportes y entregas) y gráfico de cuatro estados. Lista compacta de tareas con acceso directo a cada caso.
- **Reportes:** filtro de origen (app simulada / atención presencial), textos acordes con el funcionamiento futuro y recuento de registros visibles.
- **Prerregistros:** resumen breve, detalle expandible y siguiente paso destacado. Se mantienen verificación, recepción física, fotografía administrativa y publicación.
- **Catálogo:** tarjetas más concisas y filtros funcionales por búsqueda, estado, área y sede. Detalles completos continúan en cada ficha.
- **Reclamaciones:** casos agrupados por objeto; detalles de cada reclamante mediante un desplegable. Se mantiene el acceso a la ficha de verificación.
- **Entregas:** listado de aprobados, formulario de confirmación contextual y listado de devoluciones realizadas.
- **Puntos de recepción:** estado activo o suspendido, con sede, área y referencia.
- **Historial:** filtros de búsqueda y tipo de acción, sin eliminar el registro de la actividad local.
- **Mi cuenta:** persistencia de nombre por usuario; correo, sede, área y rol se mantienen de solo lectura; la contraseña sigue siendo una simulación.

### Sistema de diseño

- Se consolidan las reglas existentes y las mejoras visuales en un único `styles.css`, conservando los componentes de versiones anteriores que siguen siendo utilizados.
- Paleta Cayetano: rojo `#B11433`, amarillo `#FFD520`, rosa `#FAEBEE`, fondo `#FAFAFA`, grises y colores semánticos de éxito/advertencia.
- Jerarquía de títulos, tarjetas, tablas, formularios y botones más consistente.
- Áreas interactivas principales de al menos 44 px, foco visible, estados con texto y diseño adaptable.
- Navegación en cinco grupos, con selector visible para móvil y sin menú hamburguesa.

## Cómo probar

1. Descomprime el ZIP.
2. Abre `package_web/upch_admin_prototipo/login.html` en Chrome, Edge o Firefox.
3. Accede con una de las cuentas de demostración (`demo123`):
   - `seguridad.lm@upch.edu.pe` — Seguridad, La Molina
   - `seguridad.sm@upch.edu.pe` — Seguridad, San Martín
   - `administracion.lm@upch.edu.pe` — Administración, La Molina
   - `admin@upch.edu.pe` — Administrador general
4. Prueba Reportes, Prerregistros, Reclamaciones, Entregas y Mi cuenta. Los cambios se almacenan localmente en el navegador.

**Nota:** la tipografía Inter se solicita desde Google Fonts si hay conectividad, con alternativas del sistema sin conexión. No hay backend, firma digital ni mensajería con la aplicación Flutter.

## Verificaciones realizadas

- Sintaxis de `app.js` con Node.js; sintaxis CSS con `tinycss2`.
- 28 renderizados aislados (14 páginas × 2 tamaños: móvil y escritorio), sin errores de ejecución ni desbordamiento horizontal global.
- Pruebas de interacción para confirmación de entrega, verificación y recepción de prerregistros, búsqueda de reportes por origen y filtro del catálogo.
- Pruebas de reglas para reclamaciones múltiples, aprobación única, bloqueo de entrega en datos inconsistentes y perfil por sesión.
- Se revisaron las referencias locales y los identificadores HTML duplicados.

**Limitación de validación:** el entorno bloqueó la navegación del navegador hacia un servidor local; las pruebas visuales se hicieron cargando HTML, CSS y JS directamente en un documento de navegador con almacenamiento simulado. No se realizó una auditoría formal WCAG 2.2 AA ni una entrevista con participantes.
