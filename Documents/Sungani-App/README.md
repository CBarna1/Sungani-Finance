# Sungani - Smart Money Management for Zambia

**Sungani** (meaning "keep" in Nyanja) is a fintech app that helps Zambians manage their money effectively. It provides budgeting, bill automation, transaction tracking, and an AI assistant powered by GPT-4o Mini.

## 🚀 Project Overview

### Architecture
- **Monorepo** using Turborepo for code sharing
- **Web**: Next.js 14 (React) with TypeScript
- **Mobile**: Expo with React Native
- **Backend**: Next.js API Routes (upgrade to Express later)
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT-based
- **AI**: OpenAI GPT-4o Mini

### Tech Stack
```
Frontend    | Next.js, React, Tailwind CSS, Expo/React Native
Backend     | Node.js, Next.js API Routes, TypeScript
Database    | PostgreSQL (recommended: Supabase)
ORM         | Prisma
Auth        | JWT, bcryptjs
AI          | OpenAI GPT-4o Mini
Tools       | Turborepo, pnpm, TypeScript
```

## 📁 Project Structure

```
sungani-app/
├── apps/
│   ├── web/                    # Next.js web app
│   │   ├── app/
│   │   │   ├── api/            # Backend routes
│   │   │   ├── page.tsx
│   │   │   └── layout.tsx
│   │   ├── services/           # Business logic
│   │   ├── components/
│   │   ├── lib/
│   │   └── package.json
│   │
│   └── mobile/                 # Expo React Native app
│       ├── app/
│       ├── components/
│       └── package.json
│
├── packages/
│   ├── shared/                 # Shared types & utilities
│   │   ├── types.ts
│   │   └── index.ts
│   │
│   └── api-client/             # Typed API client
│       ├── client.ts
│       └── package.json
│
├── prisma/
│   └── schema.prisma           # Database schema
│
├── .env.example                # Environment template
├── package.json                # Monorepo root
└── README.md
```

## 🔧 Setup Instructions

### Prerequisites
- Node.js 18+ and pnpm 9+
- PostgreSQL 14+ (or use Supabase for managed DB)
- OpenAI API key

### Step 1: Install Dependencies

```bash
# Install pnpm (if not already installed)
npm install -g pnpm

# Install all dependencies
pnpm install
```

### Step 2: Configure Environment Variables

```bash
# Copy the example env file
cp .env.example .env.local

# Edit .env.local with your values:
# - DATABASE_URL: PostgreSQL connection string
# - JWT_SECRET: Generate a random string
# - OPENAI_API_KEY: Your OpenAI API key
# - MTN_MOMO_API_KEY & AIRTEL_MONEY_API_KEY: Placeholders for now
```

**Quick Supabase Setup:**
1. Go to https://supabase.com and create a free account
2. Create a new project
3. Copy the connection string into `DATABASE_URL`

### Step 3: Initialize Database

```bash
# Generate Prisma Client
cd apps/web
pnpm exec prisma generate

# Run migrations (creates database schema)
pnpm exec prisma migrate dev --name init

# Seed database (optional)
pnpm exec prisma db seed
```

### Step 4: Start Development

```bash
# Start all apps in dev mode (web, mobile)
pnpm dev

# Or start individual apps:
cd apps/web && pnpm dev        # Start web on http://localhost:3000
cd apps/mobile && pnpm start   # Start mobile (Expo)
```

## 📚 API Endpoints (Authentication Required)

### Auth
- `POST /api/auth/login` - Login user
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/logout` - Logout

### Users
- `GET /api/users/me` - Get current user
- `PATCH /api/users/me` - Update profile

### Transactions
- `GET /api/transactions` - Get transactions (params: month, year)
- `POST /api/transactions` - Create transaction
- `DELETE /api/transactions/:id` - Delete transaction

### Budgets
- `GET /api/budgets` - Get budgets (params: month, year)
- `POST /api/budgets` - Create budget
- `PATCH /api/budgets/:id` - Update budget

### Bills
- `GET /api/bills` - Get all bills
- `POST /api/bills` - Create bill
- `PATCH /api/bills/:id` - Update bill
- `DELETE /api/bills/:id` - Delete bill

### AI Assistant
- `POST /api/ai/ask` - Ask AI a question about finances
  ```bash
  curl -X POST http://localhost:3000/api/ai/ask \
    -H "Authorization: Bearer YOUR_TOKEN" \
    -H "Content-Type: application/json" \
    -d '{"query": "Can I afford shoes this weekend?"}'
  ```

## 🔐 Security Checklist

- [ ] Never commit `.env.local` to git
- [ ] Use strong JWT_SECRET (minimum 32 characters)
- [ ] Hash all passwords with bcrypt (already implemented)
- [ ] Validate all inputs with Zod
- [ ] Rate limit auth endpoints
- [ ] Use HTTPS in production
- [ ] Store API keys securely (environment variables only)
- [ ] Implement CORS properly in production
- [ ] Add rate limiting for AI endpoint (prevent abuse)
- [ ] Encrypt sensitive fields in database (PINs, account numbers)

## 📦 TypeScript & Shared Types

All types are defined in `packages/shared/types.ts` and used across web and mobile:

```typescript
import { User, Transaction, Budget, Bill } from '@sungani/shared';

// Types are fully typed and validated with Zod
```

## 🚢 Deployment

### Web (Vercel - Recommended)
```bash
# Deploy to Vercel
vercel deploy

# Or connect your GitHub repo for automatic deploys
```

### Database (Supabase)
Already hosted - just update connection string in production.

### Mobile (Expo)
```bash
# Build and submit to app stores
eas build --platform android
eas build --platform ios
```

## 🧪 Testing

```bash
# Run type checking
pnpm type-check

# Run linting
pnpm lint
```

## 📝 Next Steps

### Immediate (Week 1-2)
- [ ] Set up Supabase PostgreSQL database
- [ ] Test auth flow (signup → login → JWT)
- [ ] Create basic dashboard UI
- [ ] Implement transaction CRUD operations

### Short-term (Week 3-4)
- [ ] Build budget management UI
- [ ] Implement bill registration & tracking
- [ ] Add transaction categories
- [ ] Connect Expo mobile app to API

### Medium-term (Week 5-6)
- [ ] Integrate OpenAI AI assistant
- [ ] Add notifications/alerts
- [ ] Build basic analytics/reports
- [ ] Mock MTN/Airtel payment integration

### Long-term (Post-MVP)
- [ ] Real MTN MoMo/Airtel Money integration
- [ ] Recurring bill automation
- [ ] Enhanced AI with financial insights
- [ ] Mobile app distribution
- [ ] Regulatory compliance & licensing

## 🤖 AI Assistant Details

The AI assistant (`AIService`) provides personalized financial advice based on the user's actual data:

**Example Interactions:**
```
User: "Can I afford shoes this weekend?"
AI: "Based on your budget, you have ZMW 150 left in groceries this month and ZMW 500 balance. Yes, you can afford shoes if they're under ZMW 300."

User: "How much did I spend on food last month?"
AI: "You spent ZMW 1,200 on groceries last month, which is ZMW 80 over your ZMW 1,120 budget."
```

API costs are minimal (~$0.001 per query at scale).

## 🆘 Troubleshooting

**Error: `DATABASE_URL is not set`**
- Make sure `.env.local` exists and has `DATABASE_URL`

**Error: `OPENAI_API_KEY is not set`**
- Add your OpenAI API key to `.env.local`

**Prisma Client errors**
```bash
# Regenerate Prisma Client
pnpm exec prisma generate
```

**Port 3000 already in use**
```bash
# Use a different port
PORT=3001 pnpm dev
```

## 📖 Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Prisma Docs](https://www.prisma.io/docs)
- [Expo Docs](https://docs.expo.dev)
- [OpenAI API](https://platform.openai.com/docs)
- [Supabase Docs](https://supabase.com/docs)

## 👨‍💻 Contributing

When adding features:
1. Add types to `packages/shared/types.ts`
2. Update Prisma schema if needed
3. Run migrations
4. Create API endpoint in `apps/web/app/api/`
5. Update `packages/api-client/client.ts`
6. Add UI in web or mobile

## 📄 License

MIT License - see LICENSE file for details

---

**Let's build Sungani and change how Zambians manage their money!** 🚀
