# Segunda Chispa — versión ampliada

## Funcionalidades incluidas
- Registro e inicio de sesión con redirección según el rol.
- **Soporte:** puede acceder a `perfil.html`.
- **Administrador:** accede a `catalogo-productos.html`, con vista general de productos.
- **Cliente:** accede a `catalogo.html`, con búsqueda, filtro por categoría y ordenamiento.
- Detalle individual en `producto.html?id=ID`.
- Carrito persistente en el navegador: agregar, aumentar/disminuir cantidades, eliminar artículos y consultar subtotal.
- Diseño adaptable a pantallas de escritorio, tabletas y móviles.

## API utilizada
Se utiliza **DummyJSON Products API**:
- Listado: `https://dummyjson.com/products?limit=100`
- Detalle: `https://dummyjson.com/products/ID`

La API proporciona datos de demostración (títulos, descripciones, categorías, precios, imágenes, marca y stock). Sus precios y productos son de ejemplo, no representan inventario real de Segunda Chispa. En esta versión los precios se muestran con formato MXN como recurso visual del proyecto.

## Cómo probarlo
1. Descomprime la carpeta y ábrela en Visual Studio Code.
2. Ejecuta `login.html` con la extensión **Live Server** (recomendado) o publica la carpeta en GitHub Pages.
3. Registra una cuenta eligiendo Cliente, Administrador o Soporte.
4. Inicia sesión con esa cuenta para comprobar la redirección correspondiente.
5. Como Cliente, abre un producto, agrégalo al carrito y prueba los controles de cantidad y eliminación.

## Estructura
```text
Segunda_Chispa/
├── login.html
├── registro.html
├── perfil.html
├── catalogo.html
├── catalogo-productos.html
├── producto.html
├── carrito.html
├── css/
│   └── estilos.css
└── js/
    ├── auth.js
    ├── catalogo.js
    ├── producto.js
    └── carrito.js
```

## Consideraciones importantes
- El registro y la sesión se simulan con `localStorage`. Es apropiado para una demostración académica en el navegador, pero **no es un sistema de autenticación seguro para producción**. No almacenen contraseñas reales ni información sensible.
- La selección de rol en el registro es solamente demostrativa. En un sistema real, los roles privilegiados deben asignarse desde un backend y no permitir que cualquier visitante se registre como Administrador.
- El carrito se guarda en el navegador del mismo dispositivo y navegador. No se sincroniza entre usuarios o dispositivos.
- El botón “Continuar compra” es una simulación; no procesa pagos ni pedidos.
- Para un inventario real, se recomienda crear un backend propio que gestione productos, precios, stock, usuarios y pedidos.
- Los productos de DummyJSON son datos de prueba externos; se requiere conexión a internet para cargar catálogo y detalles.
