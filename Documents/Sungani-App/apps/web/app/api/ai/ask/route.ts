import { NextRequest, NextResponse } from 'next/server';
import { AIRequestSchema } from '@sungani/shared';
import AuthService from '@/services/auth/authService';
import AIService from '@/services/ai/aiService';

export async function POST(request: NextRequest) {
  try {
    // Extract and verify auth token
    const authHeader = request.headers.get('Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const token = authHeader.substring(7);
    const decoded = AuthService.verifyToken(token);

    if (!decoded) {
      return NextResponse.json({ success: false, error: 'Invalid token' }, { status: 401 });
    }

    const body = await request.json();
    const { query } = AIRequestSchema.parse(body);

    // Get AI response
    const answer = await AIService.askAI(decoded.userId, query);

    return NextResponse.json({
      success: true,
      data: {
        answer,
      },
    });
  } catch (error: any) {
    console.error('AI ask error:', error);

    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to process request',
      },
      { status: 400 }
    );
  }
}
