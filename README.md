# 💈 Barber Shop

Sistema web para gerenciamento de uma barbearia, desenvolvido com **React, Node.js, Express e SQLite**.

O sistema permite que clientes realizem agendamentos de serviços e que o barbeiro consulte e gerencie os horários solicitados.

---

## 📋 Sobre o Projeto

O **Barber Shop** foi desenvolvido para facilitar o processo de agendamento de serviços em uma barbearia.

A aplicação possui dois tipos de acesso:

### 👤 Cliente

O cliente pode:

- Realizar login;
- Consultar os serviços disponíveis;
- Escolher um serviço;
- Selecionar uma data;
- Selecionar um horário;
- Realizar um agendamento;
- Consultar seus agendamentos;
- Acompanhar o status do agendamento.

### 💈 Barbeiro

O barbeiro possui um painel administrativo onde pode:

- Realizar login;
- Visualizar os agendamentos dos clientes;
- Consultar cliente, serviço, data e horário;
- Confirmar agendamentos;
- Cancelar agendamentos;
- Excluir agendamentos;
- Acompanhar os horários da barbearia.

---

# 🚀 Tecnologias Utilizadas

## Frontend

- React
- JavaScript
- HTML5
- CSS3
- React Icons
- Vite

## Backend

- Node.js
- Express
- SQLite
- bcryptjs
- JSON Web Token (JWT)
- CORS

---

# 📁 Estrutura do Projeto

```text
barber-shop/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── database.js
│   ├── server.js
│   ├── package.json
│   └── barbearia.db
│
├── .gitignore
└── README.md
```

---

# ⚙️ Como Executar o Projeto

Antes de começar, tenha instalado:

- Node.js
- npm
- Git

Clone o projeto:

```bash
git clone URL-DO-SEU-REPOSITORIO
```

Entre na pasta:

```bash
cd barber-shop
```

---

# 🖥️ Executando o Frontend

Entre na pasta do frontend:

```bash
cd frontend
```

Instale as dependências:

```bash
npm install
```

Caso o React Icons ainda não esteja instalado:

```bash
npm install react-icons
```

Execute:

```bash
npm run dev
```

O Vite mostrará no terminal o endereço da aplicação, normalmente:

```text
http://localhost:5173
```

---

# 🗄️ Executando o Backend

Abra outro terminal e entre na pasta do backend:

```bash
cd backend
```

Instale as dependências:

```bash
npm install
```

Caso esteja configurando o backend pela primeira vez:

```bash
npm install express cors sqlite3 bcryptjs jsonwebtoken
```

Para utilizar o Nodemon durante o desenvolvimento:

```bash
npm install --save-dev nodemon
```

Execute:

```bash
npm run dev
```

Ou:

```bash
npm start
```

Por padrão, a API poderá ser executada em:

```text
http://localhost:3000
```

---

# 🔐 Sistema de Login

O sistema possui dois tipos de usuários:

```text
CLIENTE
   │
   ├── Login
   ├── Serviços
   ├── Agendamento
   └── Meus Agendamentos


BARBEIRO
   │
   ├── Login
   ├── Painel Administrativo
   ├── Consultar Agendamentos
   ├── Confirmar
   └── Cancelar
```

As senhas dos usuários podem ser protegidas utilizando **bcryptjs**.

A autenticação da API pode ser realizada utilizando **JWT (JSON Web Token)**.

---

# 📅 Sistema de Agendamento

Cada agendamento possui informações

