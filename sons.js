// =====================================================================
//  SONS — arquivos de áudio usados pelo jogo (todos CC0, ver CREDITOS.md)
//
//  music:    trilhas em loop, escolhidas por cena (campo "music")
//  sfx:      efeitos curtos, escolhidos por fala (campo "sfx")
//  ambience: sons de fundo em loop (campo "ambient" da cena)
//  Nomes que não estão aqui usam os sons sintetizados do audio.js.
// =====================================================================

const SOUND_FILES = {
  music: {
    abertura: { file: "audio/m_abertura.mp3", label: "Abertura · apartamento na chuva" },
    fuga:     { file: "audio/m_fuga.mp3",     label: "Fuga · perseguição" },
    memoria:  { file: "audio/m_memoria.mp3",  label: "Memória · lembranças do pai" },
    metro:    { file: "audio/m_metro.mp3",    label: "Metrô · calma tensa" },
    segredos: { file: "audio/m_segredos.mp3", label: "Segredos · arquivos ocultos" },
    combate:  { file: "audio/m_combate.mp3",  label: "Combate · luta no viaduto" },
  },
  sfx: {
    alarme:         { file: "audio/s_alarme.mp3",         label: "Alarme" },
    fogo:           { file: "audio/s_fogo.mp3",           label: "Fogo" },
    faisca:         { file: "audio/s_faisca.mp3",         label: "Faísca" },
    choque:         { file: "audio/s_choque.mp3",         label: "Choque elétrico" },
    zumbido:        { file: "audio/s_zumbido.mp3",        label: "Zumbido elétrico" },
    explosao:       { file: "audio/s_explosao.mp3",       label: "Explosão" },
    explosao_grave: { file: "audio/s_explosao_grave.mp3", label: "Explosão grave" },
    vidro:          { file: "audio/s_vidro.mp3",          label: "Vidro quebrando" },
    helicoptero:    { file: "audio/s_helicoptero.mp3",    label: "Helicóptero passando" },
    sirenes:        { file: "audio/s_sirenes.mp3",        label: "Sirenes" },
    apagao:         { file: "audio/s_apagao.mp3",         label: "Apagão (energia caindo)" },
    pulso:          { file: "audio/s_pulso.mp3",          label: "Pulso de energia" },
    tiro:           { file: "audio/s_tiro.mp3",           label: "Tiro" },
    tiro_revolver:  { file: "audio/s_tiro_revolver.mp3",  label: "Tiro de revólver" },
    fumaca:         { file: "audio/s_fumaca.mp3",         label: "Granada de fumaça" },
    metal:          { file: "audio/s_metal.mp3",          label: "Impacto em metal" },
    computador:     { file: "audio/s_computador.mp3",     label: "Computador processando" },
    glitch_digital: { file: "audio/s_glitch_digital.mp3", label: "Clique digital" },
    erro:           { file: "audio/s_erro.mp3",           label: "Erro do sistema" },
    desbloqueio:    { file: "audio/s_desbloqueio.mp3",    label: "Desbloqueio" },
    parede:         { file: "audio/s_parede.mp3",         label: "Parede se movendo" },
    porta_metro:    { file: "audio/s_porta_metro.mp3",    label: "Porta do metrô" },
    trovao:         { file: "audio/s_trovao.mp3",         label: "Trovão" },
  },
  ambience: {
    chuva:      { file: "audio/a_chuva.mp3",    volume: 0.8,  label: "Chuva forte" },
    chuva_fina: { file: "audio/a_chuva.mp3",    volume: 0.4,  label: "Chuva fina" },
    abafada:    { file: "audio/a_chuva.mp3",    volume: 0.25, lowpass: 900, label: "Chuva lá fora (abafada)" },
    goteiras:   { file: "audio/a_goteiras.mp3", volume: 0.7,  label: "Goteiras" },
  },
};
