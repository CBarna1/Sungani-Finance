import { NextRequest, NextResponse } from 'next/server';
import { LoginRequestSchema } from '@sungani/shared';
import AuthService from '@/services/auth/authService';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const credentials = LoginRequestSchema.parse(body);

    const result = await AuthService.login(credentials);

    return NextResponse.json({
      success: true,
      data: result,
    });
  } catch (error: any) {
    console.error('Login error:', error);

    if (error.message === 'Invalid credentials') {
      return NextResponse.json(
        { success: false, error: 'Invalid email or password' },
        { status: 401 }
      );
    }

    return NextResponse.json(
      { success: false, error: error.message || 'Failed to login' },
      { status: 400 }
    );
  }
}
