import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { requireAuth } from '@/lib/auth';

/**
 * GET /api/admin/variants/[id]
 */
export async function GET(request, { params }) {
  try {
    await requireAuth();
    const { id } = params;

    const variants = await query(
      'SELECT * FROM product_variants WHERE id = ?',
      [id]
    );

    if (variants.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Variant not found' },
        { status: 404 }
      );
    }

    // Get EMI plans for this variant
    const emiPlans = await query(
      'SELECT * FROM emi_plans WHERE variant_id = ? ORDER BY tenure_months',
      [id]
    );

    return NextResponse.json({
      success: true,
      variant: { ...variants[0], emi_plans: emiPlans },
    });
  } catch (error) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

/**
 * PUT /api/admin/variants/[id]
 */
export async function PUT(request, { params }) {
  try {
    await requireAuth();
    const { id } = params;
    const body = await request.json();

    const {
      variant_name,
      color,
      storage,
      ram,
      mrp,
      final_price,
      image_url,
      stock_quantity,
      is_available,
    } = body;

    await query(
      `UPDATE product_variants
       SET variant_name = ?, color = ?, storage = ?, ram = ?, 
           mrp = ?, final_price = ?, image_url = ?, 
           stock_quantity = ?, is_available = ?
       WHERE id = ?`,
      [
        variant_name,
        color,
        storage,
        ram,
        mrp,
        final_price,
        image_url,
        stock_quantity,
        is_available ? 1 : 0,
        id,
      ]
    );

    return NextResponse.json({
      success: true,
      message: 'Variant updated successfully',
    });
  } catch (error) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

/**
 * DELETE /api/admin/variants/[id]
 */
export async function DELETE(request, { params }) {
  try {
    await requireAuth();
    const { id } = params;

    await query('DELETE FROM product_variants WHERE id = ?', [id]);

    return NextResponse.json({
      success: true,
      message: 'Variant deleted successfully',
    });
  } catch (error) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
