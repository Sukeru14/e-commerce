# Labor: loja de jogos digitais (AdonisJS + TypeScript)

![testes](https://github.com/Sukeru14/e-commerce/actions/workflows/tests.yml/badge.svg)

Loja virtual de jogos em que o cliente compra e recebe um código de ativação para cada unidade, guardado na sua biblioteca. Tem cadastro e login, carrinho, checkout, histórico de pedidos e um painel de administração com cadastro de jogos, upload de imagens e relatório de vendas. Projeto de disciplina da faculdade (2025).

*Digital game store built with AdonisJS 6 and TypeScript: authentication, cart, transactional checkout that issues one activation code per unit, order history, game library and an admin panel with image upload and sales report. Functional tests with Japa run on GitHub Actions.*

<!-- Adicione aqui 2 ou 3 prints: vitrine, carrinho e biblioteca com os códigos -->

## Funcionalidades

- **Cliente:** cadastro e login com sessão, edição de perfil, vitrine e página de cada jogo, carrinho, checkout, histórico de pedidos paginado e biblioteca com os códigos de ativação (`LAB-XXXX-XXXX`).
- **Administrador:** cadastro, edição e remoção de jogos com upload de imagem, lista de todos os pedidos e contagem de vendas por jogo.
- **Checkout em transação:** pedido, itens, códigos e atualização das vendas são gravados juntos ou nada é gravado.
- **Validação** com VineJS em todos os formulários (preço não negativo, quantidade de 1 a 10, e-mail único, senha com confirmação).
- **Segurança:** CSRF via Shield, senhas com hash, rotas de admin protegidas por middleware.

## Stack

AdonisJS 6 · TypeScript · Lucid ORM · SQLite (better-sqlite3) · Edge (templates) · Tailwind CSS · Vite · VineJS · Japa

```
app/controllers/   produtos, carrinho/checkout, usuários, admin, imagens
app/models/        User, Product, Image, CartItem, Order, OrderItem, ActivationCode
app/validators/    regras de validação (VineJS)
app/middleware/    auth, guest, admin
database/          migrations e seeders
resources/views/   páginas em Edge
tests/functional/  testes de cadastro, carrinho e checkout
```

## Como rodar

Requer Node.js 20 ou mais novo.

```bash
npm install
cp .env.example .env
node ace generate:key
npm run reset-db     # cria o banco SQLite e popula com jogos de exemplo e um admin
npm run dev          # http://localhost:3333
```

O seed cria o administrador `admin@labor.com` / `admin123`. **Use só em desenvolvimento.**

## Testes

```bash
npm test
```

Os testes funcionais usam um banco SQLite separado (`tmp/db.test.sqlite3`) e cobrem cadastro, carrinho (incluindo quantidades inválidas), checkout com geração de códigos e imagem inexistente. Rodam no GitHub Actions a cada push.
