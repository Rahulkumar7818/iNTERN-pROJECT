import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { requireAuth } from '@/lib/auth';

/**
 * GET /api/admin/products/[id]
 * Get single product with all details
 */
export async function GET(request, { params }) {
  try {
    await requireAuth();
    const { id } = params;

    const products = await query(
      'SELECT * FROM products WHERE id = ?',
      [id]
    );

    if (products.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Product not found' },
        { status: 404 }
      );
    }

    const product = products[0];

    // Get variants
    const variants = await query(
      'SELECT * FROM product_variants WHERE product_id = ? ORDER BY created_at',
      [id]
    );

    // Get images
    const images = await query(
      'SELECT * FROM product_images WHERE product_id = ? ORDER BY display_order, created_at',
      [id]
    );

    return NextResponse.json({
      success: true,
      product: { ...product, variants, images },
    });
  } catch (error) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

/**
 * PUT /api/admin/products/[id]
 * Update product
 */
export async function PUT(request, { params }) {
  try {
    await requireAuth();
    const { id } = params;
    const body = await request.json();

    const { name, slug, description, brand, category, specifications, is_active } = body;

    await query(
      `UPDATE products 
       SET name = ?, slug = ?, description = ?, brand = ?, category = ?, specifications = ?, is_active = ?
       WHERE id = ?`,
      [name, slug, description, brand, category, specifications || null, is_active ? 1 : 0, id]
    );

    return NextResponse.json({
      success: true,
      message: 'Product updated successfully',
    });
  } catch (error) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }
    if (error.code === 'ER_DUP_ENTRY') {
      return NextResponse.json(
        { success: false, error: 'Product with this slug already exists' },
        { status: 400 }
      );
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

/**
 * DELETE /api/admin/products/[id]
 * Delete product (cascade deletes variants, images, EMI plans)
 */
export async function DELETE(request, { params }) {
  try {
    await requireAuth();
    const { id } = params;

    await query('DELETE FROM products WHERE id = ?', [id]);

    return NextResponse.json({
      success: true,
      message: 'Product deleted successfully',
    });
  } catch (error) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
