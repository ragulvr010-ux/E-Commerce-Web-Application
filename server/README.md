# Server

Env: copy `.env.example` to `.env` and set `MONGO_URI` and `JWT_SECRET`.

Install & run:

```bash
cd server
npm install
npm run seed
npm run dev
```

To run MongoDB locally via Docker Compose (optional):

```bash
cd ".." # project root
docker compose up -d
```

Verify server health:

```bash
curl http://localhost:5000/api/health
# expect {"status":"ok","dbState":1} when DB connected
```
