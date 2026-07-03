import OpenAI from 'openai';
import { db } from '@/lib/db';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export interface UserContext {
  budget: Record<string, number>;
  spent: Record<string, number>;
  balance: number;
  recentTransactions: Array<{
    description: string;
    amount: number;
    category: string;
    date: string;
  }>;
}

export class AIService {
  static async getUserContext(userId: string): Promise<UserContext> {
    const user = await db.user.findUnique({
      where: { id: userId },
      include: {
        budgets: {
          where: {
            month: new Date().getMonth() + 1,
            year: new Date().getFullYear(),
          },
        },
        categories: true,
        transactions: {
          take: 10,
          orderBy: { createdAt: 'desc' },
          include: { category: true },
        },
      },
    });

    if (!user) {
      throw new Error('User not found');
    }

    const budget: Record<string, number> = {};
    const spent: Record<string, number> = {};

    // Build budget and spent mapping
    user.budgets.forEach((b) => {
      const category = user.categories.find((c) => c.id === b.categoryId);
      if (category) {
        budget[category.name] = b.limit.toNumber();
        spent[category.name] = b.spent.toNumber();
      }
    });

    // Build recent transactions
    const recentTransactions = user.transactions.map((t) => ({
      description: t.description,
      amount: t.amount.toNumber(),
      category: t.category.name,
      date: t.createdAt.toISOString().split('T')[0],
    }));

    return {
      budget,
      spent,
      balance: user.currentBalance.toNumber(),
      recentTransactions,
    };
  }

  static async askAI(userId: string, query: string): Promise<string> {
    // Get user's financial context
    const context = await this.getUserContext(userId);

    const systemPrompt = `You are Sungani's AI financial assistant. Your role is to help users make smart financial decisions based on their actual data.

IMPORTANT RULES:
1. Answer ONLY based on the user's actual financial data provided below
2. Be direct, concise, and practical - no generic advice
3. If you don't have enough data to answer, say so explicitly
4. Always use the user's local currency (Zambian Kwacha - ZMW)
5. Never give investment or speculation advice
6. Focus on helping them live within their budget

User's Current Financial Data:
- Monthly Budget: ${JSON.stringify(context.budget)}
- Amount Spent This Month: ${JSON.stringify(context.spent)}
- Current Balance: ZMW ${context.balance.toFixed(2)}
- Recent Transactions:
${context.recentTransactions.map((t) => `  - ${t.date}: ZMW ${t.amount.toFixed(2)} on ${t.description} (${t.category})`).join('\n')}

Respond naturally and helpfully. Keep responses under 2-3 sentences unless more detail is needed.`;

    try {
      const response = await openai.messages.create({
        model: 'gpt-4o-mini',
        max_tokens: 200,
        system: systemPrompt,
        messages: [
          {
            role: 'user',
            content: query,
          },
        ],
      });

      const answer = response.content[0];
      if (answer.type === 'text') {
        return answer.text;
      }

      throw new Error('Unexpected response format');
    } catch (error) {
      console.error('OpenAI API Error:', error);
      throw new Error('Failed to get AI response');
    }
  }
}

export default AIService;
