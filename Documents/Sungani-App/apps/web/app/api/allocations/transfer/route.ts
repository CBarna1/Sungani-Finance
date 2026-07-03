import { NextRequest, NextResponse } from 'next/server';

interface TransferRequest {
  userId: string;
  allocations: Array<{
    name: string;
    amount: number;
    percentage: number;
    accountNumber?: string;
    accountType?: 'mobile_money' | 'bank_account';
    accountName?: string;
    provider?: string;
  }>;
}

export async function POST(request: NextRequest) {
  try {
    const body: TransferRequest = await request.json();
    const { userId, allocations } = body;

    if (!userId || !allocations || allocations.length === 0) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Mock transfer processing
    const transfers = allocations.map((allocation) => ({
      categoryName: allocation.name,
      amount: allocation.amount,
      accountNumber: allocation.accountNumber,
      accountType: allocation.accountType,
      provider: allocation.provider,
      status: 'transferred',
      transactionId: `TXN_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date().toISOString(),
    }));

    // Log the transfers for audit trail
    console.log(`[TRANSFER LOG] User ${userId} initiated transfers:`, transfers);

    // TODO: Integrate with actual payment provider (Flutterwave, MTN MoMo, etc.)
    // For now, this is a mock implementation

    return NextResponse.json({
      success: true,
      message: 'Transfers processed successfully',
      transfers,
      totalAmount: allocations.reduce((sum, a) => sum + a.amount, 0),
    });
  } catch (error) {
    console.error('Transfer error:', error);
    return NextResponse.json(
      { error: 'Failed to process transfers' },
      { status: 500 }
    );
  }
}
