function calcularTotal() {
    const precio = parseFloat(document.getElementById('precio').value) || 0;
    const cantidad = parseInt(document.getElementById('cantidad').value) || 0;
    const totalDiv = document.getElementById('total');

    const total = precio * cantidad;
    totalDiv.innerText = `Total: ${total.toFixed(2)}`;
}

function reiniciarFactura() {
    document.getElementById('cliente').value = '';
    document.getElementById('numeroFactura').value = '';
    document.getElementById('fecha').value = '';
    document.getElementById('producto').value = '';
    document.getElementById('cantidad').value = 1;
    document.getElementById('precio').value = '';
    document.getElementById('total').innerText = 'Total: Bs.0';
}