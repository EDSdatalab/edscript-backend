# 🚀 Backend - Plataforma de Apostas Desportivas (MVP)

Este é o servidor Back-end responsável por alimentar a interface da plataforma de apostas desportivas. Ele atua como um "middleware" inteligente, consumindo dados em tempo real da **BetsAPI (B365API)**, filtrando os jogos mais relevantes (América do Sul, Europa e Ásia) e enviando os dados limpos e formatados para o Front-end.

## 🛠 Tecnologias Utilizadas

* **[Node.js](https://nodejs.org/)**: Ambiente de execução.
* **[Fastify](https://www.fastify.io/)**: Framework web extremamente rápido e de baixo custo (alternativa moderna ao Express).
* **[TypeScript](https://www.typescriptlang.org/)**: Tipagem estática para maior segurança e previsibilidade do código.
* **[Axios](https://axios-http.com/)**: Cliente HTTP para fazer as chamadas à BetsAPI.
* **[CORS](https://github.com/fastify/fastify-cors)**: Configurado para aceitar pedidos do Front-end em segurança (`localhost:3000`).

## 📁 Arquitetura do Projeto

O projeto segue princípios de Clean Code e separação de responsabilidades:

```text
src/
 ├── server.ts                 # Ponto de entrada (arranque do servidor Fastify e CORS)
 ├── routes/
 │    └── jogos.routes.ts      # Definição dos endpoints da nossa API (Rotas)
 └── services/
      └── betapi.service.ts    # Lógica de negócio, filtros e integração com a BetsAPI
⚙️ Pré-requisitos e Configuração
Antes de iniciar, certifique-se de que tem o Node.js instalado na sua máquina.

Clone ou descarregue este repositório.

Na raiz do projeto, instale as dependências:

Bash
npm install
Crie um ficheiro chamado .env na raiz do projeto e adicione o seu token da BetsAPI:

Snippet de código
API_TOKEN=coloque_o_seu_token_da_betsapi_aqui
🚀 Como Iniciar o Servidor
Para rodar o projeto em modo de desenvolvimento (com hot-reload):

Bash
npm run dev
Nota: O servidor estará acessível em http://localhost:3001. Certifique-se de que a porta 3001 está livre.

📡 Endpoints da API
1. Lista de Jogos ao Vivo / Próximos
Rota: GET /api/eventos-ao-vivo

Descrição: Busca a lista dos próximos jogos de futebol reais.

Lógica Interna: * Descarta jogos de E-Sports (Cyber, GT Leagues, etc).

Filtra apenas jogos de ligas ou equipas da Europa, América do Sul e Ásia.

Formata a data/hora e as odds para o mercado de Vencedor da Partida (1X2) com 2 casas decimais.

2. Ligas Populares (Sidebar)
Rota: GET /api/ligas-populares

Descrição: Retorna a lista curada das principais competições para o menu lateral do Front-end.

Lógica Interna: Devolve um array com os IDs reais da BetsAPI (ex: 1324 para o Brasileirão) e os códigos das bandeiras para o serviço FlagCDN.

🛡️ Tratamento de Erros e Fallbacks
Odds Indisponíveis: Se a API original ainda não tiver aberto cotações para um jogo, o servidor deteta isso automaticamente e utiliza uma odd concorrente, ou devolve o caracter - evitando que o Front-end quebre.

Ausência de Jogos: Se não houver jogos nos nossos radares geográficos, o servidor responde com um array vazio e uma mensagem controlada, permitindo ao Front-end mostrar um ecrã amigável de "Sem partidas à vista".
