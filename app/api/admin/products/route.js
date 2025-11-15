import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { requireAuth } from '@/lib/auth';

/**
 * GET /api/admin/products
 * Get all products for admin
 */
export async function GET() {
  try {
    await requireAuth();

    const products = await query(`
      SELECT 
        p.*,
        COUNT(DISTINCT pv.id) as variant_count,
        COUNT(DISTINCT pi.id) as image_count
      FROM products p
      LEFT JOIN product_variants pv ON p.id = pv.product_id
      LEFT JOIN product_images pi ON p.id = pi.product_id
      GROUP BY p.id
      ORDER BY p.created_at DESC
    `);

    return NextResponse.json({ success: true, products });
  } catch (error) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

/**
 * POST /api/admin/products
 * Create new product
 */
export async function POST(request) {
  try {
    await requireAuth();
    const body = await request.json();
    
    const { name, slug, description, brand, category, specifications, is_active } = body;

    if (!name || !slug) {
      return NextResponse.json(
        { success: false, error: 'Name and slug are required' },
        { status: 400 }
      );
    }

    const result = await query(
      `INSERT INTO products (name, slug, description, brand, category, specifications, is_active) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        name, 
        slug, 
        description || null, 
        brand || null, 
        category || null,
        specifications || null,
        is_active !== undefined ? (is_active ? 1 : 0) : 1
      ]
    );

    return NextResponse.json({
      success: true,
      message: 'Product created successfully',
      productId: result.insertId,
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
