# Portal Administrativo UPCH — V7.8.1

Actualización focalizada en la experiencia de **Reportes de pérdida**, sobre la base íntegra de V7.8.0.

## Ficha de reporte

- Primero información principal; luego **Seguimiento de la atención**; finalmente **Consultar objetos encontrados**.
- El seguimiento tiene tres etapas visuales y una explicación breve del estado actual. Mantiene las cinco opciones originales: Recibido, En atención, Posible coincidencia, Sin coincidencias y Resuelto.
- Las comparaciones se agrupan en un desplegable para reducir carga visual y solo sugieren objetos de la misma sede con características relacionadas; no determinan propiedad.
- Al marcar **Resuelto**, se requiere una nota de cierre y confirmación. Se ocultan las comparaciones activas y se muestra el resultado registrado. La ficha resuelta muestra el resultado y un botón para reabrir la atención, sin duplicar el formulario de edición.
- El cierre no confirma la devolución del objeto ni la titularidad. Reclamaciones sigue siendo un proceso independiente.
- Una vez resuelto, tampoco se permite vincular nuevos objetos desde la lógica del prototipo hasta reabrir la atención.

## Reportes de la app para entrevistas

- Se incorporan seis casos ficticios de la app (RP-2101 a RP-2106), además de los ya existentes, con sede, descripción, fecha, referencia ficticia de la app y estados diferentes.
- En la tabla aparecen prioritariamente los reportes abiertos con origen app; se mantienen filtro de origen y reportes presenciales. El nombre del objeto abre directamente su ficha, sin una columna de acciones que se corte en pantallas medianas.
- Si el navegador tenía datos de V7.8.0, los nuevos ejemplos se añaden por identificador sin sobrescribir los reportes existentes ni sus observaciones.
- Los nuevos reportes creados manualmente toman un ID posterior al mayor existente para evitar colisiones.

## Alcance

Sin backend ni transferencia real entre aplicación y portal. Los datos ficticios representan una futura integración para entrevistas. No se modificaron los flujos ni permisos de Prerregistros, Catálogo, Reclamaciones o Entregas.
