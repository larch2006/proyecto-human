# UPCH · Portal Administrativo V8.0.0

Iteración de prototipado posterior a la evaluación. Base: V7.8.4. Se conserva la arquitectura multipágina, los recursos gráficos, el almacenamiento local, la referencia conceptual a app estudiantil 2.4, los estados internos, la coordinación entre áreas y los permisos existentes.

## Cambios por objetivo
1. **Comprensión:** orientación inicial desplegable en Resumen, nueva sección Ayuda y orientación con seis guías, ejemplos, FAQ y enlaces contextuales. No incluye videos grabados.
2. **Registro:** marca, modelo, color, pabellón, piso, ambiente, fecha del hallazgo, características reservadas, procedencia y contacto opcionales. Se distingue hallazgo de custodia. Los prerregistros admiten correcciones y conservan el aviso original; revisión, recepción y publicación continúan separadas. La fecha de hallazgo no puede ser futura. Se evita el doble registro directo durante la lectura de foto.
3. **Catálogo:** mantiene búsqueda y filtros; busca también marca, color, modelo y ubicación, con tolerancia a tildes. Tarjetas y fichas distinguen hallazgo y custodia; la edición se restringe al área responsable. Los campos nuevos reservados se presentan solo al área responsable y administrador general. No se agregan a la búsqueda del catálogo.
4. **Reportes:** nuevas referencias opcionales de ubicación para registro presencial y comparación desplegable de reporte y candidato. Las coincidencias de la app permanecen históricas, orientativas y no determinan propiedad. Se conserva la confirmación de relaciones entre áreas.
5. **Reclamaciones:** las etiquetas de decisión usan verbos descriptivos, sin alterar los valores internos. La consecuencia aparece al seleccionar; se pide confirmación para aprobar/rechazar/recomendar. Se conserva la resolución de conflictos por administración general. La ficha permite consultar características registradas.
6. **Entregas y recepción:** checklist previo a devolución y procedimiento propuesto para limpieza y externos en Puntos de recepción. Sin nuevas cuentas por trabajador. Conserva las condiciones existentes de entrega y cierre de reportes vinculados.

## Diseño y alcance
- Se preserva la identidad Cayetano y los estados semánticos existentes. Los componentes nuevos usan neutros y el acento rojo institucional.
- Inter con respaldo de fuentes del sistema; el prototipo funciona sin descargar la fuente, aunque no se garantiza Inter sin internet. Controles principales con mínimo 44 px; foco visible, enlace de salto y controles nativos. Se usan desplegables para detalles opcionales; no se añadió menú hamburguesa.
- Se priorizan acciones por contexto; los listados, navegación y pantallas heredadas pueden contener más de dos acciones o cinco grupos de contenido. No se ha verificado el cumplimiento estricto de HIG o WCAG AA.
- Casos existentes preservados. En una instalación limpia se incorporan referencias ficticias más precisas y PR-3004 para practicar la revisión. No se sobrescriben ubicaciones de objetos personalizados de versiones anteriores. Campos nuevos son opcionales y los datos antiguos sin esos campos siguen utilizables.
- Mi cuenta incluye restablecimiento de demostración, con confirmación; elimina el estado local compartido por versiones que usan la misma clave, incluidas cuentas y contraseñas simuladas. No utilizar si se necesita conservar trabajo previo.

## Pruebas realizadas
- `node --check app.js` correcto.
- Validación estática de enlaces y unicidad de IDs en las 15 páginas HTML; análisis sintáctico de CSS correcto.
- Pruebas de lógica JavaScript con almacenamiento simulado: casos iniciales, ubicación, normalización de búsqueda, fecha, etiquetas, comparación, conservación de aviso original, persistencia de datos personalizados.
- **Pendiente:** prueba completa de interfaz en navegador, responsive visual, teclado, lector de pantalla, contraste de todos los componentes, regresión de todos los flujos y nueva prueba con usuarios. Chromium del entorno bloqueó navegación tanto file:// como HTTP local. No se afirma conformidad WCAG ni validación completa de la interfaz.

## Guion de prueba recomendado
- Seguridad La Molina: Resumen → Ayuda; Catálogo → buscar «Aula 204» en instalación limpia; iniciar registro con imagen pequeña; guardar y volver a consultar; editar la ubicación de la ficha.
- Seguridad La Molina: PR-3004 → completar datos → verificar → recibir → fotografía → publicar. Comprobar que se mantiene el aviso original.
- Seguridad La Molina: RP-2201 → comparar coincidencia y confirmar relación propuesta de AT-1040; AT-1029 o AT-1030 → revisar recomendaciones en conflicto.
- Administración La Molina: PR-3001 o AT-1040. Administrador general: supervisar y resolver recomendaciones cuando proceda.
- Seguridad La Molina: OBJ-009 → Entregas → verificar código y confirmar devolución.

Los datos y ubicaciones son ficticios, no se ha conectado una base de datos ni la aplicación estudiantil. No se debe utilizar información personal real. Los procedimientos y horarios requieren validación de UPCH.
