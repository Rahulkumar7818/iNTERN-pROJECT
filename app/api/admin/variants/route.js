import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { requireAuth } from '@/lib/auth';

/**
 * GET /api/admin/variants?productId=X
 * Get variants for a product
 */
export async function GET(request) {
  try {
    await requireAuth();
    const { searchParams } = new URL(request.url);
    const productId = searchParams.get('productId');

    if (!productId) {
      return NextResponse.json(
        { success: false, error: 'productId is required' },
        { status: 400 }
      );
    }

    const variants = await query(
      'SELECT * FROM product_variants WHERE product_id = ? ORDER BY created_at',
      [productId]
    );

    return NextResponse.json({ success: true, variants });
  } catch (error) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

/**
 * POST /api/admin/variants
 * Create new variant
 */
export async function POST(request) {
  try {
    await requireAuth();
    const body = await request.json();

    const {
      product_id,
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

    if (!product_id || !variant_name || !mrp || !final_price) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const result = await query(
      `INSERT INTO product_variants 
       (product_id, variant_name, color, storage, ram, mrp, final_price, image_url, stock_quantity, is_available)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        product_id,
        variant_name,
        color || null,
        storage || null,
        ram || null,
        mrp,
        final_price,
        image_url || null,
        stock_quantity || 0,
        is_available !== false ? 1 : 0,
      ]
    );

    return NextResponse.json({
      success: true,
      message: 'Variant created successfully',
      variantId: result.insertId,
    });
  } catch (error) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
