# Joao M. Portfolio App

<p align="center">
  <img src=".github/banner.png" alt="Banner do aplicativo de portfólio de João M." width="100%">
</p>

Aplicativo mobile de portfólio desenvolvido com React Native e Expo. O app apresenta a trajetória profissional, tecnologias, projetos, formas de contato e links para GitHub e LinkedIn.

## Visao geral

O aplicativo possui navegacao por abas e acompanha a identidade visual do portifolio:

- tela inicial com perfil, tecnologias e projeto em destaque;
- tela de projetos com detalhes, fluxo, recursos e tecnologias;
- tela sobre com frentes de desenvolvimento e abordagem;
- tela de contato com formulario e redes sociais;
- splash screen com identidade visual escura.

## Tecnologias

- React Native
- Expo
- Expo Router
- TypeScript
- JavaScript
- React
- React Native Safe Area Context
- React Native Screens

## Funcionalidades

- Navegacao por quatro abas: Inicio, Projetos, Contato e Sobre.
- Perfil profissional com links externos.
- Apresentacao do projeto Bat-Sinal.
- Secoes de projeto com objetivo, contexto, fluxo e aprendizados.
- Formulario de contato integrado ao aplicativo de email.
- Links diretos para GitHub e LinkedIn.
- Layout responsivo e tema escuro.

## Projeto em destaque

### Bat-Sinal

Aplicativo mobile para abertura de chamados, com formulario de contato, localizacao e observacoes.

- React Native
- Expo
- TypeScript

Repositorio:
[github.com/byjoaomjbraga/bat-sinal-app](https://github.com/byjoaomjbraga/bat-sinal-app)

## Estrutura

```text
src/
├── app/
│   └── (tabs)/             # Telas e navegacao por abas
├── components/             # Componentes reutilizaveis
├── constants/              # Perfil e dados dos projetos
├── services/               # Integracoes e links externos
└── theme/                  # Cores e espaamentos

assets/
├── branding/               # Icones e splash screen
└── images/                 # Perfil e projetos

.github/
└── banner.png              # Banner usado nesta documentacao
```

## Executando o projeto

### Requisitos

- Node.js
- npm
- Expo CLI

### Instalacao

```bash
npm install
```

### Desenvolvimento

```bash
npm start
```

Para executar diretamente em uma plataforma:

```bash
npx expo run:android
npx expo run:ios
```

## Verificacao

```bash
npm run typecheck
```

## Contato

- GitHub: [github.com/byjoaomjbraga](https://github.com/byjoaomjbraga)
- LinkedIn: [linkedin.com/in/byjoaomjbraga](https://www.linkedin.com/in/byjoaomjbraga/)
