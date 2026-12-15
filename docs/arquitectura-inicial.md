# Prototipo inicial de gestión comercial

## Propósito
Explorar una plataforma reutilizable para que distintos pequeños negocios organicen productos, existencias, compras, ventas e informes. La interfaz usa una panadería ficticia como ejemplo visual; el diseño no se limita a una actividad comercial.

## Alcance actual
React + TypeScript + Vite ofrece navegación y vistas demostrativas. El backend Django permanece independiente. No existe registro ni autenticación, API, base de datos, persistencia o aislamiento técnico entre cuentas todavía. Los datos de muestra están en `frontend/src/data/demo.ts`. No deben confundirse con información comercial real.

## Vistas
Resumen comercial; productos e inventario; compras; ventas; informes; mi negocio; perfil. La interfaz incluye cifras ilustrativas, tablas, un gráfico estático y filtros visuales. Los controles no guardan ni modifican registros.

## Siguiente fase
Validar los flujos para negocios y usuarios, definir si habrá inicialmente un negocio por cuenta, los campos requeridos y reglas de inventario, compras y ventas. Después diseñar permisos y aislamiento por negocio antes de conectar persistencia. Las existencias automáticas deben evaluarse antes de implementar movimientos de inventario. Los reportes semanales y mensuales deben basarse en definiciones acordadas.

## Tecnologías
El prototipo conserva React y Django establecidos en la instrucción inicial. PostgreSQL y autenticación multiusuario no están configurados. Las tecnologías de backend deben confirmarse antes de avanzar.
