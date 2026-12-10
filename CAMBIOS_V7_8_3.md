# UPCH — Cambios V7.8.3

Base: V7.8.2. Prototipo frontend para entrevistas (sin backend). No se modificó la app estudiantil.

## Reportes, reclamaciones y entregas
- Separación de los estados administrativos **Recibido / En atención / Atención cerrada** de los resultados **Con coincidencias / Sin coincidencias en la última revisión / No evaluado**. Compatibilidad con casos locales antiguos por migración no destructiva.
- Los resultados automáticos de la app son orientativos; siguen separados de la reclamación. La revisión presencial permite registrar «Sin coincidencias» sin cerrar la atención.
- Reportes sugeridos para reclamaciones: coincidencia de código institucional obligatoria, priorización por características y categoría del objeto, con revisión manual de otros reportes del mismo estudiante.
- Si el reporte pertenece a otra área o sede, el responsable de custodia propone el vínculo y el responsable del reporte lo acepta o descarta en la ficha de Reportes. Sin confirmación no existe vínculo ni cierre automático.
- Una entrega física confirmada actualiza el resultado del reporte vinculado a «Objeto recuperado», conserva cualquier cierre previo en su historial y registra la nueva devolución.
- Los listados de reportes muestran estado de atención y resultado de coincidencias por separado sin añadir columnas innecesarias.
- Reparación de migración de casos de entrevista preexistentes cuando la instalación tiene datos guardados.

## Catálogo
- Se corrigieron los límites de la imagen de las tarjetas: contenedor fijo, recorte de desbordamiento y `object-fit:contain` con dimensiones máximas. No se recortan las imágenes: se muestran completas dentro del área disponible.
- Se desactivaron imágenes de fondo heredadas de fuentes externas que podían competir con las fotografías de los objetos.

## Pruebas y limitaciones
- Se preservan las funcionalidades existentes y la navegación.
- Probar un caso cruzado requiere iniciar sesión con la cuenta del área custodiante y luego con la del área del reporte, usando el mismo almacenamiento local del navegador.
- Los datos y permisos son simulados, no representan autenticación ni trazabilidad institucional real.
