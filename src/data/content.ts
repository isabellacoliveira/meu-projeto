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
      // {
      //   identificator: 5,
      //   image: Images.logoItau,
      //   title: "API Owner",
      //   description: "API Owner",
      // },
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
        companyLogo: Images.modalGrLogo,
        logoDescription: "Logo da empresa",
        position: "Estagiária / Analista de Desenv. Júnior (Fullstack)",
        description: [
          "Atuou como estagiária de Frontend em projetos React",
          "Atuou como estagiária de Frontend em projetos Angular e .NET",
        ],
        technologies: [
          {
            identificator: 1,
            description: "React",
            image: Images.reactLogo,
          },
          {
            identificator: 2,
            description: "Angular",
            image: Images.angularLogo,
          },
          {
            identificator: 3,
            description: ".NET Core",
            image: Images.dotnetLogo,
          },
        ],
      },
      {
        identificator: 2,
        year: "2023",
        company: "Construmarket",
        companyLogo: Images.construmarketLogo,
        logoDescription: "Logo da empresa",
        position: "Desenvolvedora Júnior (Fullstack)",
        description: [
          "Atuou como desenvolvedora fullstack utilizando AngularJS, Angular, ASP .NET e .NET",
        ],
        technologies: [
          {
            identificator: 1,
            description: "AngularJS",
            image: Images.angularLogo,
          },
          {
            identificator: 2,
            description: "ASP.NET",
            image: Images.aspNetLogo,
          },
          {
            identificator: 3,
            description: ".NET Core",
            image: Images.dotnetLogo,
          },
        ],
      },
      {
        identificator: 3,
        year: "2024",
        company: "iPort Solutions",
        companyLogo: Images.iPortLogo,
        logoDescription: "Logo da empresa",
        position: "Engenheira de Software Pleno (Fullstack)",
        description: [
          "Atuou como engenheira de Software utilizando React/Microfrontends",
          "Atuou como engenheira de Software utilizando .NET/Microsserviços",
        ],
        technologies: [
          { identificator: 1, description: "React", image: Images.reactLogo },
          {
            identificator: 2,
            description: ".NET Core",
            image: Images.dotnetLogo,
          },
        ],
      },
      {
        identificator: 4,
        year: "atualmente",
        company: "Itaú Unibanco",
        companyLogo: Images.logoItau,
        logoDescription: "Logo da empresa",
        position: "Analista de Engenharia de TI (Júnior/Pleno)",
        description: [
          "Atuou como engenheira frontend com Angular e microfrontends (1 ano) – Abertura de Contas PF",
          "Atuou como engenheira backend com Java, BFFs, Lambda (6 meses) – Abertura de Contas PF",
          "Atua como engenheira de Software frontend com Angular – Seguros PF",
        ],
        technologies: [
          { identificator: 1, description: "AWS", image: Images.awsLogo },
          {
            identificator: 2,
            description: "Angular",
            image: Images.angularLogo,
          },
          { identificator: 3, description: "Java", image: Images.javaLogo },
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
        logo: Images.fatecLogo,
        course: "Análise e Desenvolvimento de Sistemas",
        description:
          "Graduação/Tecnólogo em Análise e Desenvolvimento de Sistemas na FATEC",
      },
      {
        year: "2025",
        institution: "FIAP",
        logo: Images.fiapLogo,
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
      {
        date: "09/2025",
        certification: "AWS – Solutions Architect",
        description: ["Tirou a certificação AWS – Solutions Architect"],
        comunity: "Seguros PF",
      },
      {
        date: "10/2025",
        certification: "Participação no Piloto de Seguros PF",
        description: ["Participou dos treinamentos piloto de Seguros PF com opiniões e entrando nos encontros para discutir sobre tópicos abordados"],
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
        "Ministrou uma palestra para a comunidade interna DX Zone, cujo intuito é compartilhar conhecimento sobre operadores RXJS e as diferenças entre Promises e Observables.\nPalestra realizada para mais de 300 pessoas.",
      image: Images.logoItau,
    },
    {
      title:
        "[GUILDA DA COMUNIDADE PRIVATE] Palestrante - Angular: O que são os operadores RXJS? As diferenças entre Promises e Observables",
      description:
        "Ministrou uma palestra para a comunidade privada, com o intuito de compartilhar conhecimento sobre operadores RXJS e as diferenças entre Promises e Observables.\nPalestra realizada para mais de 100 pessoas.",
      image: Images.logoItau,
    },
    {
      title:
        "[DX Zone] Papo de Engenharia: Microfrontends: Modularização no Frontend",
      description:
        "Ministrou uma palestra para a comunidade interna DX Zone, com o intuito de compartilhar conhecimento sobre Microfrontends e como a modularização no Frontend pode ajudar na escalabilidade de aplicações.\nPalestra realizada para mais de 289 pessoas.",
      image: Images.logoItau,
    },
  ],
  talks_2025_market: [
    {
      title:
        "Palestrante - Esquenta TDC: Do Código aos Cosmos, construindo arquiteturas escaláveis com Java (Clean Architecture)",
      description:
        "Palestra no Esquenta TDC em parceria com GDG Santos sobre arquiteturas escaláveis com Java e Clean Architecture, com exemplos práticos e estratégias de implementação.",
      image: Images.tdcLogo,
    },
    {
      title: "Mentora de AWS (Cloud Practitioner) - Escola da Nuvem",
      description:
        "Mentoria realizada pela Escola da Nuvem entre os dias 18/03 a 27/03 de 2023, preparando alunos para a certificação AWS Cloud Practitioner (CLF-C02).",
      image: Images.escolaLogo,
    },
    {
      title: "Entrevista sobre dicas de carreira Tech",
      description:
        "Entrevista concedida ao BugDroid da RodaDix sobre dicas de carreira na área de tecnologia. Entrevista disponível no YouTube.",
      image: Images.rogaLogo,
    },
    {
      title: "SOLID - Os princípios do SOLID",
      description:
        "Entrevista concedida ao BugDroid da RodaDix sobre dicas de carreira na área de tecnologia. Entrevista disponível no YouTube.",
      image: Images.baixadaLogo,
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
        date: "Desde maio 2025",
        action: "Grupos de Estudo AWS",
        cardIcon: Images.awsLogo,
        description: [
          "Organizei grupos de estudo via Microsoft Teams para que as pessoas praticassem os simulados da AWS para realizar o exame.",
          "- Objetivo: Incentivar o estudo e preparação para as certificações AWS através de encontros regulares e prática de simulados semanalmente via Teams.",
          "- Frequência: Realizamos dois encontros semanais focados na prática de simulados.",
        ],
        images: [Images.cloud, Images.developer, Images.ia, Images.solutions],
        peopleHelped: [
          {
            certificate: "AWS Cloud Pratictioner",
            participants: "187 participantes",
            percentage: "2,14%",
            textExtra: "pessoas certificadas",
          },
          {
            certificate: "AWS Developer Associate",
            participants: "30 participantes",
            percentage: "3,33%",
            textExtra: "pessoas certificadas",
          },
          {
            certificate: "AWS Solutions Architect",
            participants: "37 participantes",
            percentage: "5,41%",
            textExtra: "pessoas certificadas",
          },
          {
            certificate: "AWS IA Pratictioner",
            participants: "29 participantes",
            percentage: "3,45%",
            textExtra: "pessoas certificadas",
          },
        ],
        feedbacks: [
          {
            people: "Kauê Massucci",
            date: "09/04",
            message:
              "Prazer em conhecer vocês, parabéns pela iniciativa! Depois me expliquem como vocês estão pensando em fazer essa agenda e contem comigo para ajudar vocês nesse desafio 🚀",
          },
          {
            people: "Kaike Carmona Rodrigues",
            date: "06/08",
            message:
              "Passei na Cloud Practitioner uhuulll! Fico à disposição pra quem quiser tirar alguma dúvida de como foi a prova e tal.",
          },
          {
            people: "Lucas Lima Dos Santos",
            date: "09/06",
            message:
              "Passei no exame! Gostaria de agradecer à Dayna e todo mundo que participou da prática de simulados junto cmg 💜",
          },
          {
            people: "Scarlet Victoria Rose",
            date: "14/09",
            message: "Oi gente, passei na Solutions Architect 👍✨",
          },
          {
            people: "Victor Augusto Vaz Amaral",
            date: "13/09",
            message:
              "Hoje tivemos o primeiro Ituber da Amanda que conseguiu a certificação AWS Practitioner! Já nos deu dicas nos simulados e certamente serviram bastante para sua prova. Não pare!!! 👏👏",
          },
          {
            people: "Nathalie Dias Castro",
            date: "23/05",
            message:
              "Mais uma Ituber certificada!! Fiz mais de 10 simulados diferentes e os mesmos mais de 1x. Ainda me surpreendi com algumas perguntas! Mas deu tudo certo! Confiem!!! Doida pra começar outro já, quero o de IA agora.",
          },
        ],
      },
      {
        date: "Desde março de 2025",
        cardIcon: Images.angularLogo,
        action: "Grupo de Estudos de Frontend - Owner/Mentora",
        description: [
          "- Mentoria de frontend e Angular para os analistas internos do Itaú (itubers, terceiros, estagiários, etc).",
          "- Encontros remotos via Teams para passagem de conteúdo e troca de conhecimento.",
        ],
        comunity: "116 participantes",
      },
      {
        date: "Desde julho de 2025",
        action: "Ajuda Individual PDI",
        // garantir que todas as imagens tenham o alt
        images: [Images.pdi],
        description: [
          "- Ajudei analistas individualmente com a construção de seus PDIs",
          "- Mentorias realizadas via Microsoft Teams com foco em carreira e desenvolvimento",
        ],
        peopleHelped: [
          {
            certificate: "Estagiários",
            participants: "7,14%",
            textExtra: "ajudados",
          },
          {
            certificate: "Analistas Júniores",
            participants: "5,36%",
            textExtra: "ajudados",
          },
          {
            certificate: "Analistas Plenos",
            participants: "5,36%",
            textExtra: "ajudados",
          },
        ],
        feedbacks: [
          {
            people: "Gustavo Gomes Portela",
            date: "2025-07",
            message:
              "Excelentel Estava com muitas dúvidas sobre o caminho que queria seguir para a minha carreira profissional, e acredito que, a Isa foi fundamental para ajudar a organizar os meus objetivos e pensar em plano de ação para atingir as minhas metas!)",
          },
          {
            people: "Evelin Gomes Silva Karolina",
            date: "2025-07",
            message:
              "Foi uma experiência acolhedora, Isa é uma pessoa muito solicita e inspiradoral Ouviu minha história e objetivos e está me ajudando a desenhar o caminho até lá. No entanto, ainda preciso de mais tempo dos proxmos passos para trazer um feedback mais completo, que aposto que será super positivo. )",
          },
          {
            people: "Geovanna Moura",
            date: "2025-07",
            message:
              "Muito boa, tenho exatamente o apoio q eu precisava para conseguir evoluirt As Isa é uma pessoa maravilhosa e que tem uma ótima didática.",
          },
          {
            people: "Diego da Silva Santana",
            date: "2025-07",
            message:
              "Tive uma experiência incrivel! A mentoria foi essencial para esclarecer minhas dúvidas e me orientar no inicio do meu PDI Parabéns pelo excelente trabalho ",
          },
          {
            people: "Bárbara da Costa Pereira",
            date: "2025-07",
            message:
              "A experiência foi ótima, a Isabella me ajudou a definir o conteúdo de forma estratégica para atingir os conhecimentos que identificamos que precisava me aprofundas tecnicamente",
          },
        ],
      },
      {
        date: "Setembro/Outubro 2025",
        action: "Participação no Piloto de Seguros",
        cardIcon: Images.logoItau,
        description: [
          "Selecionada pela equipe de Seguros + RH para participar do piloto de Seguros, consumindo trilhas de conteúdo e participando das agendas, contribuindo para a evolução do material dedicando 3h diárias aos treinamentos.",
          "🧡 Cultura Itubers (24/09 a 02/10): Consumo das trilhas na plataforma da IOX e participação em encontro com analistas de pessoas. Durante o processo, forneci feedbacks e sugestões para a melhoria do piloto.",
          "📘 Mercado de Seguros + Produtos (02/10 a 15/10): Participação das trilhas sobre Seguros PF e PJ, incluindo Vida, Prestamista, Celular, Residencial, RC e mais, com encontro para tirar dúvidas com analistas de pessoas.",
          "📌 Topologia (Modelos de Comunidade), Produtos Digitais e Mecanismos JIP (15/10 a 21/10): Além do consumo das trilhas, participei de dinâmica presencial para construir o produto 'Visioning Vida' em 4h. Utilizamos engenharia de prompt e inteligência artificial para gerar OKRs, objetivos, entender necessidades dos clientes e ciclo de vida do produto.",
          "📚 Trilhas finais (21/10 a 24/10): Conteúdos sobre Storytelling e Copilot, com cerimônia de encerramento via Microsoft Teams.",
        ],
      },
    ],
  },
  other_contents: {
    footer: "Desenvolvido por Isabella",
    buttons: [
      { title: "Entregas 2025", routeToNavigate: "entregas-2025" },
      {
        title: "Palestras/Apresentações",
        routeToNavigate: "palestras-apresentacoes",
      },
      { title: "Linha do Tempo", routeToNavigate: "timeline" },
      { title: "Além das entregas", routeToNavigate: "alem-das-entregas" },
      { title: "Feedbacks", routeToNavigate: "feedbacks" },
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
  deliveries_highlights: {
    title: "Minhas contribuições ℹ️",
    realData: [
      {
        title: "Jornada Auto Digital 🚓",
        img: Images.usoVeiculo,
        contributions: [
          "Participando da criação da jornada de aquisição e cotação de seguros para automóveis",
        ],
      },
      {
        title: "Jornada Players Bank 🎮",
        img: Images.playersBank,
        contributions: [
          "Participou da criação da PAC para a jornada de Abertura de Contas para Players Bank",
          "Participou do processo de desenvolvimento da jornada de Players Bank, para jovens de 14 a 17 anos abrirem contas correntes no Itaú",
        ],
      },
      {
        title: "Jornada Contas para Filhos 👩‍👦",
        img: Images.consentimento,
        contributions: [
          "Participou do desenvolvimento da jornada de abertura de contas para menores de 18 anos para o segmento Personnalité",
          "X de conversão de clientes",
        ],
      },
    ],
    entregasPorSquad: [
      {
        squad: "Squad Auto Digital 🚗 - Seguros PF",
        entregas: [
          {
            imgSrc: Images.usoVeiculo,
            title: "Criação da tela de 'Uso do Veículo'",
            description: "Colocar aqui os valores de negócios.",
          },
          {
            imgSrc: Images.particularidades,
            title: "Criação da tela de 'Particularidades do Veículo'",
            description: "Colocar aqui os valores de negócios.",
          },
          {
            imgSrc: Images.naoTemosPlanos,
            title: "Criação da tela de 'Não temos planos'",
            description: "Colocar aqui os valores de negócios.",
          },
          {
            imgSrc: Images.redirect,
            title: "Redirect e2e da jornada fácil/completa",
            description: "Colocar aqui os valores de negócios.",
          },
          {
            imgSrc: Images.cypress,
            title: "Configuração dos cenários de teste do TAAC",
            description: "Colocar aqui os valores de negócios.",
          },
          {
            imgSrc: Images.naoSeiPlaca,
            title: "Desenvolvimento da tela de 'Não sei a placa'",
            description: "Colocar aqui os valores de negócios.",
          },
          {
            imgSrc: Images.loading,
            title: "Refatoração da jornada para redução de loading",
            description: "Colocar aqui os valores de negócios.",
          },
          {
            imgSrc: Images.ingles,
            title: "Padronização dos componentes para inglês",
            description: "Colocar aqui os valores de negócios.",
          },
          {
            imgSrc: Images.telefoneEmail,
            title: "Criação da tela de 'Telefone e E-mail'",
            description: "Colocar aqui os valores de negócios.",
          },
          {
            imgSrc: Images.revisao,
            title: "Criação da tela de 'Revisão'",
            description: "Colocar aqui os valores de negócios.",
          },
          {
            imgSrc: Images.dataVencimento,
            title: "Alteração do componente de data de vencimento",
            description: "Colocar aqui os valores de negócios.",
          },
          {
            imgSrc: Images.seguroAtivo,
            title: "Disparo do Lead de 'Seguro Ativo'",
            description: "Colocar aqui os valores de negócios.",
          },
          {
            imgSrc: Images.cep,
            title: "Correção dos redirects da tela de CEP",
            description: "Colocar aqui os valores de negócios.",
          },
          {
            imgSrc: Images.componenteGenerico,
            title:
              "Desenvolvimento do componente genérico de coberturas e assistências",
            description: "Colocar aqui os valores de negócios.",
          },
          {
            imgSrc: Images.listagem,
            title:
              "Desenvolvimento do componente genérico de listagem de assistências",
            description: "Colocar aqui os valores de negócios.",
          },
          {
            imgSrc: Images.hubin,
            title:
              "Criação do Pooling na etapa de revisão para o retorno do Hubin",
            description: "Colocar aqui os valores de negócios.",
          },
        ],
      },
      {
        squad: "Squad Modalidades de Conta 👩‍👦 - Abertura de Contas PF",
        entregas: [
          {
            imgSrc: Images.saibaMais,
            title: "[MFE Home Filhos] Desenvolvimento da tela de 'Saiba mais'",
            description: "Criação da tela na jornada de contas para filhos",
          },
          {
            imgSrc: Images.faq,
            title: "[MFE Home Filhos] Desenvolvimento da tela de FAQ",
            description: "Criação da tela na jornada de contas para filhos",
          },
          {
            imgSrc: Images.error,
            title:
              "[MFE Home Filhos] Desenvolvimento das telas de devolutivas de erro",
            description: "Criação da tela na jornada de contas para filhos",
          },
          {
            imgSrc: Images.home,
            title: "[MFE Home Filhos] Desenvolvimento da tela de Home",
            description: "Criação da tela na jornada de contas para filhos",
          },
          {
            imgSrc: Images.resumo,
            title:
              "[MFE Home Filhos] Desenvolvimento da tela de Resumo da Autorização",
            description: "Criação da tela na jornada de contas para filhos",
          },
          {
            imgSrc: Images.autorizacao,
            title:
              "[MFE Home Filhos] Implementação dos tagueamentos de Resumo da Autorização",
            description:
              "Criação do tagueamento na jornada de contas para filhos",
          },
          {
            imgSrc: Images.pac,
            title:
              "[PAC Armazenada] Registro da PAC armazenada do Players Bank",
            description: "Registro da PAC no BFF de criação de PAC",
          },
          {
            imgSrc: Images.email,
            title:
              "[PAC Armazenada] Criação do e-mail de boas-vindas para Players Bank",
            description:
              "Alteração no BFF de criação de e-mail para o envio do mesmo",
          },
          {
            imgSrc: Images.secrets,
            title:
              "[BFF Consentimento] Criação das Secrets do BFF Consentimento",
            description: "Criação das secrets manager para o BFF",
          },
          {
            imgSrc: Images.consentimentoEnd,
            title:
              "[BFF Consentimento] Criação do endpoint para a criação do consentimento",
            description: "Criação do endpoint no BFF consentimento",
          },
          {
            imgSrc: Images.elb,
            title:
              "[BFF Consentimento] Criação do Load Balancer de Modalidades de Conta",
            description: "Criação do Load Balancer para o BFF",
          },
          {
            imgSrc: Images.motorConsentimento,
            title:
              "[BFF Consentimento] Ajuste no endpoint de 'gravar consentimento'",
            description:
              "Ajuste no endpoint de gravação de consentimento do responsável para o filho",
          },
          {
            imgSrc: Images.consentimento,
            title:
              "[BFF Consentimento] Integração com o Motor de Solicitação de 'consentimento' no endpoint de gravar consentimento",
            description: "Integração com o motor de consentimento",
          },
          {
            imgSrc: Images.mesh,
            title: "[DataMesh] Criação de base do responsável no Datamesh",
            description: "Criação na AWS da base do datamesh",
          },
        ],
      },
    ],
  },
};
