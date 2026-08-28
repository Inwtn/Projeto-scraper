# Hacker News Job Scraper 🕷️

Um projeto Full Stack construído do zero para extrair, armazenar, prover e exibir vagas de emprego do fórum Hacker News. A aplicação demonstra a integração completa entre um robô de coleta de dados (Crawler), um banco de dados em container, uma API REST e uma interface moderna.

## 🚀 Tecnologias Utilizadas

* **Crawler:** Node.js, Puppeteer (Headless Browser) e Node-Postgres (`pg`).
* **Banco de Dados:** PostgreSQL rodando via Docker.
* **API REST:** Node.js, Express e CORS.
* **Front-end:** React, Vite, Axios e Tailwind CSS (v4).

## 📁 Arquitetura e Estrutura do Projeto

O ecossistema é dividido em serviços independentes:

* `/db`: Scripts SQL para inicialização automática do banco de dados no Docker.
* `/crawler`: Robô que acessa o site, faz o scraping do HTML e insere as vagas no banco, evitando duplicidades.
* `/api`: Servidor back-end que se conecta ao banco e expõe os dados através da rota `GET /vagas`.
* `/frontend`: Aplicação SPA (Single Page Application) que consome a API e renderiza os dados em um grid de cards responsivo.

## ⚙️ Como Executar na Sua Máquina

### Pré-requisitos
* Node.js instalado.
* Docker instalado e rodando.

### 1. Subir o Banco de Dados
Na raiz do projeto, inicie o container do PostgreSQL. O script `init.sql` será executado automaticamente na primeira vez, criando a tabela `vagas`.
```bash
docker-compose up -d
2. Rodar o Crawler (Coleta de Dados)
Entre na pasta do crawler, instale as dependências e execute o robô para popular o banco de dados.

Bash
cd crawler
npm install
node index.js
3. Iniciar a API
Em um novo terminal, entre na pasta da API, instale as dependências e inicie o servidor.

Bash
cd api
npm install
node server.js
A API estará rodando em http://localhost:3000.

4. Iniciar o Front-end
Em outro terminal, acesse a pasta do front-end, instale as dependências e rode o Vite.

Bash
cd frontend
npm install
npm run dev
Acesse o link gerado no terminal (ex: http://localhost:5173) para visualizar a interface.

👨‍💻 Autor
Isaac Almeida dos Reis

Desenvolvedor Full Stack
