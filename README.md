# E-Commerce Web Application

Full-stack e-commerce boilerplate (React, Node/Express, MongoDB, JWT, Tailwind).

Folders:
- server: Express API and MongoDB models
- client: React + Tailwind frontend

Quick start:

1. Server

```bash
cd "server"
cp .env.example .env
# edit .env to set MONGO_URI and JWT_SECRET
npm install
npm run seed
npm run dev
```

2. Client

```bash
cd client
npm install
npm start
```

APIs are mounted under `/api` by default. See `server/src` and `client/src` for code.
