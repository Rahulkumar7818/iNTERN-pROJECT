import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { requireAuth } from '@/lib/auth';

/**
 * GET /api/admin/emi-plans/[id]
 */
export async function GET(request, { params }) {
  try {
    await requireAuth();
    const { id } = params;

    const plans = await query('SELECT * FROM emi_plans WHERE id = ?', [id]);

    if (plans.length === 0) {
      return NextResponse.json(
        { success: false, error: 'EMI plan not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, plan: plans[0] });
  } catch (error) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

/**
 * PUT /api/admin/emi-plans/[id]
 */
export async function PUT(request, { params }) {
  try {
    await requireAuth();
    const { id } = params;
    const body = await request.json();

    const {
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

    await query(
      `UPDATE emi_plans
       SET tenure_months = ?, monthly_installment = ?, interest_rate = ?, 
           processing_fee = ?, total_amount = ?, cashback_amount = ?, 
           cashback_description = ?, plan_name = ?, is_popular = ?
       WHERE id = ?`,
      [
        tenure_months,
        monthly_installment,
        interest_rate,
        processing_fee,
        total_amount,
        cashback_amount,
        cashback_description,
        plan_name,
        is_popular ? 1 : 0,
        id,
      ]
    );

    return NextResponse.json({
      success: true,
      message: 'EMI plan updated successfully',
    });
  } catch (error) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

/**
 * DELETE /api/admin/emi-plans/[id]
 */
export async function DELETE(request, { params }) {
  try {
    await requireAuth();
    const { id } = params;

    await query('DELETE FROM emi_plans WHERE id = ?', [id]);

    return NextResponse.json({
      success: true,
      message: 'EMI plan deleted successfully',
    });
  } catch (error) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
