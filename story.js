// =====================================================================
//  ROTEIRO — Caçados Pelo Fim · Alexia
//
//  Cada cena (uma imagem) tem:
//    img:     nome do arquivo em /img (sem .webp) — "preto" é a tela escura
//    music:   música a partir desta cena (continua até outra cena trocar; "none" = silêncio)
//    ambient: som/clima de fundo a partir desta cena: chuva, chuva_fina, abafada, goteiras, none
//    lines:   lista de falas { speaker, text, name?, clue?, if?, pos?, sfx?, fx? }
//               speaker: chave de CHARACTERS ("" = narração)
//               clue:    pista revelada quando esta fala aparece (chave de CLUES)
//               if:      só aparece com a pista/marca: "x", "!x" (sem), "a|b" (qualquer), "a&b" (as duas)
//               sfx:     efeito sonoro ao mostrar a fala (vários separados por vírgula)
//               fx:      efeito visual: tremor, clarao, azul, glitch, piscar, zoom, alarme, escurecer
//    next:    próxima cena — ou desvios: [{ if: "marca", to: "cena" }, { to: "cena" }]
//    choices: [{ label, to, set? }] — set: marcas de decisão que a escolha liga
//    end:     true → tela de fim (endStyle: "gameover" ou "continua")
// =====================================================================

const STORY_TITLE = "Caçados Pelo Fim";
const STORY_SUBTITLE = "Alexia";
const START = "cena_1";

// Nome exibido na etiqueta e cor da etiqueta de cada personagem
const CHARACTERS = {
  alexia: { name: "Alexia", color: "#ff8a5c" },
  yan: { name: "Yan", color: "#d8b26e" },
  pulseira: { name: "Pulseira", color: "#3fe0c5", style: "chat" },
  sistema: { name: "Sistema", color: "#e2412b", style: "glitch" },
  transmissao: { name: "Transmissão oficial", color: "#e2412b" },
  passageiro: { name: "Passageiro", color: "#9fb4c7" },
  passageira: { name: "Passageira", color: "#c7a9c9" },
  homem: { name: "Homem de terno", color: "#a3a08f" },
  policial: { name: "Policial", color: "#7f93a8" },
  megafone: { name: "Megafone", color: "#7f93a8" },
  comandante: { name: "Comandante", color: "#c9c4b8" },
};

// Pistas: descobertas nas falas (clue) e listadas no caderno e na tela de fim
const CLUES = {
  padroes: { name: "Tudo deixa padrões", text: "O pai de Alexia ensinou: o segredo é aprender a enxergar. Ela nunca parou de procurar." },
  recompensa: { name: "Dez mil Neo-Dólares", text: "A cidade oferece uma fortuna por uma garota “desaparecida”. Ninguém paga tanto por quem só sumiu." },
  experimentos: { name: "Os arquivos ocultos", text: "Nos diretórios secretos do governo: vídeos de experimentos, símbolos antigos e relatórios classificados." },
  ciclo: { name: "Próximo ciclo em…", text: "Uma contagem regressiva escondida no computador central. Ninguém sabe o que acontece quando ela chega a zero." },
  hospital: { name: "Neo-América cuida da sua família", text: "A mãe de Alexia morreu num hospital da cidade. O pai pediu desculpas por não ter protegido as duas — como se soubesse de algo." },
  sobreviver: { name: "A última ordem do pai", text: "Na noite em que levaram Yan, ele gritou uma única coisa: “Você precisa sobreviver!”." },
  viva: { name: "Ela vale mais viva", text: "O rádio da polícia foi claro: capturar Alexia com vida. Eles precisam de algo que só ela sabe." },
  comandante: { name: "O ciclo já começou", text: "Caído na poça, o comandante sussurrou que “o ciclo já começou”. Até a polícia sabe mais do que diz." },
};

// Marcas de decisão: ligadas pelas escolhas (set), valem nas condições (if), não são pistas
const FLAGS = {
  plataforma_direita: "Pegou o trem da plataforma da direita (mais rápido, mais vigiado)",
  plataforma_esquerda: "Pegou o trem da plataforma da esquerda",
  rendeu: "Fingiu se render sob o viaduto",
  lutou: "Partiu direto para a luta sob o viaduto",
};

const SCENES = {
  // ======================== O APARTAMENTO ========================
  cena_1: {
    img: "cena_1",
    music: "abertura",
    ambient: "abafada",
    lines: [
      { speaker: "", fx: "zoom", text: "A chuva martela os vidros do apartamento." },
      { speaker: "", text: "Lá fora, Neo-América nunca dorme. Aqui dentro, alguém também não." },
    ],
    next: "cena_2",
  },

  cena_2: {
    img: "cena_2",
    lines: [
      { speaker: "", sfx: "computador", text: "Dezenas de telas iluminam a escuridão com tons azuis e vermelhos." },
      { speaker: "", text: "Cabos serpenteiam pelo chão como raízes." },
    ],
    next: "cena_3",
  },

  cena_3: {
    img: "cena_3",
    lines: [
      { speaker: "", text: "Canecas de café se acumulam entre placas abertas, chips queimados e mapas presos às paredes com fita adesiva." },
      { speaker: "", text: "No centro do mural, um nome circulado três vezes: Yan Dias Ferreira." },
    ],
    next: "cena_4",
  },

  cena_4: {
    img: "cena_4",
    lines: [
      { speaker: "", text: "Alexia digita sem parar. Linhas de código refletem em seus olhos enquanto textos com marca d'água rolam pela tela." },
      { speaker: "alexia", text: "Vamos… só mais uma pasta." },
      { speaker: "pulseira", sfx: "glitch_digital", text: "Copiando arquivos… 87%… 94%…" },
    ],
    next: "cena_5",
  },

  cena_5: {
    img: "cena_5",
    music: "fuga",
    lines: [
      { speaker: "", sfx: "alarme", fx: "alarme,tremor", text: "Um alarme dispara. A tela congela." },
      { speaker: "sistema", sfx: "erro", fx: "alarme,glitch", text: "LOCALIZAÇÃO COMPROMETIDA" },
      { speaker: "", fx: "alarme", text: "As luzes do apartamento mudam para vermelho." },
    ],
    next: "cena_6",
  },

  cena_6: {
    img: "cena_6",
    lines: [
      { speaker: "", sfx: "helicoptero", fx: "clarao", text: "Do lado de fora, uma luz forte atravessa a chuva e invade a janela." },
      { speaker: "pulseira", text: "Drone de vigilância. Distância: 40 metros." },
      { speaker: "alexia", text: "Já me acharam." },
      { speaker: "", text: "Alexia respira fundo. E corre." },
    ],
    next: "cena_7",
  },

  cena_7: {
    img: "cena_7",
    lines: [
      { speaker: "", sfx: "computador", text: "Os dedos voam pelo teclado. Arquivos começam a ser apagados." },
      { speaker: "", sfx: "fogo,faisca", fx: "clarao", text: "O café derramado chega aos HDs, que pegam fogo. Faíscas saltam dos servidores." },
      { speaker: "", text: "Ela agarra a mochila jogada ao lado da cadeira." },
      { speaker: "alexia", text: "Porta ou janela. Decide, Alexia." },
    ],
    choices: [
      { label: "Fugir pela porta", to: "escolha_a1_1" },
      { label: "Fugir pela janela", to: "escolha_a2_1" },
    ],
  },

  // ---- A1: a porta (captura) ----
  escolha_a1_1: {
    img: "escolha_a1_1",
    lines: [
      { speaker: "", sfx: "explosao,vidro", fx: "clarao,tremor", text: "A porta do apartamento explode." },
      { speaker: "", text: "Alexia ergue os olhos." },
    ],
    next: "escolha_a1_2",
  },

  escolha_a1_2: {
    img: "escolha_a1_2",
    lines: [
      { speaker: "", text: "Soldados invadem a sala com os fuzis apontados para ela." },
      { speaker: "policial", text: "No chão! Agora!" },
      { speaker: "", text: "Não há para onde correr. Alexia é capturada." },
    ],
    end: true,
    endStyle: "gameover",
    endKicker: "Capturada",
    endHeading: "Game Over",
    endTitle: "A porta era exatamente onde eles esperavam",
    endNote: "Quem foge pela frente encontra quem chega pela frente.",
  },

  // ---- A2: a janela ----
  escolha_a2_1: {
    img: "escolha_a2_1",
    ambient: "chuva",
    lines: [
      { speaker: "", sfx: "vidro", text: "Alexia abre a janela e salta para a escada de incêndio." },
      { speaker: "", text: "Sobe os degraus de dois em dois, com a chuva batendo no rosto." },
    ],
    next: "escolha_a2_2",
  },

  escolha_a2_2: {
    img: "escolha_a2_2",
    lines: [
      { speaker: "", sfx: "explosao_grave", fx: "tremor", text: "Lá embaixo, a porta do apartamento explode. Tarde demais para eles." },
      { speaker: "", text: "Alexia corre pela cobertura encharcada." },
    ],
    next: "cena_8",
  },

  // ======================== A CIDADE ========================
  cena_8: {
    img: "cena_8",
    lines: [
      { speaker: "", fx: "zoom", text: "Neo-América brilha sob a tempestade como um organismo vivo." },
      { speaker: "", text: "Neons atravessam a chuva enquanto anúncios holográficos piscam sobre avenidas abarrotadas." },
      { speaker: "", sfx: "helicoptero", text: "Helicópteros cortam o céu." },
    ],
    next: "cena_9",
  },

  cena_9: {
    img: "cena_9",
    lines: [
      { speaker: "", text: "Alexia desce pela fachada e corre pela rua como uma sombra." },
    ],
    next: "cena_10",
  },

  cena_10: {
    img: "cena_10",
    lines: [
      { speaker: "", fx: "glitch", sfx: "glitch", text: "Ela invade as câmeras sem diminuir o ritmo. Semáforos enlouquecem." },
      { speaker: "", sfx: "metal", fx: "tremor", text: "Outdoors trocam propagandas por mensagens de erro. Carros colidem atrás dela." },
      { speaker: "", sfx: "apagao", fx: "escurecer", text: "Então, toda a avenida cai na escuridão. Os hologramas desaparecem. Pessoas gritam nas ruas." },
      { speaker: "", fx: "escurecer", text: "A pulseira a guia pela penumbra, mas sua mente a leva para outro lugar." },
    ],
    next: "cena_10_1",
  },

  cena_10_1: {
    img: "cena_10_1",
    music: "memoria",
    ambient: "none",
    lines: [
      { speaker: "", fx: "zoom", text: "Desde pequena, seu pai dizia que tudo deixava padrões." },
      { speaker: "", text: "Ela ainda consegue vê-lo projetando estrelas no teto do quarto, entre livros espalhados e mapas abertos sobre a mesa." },
      { speaker: "yan", clue: "padroes", text: "O segredo é aprender a enxergar, filha." },
    ],
    next: "cena_11",
  },

  cena_11: {
    img: "cena_11",
    music: "fuga",
    ambient: "chuva",
    lines: [
      { speaker: "", text: "Quando percebe, o mapa da pulseira aponta dois caminhos possíveis." },
      { speaker: "pulseira", text: "Rota 1: avenida principal — 2 minutos.\nRota 2: becos — 6 minutos." },
    ],
    choices: [
      { label: "Fugir pela rua (mais rápido)", to: "escolha_b1_1" },
      { label: "Fugir pelo beco (mais longo)", to: "escolha_b2_1" },
    ],
  },

  // ---- B1: a avenida (captura) ----
  escolha_b1_1: {
    img: "escolha_b1_1",
    lines: [
      { speaker: "", text: "Alexia escolhe o caminho mais curto e continua correndo pela avenida." },
    ],
    next: "escolha_b1_2",
  },

  escolha_b1_2: {
    img: "escolha_b1_2",
    lines: [
      { speaker: "", sfx: "sirenes", fx: "piscar", text: "Em segundos, a rua fica lotada de soldados e viaturas vindos de todas as direções." },
    ],
    next: "escolha_b1_3",
  },

  escolha_b1_3: {
    img: "escolha_b1_3",
    lines: [
      { speaker: "policial", text: "Alvo à vista! Fechem a avenida!" },
      { speaker: "", text: "Alexia é encurralada em segundos e capturada." },
    ],
    end: true,
    endStyle: "gameover",
    endKicker: "Capturada",
    endHeading: "Game Over",
    endTitle: "Na avenida, todas as câmeras viam você",
    endNote: "O caminho mais rápido também é o mais vigiado.",
  },

  // ---- B2: os becos ----
  escolha_b2_1: {
    img: "escolha_b2_1",
    lines: [
      { speaker: "", text: "Alexia pega o caminho mais longo e corta pelos becos da cidade." },
    ],
    next: "escolha_b2_2",
  },

  escolha_b2_2: {
    img: "escolha_b2_2",
    lines: [
      { speaker: "", sfx: "helicoptero", text: "Na metade do caminho, um helicóptero se aproxima." },
      { speaker: "", fx: "clarao", text: "O holofote varre as vielas e para a poucos metros dela." },
      { speaker: "alexia", text: "Não respira. Não se mexe." },
    ],
    next: "escolha_b2_3",
  },

  escolha_b2_3: {
    img: "escolha_b2_3",
    lines: [
      { speaker: "", sfx: "heart", text: "Ele permanece parado por um minuto inteiro…" },
      { speaker: "", text: "…e então se vai." },
    ],
    next: "escolha_b2_4",
  },

  escolha_b2_4: {
    img: "escolha_b2_4",
    lines: [
      { speaker: "", text: "Alexia continua correndo entre os becos até que, enfim, chega à entrada do metrô." },
    ],
    next: "escolha_c1_1",
  },

  // ======================== O METRÔ ========================
  escolha_c1_1: {
    img: "escolha_c1_1",
    ambient: "abafada",
    lines: [
      { speaker: "", text: "Depois de descer as escadas, o caminho se divide em duas plataformas." },
      { speaker: "pulseira", text: "Próximo trem — esquerda: 40 segundos.\nDireita: 25 segundos." },
      { speaker: "alexia", text: "Os dois servem. Só um vai me deixar mais longe deles." },
    ],
    choices: [
      { label: "Plataforma da esquerda", to: "cena_13", set: ["plataforma_esquerda"] },
      { label: "Plataforma da direita", to: "cena_13", set: ["plataforma_direita"] },
    ],
  },

  cena_13: {
    img: "cena_13",
    lines: [
      { speaker: "", text: "Alexia chega à plataforma e embarca no trem." },
      { speaker: "", sfx: "porta_metro", text: "As portas se fecham segundos antes de os soldados alcançarem a plataforma." },
    ],
    next: "cena_15",
  },

  cena_15: {
    img: "cena_15",
    music: "metro",
    lines: [
      { speaker: "", text: "Alexia se encolhe no fundo do vagão e puxa o capuz para esconder o rosto." },
      { speaker: "", text: "O trem começa a se mover. Luzes brancas atravessam os passageiros em pulsos ritmados, enquanto a chuva escorre pelas janelas." },
    ],
    next: "cena_16",
  },

  cena_16: {
    img: "cena_16",
    lines: [
      { speaker: "", sfx: "vibrate", text: "De repente, todas as pulseiras do vagão vibram ao mesmo tempo." },
      { speaker: "", fx: "piscar", sfx: "flicker", text: "As pessoas olham para os próprios pulsos. Telas holográficas surgem no ar. A iluminação oscila." },
      { speaker: "transmissao", sfx: "news", fx: "glitch", text: "Atenção, cidadãos de Neo-América. Comunicado oficial." },
      { speaker: "", text: "O símbolo da cidade aparece: uma águia segurando um escudo partido, atravessada por linhas de código." },
    ],
    next: "cena_17_cartaz",
  },

  cena_17_cartaz: {
    img: "cena_17_cartaz",
    lines: [
      { speaker: "", fx: "zoom", text: "Uma foto antiga de Alexia surge no ar." },
      { speaker: "sistema", clue: "recompensa", text: "DESAPARECIDA: ALEXIA DIAS FERREIRA\nRECOMPENSA: N$ 10.000" },
      { speaker: "", sfx: "heart", text: "O coração dela dispara." },
    ],
    next: "cena_17",
  },

  cena_17: {
    img: "cena_17",
    lines: [
      { speaker: "passageiro", text: "Dez mil Neo-Dólares?" },
      { speaker: "passageira", text: "Por que pagariam tanto por uma garota?" },
      { speaker: "homem", text: "Dizem que alguém invadiu o computador central hoje à noite." },
      { speaker: "", text: "Alexia mantém a cabeça baixa." },
    ],
    next: "cena_18",
  },

  cena_18: {
    img: "cena_18",
    lines: [
      { speaker: "", text: "Uma criança sentada do outro lado do vagão a encara." },
      { speaker: "", text: "Olha para a foto flutuando no ar. Depois, para ela." },
    ],
    choices: [
      { label: "Desviar o rosto", to: "escolha_d1_1" },
      { label: "Sorrir de volta", to: "escolha_d2_1" },
    ],
  },

  // ---- D2: sorrir ----
  escolha_d2_1: {
    img: "escolha_d2_1",
    lines: [
      { speaker: "", text: "Alexia sorri de volta." },
      { speaker: "", text: "A criança cutuca a mãe e aponta para ela. Os outros passageiros começam a encará-la." },
    ],
    next: "escolha_d2_2",
  },

  escolha_d2_2: {
    img: "escolha_d2_2",
    lines: [
      { speaker: "", text: "Um grupo se levanta e caminha pelo corredor em direção a ela." },
      { speaker: "passageiro", text: "Ei, você aí. Tira o capuz." },
    ],
    next: "d2_apagao",
  },

  d2_apagao: {
    img: "preto",
    lines: [
      { speaker: "", sfx: "apagao", text: "Alexia toca a pulseira e as luzes do vagão se apagam." },
      { speaker: "", text: "Quando voltam a acender, ela já está em outro vagão, com o trem prestes a abrir as portas." },
    ],
    // A escolha da plataforma pesa aqui: o trem da direita para numa estação vigiada
    next: [
      { if: "plataforma_direita", to: "escolha_d2_3" },
      { to: "d2_escapa" },
    ],
  },

  escolha_d2_3: {
    img: "escolha_d2_3",
    lines: [
      { speaker: "", sfx: "porta_metro", text: "As portas se abrem. Um pelotão de soldados está à espera na plataforma." },
      { speaker: "policial", text: "É ela! Ninguém sai do vagão!" },
      { speaker: "", text: "Os passageiros apontam. Alexia é encontrada e capturada." },
    ],
    end: true,
    endStyle: "gameover",
    endKicker: "Capturada",
    endHeading: "Game Over",
    endTitle: "O trem da direita levou você direto até eles",
    endNote: "A plataforma mais rápida era também a mais vigiada — e o vagão inteiro tinha visto seu rosto.",
  },

  d2_escapa: {
    img: "cena_13",
    lines: [
      { speaker: "", sfx: "porta_metro", text: "As portas se abrem numa estação quase vazia. Ninguém a espera." },
      { speaker: "alexia", text: "Esquerda. Ainda bem." },
    ],
    next: "lembranca_codigo",
  },

  // ---- D1: desviar o rosto ----
  escolha_d1_1: {
    img: "escolha_d1_1",
    lines: [
      { speaker: "", text: "Alexia desvia o olhar e encara o chão." },
      { speaker: "", text: "A criança perde o interesse. Mas o vagão inteiro continua olhando para a foto." },
    ],
    next: "d1_apagao",
  },

  d1_apagao: {
    img: "preto",
    lines: [
      { speaker: "", sfx: "apagao", text: "Ela apaga as luzes do vagão." },
      { speaker: "", text: "Quando a iluminação volta, ela já está em outro vagão, com as portas prestes a abrir." },
    ],
    next: "lembranca_codigo",
  },

  // ======================== OS ARQUIVOS ========================
  lembranca_codigo: {
    img: "preto",
    music: "segredos",
    lines: [
      { speaker: "", fx: "glitch", sfx: "glitch", text: "Linhas de código preenchem sua mente mais uma vez." },
    ],
    next: "cena_19",
  },

  cena_19: {
    img: "cena_19",
    lines: [
      { speaker: "", sfx: "computador", fx: "zoom", text: "Ela ainda consegue ver os diretórios ocultos surgindo na tela do computador, anos atrás." },
      { speaker: "", clue: "experimentos", text: "Vídeos de experimentos. Símbolos antigos. Relatórios classificados." },
      { speaker: "", text: "Até que uma mensagem surge." },
    ],
    next: "cena_20",
  },

  cena_20: {
    img: "cena_20",
    lines: [
      { speaker: "sistema", clue: "ciclo", fx: "glitch", text: "PRÓXIMO CICLO EM…" },
      { speaker: "", text: "Antes que ela possa ler o resto, outra mensagem aparece." },
    ],
    next: "cena_21",
  },

  cena_21: {
    img: "cena_21",
    lines: [
      { speaker: "sistema", sfx: "erro", fx: "glitch,alarme", text: "ACESSO NÃO AUTORIZADO" },
      { speaker: "", sfx: "apagao", text: "Naquela noite, seu pai arrancou o computador da tomada tão rápido que pareceu um borrão." },
      { speaker: "", text: "Ela nunca esqueceu os olhos dele." },
      { speaker: "yan", text: "Esqueça o que você viu, Alexia. Por favor." },
    ],
    next: "cena_22",
  },

  // ======================== A RUA E O HOSPITAL ========================
  cena_22: {
    img: "cena_22",
    music: "fuga",
    ambient: "chuva_fina",
    lines: [
      { speaker: "", text: "A chuva diminui quando Alexia deixa a estação e atravessa as ruas." },
    ],
    next: "cena_23",
  },

  cena_23: {
    img: "cena_23",
    lines: [
      { speaker: "", sfx: "helicoptero,sirenes", text: "Helicópteros cortam o céu acima dela. Viaturas rasgam a avenida em alta velocidade." },
    ],
    next: "cena_24",
  },

  cena_24: {
    img: "cena_24",
    lines: [
      { speaker: "", text: "Ao apoiar a mão na parede, um holograma hospitalar acende ao seu lado." },
      { speaker: "transmissao", text: "Neo-América cuida da sua família." },
      { speaker: "", text: "Alexia congela." },
    ],
    next: "cena_25",
  },

  cena_25: {
    img: "cena_25",
    lines: [
      { speaker: "", fx: "glitch", sfx: "static", text: "A chuva escorre por seu rosto enquanto a propaganda falha em distorções." },
    ],
    next: "hospital_memoria",
  },

  hospital_memoria: {
    img: "preto",
    music: "memoria",
    ambient: "none",
    lines: [
      { speaker: "", text: "O cheiro de ferrugem leva sua mente de volta a um hospital." },
    ],
    next: "cena_26",
  },

  cena_26: {
    img: "cena_26",
    lines: [
      { speaker: "", text: "Ela é criança outra vez, sentada no chão ao lado de uma cama." },
      { speaker: "", text: "Há sangue em seus lábios. O rosto arde a cada respiração." },
    ],
    next: "cena_27",
  },

  cena_27: {
    img: "cena_27",
    lines: [
      { speaker: "", text: "Seu pai surge na porta do quarto, encharcado." },
      { speaker: "", text: "Quando a vê, ajoelha-se no mesmo instante." },
    ],
    next: "cena_28",
  },

  cena_28: {
    img: "cena_28",
    lines: [
      { speaker: "yan", text: "Alexia…" },
      { speaker: "", text: "A voz dele falha." },
      { speaker: "", text: "Sobre a cama, uma mulher permanece imóvel, coberta até o rosto." },
    ],
    next: "cena_29",
  },

  cena_29: {
    img: "cena_29",
    lines: [
      { speaker: "", text: "O monitor cardíaco está desligado." },
      { speaker: "", text: "Seu pai a abraça com tanta força que ela sente o corpo dele tremer. Lágrimas escorrem pelo rosto dele." },
      { speaker: "yan", clue: "hospital", text: "Me desculpe… eu deveria ter protegido vocês." },
    ],
    next: "hospital_volta",
  },

  hospital_volta: {
    img: "preto",
    lines: [
      { speaker: "", text: "Alexia fecha os olhos e a lembrança se desfaz." },
    ],
    next: "rua_volta",
  },

  rua_volta: {
    img: "cena_22",
    music: "fuga",
    ambient: "chuva",
    lines: [
      { speaker: "", sfx: "trovao", fx: "clarao", text: "A chuva volta com força. Alexia continua andando." },
    ],
    next: "cena_30",
  },

  cena_30: {
    img: "cena_30",
    music: "tensao",
    lines: [
      { speaker: "", text: "Mais à frente, dois soldados interrogam um homem e mostram uma foto." },
      { speaker: "", text: "A foto dela." },
    ],
    next: "cena_31",
  },

  cena_31: {
    img: "cena_31",
    music: "memoria",
    ambient: "none",
    lines: [
      { speaker: "", text: "Então, outra lembrança vem à tona." },
      { speaker: "", sfx: "explosao", fx: "tremor,clarao", text: "Homens armados invadindo sua casa." },
    ],
    next: "cena_32",
  },

  cena_32: {
    img: "cena_32",
    lines: [
      { speaker: "", sfx: "vidro", text: "O piso range e vidros se partem. Seu pai é arrastado pelos corredores." },
      { speaker: "", text: "Ela tenta alcançá-lo, mas ele a faz parar." },
      { speaker: "yan", clue: "sobreviver", fx: "tremor", text: "ALEXIA! Você precisa sobreviver!" },
      { speaker: "", text: "A porta se fecha." },
    ],
    next: "viaduto_alarme",
  },

  // ======================== O VIADUTO ========================
  viaduto_alarme: {
    img: "preto",
    music: "tensao",
    ambient: "chuva",
    lines: [
      { speaker: "", sfx: "alarme", fx: "alarme", text: "Um alarme interrompe seus pensamentos." },
    ],
    next: "cena_33",
  },

  cena_33: {
    img: "cena_33",
    lines: [
      { speaker: "", text: "Alexia corre até parar debaixo de um viaduto." },
      { speaker: "", text: "Silêncio. Só a chuva batendo no concreto." },
    ],
    next: "cena_34",
  },

  cena_34: {
    img: "cena_34",
    lines: [
      { speaker: "", text: "Silhuetas se movem entre as pilastras." },
      { speaker: "pulseira", text: "Onze sinais térmicos. Cercando." },
    ],
    next: "cena_35",
  },

  cena_35: {
    img: "cena_35",
    lines: [
      { speaker: "", sfx: "sirenes", fx: "clarao", text: "Faróis acendem. Escudos táticos se fecham em semicírculo." },
      { speaker: "", text: "São onze policiais, com fuzis de pulso apontados para o peito dela." },
      { speaker: "megafone", text: "Você está cercada. Mãos na cabeça!" },
      { speaker: "megafone", text: "Agora." },
    ],
    choices: [
      { label: "Render-se", to: "escolha_g1_1", set: ["rendeu"] },
      { label: "Lutar", to: "cena_36", set: ["lutou"] },
    ],
  },

  // ---- G1: fingir rendição ----
  escolha_g1_1: {
    img: "escolha_g1_1",
    lines: [
      { speaker: "", text: "Alexia ergue as mãos devagar e se ajoelha no asfalto." },
      { speaker: "policial", clue: "viva", text: "Central, alvo rendido. Ordem confirmada: capturar com vida." },
      { speaker: "", text: "Os fuzis relaxam meio centímetro." },
      { speaker: "alexia", text: "É o suficiente." },
    ],
    next: "cena_36",
  },

  cena_36: {
    img: "cena_36",
    music: "combate",
    lines: [
      { speaker: "", if: "rendeu", sfx: "apagao", fx: "escurecer", text: "Ainda ajoelhada, ela desliza o polegar pela pulseira. Todas as luzes se apagam, exceto as das viaturas." },
      { speaker: "", if: "!rendeu", sfx: "apagao", fx: "escurecer", text: "O polegar desliza pela pulseira e todas as luzes se apagam, exceto as das viaturas." },
      { speaker: "", sfx: "metal", text: "Ela joga uma granada, que quica no asfalto." },
    ],
    next: "cena_37",
  },

  cena_37: {
    img: "cena_37",
    lines: [
      { speaker: "", sfx: "pulso,zumbido", fx: "azul,tremor", text: "Um pulso azul engole o pátio e apaga as viaturas." },
      { speaker: "policial", text: "A visão noturna dos capacetes não está funcionando!" },
      { speaker: "megafone", text: "Mantenham posição! Lanternas de emergência!" },
    ],
    next: "cena_38",
  },

  cena_38: {
    img: "cena_38",
    lines: [
      { speaker: "", text: "Por um segundo, ninguém se mexe." },
    ],
    next: "cena_39",
  },

  cena_39: {
    img: "cena_39",
    lines: [
      { speaker: "", text: "Os policiais acendem as lanternas e varrem o escuro atrás dela." },
      { speaker: "", text: "Alexia corre e se abriga atrás de uma pilastra." },
    ],
    next: "cena_40",
  },

  cena_40: {
    img: "cena_40",
    lines: [
      { speaker: "", text: "De um bolso, ela tira um par de óculos que a faz enxergar no escuro." },
    ],
    next: "cena_41",
  },

  cena_41: {
    img: "cena_41",
    lines: [
      { speaker: "", text: "Do outro, pega discos do tamanho de moedas." },
    ],
    next: "cena_42",
  },

  cena_42: {
    img: "cena_42",
    lines: [
      { speaker: "", text: "Ela os arremessa nos dois policiais mais próximos." },
      { speaker: "", sfx: "choque,faisca", fx: "azul,tremor", text: "Uma descarga elétrica percorre os dois corpos." },
    ],
    next: "cena_43",
  },

  cena_43: {
    img: "cena_43",
    lines: [
      { speaker: "", text: "E eles desabam." },
      { speaker: "policial", text: "Homens no chão!" },
    ],
    next: "viaduto_borda",
  },

  viaduto_borda: {
    img: "preto",
    lines: [
      { speaker: "", text: "Seis feixes de luz viram para o mesmo lado. Mas Alexia já está do outro." },
      { speaker: "", text: "Ela corre pela borda, por trás dos guardas." },
    ],
    next: "cena_44",
  },

  cena_44: {
    img: "cena_44",
    lines: [
      { speaker: "", text: "Alexia gruda os discos nos coletes." },
    ],
    next: "cena_45",
  },

  cena_45: {
    img: "cena_45",
    lines: [
      { speaker: "", sfx: "choque,choque", fx: "azul", text: "Mais dois desabam ao mesmo tempo, num estalo duplo." },
      { speaker: "", sfx: "choque", fx: "tremor", text: "O quinto aponta o fuzil na direção dela, mas é eletrocutado em seguida." },
    ],
    next: "viaduto_circulo",
  },

  viaduto_circulo: {
    img: "preto",
    lines: [
      { speaker: "policial", text: "ELA ESTÁ DENTRO DA FORMAÇÃO!" },
      { speaker: "megafone", text: "Fechem! Fechem o círculo!" },
      { speaker: "", fx: "clarao", text: "As lanternas se apertam e os feixes se cruzam no centro do pátio. A luz fica tão forte que os policiais ofuscam uns aos outros." },
    ],
    next: "cena_47",
  },

  cena_47: {
    img: "cena_47",
    lines: [
      { speaker: "", text: "Alexia se agacha atrás de uma viatura apagada, respirando devagar, e olha para a pulseira." },
      { speaker: "pulseira", fx: "alarme", text: "Capacetes reiniciando: 10 segundos." },
      { speaker: "alexia", text: "Quando religarem, a visão noturna volta junto. Pensa." },
    ],
    choices: [
      { label: "Usar o vírus nos capacetes", to: "escolha_h1_2" },
      { label: "Lançar a bomba de fumaça", to: "escolha_h2_1" },
    ],
  },

  // ---- H2: fumaça (captura) ----
  escolha_h2_1: {
    img: "escolha_h2_1",
    lines: [
      { speaker: "", sfx: "fumaca", text: "Alexia tira da mochila uma granada de fumaça e a lança no meio do pátio." },
    ],
    next: "escolha_h2_2",
  },

  escolha_h2_2: {
    img: "escolha_h2_2",
    lines: [
      { speaker: "", text: "A nuvem prateada sobe e engole os feixes das lanternas." },
      { speaker: "", text: "Cada partícula reflete a luz como um espelho. O pátio vira uma parede branca e brilhante. Ninguém enxerga nada." },
      { speaker: "", text: "Nem ela." },
      { speaker: "", text: "Alexia avança pela nuvem e esbarra em um escudo que não estava onde deveria." },
    ],
    next: "escolha_h2_3",
  },

  escolha_h2_3: {
    img: "escolha_h2_3",
    lines: [
      { speaker: "", sfx: "metal", fx: "clarao,tremor", text: "O policial reage por instinto e acerta a borda do escudo no rosto dela." },
      { speaker: "", text: "Sangue quente escorre da sobrancelha. Os outros a encontram e a prendem." },
    ],
    end: true,
    endStyle: "gameover",
    endKicker: "Capturada",
    endHeading: "Game Over",
    endTitle: "A fumaça escondeu os policiais — e cegou você também",
    endNote: "Os óculos de Alexia enxergam no escuro, não através da fumaça.",
  },

  // ---- H1: o vírus ----
  escolha_h1_2: {
    img: "escolha_h1_2",
    lines: [
      { speaker: "", text: "Alexia mexe na pulseira." },
      { speaker: "pulseira", sfx: "computador", fx: "glitch", text: "ENVIANDO VÍRUS…" },
      { speaker: "", sfx: "zumbido", text: "O código chega aos capacetes no exato instante em que eles religam, com um zumbido em coro." },
    ],
    next: "escolha_h1_3",
  },

  escolha_h1_3: {
    img: "escolha_h1_3",
    lines: [
      { speaker: "", fx: "clarao", text: "Os visores acendem verdes… e então ficam brancos." },
      { speaker: "", text: "Gritos explodem pelo pátio. Os policiais arrancam os capacetes, cegos, esfregando os olhos." },
    ],
    next: "viaduto_cinco",
  },

  viaduto_cinco: {
    img: "preto",
    lines: [
      { speaker: "policial", text: "Que loucura é essa…" },
      { speaker: "", sfx: "choque", fx: "azul", text: "Ele nem termina a frase. Alexia surge ao lado dele, gruda um disco em sua nuca e segue em frente sem parar." },
      { speaker: "alexia", text: "Cinco." },
      { speaker: "", text: "Dois agentes avançam juntos. Ela recua, e eles aceleram. Recua de novo, e eles aceleram mais." },
      { speaker: "", text: "O que eles não percebem é que estão sendo puxados." },
      { speaker: "", text: "Ela para exatamente sobre a tampa do bueiro e salta para o lado." },
      { speaker: "", sfx: "metal", fx: "tremor", text: "O peso dos dois escudos acerta a tampa solta, que gira. Os agentes tropeçam um no outro e caem embolados no asfalto." },
    ],
    next: "cena_48",
  },

  cena_48: {
    img: "cena_48",
    lines: [
      { speaker: "", sfx: "choque,choque", fx: "azul", text: "Dois discos. Dois estalos." },
      { speaker: "alexia", text: "Três." },
    ],
    next: "cena_49",
  },

  cena_49: {
    img: "cena_49",
    lines: [
      { speaker: "", sfx: "tiro,tiro,tiro,tiro", fx: "tremor,clarao", text: "O próximo puxa o fuzil e começa a atirar para todos os lados." },
      { speaker: "", text: "Alexia se esconde até os disparos cessarem." },
    ],
    next: "cena_50",
  },

  cena_50: {
    img: "cena_50",
    lines: [
      { speaker: "", text: "Assim que a munição acaba, ele saca um cassetete e parte para cima dela." },
    ],
    next: "viaduto_golpes",
  },

  viaduto_golpes: {
    img: "preto",
    lines: [
      { speaker: "", text: "Alexia avança. O primeiro golpe acerta o ar. O segundo raspa seu ombro. O terceiro vem com força total." },
      { speaker: "", text: "Alexia não bloqueia. Ela gira." },
      { speaker: "", sfx: "metal", fx: "tremor", text: "O cassetete passa rente ao seu rosto e acerta em cheio o capô da viatura." },
    ],
    next: "cena_51",
  },

  cena_51: {
    img: "cena_51",
    lines: [
      { speaker: "", text: "O policial perde o equilíbrio por meio segundo. E meio segundo basta." },
      { speaker: "", sfx: "choque", fx: "azul", text: "Alexia crava um disco em seu colete." },
      { speaker: "alexia", text: "Dois." },
    ],
    next: "viaduto_silencio",
  },

  viaduto_silencio: {
    img: "preto",
    music: "none",
    ambient: "goteiras",
    lines: [
      { speaker: "", text: "Os dois últimos se olham. Depois, olham para os colegas caídos." },
      { speaker: "", text: "O mais jovem foge. O mais velho permanece." },
      { speaker: "", text: "O silêncio volta ao pátio. Só se ouvem a água pingando do viaduto e a respiração ofegante dela." },
    ],
    next: "cena_53",
  },

  // ======================== O COMANDANTE ========================
  cena_53: {
    img: "cena_53",
    music: "tensao",
    lines: [
      { speaker: "", text: "O último homem emerge das sombras, com um sinalizador fumegando numa mão e um revólver na outra." },
      { speaker: "comandante", text: "Onze homens. Em menos de dois minutos." },
      { speaker: "comandante", text: "Mas agora o jogo acabou." },
    ],
    next: "cena_54",
  },

  cena_54: {
    img: "cena_54",
    lines: [
      { speaker: "", sfx: "tiro_revolver,vidro", fx: "clarao,tremor", text: "Ele dispara. A primeira bala explode o espelho da viatura ao lado da cabeça de Alexia." },
    ],
    next: "cena_55",
  },

  cena_55: {
    img: "cena_55",
    lines: [
      { speaker: "", sfx: "tiro_revolver", fx: "tremor", text: "Ela se joga atrás de uma pilastra. O segundo tiro arranca lascas de concreto, que chovem sobre seus ombros." },
    ],
    next: "cena_56",
  },

  cena_56: {
    img: "cena_56",
    lines: [
      { speaker: "", sfx: "heart", text: "Ela respira fundo e fecha os olhos. Escuta." },
      { speaker: "", text: "Os passos dele são lentos e pesados. Quatro balas ainda restam no tambor." },
    ],
    next: "cena_57",
  },

  cena_57: {
    img: "cena_57",
    lines: [
      { speaker: "comandante", text: "Esperta. Mas não vai ser tão fácil assim." },
    ],
    next: "cena_58",
  },

  cena_58: {
    img: "cena_58",
    lines: [
      { speaker: "", text: "Alexia se desloca mais uma vez, até a última viatura." },
      { speaker: "", text: "Para manter a linha de tiro aberta, o comandante dá mais um passo para a esquerda." },
    ],
    next: "cena_59",
  },

  cena_59: {
    img: "cena_59",
    lines: [
      { speaker: "", fx: "zoom", text: "Agora ele está dentro da poça. A água sobe até o calcanhar da bota." },
      { speaker: "comandante", text: "Você está guardando alguma coisa." },
      { speaker: "comandante", text: "Não há mais viaturas para você, garota. Saia daí. Vamos terminar isso olhando nos olhos." },
    ],
    next: "cena_60",
  },

  cena_60: {
    img: "cena_60",
    lines: [
      { speaker: "", text: "Alexia se levanta." },
      { speaker: "", text: "Deixa a última viatura com as mãos abertas ao lado do corpo, no meio do espaço vazio sob o viaduto. Não há nada entre os dois." },
      { speaker: "", fx: "zoom", text: "A mão direita desce devagar até o bolso. Os dedos tocam o metal frio do último disco." },
    ],
    choices: [
      { label: "Finalizar rápido", to: "escolha_i1_preto" },
      { label: "Finalizar com estilo", to: "escolha_i2_1" },
    ],
  },

  // ---- I1: rápido (captura) ----
  escolha_i1_preto: {
    img: "preto",
    lines: [
      { speaker: "", text: "Alexia avança para cravar o disco no comandante." },
      { speaker: "", sfx: "tiro_revolver", fx: "clarao", text: "Ele atira. A bala passa a um palmo dela." },
      { speaker: "", sfx: "metal", fx: "tremor", text: "Ela está a centímetros dele quando o pé escorrega na poça. E ela cai." },
    ],
    next: "escolha_i1_1",
  },

  escolha_i1_1: {
    img: "escolha_i1_1",
    lines: [
      { speaker: "", text: "Antes que consiga se levantar, o cano do revólver encosta em sua testa." },
      { speaker: "comandante", text: "Fim da linha, garota." },
    ],
    end: true,
    endStyle: "gameover",
    endKicker: "Capturada",
    endHeading: "Game Over",
    endTitle: "Pressa demais. A poça não perdoa",
    endNote: "O comandante estava dentro da água. Talvez o disco não precisasse tocá-lo.",
  },

  // ---- I2: com estilo ----
  escolha_i2_1: {
    img: "escolha_i2_1",
    lines: [
      { speaker: "", text: "Alexia lança o disco com o polegar, como quem joga uma moeda." },
    ],
    next: "escolha_i2_preto",
  },

  escolha_i2_preto: {
    img: "preto",
    lines: [
      { speaker: "", text: "O disco cai rente ao chão, girando, e desliza pelo asfalto encharcado." },
      { speaker: "", text: "É baixo demais e lento demais para parecer um ataque. O comandante vê o disco e não reage." },
      { speaker: "", text: "Os olhos dele continuam no peito dela, o dedo no gatilho. Porque não é nele que o disco está mirando." },
      { speaker: "", text: "O metal desliza os últimos centímetros, toca a borda da poça e afunda." },
      { speaker: "", sfx: "glitch_digital", text: "Clique." },
    ],
    next: "escolha_i2_2",
  },

  escolha_i2_2: {
    img: "escolha_i2_2",
    lines: [
      { speaker: "", sfx: "choque,choque,zumbido", fx: "azul,tremor", text: "A água acende. Uma teia azul corre pela superfície da poça num piscar de olhos." },
      { speaker: "", text: "Entra pelas rachaduras da bota e alcança o comandante no exato instante em que ele solta o ar, com todos os músculos travados para o disparo." },
    ],
    next: "comandante_cai",
  },

  comandante_cai: {
    img: "preto",
    lines: [
      { speaker: "", sfx: "metal", text: "O revólver escapa dos dedos dele e mergulha na poça." },
      { speaker: "", text: "O comandante cai de joelhos, depois de lado, sobre a água, que já está escura e quieta de novo." },
      { speaker: "comandante", clue: "comandante", text: "Eles… vão te encontrar. O ciclo… já começou." },
      { speaker: "", text: "Alexia o encara por um instante. Depois, deixa o local." },
    ],
    next: "cena_61",
  },

  // ======================== O AMANHECER ========================
  cena_61: {
    img: "cena_61",
    music: "metro",
    ambient: "none",
    lines: [
      { speaker: "", fx: "zoom", text: "Quando o amanhecer começa a surgir, ela enfim alcança o centro da cidade." },
      { speaker: "", text: "As ruas estão vazias. Uma loja iluminada chama sua atenção entre dezenas de prédios apagados." },
    ],
    next: "cena_62",
  },

  cena_62: {
    img: "cena_62",
    lines: [
      { speaker: "", text: "Doces e chocolates giram em hologramas coloridos na vitrine." },
      { speaker: "", sfx: "desbloqueio", text: "Alexia hackeia a fechadura. Ao entrar, o som da cidade desaparece atrás dela." },
      { speaker: "", text: "Ela caminha até o fundo da loja." },
    ],
    next: "cena_63",
  },

  cena_63: {
    img: "cena_63",
    lines: [
      { speaker: "", text: "Diante da bandeira de Neo-América, ela abre a mochila e retira um dispositivo metálico." },
      { speaker: "", sfx: "desbloqueio", text: "A luz vermelha da tela pisca… e fica verde." },
      { speaker: "", sfx: "metal", fx: "tremor", text: "Um estalo ecoa pelo chão." },
    ],
    next: "cena_64",
  },

  cena_64: {
    img: "cena_64",
    music: "none",
    lines: [
      { speaker: "", sfx: "parede", fx: "tremor,zoom", text: "A parede começa a subir. A escuridão banha seu corpo." },
      { speaker: "", fx: "zoom", text: "Alexia encara o vazio por alguns segundos antes de entrar." },
      { speaker: "", fx: "escurecer", text: "As sombras a abraçam, e ela desaparece por completo." },
    ],
    next: "final",
  },

  final: {
    img: "preto",
    music: "segredos",
    lines: [
      { speaker: "", text: "Uma única tela acende no escuro." },
      { speaker: "sistema", sfx: "glitch", fx: "glitch", text: "BEM-VINDA DE VOLTA, ALEXIA." },
      { speaker: "sistema", text: "TRANSMISSÃO AGENDADA: HOJE, AO ANOITECER.\nDESTINO: TODAS AS TELAS DE NEO-AMÉRICA." },
      { speaker: "alexia", text: "Hora de mostrar para todo mundo o que eu vi." },
    ],
    end: true,
    endStyle: "continua",
    endHeading: "Continua…",
    endTitle: "em Caçados Pelo Fim — Ponto Cego",
    endNote: "Fim da Extensão do Capítulo 1 — Alexia",
    endMusic: "fuga",
  },
};
