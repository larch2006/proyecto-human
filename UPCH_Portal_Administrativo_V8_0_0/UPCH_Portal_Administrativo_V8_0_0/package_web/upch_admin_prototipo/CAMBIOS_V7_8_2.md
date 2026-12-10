# UPCH — Cambios V7.8.2

## Alcance
Actualización puntual sobre V7.8.1. No incorpora backend ni modifica la app 2.4.

- Reclamaciones llegadas directamente desde la app (dos casos ficticios identificados). La verificación es presencial.
- Relación opcional, confirmada por el responsable del área, con reportes abiertos del **mismo código institucional**. Sin reporte previo también se puede reclamar.
- La aprobación de la reclamación sigue el flujo vigente; la relación con el reporte **no** aprueba propiedad.
- Al confirmar entrega física se guarda la devolución, se actualiza el objeto y se cierra **solo** el reporte previamente relacionado y con identidad consistente. Se conserva la fecha, personal, motivo y la referencia de entrega.
- Reportes llegados desde la app muestran coincidencias simuladas de origen app, no una recalculación de la web; la comparación presencial existente sigue disponible por separado.
- Reportes cerrados presentan motivo y resultado. El cierre administrativo manual exige motivo y conclusión, mientras que la entrega confirmada produce el cierre automático sin duplicar acciones.
- Microtextos contextualizados en Reclamaciones, ficha, Reportes y Entregas para reducir desorientación sin paneles adicionales.

## Casos para entrevista
1. **AT-1032 / RP-2101 / OBJ-002**: solicitud recibida de app con reporte compatible, confirmar la relación en Reclamaciones, verificar, aprobar y registrar entrega para observar cierre del reporte.
2. **AT-1033 / OBJ-006**: solicitud de la app, pero sin reporte previo. Verificar y entregar sin crear un reporte ficticio.
3. **AT-1029 y AT-1030 / OBJ-001**: múltiples reclamantes; se conservan propuestas y validación del administrador general.

Las cuentas existentes y el resto de módulos no cambian. Para iniciar una demostración limpia, utiliza los controles existentes de reinicio de datos del navegador o una ventana nueva; el estado se conserva en localStorage.

## Limitaciones
El modelo simula el envío de datos; no hay sincronización real ni confirmación de identidad institucional. Los códigos de estudiante y coincidencias son ficticios, solo para entrevistas. Una coincidencia nunca prueba la propiedad.
