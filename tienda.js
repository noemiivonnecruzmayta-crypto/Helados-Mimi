let total = 0;

function agregarAlCarrito(nombre, precio) {
    const carrito = document.getElementById('carrito');
    const item = document.createElement('li');
    item.textContent = `${nombre} - Bs.${precio}`;
    carrito.appendChild(item);

    const sonido = document.getElementById('sonidoClick');
    sonido.play();

    total += precio;
    document.getElementById('total').textContent = `Total: Bs.${total}`;
}

document.getElementById("reiniciar").addEventListener("click" , function() {
    location.reload();
});

document.getElementById('resetCart').addEventListener('click', function() {

    document.getElementById('carrito').innerHTML = '';
    document.getElementById('total').innerText = 'Total: 0 Bs.';
});



dineroCofla =prompt("¿Cuánto dinero tienes?");

dineroCofla = parseInt(dineroCofla);

if (dineroCofla >= 5 && dineroCofla < 6) {
    alert("Genial, comprate el helado de agua");
    alert("y te sobran" + (dineroCofla - 5));
}
else if (dineroCofla >= 6 && dineroCofla < 7) {
    alert("Genial, comprate el helado de crema");
    alert("y te sobran" + (dineroCofla - 6));
}
else if (dineroCofla >= 7 && dineroCofla < 8) {
    alert("Genial, comprate el helado de heladix");
    alert("y te sobran" + (dineroCofla - 7));
}
else if (dineroCofla >= 8 && dineroCofla < 9) {
    alert("Genial, comprate el helado de heladovich");
    alert("y te sobran" + (dineroCofla - 8));
}
else if (dineroCofla >= 9 && dineroCofla < 10) {
    alert("Genial, comprate el helado de helardo");
    alert("y te sobran" + (dineroCofla - 9));
}
else if (dineroCofla >= 10) {
    alert("Genial, comprate el pote de 1/4kg");
    alert("y te sobran" + (dineroCofla - 10));
}
else {
    alert("Lo siento, no te alcanza para ningun helado");
}


