let sort = Math.floor(Math.random() * 100) + 1;
let tentativa = 5;
let tempo = 60;
let timerInterval;

let saida = document.getElementById("output");
let botao = document.getElementById("botao");
let tentativasElemento = document.getElementById("numTentativa");
let recordeElemento = document.getElementById("recorde");
let timerElemento = document.getElementById("timer");

let somAcerto = document.getElementById("acerto");
let somErro = document.getElementById("erro");

tentativasElemento.innerText = "Tentativas: " + tentativa;
carregarRecorde();
iniciarTimer();
gerarFlores();

function clique() {
    let valor = parseInt(document.getElementById("input").value);

    if (isNaN(valor) || valor < 1 || valor > 100) {
        saida.innerText = "Digite um número entre 1 e 100!";
        return;
    }

    tentativa--;
    tentativasElemento.innerText = "Tentativas: " + tentativa;

    if (valor === sort) {
        somAcerto.play();
        document.body.classList.add("success");
        setTimeout(() => document.body.classList.remove("success"), 500);

        saida.innerText = "🎉 Parabéns! Você acertou!";
        botao.disabled = true;
        clearInterval(timerInterval);
        salvarRecorde(tentativa);

        if (tentativa >= 4) {
            saida.innerText += " 🌟 Incrível! Você acertou muito rápido!";
        }
        return;
    } else if (valor < sort) {
        saida.innerText = "O número sorteado é MAIOR.";
    } else {
        saida.innerText = "O número sorteado é MENOR.";
    }

    somErro.play();
    document.body.classList.add("fail");
    setTimeout(() => document.body.classList.remove("fail"), 500);

    if (tentativa === 0) {
        saida.innerText = `❌ Acabaram as tentativas! O número era: ${sort}`;
        botao.disabled = true;
        clearInterval(timerInterval);
    }
}

function novo() {
    sort = Math.floor(Math.random() * 100) + 1;
    tentativa = 5;
    tempo = 30;
    botao.disabled = false;
    tentativasElemento.innerText = "Tentativas: " + tentativa;
    saida.innerText = "";
    document.getElementById("input").value = "";
    clearInterval(timerInterval);
    iniciarTimer();
}

function iniciarTimer() {
    timerElemento.innerText = `⏳ Tempo: ${tempo}s`;
    timerInterval = setInterval(() => {
        tempo--;
        timerElemento.innerText = `⏳ Tempo: ${tempo}s`;

        if (tempo <= 0) {
            clearInterval(timerInterval);
            saida.innerText = `⏰ Tempo esgotado! O número era: ${sort}`;
            botao.disabled = true;
        }
    }, 1000);
}

function salvarRecorde(pontos) {
    let melhor = localStorage.getItem("melhor");
    if (!melhor || pontos > melhor) {
        localStorage.setItem("melhor", pontos);
        recordeElemento.innerText = `🏆 Melhor desempenho: ${pontos}`;
    }
}

function carregarRecorde() {
    let melhor = localStorage.getItem("melhor");
    if (melhor) {
        recordeElemento.innerText = `🏆 Melhor desempenho: ${melhor}`;
    }
}

/* Criar flores flutuando no fundo */
function gerarFlores() {
    setInterval(() => {
        const flor = document.createElement("div");
        flor.classList.add("flower");
        flor.innerText = "🌷";
        flor.style.left = Math.random() * 100 + "vw";
        flor.style.fontSize = Math.random() * 20 + 20 + "px";
        document.body.appendChild(flor);

        setTimeout(() => flor.remove(), 10000);
    }, 1500);
}
