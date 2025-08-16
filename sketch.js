function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(220);
}let passo = 0;

let botoes = [];

let textoPassos = {

  0: ["✨ Você encontra um mapa antigo, com símbolos cintilantes, escondido em uma biblioteca esquecida.", "Qual destino ousa seguir?"],

  1: ["🌿 Belém: Um guia misterioso sussurra sobre um templo secreto entre árvores que parecem tocar o céu.", "O que você fará primeiro?"],

  2: ["🌊 Recife: Um marinheiro com olhos de mar profundo fala sobre uma ilha que surge apenas sob a luz da lua cheia."],

  3: ["🏛️ No templo, duas passagens se entrelaçam como serpentes douradas."],

  4: ["🌳 Entre a floresta encantada, uma chave reluz entre raízes que dançam com o vento."],

  5: ["🏝️ Na ilha enigmática, caminhos se bifurcam: areia dourada ou coqueiro reluzente?"],

  6: ["🌟 Você desce pelo coqueiro e, entre folhas reluzentes, encontra uma magnífica", "estátua de Afrodite, irradiando beleza eterna"],

  7: ["💎 Parabéns! Você encontrou o lendário", "tesouro escondido", "entre as sombras do templo secreto!"],

  8: ["🌫️ Fim do caminho... Talvez seja hora de ousar novamente e explorar outra rota."]

};

let opcoesPassos = {

  0: [

    {texto: "Belém", proximo: 1},

    {texto: "Recife", proximo: 2}

  ],

  1: [

    {texto: "Entrar no templo", proximo: 3},

    {texto: "Explorar a floresta", proximo: 4}

  ],

  2: [

    {texto: "Explorar a ilha", proximo: 5},

    {texto: "Voltar para a cidade", proximo: 8}

  ],

  3: [

    {texto: "Passagem esquerda", proximo: 8},

    {texto: "Passagem direita", proximo: 7} // tesouro

  ],

  4: [

    {texto: "Usar a chave no templo", proximo: 7},

    {texto: "Ignorar a chave", proximo: 8}

  ],

  5: [

    {texto: "Caminho à esquerda", proximo: 8},

    {texto: "Descer pelo coqueiro", proximo: 6} // estátua de Afrodite

  ]

};

function setup() {

  createCanvas(700, 400);

  textFont('Georgia');

  textAlign(CENTER, CENTER);

  mostrarPasso();

}

function mostrarPasso() {

  // Remove botões antigos

  for (let b of botoes) {

    b.remove();

  }

  botoes = [];

  background(144, 238, 144); // verde claro

  textSize(18);

  fill(0);

  // Desenha o texto centralizado

  let linhas = textoPassos[passo];

  for (let i = 0; i < linhas.length; i++) {

    let linha = linhas[i];

    if (linha === "tesouro escondido" || linha === "estátua de Afrodite, irradiando beleza eterna") {

      textStyle(BOLD);

    } else {

      textStyle(NORMAL);

    }

    text(linha, width / 2, height / 2 - 30 + i * 30);

  }

  // Cria botões centralizados

  if (opcoesPassos[passo]) {

    let by = height / 2 + 50;

    for (let i = 0; i < opcoesPassos[passo].length; i++) {

      let op = opcoesPassos[passo][i];

      criarBotao(op.texto, width / 2, by + i * 50, () => { passo = op.proximo; mostrarPasso(); });

    }

  }

}

function criarBotao(txt, x, y, funcao) {

  let btn = createButton(txt);

  btn.position(x - 75, y); // centraliza aproximado

  btn.size(150, 30);

  btn.mousePressed(funcao);

  botoes.push(btn);

}

function draw() {

  // Nada aqui, o jogo é controlado por mostrarPasso()

}