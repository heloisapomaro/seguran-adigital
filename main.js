const numeroSenha = document.querySelector('.parametro-senha__texto');
const botoes = document.querySelectorAll('.parametro-senha__botao');
const campoSenha = document.querySelector('#campo-senha');
const checkbox = document.querySelectorAll('.checkbox');
const forcaSenha = document.querySelector('.forca');
const valorEntropia = document.querySelector('.entropia');

let tamanhoSenha = 12;

const nomesTimes = "PalmeirasFlamengoSantos";
const cores = "azulrosapretoverde";
const verduras = "alfaceruculacouve";
const sapatos = "tenissandalia";

numeroSenha.textContent = tamanhoSenha;

botoes[0].addEventListener('click', diminuir);
botoes[1].addEventListener('click', aumentar);

function diminuir() {
    if (tamanhoSenha > 1) {
        tamanhoSenha--;
        numeroSenha.textContent = tamanhoSenha;
        gerarSenha();
    }
}

function aumentar() {
    if (tamanhoSenha < 20) {
        tamanhoSenha++;
        numeroSenha.textContent = tamanhoSenha;
        gerarSenha();
    }
}

checkbox.forEach(item => {
    item.addEventListener('change', gerarSenha);
});

function gerarSenha() {

    let caracteres = "";

    if (checkbox[0].checked) {
        caracteres += nomesTimes;
    }

    if (checkbox[1].checked) {
        caracteres += cores;
    }

    if (checkbox[2].checked) {
        caracteres += verduras;
    }

    if (checkbox[3].checked) {
        caracteres += sapatos;
    }

    if (caracteres.length === 0) {
        campoSenha.value = "Selecione uma opção";
        return;
    }

    let senha = "";

    for (let i = 0; i < tamanhoSenha; i++) {

        let indiceAleatorio =
            Math.floor(Math.random() * caracteres.length);

        senha += caracteres[indiceAleatorio];
    }

    campoSenha.value = senha;

    classificarSenha(caracteres.length);
}

function classificarSenha(tamanhoConjunto) {

    let entropia =
        tamanhoSenha * Math.log2(tamanhoConjunto);

    forcaSenha.classList.remove(
        'fraca',
        'media',
        'forte'
    );

    if (entropia > 57) {
        forcaSenha.classList.add('forte');
    } else if (entropia > 35) {
        forcaSenha.classList.add('media');
    } else {
        forcaSenha.classList.add('fraca');
    }

    valorEntropia.textContent =
        "Entropia: " +
        entropia.toFixed(2) +
        " bits";
}

gerarSenha();