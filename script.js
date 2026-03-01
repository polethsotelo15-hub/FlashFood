// Verificación de conexión
console.log('FlashFood: JavaScript conectado correctamente.');

// Función Principal
function seleccionarComida(nombre, precio) {
    // Crear el objeto del pedido
    const pedido = {
        item: nombre,
        costo: precio,
        hora: new
        Date().toLocaleTimeString()
    };

    // Guardar en la memoria del navegador
    localStorage.setItem('ultimo_pedido',
        JSON.stringify(pedido));

    // Mostrar en la consola para revisión
    console.log("Pedido guardado:", pedido);
    
}