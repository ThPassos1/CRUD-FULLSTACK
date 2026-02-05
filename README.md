## Projeto CRUD Usuários - Avaliação Full Stack

Olá! Este é o meu projeto para a avaliação prática de Desenvolvedor Full Stack. Fiz um sistema completo de gerenciamento de usuários com backend em NestJS e frontend em React.

## O que eu fiz aqui:

- **Backend (NestJS):** API REST com CRUD completo (Criar, Listar, Atualizar e Deletar).
- **Frontend (React + Vite):** Tela com lista de usuários, cadastro, edição e exclusão.
- **Banco de Dados (MySQL):** Tudo fica salvo no MySQL (no meu ambiente usei XAMPP).
- **Validações:**
	- Nome só aceita letras.
	- E-mail precisa ser válido.
	- Matrícula só aceita números.
	- Senha tem exatamente 6 caracteres alfanuméricos.
- **Documentação da API:** Swagger disponível para testar os endpoints.

## Como rodar o projeto:

### Backend
1. Entre na pasta `backand`.
2. Rode `npm install`.
3. Inicie com `npm run start:dev`.
4. Swagger: `http://localhost:3000/api`.

### Frontend
1. Entre na pasta `frontend`.
2. Rode `npm install`.
3. Inicie com `npm run dev`.

## Banco de Dados

Eu utilizei MySQL como banco de dados relacional. No meu ambiente local, usei MySQL via XAMPP.

Se precisar ajustar, as configurações ficam no arquivo `app.module.ts` do backend.

---
**Tentei deixar o código o mais limpo e organizado possível. Obrigado pela oportunidade!**
