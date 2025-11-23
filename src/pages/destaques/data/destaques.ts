import seguro from "../../../assets/seguro.png";
import acess from "../../../assets/ssi.jpg";
import person from "../../../assets/person.png";
import crip from "../../../assets/entregas/crip.jpg";
import family from "../../../assets/family.jpg";
import { DeviveryData } from "../../../interfaces/card-info-data";

export const destaquesData: DeviveryData = {
  title: "Minhas contribuições ℹ️", 
  realData: [
    {
      title: "Jornada Players Bank 🎮",
      img: person,
      contributions: [
        "Participou da criação da PAC para a jornada de Abertura de Contas para Players Bank",
        "Participou do processo de desenvolvimento da jornada de Players Bank, para jovens de 14 a 17 anos abrirem contas correntes no Itaú",
      ],
    },
    {
      title: "Jornada Contas para Filhos 👩‍👦",
      img: person,
      contributions: [
        "Participou do desenvolvimento da jornada de abertura de contas para menores de 18 anos para o segmento Personnalité",
        "X de conversão de clientes",
      ],
    },
    {
      title: "Jornada Auto Digital 🚓",
      img: person,
      contributions: [
        "Participando da criação da jornada de aquisição e cotação de seguros para automóveis",
      ],
    },
  ],
  entregasPorSquad: [
    {
      squad: "Squad Auto Digital 🚗 - Seguros PF",
      entregas: [
        {
          imgSrc: seguro,
          title: "Criação da tela de 'Uso do Veículo'",
          description: "Colocar aqui os valores de negócios.",
        },
        {
          imgSrc: acess,
          title: "Criação da tela de 'Particularidades do Veículo'",
          description: "Colocar aqui os valores de negócios.",
        },
        {
          imgSrc: person,
          title: "Criação da tela de 'Não temos planos'",
          description: "Colocar aqui os valores de negócios.",
        },
        {
          imgSrc: crip,
          title: "Redirect e2e da jornada fácil/completa",
          description: "Colocar aqui os valores de negócios.",
        },
        {
          imgSrc: family,
          title: "Configuração dos cenários de teste do TAAC",
          description: "Colocar aqui os valores de negócios.",
        },
        {
          imgSrc: family,
          title: "Desenvolvimento da tela de 'Não sei a placa'",
          description: "Colocar aqui os valores de negócios.",
        },
        {
          imgSrc: family,
          title: "Refatoração da jornada para redução de loading",
          description: "Colocar aqui os valores de negócios.",
        },
        {
          imgSrc: family,
          title: "Padronização dos componentes para inglês",
          description: "Colocar aqui os valores de negócios.",
        },
        {
          imgSrc: family,
          title: "Criação da tela de 'Telefone e E-mail'",
          description: "Colocar aqui os valores de negócios.",
        },
        {
          imgSrc: family,
          title: "Criação da tela de 'Revisão'",
          description: "Colocar aqui os valores de negócios.",
        },
        {
          imgSrc: family,
          title: "Alteração do componente de data de vencimento",
          description: "Colocar aqui os valores de negócios.",
        },
        {
          imgSrc: family,
          title: "Disparo do Lead de 'Seguro Ativo'",
          description: "Colocar aqui os valores de negócios.",
        },
        {
          imgSrc: family,
          title: "Correção dos redirects da tela de CEP",
          description: "Colocar aqui os valores de negócios.",
        },
        {
          imgSrc: family,
          title:
            "Desenvolvimento do componente genérico de coberturas e assistências",
          description: "Colocar aqui os valores de negócios.",
        },
        {
          imgSrc: family,
          title:
            "Desenvolvimento do componente genérico de listagem de assistências",
          description: "Colocar aqui os valores de negócios.",
        },
        {
          imgSrc: family,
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
          imgSrc: seguro,
          title: "[MFE Home Filhos] Desenvolvimento da tela de 'Saiba mais'",
          description: "Criação da tela na jornada de contas para filhos",
        },
        {
          imgSrc: acess,
          title: "[MFE Home Filhos] Desenvolvimento da tela de FAQ",
          description: "Criação da tela na jornada de contas para filhos",
        },
        {
          imgSrc: person,
          title:
            "[MFE Home Filhos] Desenvolvimento das telas de devolutivas de erro",
          description: "Criação da tela na jornada de contas para filhos",
        },
        {
          imgSrc: crip,
          title: "[MFE Home Filhos] Desenvolvimento da tela de Home",
          description: "Criação da tela na jornada de contas para filhos",
        },
        {
          imgSrc: crip,
          title:
            "[MFE Home Filhos] Desenvolvimento da tela de Resumo da Autorização",
          description: "Criação da tela na jornada de contas para filhos",
        },
        {
          imgSrc: crip,
          title:
            "[MFE Home Filhos] Implementação dos tagueamentos de Resumo da Autorização",
          description:
            "Criação do tagueamento na jornada de contas para filhos",
        },
        {
          imgSrc: crip,
          title: "[PAC Armazenada] Registro da PAC armazenada do Players Bank",
          description: "Registro da PAC no BFF de criação de PAC",
        },
        {
          imgSrc: crip,
          title:
            "[PAC Armazenada] Criação do e-mail de boas-vindas para Players Bank",
          description:
            "Alteração no BFF de criação de e-mail para o envio do mesmo",
        },
        {
          imgSrc: crip,
          title: "[BFF Consentimento] Criação das Secrets do BFF Consentimento",
          description: "Criação das secrets manager para o BFF",
        },
        {
          imgSrc: crip,
          title:
            "[BFF Consentimento] Criação do endpoint para a criação do consentimento",
          description: "Criação do endpoint no BFF consentimento",
        },
        {
          imgSrc: crip,
          title:
            "[BFF Consentimento] Criação do Load Balancer de Modalidades de Conta",
          description: "Criação do Load Balancer para o BFF",
        },
        {
          imgSrc: crip,
          title:
            "[BFF Consentimento] Ajuste no endpoint de 'gravar consentimento'",
          description:
            "Ajuste no endpoint de gravação de consentimento do responsável para o filho",
        },
        {
          imgSrc: crip,
          title:
            "[BFF Consentimento] Integração com o Motor de Solicitação de 'consentimento' no endpoint de gravar consentimento",
          description: "Integração com o motor de consentimento",
        },
        {
          imgSrc: crip,
          title: "[DataMesh] Criação de base do responsável no Datamesh",
          description: "Criação na AWS da base do datamesh",
        },
      ],
    },
  ],
};
