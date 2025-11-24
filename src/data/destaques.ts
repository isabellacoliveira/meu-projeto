import { DeviveryData } from "../pages/destaques/interface/card-info-data.interface";
import { Images } from "../shared/assets/images";

export const destaquesData: DeviveryData = {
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
      img: Images.usoVeiculo,
      contributions: [
        "Participou da criação da PAC para a jornada de Abertura de Contas para Players Bank",
        "Participou do processo de desenvolvimento da jornada de Players Bank, para jovens de 14 a 17 anos abrirem contas correntes no Itaú",
      ],
    },
    {
      title: "Jornada Contas para Filhos 👩‍👦",
      img: Images.usoVeiculo,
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
          title: "[PAC Armazenada] Registro da PAC armazenada do Players Bank",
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
          title: "[BFF Consentimento] Criação das Secrets do BFF Consentimento",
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
};
