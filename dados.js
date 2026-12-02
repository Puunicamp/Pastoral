/**
 * ============================================================================
 * DADOS DA PASTORAL UNIVERSITÁRIA DA UNICAMP
 * ============================================================================
 * Para atualizar horários, salas ou links no início de cada semestre,
 * basta editar este arquivo! Não é preciso mexer no HTML nem no CSS.
 *
 * Dica: diaNumero segue o padrão do JavaScript:
 * 0 = Domingo, 1 = Segunda, 2 = Terça, 3 = Quarta, 4 = Quinta, 5 = Sexta, 6 = Sábado
 */

window.PASTORAL_DATA = {
  contato: {
    instagramHandle: "@pastoralunicamp",
    instagramUrl: "https://www.instagram.com/pastoralunicamp/",
    email: "pastoral.unicamp@gmail.com",
    pixKey: "pu.unicamp@gmail.com",
    pixDescricao:
      "Sua contribuição ajuda a manter nossas missas, atividades, formações e eventos universitários na Unicamp.",
    // Se tiver um link de convite do grupo de WhatsApp aberto, cole aqui (se deixar vazio "", o botão abre o Instagram):
    whatsappUrl: ""
  },

  missas: [
    {
      dia: "Quartas-feiras",
      diaNumero: 3,
      horario: "18h10",
      titulo: "Santa Missa no Campus",
      local: "Sala EM20 — Bloco A (FEA/FEM)",
      organizacao: "Pastoral Universitária da Unicamp",
      mapaUrl: "https://www.google.com/maps/search/?api=1&query=FEA+FEM+Unicamp+Campinas"
    },
    {
      dia: "Quintas-feiras",
      diaNumero: 4,
      horario: "12h15",
      titulo: "Santa Missa no Campus",
      local: "Sala EM20 — Bloco A (FEA/FEM)",
      organizacao: "Pastoral Universitária da Unicamp",
      mapaUrl: "https://www.google.com/maps/search/?api=1&query=FEA+FEM+Unicamp+Campinas"
    },
    {
      dia: "Sextas-feiras",
      diaNumero: 5,
      horario: "13h15",
      titulo: "Santa Missa na Capela",
      local: "Capela do Hospital de Clínicas (HC)",
      organizacao: "Capelania do Hospital de Clínicas",
      mapaUrl: "https://www.google.com/maps/search/?api=1&query=Hospital+de+Clinicas+Unicamp+Campinas"
    }
  ],

  atividades: [
    {
      sigla: "GEB",
      nome: "Grupo de Estudos Bíblicos",
      categoria: "Formação",
      dia: "Segunda",
      diaCompleto: "Segunda-feira",
      diaNumero: 1,
      horario: "18h00",
      local: "Praça da Paz — Unicamp",
      descricao:
        "Leitura, estudo e partilha da Sagrada Escritura em um ambiente acolhedor para aprofundar a fé no dia a dia universitário.",
      linkTexto: "Ver no mapa",
      linkUrl: "https://www.google.com/maps/search/?api=1&query=Praca+da+Paz+Unicamp+Campinas"
    },
    {
      sigla: "GPP",
      nome: "Grupo de Partilha dos Profissionais",
      categoria: "Partilha",
      dia: "Segunda",
      diaCompleto: "Segunda-feira",
      diaNumero: 1,
      horario: "19h00",
      local: "Sala FE12 — FEEC",
      descricao:
        "Espaço de diálogo e espiritualidade voltado à vivência cristã na vida acadêmica, pesquisa e mercado de trabalho.",
      linkTexto: "Ver no mapa",
      linkUrl: "https://www.google.com/maps/search/?api=1&query=FEEC+Unicamp+Campinas"
    },
    {
      sigla: "GOU Beraká",
      nome: "Grupo de Oração Universitário",
      categoria: "Oração",
      dia: "Terça",
      diaCompleto: "Terça-feira",
      diaNumero: 2,
      horario: "12h20",
      local: "Sala EM20 — Bloco A (FEA/FEM)",
      descricao:
        "Encontro do Ministério Universidades Renovadas com louvor, oração e partilha da Palavra no intervalo do almoço.",
      instagramHandle: "@gouberakaunicamp",
      instagramUrl: "https://www.instagram.com/gouberakaunicamp/",
      linkTexto: "Ver no mapa",
      linkUrl: "https://www.google.com/maps/search/?api=1&query=FEA+FEM+Unicamp+Campinas"
    },
    {
      sigla: "GEDOC",
      nome: "Grupo de Estudos da Doutrina Católica",
      categoria: "Formação",
      dia: "Terça",
      diaCompleto: "Terça-feira",
      diaNumero: 2,
      horario: "18h10",
      local: "Online — Google Meet",
      online: true,
      descricao:
        "Estudo sistemático do Catecismo e dos fundamentos da fé católica, aberto a iniciantes e a quem deseja se aprofundar.",
      linkTexto: "Entrar no Google Meet",
      linkUrl: "https://meet.google.com/acy-kibr-vvt"
    },
    {
      sigla: "Sanctum Rosarium",
      nome: "Terço em Latim",
      categoria: "Devoção",
      dia: "Quarta",
      diaCompleto: "Quarta-feira",
      diaNumero: 3,
      horario: "13h00",
      local: "Praça do Ciclo Básico (CB)",
      descricao:
        "Oração do Santo Rosário na língua tradicional da Igreja, unindo devoção mariana e tradição litúrgica no coração do campus.",
      linkTexto: "Ver no mapa",
      linkUrl: "https://www.google.com/maps/search/?api=1&query=Ciclo+Basico+Unicamp+Campinas"
    },
    {
      sigla: "GPAS",
      nome: "Grupo de Partilha de Arte Sacra",
      categoria: "Cultura & Fé",
      dia: "Quinta",
      diaCompleto: "Quinta-feira",
      diaNumero: 4,
      horario: "18h00",
      local: "Sala AP — Instituto de Artes (IA)",
      descricao:
        "Encontros dedicados à contemplação, história e diálogo entre a fé cristã e as expressões artísticas ao longo dos séculos.",
      linkTexto: "Ver no mapa",
      linkUrl: "https://www.google.com/maps/search/?api=1&query=Instituto+de+Artes+Unicamp+Campinas"
    },
    {
      sigla: "Santo Terço",
      nome: "Santo Terço Mariano",
      categoria: "Devoção",
      dia: "Sexta",
      diaCompleto: "Sexta-feira",
      diaNumero: 5,
      horario: "12h20 (Presencial) • 20h00 (Online)",
      local: "Praça do Ciclo Básico (CB) e Google Meet",
      descricao:
        "Fechamento da semana em oração com Nossa Senhora: ao meio-dia no Ciclo Básico e à noite em formato online.",
      linkTexto: "Ver Praça do CB",
      linkUrl: "https://www.google.com/maps/search/?api=1&query=Ciclo+Basico+Unicamp+Campinas",
      extraLinkTexto: "Entrar no Terço Online (20h)",
      extraLinkUrl: "https://meet.google.com/okh-spov-foq"
    }
  ]
};
