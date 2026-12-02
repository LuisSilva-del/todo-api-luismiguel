# API de Tarefas

**Aluno(a):** Luis Miguel Pereira da Silva

API de gestão de tarefas feita com Node.js, Express e MySQL, no padrão MVC.

## Como rodar

1. `npm install`
2. Copie o arquivo `.env.example` para `.env` e coloque a senha do seu MySQL.
3. No MySQL Workbench, abra e rode o arquivo `src/database/todo.sql` (raio ⚡).
4. `npm run dev` → o terminal mostra `Conectado ao MySQL!`.
5. Para conferir a API, em outro terminal: `npm run conferir`.

## Endpoints

| **Método** | **Rota** | **O que faz** | **Status de sucesso** |
| ---------- | -------- | ------------- | --------------------- |
| GET | `/tarefas` | Lista todas as tarefas | 200 |
| GET | `/tarefas/:id` | Busca uma tarefa pelo ID | 200 |
| POST | `/tarefas` | Cadastra uma tarefa | 201 |
| PUT | `/tarefas/:id` | Substitui os dados de uma tarefa | 200 |
| PATCH | `/tarefas/:id` | Altera somente os campos enviados | 200 |
| DELETE | `/tarefas/:id` | Apaga uma tarefa | 204 |
| GET | `/categorias` | Lista todas as categorias | 200 |
| GET | `/categorias/:id` | Busca uma categoria pelo ID | 200 |
| POST | `/categorias` | Cadastra uma categoria | 201 |
| DELETE | `/categorias/:id` | Apaga uma categoria | 204 |
| PUT | `/categorias/:id` | Altera o nome de uma categoria (bônus B2) | 200 |
| PATCH | `/categorias/:id` | Altera o nome de uma categoria (bônus B2) | 200 |
| GET | `/tarefas?status=fazendo` | Filtra tarefas pelo status (bônus B1) | 200 |
| GET | `/tarefas?prioridade=alta` | Filtra tarefas pela prioridade (bônus B1) | 200 |

## Diagrama de classes

[Diagrama de classes](docs/diagrama-classes.png) ([image](docs/diagrama-classes.png))

---

# Acompanhamento do projeto

**Quadro usado:** GitHub Projects

## Sprint 1 — Tarefas

**Quadro no início:**

[Quadro no início do Sprint 1](docs/sprint1-inicio.png) ([image](docs/sprint1-inicio.png))

**Quadro no fim:**

[Quadro no fim do Sprint 1](docs/sprint1-fim.png) ([image](docs/sprint1-fim.png))

**Placar do `npm run conferir`:** Sprint 1: **14 de 14** · Bônus: **2 de 5**

[Placar registrado ao final do Sprint 1](docs/placar-api.png) ([image](docs/placar-api.png))

## Sprint 2 — Categorias e relacionamento

**Quadro no início:**

*(Adicionar a foto do quadro no início do Sprint 2 em `docs/sprint2-inicio.png`.)*

**Quadro no fim:**

*(Adicionar a foto do quadro no fim do Sprint 2 em `docs/sprint2-fim.png`.)*

**Placar do `npm run conferir`:** Sprint 1: **14 de 14** · Sprint 2: *(preencher após executar os testes)* de 8 · Bônus: *(preencher após executar os testes)* de 5

## Reflexão final

- **O que aprendi:** Aprendi a desenvolver uma API usando Node.js, Express e MySQL, organizar o projeto no padrão MVC e trabalhar com os métodos HTTP. Também aprendi a criar relacionamentos entre tabelas usando chave estrangeira e JOIN.
- **O que foi mais difícil:** A parte mais difícil foi relacionar as tarefas às categorias e garantir que as consultas retornassem o nome correto da categoria, além de tratar os erros quando uma categoria não existe ou possui tarefas vinculadas.
- **O que eu faria diferente:** Eu organizaria melhor os testes desde o início, conferindo cada história assim que terminasse e mantendo o quadro do projeto atualizado durante o desenvolvimento.
