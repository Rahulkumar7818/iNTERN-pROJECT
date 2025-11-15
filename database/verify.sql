-- Quick verification queries to check database setup

-- Check if products table exists and has data
SELECT 'Products Count:' as Info, COUNT(*) as Count FROM products;

-- Check if product_variants table exists and has data
SELECT 'Product Variants Count:' as Info, COUNT(*) as Count FROM product_variants;

-- Check if emi_plans table exists and has data
SELECT 'EMI Plans Count:' as Info, COUNT(*) as Count FROM emi_plans;

-- Show all products with variant count
SELECT 
    p.id,
    p.name,
    p.slug,
    p.brand,
    COUNT(pv.id) as variant_count
FROM products p
LEFT JOIN product_variants pv ON p.id = pv.product_id
GROUP BY p.id, p.name, p.slug, p.brand;

-- Show products with their cheapest variant
SELECT 
    p.name as product_name,
    p.slug,
    MIN(pv.final_price) as starting_price,
    COUNT(DISTINCT pv.id) as variants,
    COUNT(DISTINCT ep.id) as total_emi_plans
FROM products p
LEFT JOIN product_variants pv ON p.id = pv.product_id
LEFT JOIN emi_plans ep ON pv.id = ep.variant_id
GROUP BY p.id, p.name, p.slug;
