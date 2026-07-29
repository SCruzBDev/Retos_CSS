## Módulo clave - Teclado antifraude

### Qué hace

Simula el teclado numérico de un cajero automático o datáfono, donde:

1. Los números del 1 al 9 y el 0 se distribuyen en una grilla, en un orden aleatorio.
2. Cada vez que se presiona una tecla, el teclado se reordena, para que un observador no pueda deducir la clave solo por la posición de los dedos.
3. La clave ingresada se muestra enmascarada con guiones en la pantalla superior.
4. Incluye botones de borrar y cancelar.
5. Al completar la clave e ingresar correctamente, se redirige al dashboard de la cuenta.

### Vista de la pantalla de ingreso de clave

<img width="1317" height="876" alt="imagen" src="https://github.com/user-attachments/assets/02cdd82a-e785-4c6e-ac62-62175dcac9d9" />


### Vista del dashboard

Al ingresar correctamente, se muestra el resumen de la cuenta con saldo disponible y movimientos recientes.

![Dashboard de la sucursal virtual](./assets/dashboard.png)

### Cómo usarlo

1. Abrir `clave/index.html` en el navegador.
2. Digitar la clave usando el teclado en pantalla (no el teclado físico, ese es el punto del reto).
3. Presionar INGRESAR una vez completada la clave.
4. Si la clave es correcta, se ingresa a la Sucursal Virtual, donde se muestra:
   - Saludo personalizado
   - Saldo disponible
   - Movimientos recientes (transferencias, pagos, compras)

En el modo demostración, la clave válida de la sesión se muestra en pantalla para poder probar el flujo fácilmente.

## Módulo menu - Navegación con scroll

### Qué hace

Un menú de navegación que, al hacer clic en cada opción, desplaza suavemente la vista (scroll) hacia la sección correspondiente de la misma página, usando JavaScript puro, sin librerías externas.

### Cómo usarlo

1. Abrir `menu/index.html` en el navegador.
2. Hacer clic en cualquier opción del menú.
3. La página se desplaza automáticamente hacia la sección asociada.

## Estructura de archivos en el editor

![Estructura de carpetas del proyecto en el editor](./assets/estructura-archivos.png)

## Cómo correr el proyecto localmente

No requiere instalación de dependencias ni servidor. Basta con:

1. Clonar el repositorio y ubicarse en la rama `reto`:

```bash
git clone https://github.com/SCruzBDev/Retos_CSS.git
cd Retos_CSS
git checkout reto
```

2. Abrir el archivo `index.html` que se quiera probar (`clave/index.html` o `menu/index.html`) directamente en el navegador, o usando una extensión como Live Server (VS Code) para recarga automática.

## Tecnologías utilizadas

- HTML5: estructura de las páginas
- CSS3: estilos visuales, incluyendo el diseño tipo interfaz bancaria y de datáfono
- JavaScript (Vanilla): lógica del teclado dinámico, validación de clave y scroll suave

## Consigna original del ejercicio

![Consigna del ejercicio de JavaScript](./assets/consigna-ejercicio.png)

## Referentes de apoyo

- Curso base del ejercicio
- Fundamentos de JavaScript
- Referencias de UI de banca virtual

## Autor

SCruzBDev
