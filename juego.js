document.getElementById("reiniciar").addEventListener("click" , function() {
    location.reload();
});

let jugador = 'X';

function celda(celd) {
    if (celd.innerHTML === '') {
        celd.innerHTML = jugador;
        celd.classList.add(jugador); // Agrega la clase correspondiente

        if (marcado()) {
            setTimeout(() => alert('¡Estupendo, ganaste un helado! ☻'), 10);
            repetir();
        } else {
            jugador = jugador === 'X' ? 'O' : 'X';
        }
    }
}

function marcado() {
    const celds = document.querySelectorAll('td');
    const combinacionesGanadoras = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // filas
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // columnas
        [0, 4, 8], [2, 4, 6] // diagonales
    ];

    for (let combinacion of combinacionesGanadoras) {
        const [a, b, c] = combinacion;
        if (celds[a].innerHTML && celds[a].innerHTML === celds[b].innerHTML && celds[a].innerHTML === celds[c].innerHTML) {
            return true;
        }
    }
    return false;
}

function repetir() {
    const celds = document.querySelectorAll('td');
    celds.forEach(celd => {
        celd.innerHTML = '';
        celd.classList.remove('X', 'O'); // Elimina las clases
    });
    jugador = 'X';
}