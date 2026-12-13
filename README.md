# TrAIde.Online — Multi-Broker Demo Trading Platform (MERN Stack)

> **OPERATING MODE NOTICE:** This implementation operates strictly in **DEMO / SIMULATED** mode (`EXECUTION_MODE=DEMO`, `MARKET_DATA_MODE=SIMULATED`, `CONNECTOR_ENVIRONMENT=SANDBOX`). It does **not** connect to live liquidity providers, accept real-money deposits, or enable autonomous AI trade execution.

## Stack (MERN + Trade Core Principles)
- **Database:** MongoDB + Mongoose (`backend/src/models/`)
- **Backend / Trade Core:** Node.js, Express, `decimal.js`, `ws` (WebSockets), `zod`, `jsonwebtoken`, `bcryptjs`
- **Frontend:** React 18, Vite, Tailwind CSS, `lucide-react`

## Quick Start

### 1. Prerequisites
- Node.js 18+ (tested with Node 24)
- MongoDB running locally on `mongodb://127.0.0.1:27017` (or via Docker: `docker compose up -d mongodb`).
  *Note: If no local `mongod` is running, the backend automatically starts an embedded `mongodb-memory-server` for zero-config local demo testing.*

### 2. Install Dependencies
```bash
npm --prefix backend install
npm --prefix frontend install
```

### 3. Run Backend & Frontend
Terminal 1 (Backend Trade Core on port `5000`):
```bash
npm --prefix backend run dev
```
Terminal 2 (Frontend Vite UI on port `5173`):
```bash
npm --prefix frontend run dev
```
Open **http://localhost:5173** in your browser.

### 4. Seeded Demo Credentials (Password for all: `Demo@1234`)
| Role | Email | Tenant |
|---|---|---|
| Trader | `trader@alphafx.demo` | AlphaFX Markets (Demo) |
| Broker Admin | `admin@alphafx.demo` | AlphaFX Markets (Demo) |
| Dealer | `dealer@alphafx.demo` | AlphaFX Markets (Demo) |
| Risk Manager | `risk@alphafx.demo` | AlphaFX Markets (Demo) |
| IB / Partner | `partner@alphafx.demo` | AlphaFX Markets (Demo) |
| Super Admin | `superadmin@traide.online` | Platform / AlphaFX |
| Auditor | `auditor@alphafx.demo` | AlphaFX Markets (Demo) |
| Cross-Tenant Trader | `trader@vanguard.demo` | Vanguard Prime Brokers (Demo) |

### 5. Run Automated Test Suite
```bash
npm --prefix backend test
```
Tests verify Order State Machine invariants, `Decimal` Double-Entry Ledger immutability, End-to-End trade lifecycle, strict Multi-Tenant isolation, Stale-Feed & Margin rejection checks, and AI Copilot policy guardrails.
