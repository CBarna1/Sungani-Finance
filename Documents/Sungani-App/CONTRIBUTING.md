# Contributing to Sungani

Welcome to the Sungani team! This guide will help you set up your development environment and understand our coding practices.

## Getting Started

### 1. Set Up Your Environment

```bash
# Clone the repository
git clone <repo-url>
cd sungani-app

# Install Node.js 18+ and pnpm
npm install -g pnpm

# Install all dependencies
pnpm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your configuration
```

### 2. Initialize the Database

```bash
cd apps/web

# Generate Prisma Client
pnpm exec prisma generate

# Run migrations
pnpm exec prisma migrate dev --name init
```

### 3. Start Development

```bash
# From root directory, start all apps
pnpm dev

# Or start individual apps in separate terminals:
cd apps/web && pnpm dev
cd apps/mobile && pnpm start
```

## Code Organization

### Frontend Structure
- **`apps/web/app/`** - Next.js App Router pages and API routes
- **`apps/web/components/`** - React components
- **`apps/web/lib/`** - Utilities and helpers
- **`apps/web/services/`** - Business logic layer

### Backend Structure
- **`apps/web/app/api/`** - API endpoints
- **`apps/web/services/`** - Service layer (auth, AI, transactions, etc.)
- **`prisma/schema.prisma`** - Database schema

### Shared Code
- **`packages/shared/`** - Types and validation schemas (Zod)
- **`packages/api-client/`** - Typed API client for web/mobile

## Coding Standards

### TypeScript
- Always use strict mode (`strict: true` in tsconfig)
- Use proper types instead of `any`
- Export types from `@sungani/shared`

### File Naming
- Components: `PascalCase` (e.g., `UserCard.tsx`)
- Utils: `camelCase` (e.g., `formatCurrency.ts`)
- Services: `PascalCase` with `Service` suffix (e.g., `AuthService.ts`)

### API Endpoints
Pattern: `/api/[resource]/[action]`

```
POST   /api/auth/login       - Login
POST   /api/auth/signup      - Register
POST   /api/transactions     - Create transaction
GET    /api/transactions     - Get transactions
PATCH  /api/budgets/:id      - Update budget
```

### Error Handling
Always return structured error responses:

```typescript
return NextResponse.json(
  {
    success: false,
    error: 'User not found',
  },
  { status: 404 }
);
```

### Authentication
Use JWT tokens. All protected routes require:
```typescript
const authHeader = request.headers.get('Authorization');
const token = authHeader?.substring(7); // Remove "Bearer "
const decoded = AuthService.verifyToken(token);
if (!decoded) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
```

## Common Tasks

### Adding a New API Endpoint

1. **Create the service method** in `apps/web/services/`:
```typescript
// services/myfeature/myFeatureService.ts
export class MyFeatureService {
  static async doSomething(userId: string, data: MyData) {
    // Business logic
  }
}
```

2. **Create the API route** in `apps/web/app/api/`:
```typescript
// app/api/myfeature/action/route.ts
import { NextRequest, NextResponse } from 'next/server';
import AuthService from '@/services/auth/authService';
import MyFeatureService from '@/services/myfeature/myFeatureService';

export async function POST(request: NextRequest) {
  const decoded = AuthService.verifyToken(request.headers.get('Authorization'));
  if (!decoded) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  
  const data = await request.json();
  const result = await MyFeatureService.doSomething(decoded.userId, data);
  
  return NextResponse.json({ success: true, data: result });
}
```

3. **Add types** to `packages/shared/types.ts`:
```typescript
export const MyDataSchema = z.object({
  // Define your schema
});

export type MyData = z.infer<typeof MyDataSchema>;
```

4. **Update the API client** in `packages/api-client/client.ts`:
```typescript
async doSomething(data: MyData): Promise<MyResult> {
  const response = await this.client.post<MyResult>('/api/myfeature/action', data);
  return response.data;
}
```

### Adding a Database Model

1. Update `prisma/schema.prisma`
2. Create a migration:
```bash
cd apps/web
pnpm exec prisma migrate dev --name add_new_model
```
3. Regenerate Prisma Client:
```bash
pnpm exec prisma generate
```

### Testing an API Endpoint

```bash
# Using curl
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'

# Using client
const client = new SunganiAPIClient();
const result = await client.login({
  email: 'user@example.com',
  password: 'password123',
});
```

## Git Workflow

### Commit Messages
```
feat: add user authentication
fix: resolve budget calculation bug
docs: update README with setup steps
refactor: improve AI service architecture
```

### Branch Naming
```
feature/user-authentication
bugfix/transaction-calculation
docs/setup-guide
```

### Pull Request Checklist
- [ ] Code follows TypeScript standards
- [ ] Types are properly exported from `@sungani/shared`
- [ ] All endpoints have proper error handling
- [ ] Sensitive data is not logged
- [ ] Database migrations are included (if needed)
- [ ] Tests pass (when available)

## Security Practices

1. **Never commit secrets**
   - Keep `.env.local` in `.gitignore`
   - Use environment variables for API keys

2. **Validate all inputs**
   - Use Zod schemas for validation
   - Never trust client-side validation alone

3. **Password security**
   - Always hash with bcrypt (12 rounds)
   - Never log passwords

4. **API keys**
   - Store in environment variables
   - Never pass through frontend
   - Rotate regularly

## Performance Tips

1. Use proper database indexing
2. Implement pagination for large datasets
3. Cache API responses when appropriate
4. Optimize images for web/mobile
5. Use proper error boundaries in React

## Debugging

### Backend
```bash
# Enable verbose logging
DEBUG=sungani:* pnpm dev

# Inspect database
cd apps/web
pnpm exec prisma studio
```

### Frontend
- Use React DevTools browser extension
- Use Next.js DevTools

## Resources

- [Architecture Overview](./ARCHITECTURE.md) (to be created)
- [API Documentation](./API.md) (to be created)
- [Testing Guide](./TESTING.md) (to be created)

## Questions?

- Check the README for setup help
- Review existing code patterns
- Ask in team chat or create an issue

Welcome to Sungani! Let's build something amazing. 🚀
