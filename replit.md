# Wendel Portfolio

Portfólio profissional completo com painel administrativo para **Wendel**, Web Designer. Dark mode premium com animações Framer Motion, design cinematográfico.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm --filter @workspace/portfolio run dev` — run the portfolio frontend
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Admin Panel Credentials

- **URL**: `/admin/login`
- **Usuário**: `admin`
- **Senha**: `admin123`

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite, Tailwind CSS, Framer Motion, wouter
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Auth: JWT + bcrypt
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `artifacts/portfolio/src/` — frontend React app
  - `src/pages/Portfolio.tsx` — main public portfolio page (all sections)
  - `src/pages/admin/` — admin panel pages
  - `src/components/portfolio/` — portfolio section components
  - `src/components/admin/AdminLayout.tsx` — admin sidebar layout
  - `src/lib/auth.ts` — JWT auth helpers (localStorage)
- `artifacts/api-server/src/routes/` — Express route handlers
- `lib/db/src/schema/` — Drizzle ORM table definitions
- `lib/api-spec/openapi.yaml` — OpenAPI spec (source of truth)

## Architecture decisions

- Singleton tables (hero, about, settings) auto-created on first GET request if missing
- JWT stored in localStorage under key `wendel_admin_token`; custom fetch auto-attaches `Authorization: Bearer` header
- Social links stored in DB settings table — editable via admin panel without code changes
- Dark mode forced permanently (`document.documentElement.classList.add("dark")`)

## Product

Public portfolio with loading screen, custom cursor, scroll progress bar, and sections: Hero, Sobre, Serviços, Projetos, Processo, Tecnologias, Contato, Footer.

Admin panel with JWT-protected routes: Dashboard, Projetos (CRUD), Serviços (CRUD), Mensagens, Hero, Sobre, Configurações (redes sociais).

## User preferences

- Language: Portuguese (pt-BR)
- Design: dark mode premium, #050505 bg, #7B2EFF primary, #4DA3FF secondary
- Social links: GitHub https://github.com/wendeldevfs, Instagram https://www.instagram.com/wendel.devfs/

## Gotchas

- After API spec changes, run `pnpm --filter @workspace/api-spec run codegen` before touching routes or frontend
- `react-icons/si` v5 does not export `SiCss3` or `SiLinkedin` — use `lucide-react` alternatives
- Settings/Hero/About are singleton rows — always use getOrCreate pattern

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
