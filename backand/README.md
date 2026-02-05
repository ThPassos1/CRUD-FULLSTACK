# Projeto CRUD Usuários - Avaliação Full Stack

Olá! Este é o meu projeto para a avaliação prática de Desenvolvedor Full Stack. Desenvolvi um sistema completo de gerenciamento de usuários com um backend em NestJS e frontend em React.

## O que eu implementei:

- **Backend (NestJS):** Criei uma API RESTful com todos os endpoints de CRUD (Criar, Listar, Atualizar e Deletar).
- **Banco de Dados:** Usei MySQL para salvar todas as informações dos usuários.
- **Validações Obrigatórias**
  - O Nome aceita apenas letras.
  - O E-mail é validado para garantir um formato real.
  - A Matrícula aceita apenas números.
  - A Senha tem exatamente 6 caracteres alfanuméricos.
- **Documentação:** Configurei o Swagger UI para facilitar os testes da API.

## Como rodar o projeto:

### Backend
1. Entre na pasta `backand`.
2. Rode o comando `npm install` para instalar as dependências.
3. Inicie o servidor com `npm run start:dev`.
4. Você pode acessar o Swagger em: `http://localhost:3000/api`.

### Frontend
1. Entre na pasta `frontend`.
2. Rode o comando `npm install`.
3. Inicie a aplicação com `npm run dev`.

---
**Tentei deixar o código o mais limpo e organizado possível, e espero que esteja do agrado. Obrigado pela oportunidade!**