import { Images } from "../shared/assets/images";

export const content = {
  about_me: {
    text: "Sobre mim",
    profilePicture: Images.fotoIsabella,
    subText: "Apresentação Pessoal",
    name: "Isabella Oliveira",
    comunity: "Seguros PF",
    companyLogo: "Logo Itaú",
    position: "ANL DE ENGENHARIA DE TI PL",
    department: "Jornada Mobilidade Moradia Auto Digital",
    init: "Começou no Itaú em Maio/2024",
    squad: "Auto Digital",
    certifications: [
      {
        identificator: 1,
        image: Images.certificadoDA,
        title: "Pratictioner D&A Foundation",
        description: "Pratictioner D&A Foundation",
      },
      {
        identificator: 2,
        image: Images.certificadoGmud,
        title: "Qualidade em Mudanças",
        description: "Qualidade em Mudanças",
      },
      {
        identificator: 3,
        image: Images.certificadoSre,
        title: "SRE Trained",
        description: "iox Web Tech - SRE Trained",
      },
      {
        identificator: 4,
        image: Images.certificadoSre,
        title: "Engenharia do Caos Trained",
        description: "Engenharia do Caos Trained",
      },
      {
        identificator: 5,
        image: Images.logoItau,
        title: "API Owner",
        description: "API Owner",
      },
      {
        identificator: 6,
        image: Images.certificadoSolutions,
        title: "AWS Solutions Architect",
        description: "AWS Solutions Architect Associate",
      },
      {
        identificator: 7,
        image: Images.certificadoCloud,
        title: "AWS Cloud Pratictioner",
        description: "AWS Cloud Pratictioner Pratictioner",
      },
    ],
  },
  professional_timeline: {
    title: "Trajetória Profissional",
    career: [
      {
        identificator: 1,
        year: "2022/2023",
        company: "ModalGR",
        position: "Estagiária / Analista de Desenv. Júnior (Fullstack)",
        description: [
          "Atuou como estagiária de Frontend em projetos React",
          "Atuou como estagiária de Frontend em projetos Angular e .NET",
        ],
        technologies: [
          {
            identificator: 1,
            description: "React",
            image: "../assets/timeline/professional/react.png",
          },
          {
            identificator: 2,
            description: "Angular",
            image: "../assets/timeline/professional/angular.jpg",
          },
          {
            identificator: 3,
            description: ".NET Core",
            image: "../assets/timeline/professional/net.png",
          },
        ],
      },
      {
        identificator: 2,
        year: "2023",
        company: "Construmarket",
        position: "Desenvolvedora Júnior (Fullstack)",
        description: [
          "Atuou como desenvolvedora fullstack utilizando AngularJS, Angular, ASP .NET e .NET",
        ],
        technologies: [
          {
            identificator: 1,
            description: "AngularJS",
            image: "../assets/timeline/professional/angular-js.png",
          },
          {
            identificator: 2,
            description: "ASP.NET",
            image: "../assets/timeline/professional/asp-net.png",
          },
          {
            identificator: 3,
            description: ".NET Core",
            image: "../assets/timeline/professional/net.png",
          },
        ],
      },
      {
        identificator: 3,
        year: "2024",
        company: "iPort",
        position: "Engenheira de Software Pleno (Fullstack)",
        description: [
          "Atuou como engenheira de Software utilizando React/Microfrontends",
          "Atuou como engenheira de Software utilizando .NET/Microsserviços",
        ],
        technologies: [
          { identificator: 1, description: "React", image: "" },
          { identificator: 2, description: ".NET Core", image: "" },
          { identificator: 3, description: "Microfrontends", image: "" },
          { identificator: 4, description: "Microservices", image: "" },
        ],
      },
      {
        identificator: 4,
        year: "atualmente",
        company: "Itaú",
        position: "Analista de Engenharia de TI (Júnior/Pleno)",
        description: [
          "Atuou como engenheira frontend com Angular e microfrontends (1 ano) – Abertura de Contas PF",
          "Atuou como engenheira backend com Java, BFFs, Lambda (6 meses) – Abertura de Contas PF",
          "Atua como engenheira de Software frontend com Angular – Seguros PF",
        ],
        technologies: [
          { identificator: 1, description: "AWS", image: "" },
          { identificator: 2, description: "Angular", image: "" },
          { identificator: 3, description: "Java", image: "" },
        ],
      },
    ],
  },
  academic_background: {
    title: "Linha do Tempo - Acadêmica",
    academicItem: [
      {
        year: "2022/2024",
        institution: "FATEC",
        logo: "",
        course: "Análise e Desenvolvimento de Sistemas",
        description:
          "Graduação/Tecnólogo em Análise e Desenvolvimento de Sistemas na FATEC",
      },
      {
        year: "2025",
        institution: "FIAP",
        logo: "",
        course: "Arquitetura e Desenvolvimento Java",
        description:
          "Pós graduação na FIAP de Arquitetura e Desenvolvimento com Java",
      },
    ],
  },
  itau_timeline: {
    title: "Linha do Tempo - Itaú ⏳",
    data: [
      {
        date: "05/2024",
        position: "Analista Júnior",
        description: [
          "Ajudou nos fluxos de Abertura de Contas PF: Tapete Laranja, One Itaú (Logado e Não Logado), Iscas e Contas para Filhos",
          "Atuação em projetos e grupos Cross (Portal de Massas, Grupo do Clima)",
        ],
        comunity: "Abertura de Contas PF",
      },
      {
        date: "03/2025",
        project: "PRAD 2024",
        description: [
          "Engajada a participar de discussões técnicas na RT",
          "Buscou sempre disseminar conhecimento dentro da RT, incentivando a cultura colaborativa",
        ],
        comunity: "Abertura de Contas PF",
      },
      {
        date: "05/2025",
        certification: "AWS – Cloud Pratictioner",
        description: ["Tirou a certificação AWS – Cloud Pratictioner"],
        comunity: "Abertura de Contas PF",
      },
      {
        date: "05/2025",
        project: "Mentoria de PDI + Frontend + AWS",
        description: [
          "Mentoria para analistas trazendo tópicos de Frontend",
          "Auxílio individual para desenvolvimento de PDI",
          "Organizou grupos de estudos para incentivar os analistas a tirarem certificação AWS",
        ],
        comunity: "Abertura de Contas PF",
      },
      {
        date: "07/2025",
        position: "Analista Pleno",
        description: [
          "Promoção de analista Júnior para Pleno",
          "Atuando na área de Seguros PF",
        ],
        comunity: "Seguros PF",
      },
    ],
    text: "Comunidade:",
  },
  professional_goals: [
    {
      title: "Me tornar Analista Pleno no Itaú (07/2025) – 1 ano e 1 mês",
      image: "conquistas_profissionais.jpeg",
    },
    {
      title: "Tirar nota máxima no TCC – 10",
      image: "conquistas_profissionais.jpeg",
    },
    {
      title: "Mentoria de Frontend – 78 Itubers, 10 mentorias",
      image: "conquistas_profissionais.jpeg",
    },
    { title: "Formatura em ADS", image: "conquistas_profissionais.jpeg" },
    {
      title: "Conquistar o PRAD 2024 (02/2025) – em 9 meses de atuação",
      image: "conquistas_profissionais.jpeg",
    },
    {
      title: "Tirar 3 certificações AWS – em 8 meses",
      image: "conquistas_profissionais.jpeg",
    },
    {
      title: "Iniciar a pós graduação em Java (03/2025)",
      image: "conquistas_profissionais.jpeg",
    },
    {
      title: "Iniciar aulas de Inglês",
      image: "conquistas_profissionais.jpeg",
    },
  ],
  deliveries: {
    insurance: {
      frontend_deliveries_auto: [
        {
          sprint: "Sprint 1",
          tasks: [
            "[Modernização Auto Cotação]: Tela Uso do Carro – 3 - 3BCP",
            "[Modernização Auto Cotação]: Tela Particularidades do Veículo – 5 - 4BCP",
            "[Modernização Auto Cotação]: Tela Não Temos Planos – 3 - 3BCP",
          ],
          image: "entregas_frontend_auto.jpeg",
        },
        {
          sprint: "Sprint 2",
          tasks: [
            "[Modernização Auto Cotação]: Redesign (modal tela de fácil completo) – 3 - 3BCP",
            "[Domada grande auto]: Refatorar tela de perguntas em geral e nomenclatura inglês – 8 - 5BCP",
            "[Modernização Auto Cotação (EZ)]: Componente de benefícios dos itens TAA e SAC – 5 - 4BCP",
          ],
          image: "entregas_frontend_auto.jpeg",
        },
        {
          sprint: "Sprint 3",
          tasks: [
            "[Domada grande auto]: Refatorar tela de perguntas em geral e nomenclatura inglês – 8 - 5BCP",
            "[Modernização Auto Cotação]: Tela de planos e benefícios – 5 - 4BCP",
          ],
          image: "entregas_frontend_auto.jpeg",
        },
        {
          sprint: "Sprint 4",
          tasks: [
            "[Front]: Tela de introdução e-mail – 8",
            "[Front]: Tela de introdução e número central – 5",
            "[Front]: Tela de introdução e número central – 5",
            "[Front]: Tela de introdução e número central – 5",
            "[Auto] Lead Seguro Auto: construção modal e tela – 8",
          ],
          image: "entregas_frontend_auto.jpeg",
        },
      ],
      scoreboard_auto: {
        title: "Entregas Auto - Pontuação",
        scores: {
          "Sprint 1": 15,
          "Sprint 2": 11,
          "Sprint 3": 21,
          "Sprint 4": 34,
        },
        image: "pontuacao_auto.jpeg",
      },
      insurance_pilot: {
        title: "Além das entregas - Seguros",
        description:
          "Participação no piloto de Seguros\nSelecionada pela equipe de seguros para participar do treinamento de entendimento do piloto de seguros, consumindo shifts de conteúdo e capacitações dos agentes, contribuindo para a evolução dessa trilha.",
        image: "piloto_seguros.jpeg",
      },
    },
    open_account: {
      backend_deliveries_account_for_child: [],
    },
  },
  talks_2025_itau: [
    {
      title:
        "Palestrante - Angular: O que são operadores RXJS? As diferenças entre Promises e Observables",
      description:
        "Ministra uma palestra para a comunidade interna DX Zone, cujo intuito é compartilhar conhecimento sobre operadores RXJS e as diferenças entre Promises e Observables.\nPalestra realizada para mais de 300 pessoas.",
      image: "palestras_2025_itau.jpeg",
    },
    {
      title:
        "[IGLU DA COMUNIDADE PRIVATE] Palestrante - Angular: O que são os operadores RXJS? As diferenças entre Promises e Observables",
      description:
        "Ministra uma palestra para a comunidade privada, com o intuito de compartilhar conhecimento sobre operadores RXJS e as diferenças entre Promises e Observables.\nPalestra realizada para mais de 100 pessoas.",
      image: "palestras_2025_itau.jpeg",
    },
    {
      title: "Mentorias de Frontend (Angular)",
      description:
        "Atua como mentor na Trilha de futuros mentores e também na Trilha de Frontend Angular.\nGrupo de Mentoria",
      image: "palestras_2025_itau.jpeg",
    },
    {
      title:
        "[DX Zone] Papo de Engenharia: Microfrontends: Modularização no Frontend",
      description:
        "Ministra uma palestra para a comunidade interna DX Zone, com o intuito de compartilhar conhecimento sobre Microfrontends e como a modularização no Frontend pode ajudar na escalabilidade de aplicações.\nPalestra realizada para mais de 289 pessoas.",
      image: "palestras_2025_itau.jpeg",
    },
  ],
  talks_2025_market: [
    {
      title:
        "Palestrante - Esquenta TDC: Do Código aos Cosmos, construindo arquiteturas escaláveis com Java (Clean Architecture)",
      description:
        "Palestra no Esquenta TDC em parceria com GDG Santos sobre arquiteturas escaláveis com Java e Clean Architecture, com exemplos práticos e estratégias de implementação.",
      image: "palestras_2025_mercado.jpeg",
    },
    {
      title: "Mentora de AWS (Cloud Practitioner) - Escola da Nuvem",
      description:
        "Mentoria realizada pela Escola da Nuvem entre os dias 18/03 a 27/03 de 2023, preparando alunos para a certificação AWS Cloud Practitioner (CLF-C02).",
      image: "palestras_2025_mercado.jpeg",
    },
    {
      title: "Entrevista sobre dicas de carreira Tech",
      description:
        "Entrevista concedida ao BugDroid da RodaDix sobre dicas de carreira na área de tecnologia. Entrevista disponível no YouTube.",
      image: "palestras_2025_mercado.jpeg",
    },
  ],
  short_term_steps: {
    title: "Proximos passos (curto prazo)",
    aws_certifications: [
      "AWS Certified Cloud Practitioner",
      "AWS Certified Solutions Architect – Associate",
    ],
    readings: [
      "Building Micro-Frontends – Luca Mezzalira",
      "Arquitetura Limpa – Robert C. Martin",
    ],
    transition_to_backend: [
      "Pós graduação em Java",
      "Livros de Backend",
      "Certificações AWS",
    ],
    image: "curto_prazo.jpeg",
  },
  aws_certifications_2026: {
    title: "Certificações AWS 2026",
    schedule: [
      {
        certification: "AWS Solutions Architect Professional",
        period: "Janeiro/Março",
      },
      { certification: "AWS Developer Associate", period: "Abril/Junho" },
      { certification: "AWS Data Engineer", period: "Julho/Setembro" },
      { certification: "AWS Machine Learning", period: "Outubro/Dezembro" },
    ],
    image: "aws_certificacoes_2026.jpeg",
  },
  long_term_steps: {
    title: "Próximos passos (longo prazo)",
    career_path: [
      { step: "Mérito", year: "2026" },
      { step: "Analista Sênior", year: "2028/2029" },
      { step: "Coord/Spec", year: "" },
    ],
    image: "longo_prazo.jpeg",
  },
  addition_deliveries: {
    title: "Além das entregas",
    centralMessage: {
      white1: "Ser",
      orange1: "Excelente",
      white2: "como",
      orange2: "engenheira(o)",
    },
    data: [
      {
        date: "2025-01",
        project: "Nossos Objetivos",
        description: [
          "Aprendizagem contínua com suporte estruturado",
          "Aumentar número de certificações AWS",
          "Elevar percentual de certificações API Owner",
        ],
      },
      {
        date: "2025-02",
        certification: "Grupos de Estudo AWS",
        description: [
          "Encontros semanais via Microsoft Teams",
          "Dois encontros focados em simulados",
          "Aberto a todos os colaboradores",
          "Rotatividade conforme disponibilidade",
        ],
        comunity: "Grupo 'AWS - Estudos'",
      },
      {
        date: "2025-03",
        certification: "Feedback dos Youtubers",
        description: [
          "AWS Cloud Practitioner: 243+ certificados",
          "AWS Solutions Architect: 31+ certificados",
          "AWS Developer: 3+ certificados",
          "AWS SysOps Administrator: 2+ certificados",
          "Nota: Não distribuímos vouchers",
        ],
      },
      {
        date: "2025-04",
        certification: "Certificações AWS - Ouniers",
        description: [
          "Cloud Practitioner: quarta-feira 14h",
          "Developer Associate: segunda-feira 14h",
          "Solutions Architect: terça-feira 14h",
          "IS Practitioner: sexta-feira 17h30",
        ],
      },
      {
        date: "2025-05",
        project: "Grupo de Estudos Frontend",
        description: [
          "Mentoria com foco em Angular",
          "Aulas sobre componentes, ciclo de vida, RxJS, Promises",
          "Vídeos e documentos disponíveis",
          "Grupo com 116 participantes",
        ],
      },
      {
        date: "2025-06",
        project: "Grupo de PDI",
        description: [
          "Encontros mensais via Teams",
          "Compartilhamento de PDIs",
          "Grupo de Mentoria com 98 participantes",
        ],
      },
      {
        date: "2025-07",
        project: "Ajuda Individual PDI",
        description: [
          "Mentorias individuais via Teams",
          "71.4% analistas ajudados",
          "Mentorias técnicas e de carreira",
          "Status: concluído e em andamento",
        ],
      },
    ],
  },
  other_contents: {
    footer: "Desenvolvido por Isabella",
    buttons: [
      { title: "Entregas 2025", routeToNavigate: "entregas-2025" },
      { title: "Destaques 2025", routeToNavigate: "skills" },
      { title: "Palestras/Apresentações", routeToNavigate: "skills" },
      { title: "Mentorias", routeToNavigate: "skills" },
      { title: "Linha do Tempo", routeToNavigate: "timeline" },
      { title: "Além das entregas", routeToNavigate: "alem-das-entregas" },
    ],
    firstButton: {
      image: Images.logoItau,
      routeToNavigate: "/",
      alt: "Logo do Itaú",
    },
    introduction:
      "Seja bem-vindo(a)! Aqui você encontra minhas entregas, conquistas e contribuições como Analista de Engenharia de TI no Itaú. Explore os tópicos acima para conhecer mais sobre minha jornada.",
    buttonTitle: "Ver destaques de 2025",
  },
};
