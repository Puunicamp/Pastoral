/**
 * ============================================================================
 * DADOS DA PASTORAL UNIVERSITÁRIA DA UNICAMP
 * ============================================================================
 * Para alterar horários, salas ou links no início de cada semestre,
 * edite apenas este arquivo.
 */

window.PASTORAL_DATA = {
  contato: {
    instagramHandle: "@pastoralunicamp",
    instagramUrl: "https://www.instagram.com/pastoralunicamp/",
    email: "pu.unicamp@gmail.com",
    pixKey: "pu.unicamp@gmail.com",
    // Opcional: cole aqui o link de convite do grupo de WhatsApp, se quiser exibir no site
    whatsappUrl: ""
  },

  intencoes: {
    // Cole aqui a URL do App da Web do Google Apps Script (termina com /exec)
    // Veja o passo a passo de 2 minutos no arquivo README.md
    scriptUrl: "https://script.google.com/macros/s/AKfycbzYFfjyMPUdPhbTbFnV1KBbZkZ4utD_wF2IG53gp-3MdpWXTv0Y-AsNcFkymGod8-nx9w/exec"
  },

  missas: [
    {
      dia: "Quarta-feira",
      horario: "18h10",
      local: "Sala EM20 — Bloco A (FEA/FEM)",
      organizacao: "Pastoral Universitária",
      mapaUrl: "https://www.google.com/maps/search/?api=1&query=FEA+FEM+Unicamp+Campinas"
    },
    {
      dia: "Quinta-feira",
      horario: "12h15",
      local: "Sala EM20 — Bloco A (FEA/FEM)",
      organizacao: "Pastoral Universitária",
      mapaUrl: "https://www.google.com/maps/search/?api=1&query=FEA+FEM+Unicamp+Campinas"
    },
    {
      dia: "Sexta-feira",
      horario: "13h15",
      local: "Capela do Hospital de Clínicas (HC)",
      organizacao: "Capelania do HC",
      mapaUrl: "https://www.google.com/maps/search/?api=1&query=Hospital+de+Clinicas+Unicamp+Campinas"
    }
  ],

  atividades: [
    {
      dia: "Segunda",
      diaCompleto: "Segunda-feira",
      horario: "18h00",
      nome: "Grupo de Estudos Bíblicos (GEB)",
      local: "Praça da Paz",
      resumo: "Leitura e estudo das Escrituras.",
      links: [
        { texto: "Mapa", url: "https://www.google.com/maps/search/?api=1&query=Praca+da+Paz+Unicamp+Campinas" }
      ]
    },
    {
      dia: "Segunda",
      diaCompleto: "Segunda-feira",
      horario: "19h00",
      nome: "Grupo de Partilha dos Profissionais (GPP)",
      local: "Sala FE12 — FEEC",
      resumo: "Partilha voltada a pós-graduandos e profissionais.",
      links: [
        { texto: "Mapa", url: "https://www.google.com/maps/search/?api=1&query=FEEC+Unicamp+Campinas" }
      ]
    },
    {
      dia: "Terça",
      diaCompleto: "Terça-feira",
      horario: "12h20",
      nome: "Grupo de Oração (GOU Beraká)",
      local: "Sala EM20 — Bloco A (FEA/FEM)",
      resumo: "Ministério Universidades Renovadas.",
      links: [
        { texto: "@gouberakaunicamp", url: "https://www.instagram.com/gouberakaunicamp/" },
        { texto: "Mapa", url: "https://www.google.com/maps/search/?api=1&query=FEA+FEM+Unicamp+Campinas" }
      ]
    },
    {
      dia: "Terça",
      diaCompleto: "Terça-feira",
      horario: "18h10",
      nome: "Grupo de Estudos da Doutrina Católica (GEDOC)",
      local: "Online — Google Meet",
      resumo: "Estudo da doutrina e do Catecismo da Igreja.",
      links: [
        { texto: "Entrar no Meet", url: "https://meet.google.com/acy-kibr-vvt" }
      ]
    },
    {
      dia: "Quarta",
      diaCompleto: "Quarta-feira",
      horario: "13h00",
      nome: "Sanctum Rosarium",
      local: "Praça do Ciclo Básico (CB)",
      resumo: "Oração do Santo Terço em latim.",
      links: [
        { texto: "Mapa", url: "https://www.google.com/maps/search/?api=1&query=Ciclo+Basico+Unicamp+Campinas" }
      ]
    },
    {
      dia: "Quinta",
      diaCompleto: "Quinta-feira",
      horario: "18h00",
      nome: "Grupo de Partilha de Arte Sacra (GPAS)",
      local: "Sala AP — Instituto de Artes (IA)",
      resumo: "Encontros sobre arte sacra e tradição cristã.",
      links: [
        { texto: "Mapa", url: "https://www.google.com/maps/search/?api=1&query=Instituto+de+Artes+Unicamp+Campinas" }
      ]
    },
    {
      dia: "Sexta",
      diaCompleto: "Sexta-feira",
      horario: "12h20 e 20h00",
      nome: "Santo Terço",
      local: "Praça do CB (12h20) · Google Meet (20h00)",
      resumo: "Presencial no almoço e online à noite.",
      links: [
        { texto: "Mapa (CB)", url: "https://www.google.com/maps/search/?api=1&query=Ciclo+Basico+Unicamp+Campinas" },
        { texto: "Meet (20h)", url: "https://meet.google.com/okh-spov-foq" }
      ]
    }
  ]
};
