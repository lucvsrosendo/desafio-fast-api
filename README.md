# node-formula-1

![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933?logo=node.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?logo=typescript&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-black)

API RESTful temática de Fórmula 1 desenvolvida com **Node.js**, **TypeScript**, **Fastify** e **Zod**. A proposta do projeto é evoluir o boilerplate inicial da DIO para uma entrega mais madura, com arquitetura em camadas, validação robusta, testes automatizados e preparação para conteinerização.

## Objetivo

Entregar uma API enxuta, performática e bem estruturada para gerenciamento de pilotos de Fórmula 1, servindo como base para evolução futura com módulos de equipes, corridas, autenticação e persistência em banco de dados.

## Stack

- Node.js 20+
- TypeScript com tipagem estrita
- Fastify
- Zod
- Vitest
- tsup
- Docker

## Estrutura do projeto

```text
node-formula-1/
├── src/
│   ├── app.ts
│   ├── server.ts
│   ├── modules/
│   │   └── drivers/
│   │       ├── controllers/
│   │       ├── data/
│   │       ├── entities/
│   │       ├── repositories/
│   │       ├── routes/
│   │       ├── schemas/
│   │       └── services/
│   └── shared/
│       ├── errors/
│       └── http/
├── tests/
│   └── modules/
├── Dockerfile
├── package.json
├── tsconfig.json
└── vitest.config.ts
```

## Setup local

### 1. Criando o projeto

```bash
npm init -y
npm pkg set type=module
npm pkg set scripts.dev="tsx watch src/server.ts"
npm pkg set scripts.build="tsup src/server.ts --format esm --dts --clean"
npm pkg set scripts.start="node dist/server.js"
npm pkg set scripts.test="vitest run"
npm pkg set scripts.test:watch="vitest"
```

### 2. Instalando dependências de produção

```bash
npm install fastify zod fastify-type-provider-zod
```

### 3. Instalando dependências de desenvolvimento

```bash
npm install -D typescript tsx tsup vitest @types/node
```

### 4. Rodando a aplicação

```bash
npm install
npm run dev
```

A API ficará disponível em `http://localhost:3333`.

## Executando com Docker

### Build da imagem

```bash
docker build -t node-formula-1 .
```

### Subindo o container

```bash
docker run -p 3333:3333 node-formula-1
```

## Endpoints

Base URL local: `http://localhost:3333/api`

### `GET /drivers`

Lista todos os pilotos cadastrados.

#### Exemplo de resposta

```json
[
  {
    "id": "1",
    "fullName": "Max Verstappen",
    "code": "VER",
    "nationality": "Netherlands",
    "team": "Red Bull Racing",
    "championships": 4
  }
]
```

### `GET /drivers/:id`

Retorna os detalhes de um piloto específico.

#### Exemplo

```bash
curl http://localhost:3333/api/drivers/1
```

### `POST /drivers`

Cria um novo piloto com validação via Zod.

#### Body esperado

```json
{
  "fullName": "Ayrton Senna",
  "code": "SEN",
  "nationality": "Brazil",
  "team": "McLaren",
  "championships": 3
}
```

#### Exemplo

```bash
curl -X POST http://localhost:3333/api/drivers \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "Ayrton Senna",
    "code": "SEN",
    "nationality": "Brazil",
    "team": "McLaren",
    "championships": 3
  }'
```

## Regras e decisões técnicas

- Arquitetura em camadas no padrão MSC, separando `repository`, `service`, `controller` e `routes`.
- Mock de dados em memória com seed isolada, facilitando a troca futura por banco relacional ou NoSQL.
- Tratamento centralizado de erros com respostas padronizadas.
- Validação de entrada com Zod integrada às rotas do Fastify.
- Tipagem estrita para reduzir ambiguidades e falhas em tempo de execução.

## Testes

O projeto inclui testes unitários com Vitest para a camada de serviço.

```bash
npm run test
```

## Links úteis

- Fastify: https://fastify.dev/
- Zod: https://zod.dev/
- Vitest: https://vitest.dev/
- TypeScript: https://www.typescriptlang.org/
- Docker: https://docs.docker.com/

## Melhorias implementadas

Além do boilerplate original, esta versão adiciona:

- arquitetura escalável por módulos;
- validação de contrato com Zod;
- testes automatizados de service;
- tratamento centralizado de erros;
- Dockerfile para execução padronizada;
- endpoint de health check para observabilidade básica.

## Próximos passos

Como evolução natural do projeto, os próximos incrementos são:

- adicionar módulos de `teams` e `races`;
- integrar banco de dados com Prisma ou Drizzle;
- incluir documentação OpenAPI/Swagger;
- criar autenticação e autorização para rotas sensíveis;
- adicionar testes de integração para os endpoints.

## Licença

Este projeto está sob a licença MIT.
