# Yira Culture

**Descubre la historia, vive la cultura.**

Página web de Yira Culture (trabajo educativo): catálogo de excursiones culturales por República Dominicana y sistema de venta para agencias de viajes y tour operadores.

🔗 Página: https://joa-a.github.io/yira-culture/

## Qué tiene

- **Portada** con el logo y el botón *Entrar*.
- **Registro** con nombre y agencia o tour operador.
- **Catálogo** de 7 destinos (La Altagracia, El Seibo, Santo Domingo, Puerto Plata, Barahona y Pedernales, Santiago y Samaná), cada uno con la descripción del tour y los lugares con foto.
- **Venta**: tamaño de grupo (10 a 50 personas), excursión, cantidad de excursiones (5 a 10) y una fecha para cada una. Temporadas: enero–marzo, mayo–julio y septiembre–noviembre.
- **Fechas compradas en rojo** para todas las agencias.
- **Historial de compras** de cada agencia.
- **Cuenta de administradora** (botón *Acceso de administrador* en el registro): ve el historial general de todas las agencias, los registros, el total vendido, filtros y descarga en Excel (CSV).
- **Código QR** beige que lleva a la página (`img/qr-yira-culture.png` y la tarjeta para imprimir `img/qr-tarjeta-yira-culture.png`).

## Dónde se guarda el historial

Las compras y los registros se guardan en un almacén en línea gratuito (la dirección está en `js/config.js`). Cada hora, GitHub copia ese historial a la carpeta `historial/` de este repositorio (`compras.csv` y `registros.csv`). La copia también se puede lanzar a mano en la pestaña **Actions → Copia del historial → Run workflow**.

El almacén gratuito permite unas 50 consultas al día por red wifi. Si se pasa el límite, la página guarda las compras en el teléfono y las envía cuando vuelve a haber cupo.

## Cómo cambiar precios o textos

Todo está en `js/data.js`. Cambia el texto, guarda y sube el archivo; la página se actualiza sola en uno o dos minutos.

## Fotografías

Uso educativo, sin fines comerciales. Las fotos pertenecen a sus autores; la fuente de cada una aparece al final de la página, en *Créditos de las fotografías*.
