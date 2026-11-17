// Lista com os oito símbolos que formarão os pares.
const simbolos = ["🍎", "🍕", "🚗", "⚽", "🎵", "🐱", "🌈", "🎁"];

// Guarda os elementos da página.
const tabuleiro = document.getElementById("tabuleiro");
const mensagem = document.getElementById("mensagem");
const pontos1 = document.getElementById("pontos1");
const pontos2 = document.getElementById("pontos2");
const jogador1 = document.getElementById("jogador1");
const jogador2 = document.getElementById("jogador2");
const novoJogo = document.getElementById("novoJogo");

// Variáveis do jogo.
let jogadorAtual = 1;
let pontosJogador1 = 0;
let pontosJogador2 = 0;
let primeiraCarta = null;
let segundaCarta = null;
let bloqueado = false;

// Mistura as cartas.
function embaralhar(lista) {
  let listaMisturada = lista.slice();

  for (let i = listaMisturada.length - 1; i > 0; i--) {
    let numeroAleatorio = Math.floor(Math.random() * (i + 1));
    let cartaTemporaria = listaMisturada[i];

    listaMisturada[i] = listaMisturada[numeroAleatorio];
    listaMisturada[numeroAleatorio] = cartaTemporaria;
  }

  return listaMisturada;
}

// Atualiza o placar e mostra qual jogador está jogando.
function atualizarPlacar() {
  pontos1.textContent = pontosJogador1;
  pontos2.textContent = pontosJogador2;

  jogador1.classList.remove("ativo");
  jogador2.classList.remove("ativo");

  if (jogadorAtual === 1) {
    jogador1.classList.add("ativo");
  } else {
    jogador2.classList.add("ativo");
  }
}

// Inicia ou reinicia o jogo.
function iniciarJogo() {
  jogadorAtual = 1;
  pontosJogador1 = 0;
  pontosJogador2 = 0;
  primeiraCarta = null;
  segundaCarta = null;
  bloqueado = false;

  mensagem.textContent = "Jogador 1 começa!";
  novoJogo.style.display = "none";
  tabuleiro.innerHTML = "";
  atualizarPlacar();

  // Duplica os símbolos para criar os pares.
  let cartas = simbolos.concat(simbolos);
  cartas = embaralhar(cartas);

  // Cria uma carta na tela para cada símbolo.
  for (let i = 0; i < cartas.length; i++) {
    let botao = document.createElement("button");

    botao.className = "carta";
    botao.textContent = "?";
    botao.dataset.simbolo = cartas[i];

    botao.onclick = function () {
      virarCarta(botao);
    };

    tabuleiro.appendChild(botao);
  }
}

// Executa quando o jogador clica em uma carta.
function virarCarta(carta) {
  // Não permite clicar durante a espera ou em cartas já usadas.
  if (bloqueado === true) {
    return;
  }

  if (carta.classList.contains("virada")) {
    return;
  }

  if (carta.classList.contains("encontrada")) {
    return;
  }

  // Vira a carta escolhida.
  carta.classList.add("virada");
  carta.textContent = carta.dataset.simbolo;

  // Se ainda não existe primeira carta, guarda esta carta.
  if (primeiraCarta === null) {
    primeiraCarta = carta;
    return;
  }

  // Guarda a segunda carta escolhida.
  segundaCarta = carta;
  bloqueado = true;

  // Verifica se as duas cartas têm o mesmo símbolo.
  if (primeiraCarta.dataset.simbolo === segundaCarta.dataset.simbolo) {
    setTimeout(function () {
      primeiraCarta.classList.remove("virada");
      segundaCarta.classList.remove("virada");

      primeiraCarta.classList.add("encontrada");
      segundaCarta.classList.add("encontrada");

      // Soma um ponto para o jogador atual.
      if (jogadorAtual === 1) {
        pontosJogador1 = pontosJogador1 + 1;
      } else {
        pontosJogador2 = pontosJogador2 + 1;
      }

      mensagem.textContent = "Jogador " + jogadorAtual + " encontrou um par!";
      atualizarPlacar();

      primeiraCarta = null;
      segundaCarta = null;
      bloqueado = false;

      verificarFim();
    }, 500);
  } else {
    setTimeout(function () {
      // As cartas são viradas para baixo novamente.
      primeiraCarta.classList.remove("virada");
      segundaCarta.classList.remove("virada");
      primeiraCarta.textContent = "?";
      segundaCarta.textContent = "?";

      primeiraCarta = null;
      segundaCarta = null;
      bloqueado = false;

      // Muda a vez para o outro jogador.
      if (jogadorAtual === 1) {
        jogadorAtual = 2;
      } else {
        jogadorAtual = 1;
      }

      mensagem.textContent = "Vez do Jogador " + jogadorAtual;
      atualizarPlacar();
    }, 1000);
  }
}

// Verifica se todos os pares foram encontrados.
function verificarFim() {
  let paresEncontrados = document.querySelectorAll(".encontrada").length;

  // Cada par contém duas cartas; por isso divide por 2.
  let quantidadePares = paresEncontrados / 2;

  if (quantidadePares === 8) {
    if (pontosJogador1 > pontosJogador2) {
      mensagem.textContent = "Jogador 1 venceu!";
    } else if (pontosJogador2 > pontosJogador1) {
      mensagem.textContent = "Jogador 2 venceu!";
    } else {
      mensagem.textContent = "Empate!";
    }

    novoJogo.style.display = "inline-block";
  }
}

// Reinicia o jogo ao clicar no botão.
novoJogo.onclick = iniciarJogo;

// Começa o jogo ao abrir a página.
iniciarJogo();
