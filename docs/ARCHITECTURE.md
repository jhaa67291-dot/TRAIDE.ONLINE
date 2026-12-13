# TrAIde.Online Architecture & Engineering Notes

## 1. Logical Architecture & Trust Boundaries
```
[React Trader / Broker / Dealer / Risk / Partner / SuperAdmin Portals]
   |  (HTTPS REST /v1/* + Authenticated WS /ws)
   v
[Express API Edge: Helmet, CORS, Rate Limit, JWT Auth, Zod Validation]
   |  (tenantId derived strictly from verified JWT; never trusted from client)
   v
+-------------------- Trade Core Engine (Modular Monolith) --------------------+
| - OrderStateMachine       (NEW -> PENDING_VALIDATION -> APPROVED -> ROUTING   |
|                            -> SENT_TO_SIMULATOR/LP -> ACKNOWLEDGED -> FILLED) |
| - RiskAndMarginEngine     (8-step pre-trade checks, Decimal.js margin/exposure)|
| - PricingAndMarketData    (Demo tick simulator, broker markup, stale guard)   |
| - PositionAndLedgerEngine (Netting/Hedging MTM P&L + Immutable Double-Entry)  |
| - AiCopilotService        (Read-only tool allowlist + prompt guardrail)       |
+-------------------------------------------------------------------------------+
   |
   +--> [Normalized ExecutionAdapter Contract] --> SimulatorAdapter / MockLpAdapter
   +--> [MongoDB Collections] --> Tenants, Users, TradingAccounts, Orders,
                                  Executions, Positions, LedgerJournals,
                                  DomainEvents, AuditEvents, Connectors
```

## 2. Decimal-Safe Financial Logic & Double-Entry Ledger
- All monetary, volume, margin, and price math uses `decimal.js` (`ROUND_HALF_EVEN`, 28-digit precision).
- Financial quantities are persisted as canonical strings and returned as strings in JSON APIs (matching Appendix A).
- `TradingAccount.balance` is **never** directly mutated; every balance change passes through `postLedgerJournal()` which validates `SUM(DEBIT) === SUM(CREDIT)` for the currency and enforces immutability via Mongoose hooks.

## 3. Replacing Mock Connectors with Approved Live Adapters
1. Implement the normalized `ExecutionAdapter` methods (`capabilities`, `submitOrder`, `cancelOrder`, `queryOrder`, `health`) in `backend/src/core/ExecutionAdapters.js`.
2. Register the connector metadata and `secretRef` (pointing to a secrets manager, never plaintext credentials) in `Connector`.
3. Update the tenant's `executionProfile.defaultAdapter` in Broker Admin without touching OMS, Risk, or Ledger logic.
