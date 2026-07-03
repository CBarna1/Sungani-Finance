import { z } from 'zod';

// User types
export const UserSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  firstName: z.string(),
  lastName: z.string(),
  phone: z.string().optional(),
  monthlyBudget: z.number(),
  currentBalance: z.number(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type User = z.infer<typeof UserSchema>;

// Auth types
export const LoginRequestSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export type LoginRequest = z.infer<typeof LoginRequestSchema>;

export const SignupRequestSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  firstName: z.string(),
  lastName: z.string(),
});

export type SignupRequest = z.infer<typeof SignupRequestSchema>;

export const AuthResponseSchema = z.object({
  token: z.string(),
  user: UserSchema,
});

export type AuthResponse = z.infer<typeof AuthResponseSchema>;

// Category types
export const CategorySchema = z.object({
  id: z.string(),
  name: z.string(),
  budget: z.number(),
  spent: z.number().default(0),
  icon: z.string().optional(),
  color: z.string().optional(),
});

export type Category = z.infer<typeof CategorySchema>;

// Budget types
export const BudgetSchema = z.object({
  id: z.string(),
  categoryId: z.string(),
  limit: z.number(),
  spent: z.number().default(0),
  month: z.number().min(1).max(12),
  year: z.number(),
});

export type Budget = z.infer<typeof BudgetSchema>;

// Transaction types
export const TransactionSchema = z.object({
  id: z.string(),
  categoryId: z.string(),
  description: z.string(),
  amount: z.number(),
  type: z.enum(['expense', 'income']),
  source: z.enum(['manual', 'momo', 'airtel']).optional(),
  createdAt: z.date(),
});

export type Transaction = z.infer<typeof TransactionSchema>;

// Bill types
export const BillSchema = z.object({
  id: z.string(),
  name: z.string(),
  amount: z.number(),
  dueDate: z.number().min(1).max(31),
  frequency: z.enum(['monthly', 'quarterly', 'annual']),
  provider: z.string(),
  isActive: z.boolean().default(true),
  lastPaid: z.date().optional(),
  nextDue: z.date(),
});

export type Bill = z.infer<typeof BillSchema>;

// API Response types
export const ApiResponseSchema = z.object({
  success: z.boolean(),
  data: z.any().optional(),
  message: z.string().optional(),
  error: z.string().optional(),
});

export type ApiResponse<T> = {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
};

// AI Assistant types
export const AIRequestSchema = z.object({
  query: z.string(),
});

export type AIRequest = z.infer<typeof AIRequestSchema>;

export const AIResponseSchema = z.object({
  answer: z.string(),
  confidence: z.number().optional(),
});

export type AIResponse = z.infer<typeof AIResponseSchema>;
