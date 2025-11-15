import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { requireAuth } from '@/lib/auth';

/**
 * GET /api/admin/stats
 * Get dashboard statistics
 */
export async function GET() {
  try {
    await requireAuth();

    const [productCount] = await query('SELECT COUNT(*) as count FROM products');
    const [variantCount] = await query('SELECT COUNT(*) as count FROM product_variants');
    const [emiPlanCount] = await query('SELECT COUNT(*) as count FROM emi_plans');
    const [imageCount] = await query('SELECT COUNT(*) as count FROM product_images');

    return NextResponse.json({
      success: true,
      stats: {
        products: productCount.count,
        variants: variantCount.count,
        emiPlans: emiPlanCount.count,
        images: imageCount.count,
      },
    });
  } catch (error) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
