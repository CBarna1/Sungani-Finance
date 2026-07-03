import { NextRequest, NextResponse } from 'next/server';
import { SignupRequestSchema } from '@sungani/shared';
import AuthService from '@/services/auth/authService';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const credentials = SignupRequestSchema.parse(body);

    const result = await AuthService.signup(credentials);

    return NextResponse.json(
      {
        success: true,
        data: result,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Signup error:', error);

    if (error.message === 'User already exists') {
      return NextResponse.json(
        { success: false, error: 'Email already registered' },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { success: false, error: error.message || 'Failed to signup' },
      { status: 400 }
    );
  }
}
