import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { requireAuth } from '@/lib/auth';

/**
 * POST /api/admin/emi-plans
 * Create EMI plan for a variant
 */
export async function POST(request) {
  try {
    await requireAuth();
    const body = await request.json();

    const {
      variant_id,
      tenure_months,
      monthly_installment,
      interest_rate,
      processing_fee,
      total_amount,
      cashback_amount,
      cashback_description,
      plan_name,
      is_popular,
    } = body;

    if (!variant_id || !tenure_months || !monthly_installment || !total_amount) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const result = await query(
      `INSERT INTO emi_plans 
       (variant_id, tenure_months, monthly_installment, interest_rate, processing_fee, 
        total_amount, cashback_amount, cashback_description, plan_name, is_popular)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        variant_id,
        tenure_months,
        monthly_installment,
        interest_rate || 0,
        processing_fee || 0,
        total_amount,
        cashback_amount || 0,
        cashback_description || null,
        plan_name || `${tenure_months} Months EMI`,
        is_popular ? 1 : 0,
      ]
    );

    return NextResponse.json({
      success: true,
      message: 'EMI plan created successfully',
      planId: result.insertId,
    });
  } catch (error) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

/**
 * GET /api/admin/emi-plans?variantId=X
 */
export async function GET(request) {
  try {
    await requireAuth();
    const { searchParams } = new URL(request.url);
    const variantId = searchParams.get('variantId');

    if (!variantId) {
      return NextResponse.json(
        { success: false, error: 'variantId is required' },
        { status: 400 }
      );
    }

    const emiPlans = await query(
      'SELECT * FROM emi_plans WHERE variant_id = ? ORDER BY tenure_months',
      [variantId]
    );

    return NextResponse.json({ success: true, emiPlans });
  } catch (error) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
