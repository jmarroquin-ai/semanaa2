// Arreglo para almacenar los productos en la sesión actual
let productos = [];

// Función que se ejecuta al presionar "Agregar Producto"
function agregarProducto(event) {
    // Evita que la página se recargue al enviar el formulario
    event.preventDefault();

    // Obtener los valores de los campos utilizando los IDs correctos del HTML
    const nombre = document.getElementById("productname").value;
    const cantidad = document.getElementById("quantity").value;
    const precio = document.getElementById("price").value;

    // Crear el objeto del nuevo producto
    const nuevoProducto = {
        nombre: nombre,
        cantidad: cantidad,
        precio: parseFloat(precio).toFixed(2)
    };

    // Agregar el producto al listado
    productos.push(nuevoProducto);

    // Actualizar la vista en forma de columna en el HTML
    mostrarProductos();

    // Limpiar el formulario para el siguiente ingreso
    document.getElementById("productForm").reset();
}

// Función para pintar los productos de forma organizada en una lista/columna
function mostrarProductos() {
    const listaHTML = document.getElementById("listaProductos");
    listaHTML.innerHTML = ""; // Limpiar contenido previo

    productos.forEach((producto, index) => {
        const li = document.createElement("li");
        // Estilo para que se distribuya ordenadamente como fila/columna
        li.style.padding = "8px";
        li.style.borderBottom = "1px solid #eee";
        li.style.fontSize = "14px";
        li.textContent = `${index + 1}. ${producto.nombre} - Cantidad: ${producto.cantidad} - Precio: $${producto.precio}`;
        
        listaHTML.appendChild(li);
    });
}

// Función para exportar la lista de productos actuales a un archivo PDF
function exportarInformePDF() {
    if (productos.length === 0) {
        alert("No hay productos agregados para exportar.");
        return;
    }

    // Acceder a jsPDF desde el objeto global de la ventana (debido al script CDN de jsPDF versión 2.x)
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF('p', 'mm', 'a4');

    // Configuración del título del PDF
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(18);
    doc.text("INFORME DE PRODUCTOS", 15, 20);

    // Línea divisoria
    doc.setLineWidth(0.5);
    doc.line(15, 25, 195, 25);

    // Configuración del contenido
    doc.setFont("Helvetica", "normal");
    doc.setFontSize(12);
    
    let yPos = 35; // Posición vertical inicial para el texto de los productos

    productos.forEach((producto, index) => {
        // Controlar el salto de página si hay demasiados productos
        if (yPos > 270) {
            doc.addPage();
            yPos = 20; // Reiniciar posición en la nueva página
        }

        const lineaTexto = `${index + 1}. Producto: ${producto.nombre} | Cantidad: ${producto.cantidad} | Precio: Q.${producto.precio}`;
        doc.text(lineaTexto, 15, yPos);
        yPos += 10; // Espaciado hacia abajo para el siguiente producto
    });

    // Guardar/Descargar el archivo PDF directamente en el navegador
    doc.save("informe_productos.pdf");
}