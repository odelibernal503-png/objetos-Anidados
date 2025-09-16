//1. Una tienda online gestiona la informacion de sus productos, cada producto debe tener;
// Detalles (nombre, precio, categoria)
// Inventario (stock, proveedor, ubicacion)
// Historial (fechaIngreso, ultimaVenta, ventasTotales)
// Tareas a realizar:
// Crear el objeto producto.
// Mostrar únicamente los detalles.
// Aumentar el stock en 50 unidades.
// Cambiar la categoría a "Electrónica".
// Extraer el nombre y precio en variables separadas.
// Mostrar el objeto actualizado.

const producto = {
    detalle: "hp victus omen",
    precio:"1,300",
    categoria:"computadora",

    inventario:{
        stock: 50,
        proveedor: "Proveedor Josué",
        ubicacion: "Almacén 92"
    },

    historial:{
        fechaIngreso: "2025-01-15",
        ultimaVenta: "2025-02-20",
        ventasTotales: 150,
    },
    }

    console.log(producto);

    // Mostrar únicamente los detalles.
    console.log(producto.detalle);
    console.log(producto.precio);
    console.log(producto.categoria);

    // Aumentar el stock en 50 unidades.
    producto.inventario.stock += 50;
    console.log(producto.inventario.stock);

    // Cambiar la categoría a "Electrónica".
    producto.categoria = "Electrónica";
    console.log(producto.categoria);

    // Extraer el nombre y precio en variables separadas.
    const nombre = producto.detalle;
    const precio = producto.precio;
    console.log(nombre);
    console.log(precio);

    // Mostrar el objeto actualizado.
    console.log(producto);
    console.log(producto.inventario);
    console.log(producto.historial);
