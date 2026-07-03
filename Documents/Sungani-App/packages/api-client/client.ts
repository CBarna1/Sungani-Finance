import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';
import {
  LoginRequest,
  SignupRequest,
  AuthResponse,
  Transaction,
  Budget,
  Bill,
  Category,
  User,
  AIRequest,
  AIResponse,
} from '@sungani/shared';

export class SunganiAPIClient {
  private client: AxiosInstance;
  private token: string | null = null;

  constructor(baseURL: string = process.env.REACT_APP_API_URL || 'http://localhost:3000') {
    this.client = axios.create({
      baseURL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add token to requests if it exists
    this.client.interceptors.request.use((config) => {
      if (this.token) {
        config.headers.Authorization = `Bearer ${this.token}`;
      }
      return config;
    });
  }

  setToken(token: string): void {
    this.token = token;
  }

  clearToken(): void {
    this.token = null;
  }

  // Auth endpoints
  async login(credentials: LoginRequest): Promise<AuthResponse> {
    const response = await this.client.post<AuthResponse>('/api/auth/login', credentials);
    if (response.data.token) {
      this.setToken(response.data.token);
    }
    return response.data;
  }

  async signup(credentials: SignupRequest): Promise<AuthResponse> {
    const response = await this.client.post<AuthResponse>('/api/auth/signup', credentials);
    if (response.data.token) {
      this.setToken(response.data.token);
    }
    return response.data;
  }

  async logout(): Promise<void> {
    this.clearToken();
    await this.client.post('/api/auth/logout');
  }

  // User endpoints
  async getCurrentUser(): Promise<User> {
    const response = await this.client.get<User>('/api/users/me');
    return response.data;
  }

  async updateProfile(data: Partial<User>): Promise<User> {
    const response = await this.client.patch<User>('/api/users/me', data);
    return response.data;
  }

  // Transaction endpoints
  async getTransactions(month?: number, year?: number): Promise<Transaction[]> {
    const response = await this.client.get<Transaction[]>('/api/transactions', {
      params: { month, year },
    });
    return response.data;
  }

  async createTransaction(transaction: Omit<Transaction, 'id' | 'createdAt'>): Promise<Transaction> {
    const response = await this.client.post<Transaction>('/api/transactions', transaction);
    return response.data;
  }

  async deleteTransaction(id: string): Promise<void> {
    await this.client.delete(`/api/transactions/${id}`);
  }

  // Budget endpoints
  async getBudgets(month?: number, year?: number): Promise<Budget[]> {
    const response = await this.client.get<Budget[]>('/api/budgets', {
      params: { month, year },
    });
    return response.data;
  }

  async createBudget(budget: Omit<Budget, 'id'>): Promise<Budget> {
    const response = await this.client.post<Budget>('/api/budgets', budget);
    return response.data;
  }

  async updateBudget(id: string, updates: Partial<Budget>): Promise<Budget> {
    const response = await this.client.patch<Budget>(`/api/budgets/${id}`, updates);
    return response.data;
  }

  // Bill endpoints
  async getBills(): Promise<Bill[]> {
    const response = await this.client.get<Bill[]>('/api/bills');
    return response.data;
  }

  async createBill(bill: Omit<Bill, 'id' | 'nextDue' | 'lastPaid' | 'createdAt' | 'updatedAt'>): Promise<Bill> {
    const response = await this.client.post<Bill>('/api/bills', bill);
    return response.data;
  }

  async updateBill(id: string, updates: Partial<Bill>): Promise<Bill> {
    const response = await this.client.patch<Bill>(`/api/bills/${id}`, updates);
    return response.data;
  }

  async deleteBill(id: string): Promise<void> {
    await this.client.delete(`/api/bills/${id}`);
  }

  // Category endpoints
  async getCategories(): Promise<Category[]> {
    const response = await this.client.get<Category[]>('/api/categories');
    return response.data;
  }

  async createCategory(category: Omit<Category, 'id' | 'spent'>): Promise<Category> {
    const response = await this.client.post<Category>('/api/categories', category);
    return response.data;
  }

  // AI endpoints
  async askAI(request: AIRequest): Promise<AIResponse> {
    const response = await this.client.post<AIResponse>('/api/ai/ask', request);
    return response.data;
  }
}

export default SunganiAPIClient;
