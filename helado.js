document.addEventListener('DOMContentLoaded', () => {
    const createButton = document.getElementById('createIceCream');
    const resetButton = document.getElementById('resetBtn');
    const resultMessage = document.getElementById('resultMessage');

    createButton.addEventListener('click', createIceCream);
    resetButton.addEventListener('click', resetGame);
});

function createIceCream() {
    const flavor = document.getElementById('flavor').value;
    const toppings = Array.from(document.querySelectorAll('#toppings input:checked')).map(topping => topping.value);

    let message = `Tu helado es de sabor ${flavor}`;

    if (toppings.length > 0) {
        message += ` y lleva las siguientes coberturas: ${toppings.join(', ')}.`;
    } else {
        message += ` y no tiene coberturas.`;
    }

    document.getElementById('resultMessage').textContent = message;
}

function resetGame() {
    document.getElementById('resultMessage').textContent = '';
    document.getElementById('flavor').selectedIndex = 0;
    const checkboxes = document.querySelectorAll('#toppings input[type="checkbox"]');
    checkboxes.forEach(checkbox => checkbox.checked = false);
}