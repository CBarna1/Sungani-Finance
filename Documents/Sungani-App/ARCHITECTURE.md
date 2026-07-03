# Sungani Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│                           CLIENT LAYER                                  │
├──────────────────────────┬────────────────────────┬─────────────────────┤
│  Web App (Next.js)       │  Mobile App (Expo)     │  Shared Libraries   │
│  - React Components      │  - React Native        │  - Types (Zod)      │
│  - Pages & Layouts       │  - Navigation          │  - API Client       │
│  - Forms                 │  - Mobile UI           │  - Utilities        │
└──────────────┬───────────┴────────────┬───────────┴────────────┬────────┘
               │                        │                        │
               └────────────────────────┼────────────────────────┘
                                        │
                    ┌───────────────────▼──────────────────┐
                    │  HTTP / HTTPS (REST API)             │
                    └───────────────────┬──────────────────┘
                                        │
┌───────────────────────────────────────▼──────────────────────────────────┐
│                        API LAYER (Next.js Routes)                        │
├────────────────┬──────────────────┬──────────────────┬──────────────────┤
│ Auth Routes    │ Transaction Routes│ Budget Routes    │ AI Routes        │
│ ├─ /login      │ ├─ /get           │ ├─ /get          │ ├─ /ask         │
│ ├─ /signup     │ ├─ /create        │ ├─ /create       │ └─ /suggest     │
│ ├─ /logout     │ └─ /delete        │ └─ /update       │                  │
│ └─ /verify     │                   │                  │                  │
└────────┬───────┴──────────┬────────┴────────┬─────────┴──────────┬───────┘
         │                  │                 │                    │
         │                  │                 │                    │
┌────────▼──────────────────▼─────────────────▼────────────────────▼───────┐
│                      SERVICE LAYER                                       │
├──────────────┬──────────────┬────────────────┬──────────────┬────────────┤
│ AuthService  │ BudgetService│ TransactionSvc │ BillService  │ AIService  │
│ - Hash Pwd   │ - Track      │ - Log expense  │ - Schedule   │ - Query    │
│ - Generate   │ - Calculate  │ - Categorize   │ - Automate   │ - Analyze  │
│   JWT        │   spent      │   - Validate   │   payments   │ - Respond  │
└────────┬─────┴──────────────┴──────┬─────────┴──────────────┴────────────┘
         │                           │
         │                ┌──────────▼──────────┐
         │                │  OpenAI API         │
         │                │  (GPT-4o Mini)      │
         │                └─────────────────────┘
         │
┌────────▼─────────────────────────────────────────────────────────────────┐
│                      REPOSITORY LAYER (Prisma)                           │
├──────────────────────────────────────────────────────────────────────────┤
│  Handles all database queries, migrations, and data validation           │
└────────┬─────────────────────────────────────────────────────────────────┘
         │
┌────────▼─────────────────────────────────────────────────────────────────┐
│                      DATABASE LAYER (PostgreSQL)                         │
├──────────────────────────────────────────────────────────────────────────┤
│  Tables: Users, Categories, Budgets, Transactions, Bills, AuditLogs     │
└──────────────────────────────────────────────────────────────────────────┘
```

## Data Flow

### 1. User Authentication Flow
```
Client (Login)
    ↓
API: /api/auth/login
    ↓
AuthService.login()
    ↓
Prisma: Find user by email
    ↓
Database: Query user
    ↓
Validate password with bcrypt
    ↓
Generate JWT token
    ↓
Return token + user data
    ↓
Client: Store token in localStorage/secure storage
```

### 2. Transaction Submission Flow
```
User submits transaction
    ↓
Client: POST /api/transactions
    ↓
API: Validate JWT token
    ↓
TransactionService.create()
    ↓
Validate input with Zod
    ↓
Prisma: Create transaction
    ↓
Update budget spent amount
    ↓
Database: Persist data
    ↓
Return success
    ↓
UI: Update dashboard
```

### 3. AI Assistant Flow
```
User asks question: "Can I afford shoes?"
    ↓
Client: POST /api/ai/ask with query
    ↓
API: Verify JWT token
    ↓
AIService.askAI()
    ↓
Get user financial context from database:
  - Current balance
  - Budget limits
  - Amount spent per category
  - Recent transactions
    ↓
Build system prompt with user's data
    ↓
Call OpenAI API (GPT-4o Mini)
    ↓
OpenAI generates response based on user's actual numbers
    ↓
Return response to client
    ↓
Display answer in UI
```

## Database Schema Relationships

```
User (1) ──→ (many) Category
      ├──→ (many) Budget
      ├──→ (many) Transaction
      └──→ (many) Bill

Category (1) ──→ (many) Budget
          ├──→ (many) Transaction

Budget ──→ Category
Transaction ──→ Category
```

## Security Layers

### 1. Input Validation
```
Request → Zod Schema Validation → Type Safe Data
```

### 2. Authentication
```
JWT Token → Verify Signature → Extract User ID → Authorize Action
```

### 3. Database Security
```
Passwords: Bcrypt (12 rounds)
Sensitive Data: Encrypted in transit (HTTPS)
API Keys: Environment variables only
```

### 4. API Rate Limiting
```
/api/auth/login → 5 attempts per minute
/api/ai/ask → 10 requests per minute (prevent API cost abuse)
```

## Key Design Decisions

### 1. Monorepo Structure
- **Reason**: Code sharing between web and mobile
- **Benefit**: DRY principle, consistent types
- **Tool**: Turborepo for build optimization

### 2. Next.js for Backend
- **Reason**: Rapid MVP development
- **Future**: Migrate to Express if needed for scale
- **Advantage**: Unified TypeScript environment

### 3. JWT Authentication
- **Reason**: Stateless, works across web/mobile
- **Alternative**: Session-based would require shared session store
- **Security**: 7-day expiry, refresh token rotation

### 4. OpenAI GPT-4o Mini
- **Reason**: Fast, cheap, excellent accuracy
- **Cost**: ~$0.001 per query
- **Quality**: Good enough for financial Q&A

### 5. PostgreSQL + Prisma
- **Reason**: Mature, reliable, excellent DX
- **Type Safety**: Prisma generates types from schema
- **Migrations**: Version-controlled schema changes

## Deployment Architecture

### Development
```
Local Machine → pnpm dev → Both apps run locally
```

### Production
```
Frontend:           Vercel (Next.js)
Backend API:        Vercel (Next.js serverless)
Database:           Supabase (Managed PostgreSQL)
Mobile:             Expo (App Stores)
AI:                 OpenAI API (External)
```

## Scalability Considerations

### Current (MVP)
- Single backend instance
- Shared database
- Synchronous API calls

### Future Improvements
1. **Microservices**
   - Separate auth, transactions, billing services
   - Message queue for async operations

2. **Caching**
   - Redis for frequently accessed data
   - Reduce database load

3. **Workers/Jobs**
   - Bill payment automation (Cron jobs)
   - Batch transaction processing
   - Monthly report generation

4. **Real-time Features**
   - WebSocket for instant notifications
   - Live budget alerts

## Development Workflow

### Adding a Feature

1. **Define Types**
   ```
   packages/shared/types.ts → Add Zod schemas
   ```

2. **Update Database**
   ```
   prisma/schema.prisma → Add model
   pnpm prisma migrate dev → Create migration
   ```

3. **Implement Service**
   ```
   apps/web/services/feature/ → Add business logic
   ```

4. **Create API Route**
   ```
   apps/web/app/api/resource/ → Add endpoint
   ```

5. **Update API Client**
   ```
   packages/api-client/client.ts → Add method
   ```

6. **Build UI**
   ```
   apps/web/components/ or apps/mobile/components/
   ```

---

This architecture is designed to be flexible, scalable, and maintainable while optimizing for MVP speed.
