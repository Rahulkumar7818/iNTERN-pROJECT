import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { requireAuth } from '@/lib/auth';

/**
 * PUT /api/admin/images/[id]
 */
export async function PUT(request, { params }) {
  try {
    await requireAuth();
    const { id } = params;
    const body = await request.json();

    const { image_url, display_order, is_primary } = body;

    await query(
      'UPDATE product_images SET image_url = ?, display_order = ?, is_primary = ? WHERE id = ?',
      [image_url, display_order, is_primary ? 1 : 0, id]
    );

    return NextResponse.json({
      success: true,
      message: 'Image updated successfully',
    });
  } catch (error) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

/**
 * DELETE /api/admin/images/[id]
 */
export async function DELETE(request, { params }) {
  try {
    await requireAuth();
    const { id } = params;

    await query('DELETE FROM product_images WHERE id = ?', [id]);

    return NextResponse.json({
      success: true,
      message: 'Image deleted successfully',
    });
  } catch (error) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
