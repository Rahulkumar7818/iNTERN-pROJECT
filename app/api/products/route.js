import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

/**
 * GET /api/products
 * Fetch all products with their variants
 */
export async function GET() {
  try {
    // Fetch all products
    const products = await query(`
      SELECT 
        p.id,
        p.name,
        p.slug,
        p.description,
        p.brand,
        p.category
      FROM products p
      ORDER BY p.id
    `);

    // Fetch all variants for these products
    const productIds = products.map(p => p.id);
    
    if (productIds.length === 0) {
      return NextResponse.json({ products: [] });
    }

    const variants = await query(`
      SELECT 
        pv.id,
        pv.product_id,
        pv.variant_name,
        pv.color,
        pv.storage,
        pv.ram,
        pv.mrp,
        pv.final_price,
        pv.image_url,
        pv.stock_quantity,
        pv.is_available
      FROM product_variants pv
      WHERE pv.product_id IN (${productIds.join(',')})
      ORDER BY pv.final_price ASC
    `);

    // Group variants by product
    const productsWithVariants = products.map(product => ({
      ...product,
      variants: variants.filter(v => v.product_id === product.id),
    }));

    return NextResponse.json({
      success: true,
      count: productsWithVariants.length,
      products: productsWithVariants,
    });

  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch products',
        message: error.message,
      },
      { status: 500 }
    );
  }
}
