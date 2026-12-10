# Portal Administrativo UPCH — Versión 7.7.0

## Objetivo
Rediseñar **todo el portal**, no únicamente «Mi cuenta», conservando los procesos administrativos existentes y la posibilidad de probarlos durante entrevistas de usabilidad, **sin backend** ni sincronización real con la app 2.4.

## Cambios aplicados
1. **Navegación:** diez módulos agrupados visualmente en cinco categorías: Inicio, Entradas, Gestión de objetos, Organización y Seguimiento y cuenta. En móvil, selector visible «Ir a una sección» (sin hamburguesa). La opción Administración general sigue limitada al rol autorizado.
2. **Ubicación y contexto:** ruta de navegación, textos de orientación por página y vínculo contextual desde las fichas hacia sus módulos.
3. **Diseño global:** archivo `design-v770.css`, aplicado a las 14 páginas; espaciado, componentes, encabezados, tarjetas, formularios, tablas, estados, responsividad y tipografía coherentes con la paleta Cayetano.
4. **Resumen:** cuatro estadísticas navegables orientadas a acciones: objetos disponibles, prerregistros por atender, reclamaciones pendientes y reportes de pérdida. Gráfico de barras para los estados del catálogo.
5. **Reportes y catálogo:** etiquetas de búsqueda y filtros visibles, tablas con región desplazable identificable para teclado.
6. **Prerregistros:** conserva la separación entre verificación de información, recepción física, custodia y publicación. Incorporado aviso de estado actualizado.
7. **Acciones de supervisión:** confirmación antes de activar/desactivar usuarios o suspender/reactivar puntos.
8. **Entregas:** confirmación explícita antes de registrar la devolución; se conserva el requisito de resolver las reclamaciones y registrar la entrega física.
9. **Mensajes:** los avisos sencillos del navegador pasan a un mensaje visible, temporal y anunciado por `aria-live`.
10. **Accesibilidad:** enlaces marcados por ubicación, objetivos interactivos ampliados, filtros etiquetados y tratamiento de contraste más oscuro para etiquetas sobre fondos claros.

## Aspectos que NO se alteraron
- Las cuentas y credenciales de demostración, datos ficticios, permisos y funciones originales.
- La lógica de reportes, reclamaciones, prerregistros, catálogo y entregas.
- Los registros ficticios, su persistencia local y el historial de acciones.
- El correo institucional de solo lectura en «Mi cuenta».
- La simulación de cambio de contraseña, sin modificar credenciales reales.
- La aplicación estudiantil 2.4 (solo se utilizó como referencia).

## Comprobaciones realizadas
- Se revisaron 14 archivos HTML y su navegación, títulos, recursos locales y etiquetas de campos.
- Se verificó `app.js` con `node --check` y la nueva hoja CSS con un analizador de CSS.
- Se comprobó mediante ejecución aislada de JavaScript la conservación de los registros de ejemplo, el renderizado de los indicadores del resumen y la modificación simulada de permisos.
- **Limitación:** la política del entorno bloqueó la navegación de Chromium a páginas locales; no se ha completado inspección visual automatizada ni auditoría WCAG con lector de pantalla. Se recomienda probar manualmente las pantallas en tamaños 390 px y 1440 px antes de las entrevistas.

## Cómo abrir
1. Extraer ZIP.
2. Abrir `package_web/upch_admin_prototipo/login.html` en el navegador.
3. Iniciar sesión con `seguridad.lm@upch.edu.pe` / `demo123` (responsable de área) o `admin@upch.edu.pe` / `demo123` (administrador general).

## Nota de pruebas
Este prototipo no tiene backend: simula los reportes que llegarían de la app y no sincroniza con dispositivos estudiantiles. La publicación de objetos prerregistrados se representa después de validar la información y confirmar su recepción física bajo custodia.
