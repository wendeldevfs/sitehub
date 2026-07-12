# Wendel Portfolio

Portfólio profissional com painel administrativo, construído como monorepo pnpm:

- **`artifacts/portfolio`** — frontend (React 19 + Vite + Tailwind CSS v4 + Framer Motion)
- **`artifacts/api-server`** — API (Express 5 + Drizzle ORM + PostgreSQL, JWT auth)
- **`lib/db`** — schema do banco (Drizzle) + script de seed
- **`lib/api-zod`** — validação (Zod) compartilhada pelas rotas da API
- **`lib/api-client-react`** — cliente HTTP + hooks React Query gerados a partir do OpenAPI
- **`lib/api-spec`** — `openapi.yaml`, fonte da verdade do contrato da API (usado pelo `orval` para regenerar `lib/api-client-react`)

## Pré-requisitos

- Node.js 22+ (o projeto foi feito para Node 24)
- [pnpm](https://pnpm.io) 9+ (`corepack enable` já resolve isso na maioria dos sistemas)
- PostgreSQL 14+ (local, Docker, ou um serviço como Neon/Supabase)

## 1. Instalar dependências

```bash
corepack enable          # garante que o pnpm correto seja usado
pnpm install
```

## 2. Banco de dados

Se não tiver um Postgres à mão, suba um local com Docker:

```bash
docker compose up -d
```

Isso cria um banco em `postgres://postgres:postgres@localhost:5432/wendel_portfolio`,
que já é o valor padrão em `lib/db/.env` e `artifacts/api-server/.env`.

Se for usar outro banco (Neon, Supabase, RDS, etc.), edite `DATABASE_URL` em:
- `lib/db/.env`
- `artifacts/api-server/.env`

Depois, aplique o schema:

```bash
pnpm run db:push
```

E crie o usuário admin inicial (necessário — não existe tela de cadastro):

```bash
pnpm run db:seed
```

Isso cria o usuário `admin` / senha `admin123` (pode customizar via
`SEED_ADMIN_USERNAME` / `SEED_ADMIN_PASSWORD` no ambiente antes de rodar o seed).
**Troque essa senha antes de qualquer uso real.**

## 3. Rodar em desenvolvimento

Em dois terminais (ou use o atalho combinado abaixo):

```bash
pnpm run dev:api     # API em http://localhost:8080
pnpm run dev:web     # Frontend em http://localhost:5173
```

Ou os dois de uma vez:

```bash
pnpm run dev
```

O Vite já está configurado para fazer proxy de `/api/*` para a API
(`http://localhost:8080` por padrão, configurável via `API_PROXY_TARGET`
em `artifacts/portfolio/.env`), então basta abrir:

- **Site público**: http://localhost:5173
- **Painel admin**: http://localhost:5173/admin/login (usuário `admin`, senha `admin123`)

## 4. Build de produção

```bash
pnpm run build
```

- `artifacts/portfolio` gera os estáticos em `artifacts/portfolio/dist/public`
- `artifacts/api-server` gera um bundle único em `artifacts/api-server/dist/index.mjs`

Para rodar a API em produção:

```bash
cd artifacts/api-server
NODE_ENV=production PORT=8080 DATABASE_URL=... JWT_SECRET=... pnpm run start
```

Sirva os arquivos estáticos de `artifacts/portfolio/dist/public` com qualquer
servidor/CDN (Nginx, Vercel, Netlify, Cloudflare Pages, etc.), configurando o
proxy reverso de `/api` para a API em produção — o mesmo esquema usado pelo
proxy do Vite em desenvolvimento.

## Outros comandos úteis

```bash
pnpm run typecheck                 # typecheck completo (libs + apps)
pnpm --filter @workspace/db run studio   # Drizzle Studio (explorar o banco)
pnpm --filter @workspace/api-spec run codegen   # regenerar hooks a partir do openapi.yaml
```

## Variáveis de ambiente

| Variável | Onde | Descrição |
|---|---|---|
| `DATABASE_URL` | `lib/db/.env`, `artifacts/api-server/.env` | connection string do Postgres |
| `PORT` | `artifacts/api-server/.env` | porta da API (padrão `8080`) |
| `JWT_SECRET` | `artifacts/api-server/.env` | segredo usado para assinar os tokens JWT do admin |
| `PORT` | `artifacts/portfolio/.env` | porta do dev server do Vite (padrão `5173`) |
| `BASE_PATH` | `artifacts/portfolio/.env` | base path do Vite (padrão `/`) |
| `API_PROXY_TARGET` | `artifacts/portfolio/.env` | para onde o Vite faz proxy de `/api` em dev |
| `SEED_ADMIN_USERNAME` / `SEED_ADMIN_PASSWORD` | ambiente ao rodar `pnpm run db:seed` | credenciais do admin criado pelo seed |

Arquivos `.env` já vêm preenchidos com valores padrão para rodar localmente
com o Postgres do `docker-compose.yml`. Ajuste conforme seu ambiente.

## Estrutura e decisões de arquitetura

Veja `replit.md` para detalhes de arquitetura, convenções de código e onde
cada parte do produto vive — esse arquivo foi mantido como documentação
interna do projeto.
