// Declaração de variáveis

const contador = document.getElementById('Count');
const decrementar = document.getElementById('decrement');
const resetar = document.getElementById('reset');
const incrementar = document.getElementById('increment');

let numero = 0;

// Declaração da variável Número

contador.innerText = numero;

// Função para atualizar a cor conforme valor apresentado

function atualizarCor() {
    if (numero > 0) {
        contador.style.color = "green";
    } else if (numero < 0) {
        contador.style.color = "red";
    } else {
        contador.style.color = "white";
    }
}

// Inicialização com cor neutra

atualizarCor();

decrementar.addEventListener('click', () => {
    numero = numero - 1;
    contador.innerText = numero;
    atualizarCor();
});

incrementar.addEventListener('click', () => {
    numero = numero + 1;
    contador.innerText = numero;
    atualizarCor();
});

resetar.addEventListener('click', () => {
    numero = 0;
    contador.innerText = numero;
    atualizarCor();
});
