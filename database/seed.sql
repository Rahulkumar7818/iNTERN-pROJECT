-- Seed Data for EMI Product Platform

-- Insert Products
INSERT INTO products (name, slug, description, brand, category) VALUES
('iPhone 17 Pro', 'iphone-17-pro', 'The latest iPhone with groundbreaking A18 Bionic chip and advanced camera system', 'Apple', 'Smartphone'),
('Samsung Galaxy S24 Ultra', 'samsung-s24-ultra', 'Premium flagship with S Pen, exceptional display and powerful AI features', 'Samsung', 'Smartphone'),
('Google Pixel 9 Pro', 'google-pixel-9-pro', 'Pure Android experience with best-in-class computational photography', 'Google', 'Smartphone');

-- Insert Product Variants for iPhone 17 Pro
INSERT INTO product_variants (product_id, variant_name, color, storage, ram, mrp, final_price, image_url, stock_quantity) VALUES
(1, 'iPhone 17 Pro - Titanium Blue 256GB', 'Titanium Blue', '256GB', '8GB', 134900.00, 129900.00, 'https://images.unsplash.com/photo-1696446702683-664d47b855c0?w=800&q=80', 25),
(1, 'iPhone 17 Pro - Natural Titanium 512GB', 'Natural Titanium', '512GB', '8GB', 154900.00, 149900.00, 'https://images.unsplash.com/photo-1678652197950-eb3c4839e1a3?w=800&q=80', 18),
(1, 'iPhone 17 Pro - Desert Titanium 1TB', 'Desert Titanium', '1TB', '8GB', 184900.00, 179900.00, 'https://images.unsplash.com/photo-1592286927505-2fd0ab50d0b8?w=800&q=80', 12);

-- Insert Product Variants for Samsung Galaxy S24 Ultra
INSERT INTO product_variants (product_id, variant_name, color, storage, ram, mrp, final_price, image_url, stock_quantity) VALUES
(2, 'Samsung S24 Ultra - Titanium Gray 256GB', 'Titanium Gray', '256GB', '12GB', 129999.00, 119999.00, 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800&q=80', 30),
(2, 'Samsung S24 Ultra - Titanium Violet 512GB', 'Titanium Violet', '512GB', '12GB', 139999.00, 134999.00, 'https://images.unsplash.com/photo-1602526212990-fa0fe5dd0dc8?w=800&q=80', 22),
(2, 'Samsung S24 Ultra - Titanium Black 1TB', 'Titanium Black', '1TB', '12GB', 159999.00, 154999.00, 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80', 15);

-- Insert Product Variants for Google Pixel 9 Pro
INSERT INTO product_variants (product_id, variant_name, color, storage, ram, mrp, final_price, image_url, stock_quantity) VALUES
(3, 'Google Pixel 9 Pro - Obsidian 256GB', 'Obsidian', '256GB', '12GB', 109999.00, 99999.00, 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&q=80', 28),
(3, 'Google Pixel 9 Pro - Porcelain 512GB', 'Porcelain', '512GB', '12GB', 119999.00, 109999.00, 'https://images.unsplash.com/photo-1635241161466-541f065683ba?w=800&q=80', 20);

-- Insert EMI Plans for iPhone 17 Pro - Titanium Blue 256GB (variant_id: 1)
INSERT INTO emi_plans (variant_id, tenure_months, monthly_installment, interest_rate, processing_fee, total_amount, cashback_amount, cashback_description, plan_name, is_popular) VALUES
(1, 3, 43300.00, 0.00, 0.00, 129900.00, 1000.00, 'Instant cashback on No Cost EMI', '3 Months No Cost EMI', TRUE),
(1, 6, 21650.00, 0.00, 0.00, 129900.00, 2000.00, 'Instant cashback on 6 month plan', '6 Months No Cost EMI', FALSE),
(1, 9, 14988.89, 8.50, 500.00, 135400.00, 0.00, NULL, '9 Months Standard EMI', FALSE),
(1, 12, 11658.33, 12.00, 750.00, 140650.00, 0.00, NULL, '12 Months Standard EMI', FALSE),
(1, 18, 8344.44, 14.50, 1000.00, 151200.00, 0.00, NULL, '18 Months Extended EMI', FALSE);

-- Insert EMI Plans for iPhone 17 Pro - Natural Titanium 512GB (variant_id: 2)
INSERT INTO emi_plans (variant_id, tenure_months, monthly_installment, interest_rate, processing_fee, total_amount, cashback_amount, cashback_description, plan_name, is_popular) VALUES
(2, 3, 49966.67, 0.00, 0.00, 149900.00, 1500.00, 'Instant cashback on No Cost EMI', '3 Months No Cost EMI', TRUE),
(2, 6, 24983.33, 0.00, 0.00, 149900.00, 2500.00, 'Instant cashback on 6 month plan', '6 Months No Cost EMI', FALSE),
(2, 9, 17311.11, 8.50, 600.00, 156500.00, 0.00, NULL, '9 Months Standard EMI', FALSE),
(2, 12, 13458.33, 12.00, 850.00, 162350.00, 0.00, NULL, '12 Months Standard EMI', FALSE);

-- Insert EMI Plans for iPhone 17 Pro - Desert Titanium 1TB (variant_id: 3)
INSERT INTO emi_plans (variant_id, tenure_months, monthly_installment, interest_rate, processing_fee, total_amount, cashback_amount, cashback_description, plan_name, is_popular) VALUES
(3, 3, 59966.67, 0.00, 0.00, 179900.00, 2000.00, 'Instant cashback on No Cost EMI', '3 Months No Cost EMI', TRUE),
(3, 6, 29983.33, 0.00, 0.00, 179900.00, 3000.00, 'Instant cashback on 6 month plan', '6 Months No Cost EMI', FALSE),
(3, 9, 20777.78, 8.50, 700.00, 187900.00, 0.00, NULL, '9 Months Standard EMI', FALSE),
(3, 12, 16158.33, 12.00, 950.00, 194850.00, 0.00, NULL, '12 Months Standard EMI', FALSE);

-- Insert EMI Plans for Samsung S24 Ultra - Titanium Gray 256GB (variant_id: 4)
INSERT INTO emi_plans (variant_id, tenure_months, monthly_installment, interest_rate, processing_fee, total_amount, cashback_amount, cashback_description, plan_name, is_popular) VALUES
(4, 3, 39999.67, 0.00, 0.00, 119999.00, 1200.00, 'Instant cashback on No Cost EMI', '3 Months No Cost EMI', TRUE),
(4, 6, 19999.83, 0.00, 0.00, 119999.00, 2000.00, 'Instant cashback on 6 month plan', '6 Months No Cost EMI', FALSE),
(4, 9, 13888.89, 8.50, 500.00, 125500.00, 0.00, NULL, '9 Months Standard EMI', FALSE),
(4, 12, 10799.92, 12.00, 700.00, 130299.00, 0.00, NULL, '12 Months Standard EMI', FALSE),
(4, 18, 7722.22, 14.50, 900.00, 139900.00, 0.00, NULL, '18 Months Extended EMI', FALSE);

-- Insert EMI Plans for Samsung S24 Ultra - Titanium Violet 512GB (variant_id: 5)
INSERT INTO emi_plans (variant_id, tenure_months, monthly_installment, interest_rate, processing_fee, total_amount, cashback_amount, cashback_description, plan_name, is_popular) VALUES
(5, 3, 44999.67, 0.00, 0.00, 134999.00, 1500.00, 'Instant cashback on No Cost EMI', '3 Months No Cost EMI', TRUE),
(5, 6, 22499.83, 0.00, 0.00, 134999.00, 2500.00, 'Instant cashback on 6 month plan', '6 Months No Cost EMI', FALSE),
(5, 9, 15611.11, 8.50, 550.00, 141100.00, 0.00, NULL, '9 Months Standard EMI', FALSE),
(5, 12, 12149.92, 12.00, 800.00, 146599.00, 0.00, NULL, '12 Months Standard EMI', FALSE);

-- Insert EMI Plans for Samsung S24 Ultra - Titanium Black 1TB (variant_id: 6)
INSERT INTO emi_plans (variant_id, tenure_months, monthly_installment, interest_rate, processing_fee, total_amount, cashback_amount, cashback_description, plan_name, is_popular) VALUES
(6, 3, 51666.33, 0.00, 0.00, 154999.00, 2000.00, 'Instant cashback on No Cost EMI', '3 Months No Cost EMI', TRUE),
(6, 6, 25833.17, 0.00, 0.00, 154999.00, 3000.00, 'Instant cashback on 6 month plan', '6 Months No Cost EMI', FALSE),
(6, 9, 17944.44, 8.50, 650.00, 162150.00, 0.00, NULL, '9 Months Standard EMI', FALSE),
(6, 12, 13958.25, 12.00, 900.00, 168399.00, 0.00, NULL, '12 Months Standard EMI', FALSE);

-- Insert EMI Plans for Google Pixel 9 Pro - Obsidian 256GB (variant_id: 7)
INSERT INTO emi_plans (variant_id, tenure_months, monthly_installment, interest_rate, processing_fee, total_amount, cashback_amount, cashback_description, plan_name, is_popular) VALUES
(7, 3, 33333.00, 0.00, 0.00, 99999.00, 1000.00, 'Instant cashback on No Cost EMI', '3 Months No Cost EMI', TRUE),
(7, 6, 16666.50, 0.00, 0.00, 99999.00, 1500.00, 'Instant cashback on 6 month plan', '6 Months No Cost EMI', FALSE),
(7, 9, 11555.56, 8.50, 450.00, 104450.00, 0.00, NULL, '9 Months Standard EMI', FALSE),
(7, 12, 8999.92, 12.00, 600.00, 108599.00, 0.00, NULL, '12 Months Standard EMI', FALSE),
(7, 18, 6444.44, 14.50, 800.00, 116800.00, 0.00, NULL, '18 Months Extended EMI', FALSE);

-- Insert EMI Plans for Google Pixel 9 Pro - Porcelain 512GB (variant_id: 8)
INSERT INTO emi_plans (variant_id, tenure_months, monthly_installment, interest_rate, processing_fee, total_amount, cashback_amount, cashback_description, plan_name, is_popular) VALUES
(8, 3, 36666.33, 0.00, 0.00, 109999.00, 1200.00, 'Instant cashback on No Cost EMI', '3 Months No Cost EMI', TRUE),
(8, 6, 18333.17, 0.00, 0.00, 109999.00, 2000.00, 'Instant cashback on 6 month plan', '6 Months No Cost EMI', FALSE),
(8, 9, 12711.11, 8.50, 500.00, 114900.00, 0.00, NULL, '9 Months Standard EMI', FALSE),
(8, 12, 9899.92, 12.00, 700.00, 119499.00, 0.00, NULL, '12 Months Standard EMI', FALSE);
