# TechStore E-Commerce

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss)
![Express](https://img.shields.io/badge/Express-5-000000?style=for-the-badge&logo=express)
![Prisma](https://img.shields.io/badge/Prisma-7-2D3748?style=for-the-badge&logo=prisma)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql)
![Stripe](https://img.shields.io/badge/Stripe-635BFF?style=for-the-badge&logo=stripe)

A production-ready e-commerce application built with a clean **Layered Architecture** (Separation of Concerns + Domain-Driven Design).

</div>

---

## 🏗️ Architecture

```
PRESENTATION   →  Next.js 16 + Tailwind CSS v4 + Zustand  (port 3000)
      ↓ HTTP
API            →  Express 5 + TypeScript                   (port 3333)
      ↓
BUSINESS-LOGIC →  Domain services, Zod validators
      ↓
PERSISTENCE    →  Prisma ORM + PostgreSQL (Prisma Postgres)
      ↓
INTEGRATION    →  Stripe (payments) · Resend (email)
```

| Layer | Responsibility |
|---|---|
| **PRESENTATION** | Next.js App Router frontend — Server Components, Zustand cart state, Tailwind CSS v4 |
| **API** | Express RESTful server — routing, CORS, security middleware |
| **BUSINESS-LOGIC** | Domain rules, Zod schema validation, service layer |
| **PERSISTENCE** | Prisma schema, PostgreSQL repositories, migrations |
| **INTEGRATION** | Stripe PaymentIntents & refunds · Resend transactional email |
| **SHARED** | App config, environment loader, cross-cutting utilities |

---

## 🚀 Quick Start

### Prerequisites

- Node.js 20+
- A [Prisma Postgres](https://console.prisma.io) database (or local PostgreSQL)
- A [Stripe](https://stripe.com) account (test mode is fine)
- A [Resend](https://resend.com) account

### 1. Clone & Install

```bash
git clone https://github.com/germope5/techstore-ecommerce.git
cd techstore-ecommerce

# Install backend dependencies
npm install

# Install frontend dependencies
npm install --prefix PRESENTATION/web
```

### 2. Configure Environment

```bash
cp .env.example .env
# Edit .env with your actual keys
```

### 3. Run Development Servers

Open **two terminals**:

```bash
# Terminal 1 — Backend API (port 3333)
npm run dev:server

# Terminal 2 — Frontend UI (port 3000)
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

---

## 📜 Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Next.js frontend (port 3000) |
| `npm run dev:server` | Start Express API with ts-node (port 3333) |
| `npm run build` | Compile TypeScript (backend) |
| `npm run build:web` | Build Next.js for production |
| `npm start` | Run compiled backend |
| `npm test` | Run Jest tests |

---

## 🔑 Environment Variables

See [`.env.example`](.env.example) for the full list. Key variables:

| Variable | Description |
|---|---|
| `DATABASE_URL` | Prisma Postgres connection string |
| `STRIPE_SECRET_KEY` | Stripe API secret key |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook signing secret |
| `RESEND_API_KEY` | Resend email API key |
| `JWT_SECRET` | Secret for signing JWTs |

---

## 🔒 Security

- `.env` is git-ignored — **never committed**
- `config/` directory is git-ignored
- All secrets are loaded via environment variables only
- CORS is restricted to `FRONTEND_URL`
- Input validation via **Zod** on all API endpoints

---

## 📂 Project Structure

```
ShoppingCart/
├── API/                  # Express server, routes, middleware
├── BUSINESS-LOGIC/       # Domain services and validators
├── INTEGRATION/          # Stripe & Resend adapters
├── PERSISTENCE/          # Prisma repositories
├── PRESENTATION/
│   └── web/              # Next.js 16 App Router frontend
├── SHARED/               # Utilities and app config
├── prisma/               # schema.prisma and migrations
├── .env.example          # Environment variable template
└── package.json          # Monorepo scripts
```

---

## 📄 License

MIT — see [LICENSE](LICENSE) for details.
