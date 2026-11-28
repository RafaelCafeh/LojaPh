# Programação para Web 2 — Atividades

Repositório com as atividades desenvolvidas na disciplina de **Programação para Web 2**, abrangendo desenvolvimento backend com Laravel, Node.js/Express e NestJS, persistência com PostgreSQL e autenticação com JWT.

## Sumário

1. [Backend de Categorias — Laravel MVC e Node.js/Express](#1-backend-de-categorias--laravel-mvc-e-nodejsexpress)
2. [CRUD de Projetos — NestJS](#2-crud-de-projetos--nestjs)
3. [Integração com PostgreSQL utilizando TypeORM](#3-integração-com-postgresql-utilizando-typeorm)
4. [Autenticação e Segurança de APIs — JWT e NestJS](#4-autenticação-e-segurança-de-apis--jwt-e-nestjs)

---

## 1. Backend de Categorias — Laravel MVC e Node.js/Express

Funcionalidades de gerenciamento e consulta de categorias em aplicações web, implementadas com Laravel e com Node.js + Express.

### Implementações

- Criação de rotas para listagem e visualização de categorias.
- Desenvolvimento do `CategoriaController` no Laravel.
- Criação das views `index` e `show` utilizando Blade.
- Implementação dos endpoints `GET /api/categorias` e `GET /api/categorias/:id`.
- Associação entre categorias e produtos.
- Tratamento de erros para categorias inexistentes (HTTP 404).
- Integração com interfaces frontend.

### Tecnologias

PHP · Laravel · Node.js · Express · JavaScript · React · Docker

---

## 2. CRUD de Projetos — NestJS

Novo recurso CRUD de **Projetos** em uma aplicação backend com NestJS, seguindo a mesma arquitetura utilizada anteriormente no gerenciamento de tarefas.

### Implementações

- Criação de módulo, controller e service.
- Desenvolvimento da entidade `Projeto`.
- Implementação das operações CRUD.
- Criação de DTOs para recebimento e validação dos dados.
- Validação de campos com `class-validator`.
- Utilização do `ValidationPipe`.
- Tratamento de exceções com `NotFoundException`.
- Testes dos endpoints com Postman.

### Tecnologias

Node.js · TypeScript · NestJS · class-validator · class-transformer · Postman

---

## 3. Integração com PostgreSQL utilizando TypeORM

Integração do backend NestJS a um banco PostgreSQL, substituindo o armazenamento em memória por persistência real de dados com TypeORM.

### Implementações

- Configuração do PostgreSQL com Docker Compose.
- Integração do TypeORM com o NestJS.
- Mapeamento de entidades para tabelas utilizando decorators.
- Configuração da conexão com o banco de dados.
- Criação e execução de migrations.
- Implementação de Seeder para inserção de dados iniciais.
- Utilização do Repository do TypeORM.
- Operações assíncronas de consulta, criação, atualização e exclusão.
- Persistência dos dados mesmo após reiniciar o servidor.

### Tecnologias

Node.js · TypeScript · NestJS · PostgreSQL · TypeORM · Docker · Docker Compose

---

## 4. Autenticação e Segurança de APIs — JWT e NestJS

Sistema de autenticação e autorização em uma API REST com NestJS, usando **JSON Web Token (JWT)** e **cookies httpOnly** para proteger o acesso aos recursos.

### Implementações

- Entidade `User` para armazenamento dos usuários no PostgreSQL.
- `UsersModule` e `UsersService`.
- Cadastro e login de usuários.
- Criptografia (hash) de senhas com `bcryptjs`.
- Geração e validação de tokens JWT.
- Armazenamento do token em cookies `httpOnly`.
- Configuração de cookies com `sameSite`, `secure` e `maxAge`.
- Estratégia `JwtStrategy` com Passport.
- `JwtAuthGuard` para proteger rotas.
- Uso do identificador `sub` do JWT para identificar o usuário no servidor.
- Logout com remoção do cookie de autenticação.
- Proteção das rotas de tarefas, com acesso somente a usuários autenticados.
- Validação de credenciais e tratamento de erros de autenticação.
- Testes de cadastro, login, logout e rotas protegidas com Postman.
- Integração do sistema de autenticação com o frontend.

### Endpoints

| Método | Rota                 | Funcionalidade                    |
| ------ | -------------------- | --------------------------------- |
| POST   | `/api/auth/register` | Cadastro de usuários              |
| POST   | `/api/auth/login`    | Autenticação e geração do JWT     |
| POST   | `/api/auth/logout`   | Encerramento da sessão            |
| GET    | `/api/auth/me`       | Consulta do usuário autenticado   |
| GET    | `/api/tarefas`       | Listagem protegida de tarefas     |

### Tecnologias

Node.js · TypeScript · NestJS · PostgreSQL · TypeORM · JWT · Passport · bcryptjs · cookie-parser · Docker · Postman

---

## Como executar (exemplo)

> Ajuste os comandos conforme a estrutura de cada projeto.

```bash
# Instalar dependências
npm install

# Subir o PostgreSQL (atividades 3 e 4)
docker compose up -d

# Rodar migrations e seeders (atividade 3 em diante)
npm run migration:run

# Iniciar a aplicação em modo de desenvolvimento
npm run start:dev
```

Para o projeto Laravel:

```bash
composer install
php artisan serve
```

## Testes

Os endpoints foram testados manualmente com o **Postman**.
