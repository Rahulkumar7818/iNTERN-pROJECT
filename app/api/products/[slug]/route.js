import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

/**
 * GET /api/products/[slug]
 * Fetch single product with all variants and EMI plans
 */
export async function GET(request, { params }) {
  try {
    const { slug } = params;

    // Fetch product by slug
    const products = await query(
      `SELECT 
        p.id,
        p.name,
        p.slug,
        p.description,
        p.brand,
        p.category
      FROM products p
      WHERE p.slug = ?
      LIMIT 1`,
      [slug]
    );

    if (products.length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'Product not found',
        },
        { status: 404 }
      );
    }

    const product = products[0];

    // Fetch all variants for this product
    const variants = await query(
      `SELECT 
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
      WHERE pv.product_id = ?
      ORDER BY pv.final_price ASC`,
      [product.id]
    );

    // Fetch EMI plans for all variants
    const variantIds = variants.map(v => v.id);
    
    let emiPlans = [];
    if (variantIds.length > 0) {
      emiPlans = await query(
        `SELECT 
          ep.id,
          ep.variant_id,
          ep.tenure_months,
          ep.monthly_installment,
          ep.interest_rate,
          ep.processing_fee,
          ep.total_amount,
          ep.cashback_amount,
          ep.cashback_description,
          ep.plan_name,
          ep.is_popular
        FROM emi_plans ep
        WHERE ep.variant_id IN (${variantIds.join(',')})
        ORDER BY ep.tenure_months ASC`
      );
    }

    // Attach EMI plans to each variant
    const variantsWithEMI = variants.map(variant => ({
      ...variant,
      emi_plans: emiPlans.filter(plan => plan.variant_id === variant.id),
    }));

    return NextResponse.json({
      success: true,
      product: {
        ...product,
        variants: variantsWithEMI,
      },
    });

  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch product details',
        message: error.message,
      },
      { status: 500 }
    );
  }
}
