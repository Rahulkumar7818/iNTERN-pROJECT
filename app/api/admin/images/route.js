import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { requireAuth } from '@/lib/auth';

/**
 * POST /api/admin/images
 * Add image to product
 */
export async function POST(request) {
  try {
    await requireAuth();
    const body = await request.json();

    const {
      product_id,
      variant_id,
      image_url,
      display_order,
      is_primary,
    } = body;

    if (!product_id || !image_url) {
      return NextResponse.json(
        { success: false, error: 'product_id and image_url are required' },
        { status: 400 }
      );
    }

    const result = await query(
      `INSERT INTO product_images (product_id, variant_id, image_url, display_order, is_primary)
       VALUES (?, ?, ?, ?, ?)`,
      [product_id, variant_id || null, image_url, display_order || 0, is_primary ? 1 : 0]
    );

    return NextResponse.json({
      success: true,
      message: 'Image added successfully',
      imageId: result.insertId,
    });
  } catch (error) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

/**
 * GET /api/admin/images?productId=X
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

    const images = await query(
      'SELECT * FROM product_images WHERE product_id = ? ORDER BY display_order, created_at',
      [productId]
    );

    return NextResponse.json({ success: true, images });
  } catch (error) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
