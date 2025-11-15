-- Database Schema for EMI Product Platform
-- Drop tables if they exist (for clean setup)
DROP TABLE IF EXISTS emi_plans;
DROP TABLE IF EXISTS product_variants;
DROP TABLE IF EXISTS products;

-- Products table
CREATE TABLE products (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  description TEXT,
  brand VARCHAR(100),
  category VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Product Variants table
CREATE TABLE product_variants (
  id INT PRIMARY KEY AUTO_INCREMENT,
  product_id INT NOT NULL,
  variant_name VARCHAR(255) NOT NULL,
  color VARCHAR(50),
  storage VARCHAR(50),
  ram VARCHAR(50),
  mrp DECIMAL(10, 2) NOT NULL,
  final_price DECIMAL(10, 2) NOT NULL,
  image_url TEXT,
  stock_quantity INT DEFAULT 0,
  is_available BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- EMI Plans table
CREATE TABLE emi_plans (
  id INT PRIMARY KEY AUTO_INCREMENT,
  variant_id INT NOT NULL,
  tenure_months INT NOT NULL,
  monthly_installment DECIMAL(10, 2) NOT NULL,
  interest_rate DECIMAL(5, 2) DEFAULT 0,
  processing_fee DECIMAL(10, 2) DEFAULT 0,
  total_amount DECIMAL(10, 2) NOT NULL,
  cashback_amount DECIMAL(10, 2) DEFAULT 0,
  cashback_description VARCHAR(255),
  plan_name VARCHAR(100),
  is_popular BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (variant_id) REFERENCES product_variants(id) ON DELETE CASCADE
);

-- Indexes for better query performance
CREATE INDEX idx_products_slug ON products(slug);
CREATE INDEX idx_product_variants_product_id ON product_variants(product_id);
CREATE INDEX idx_emi_plans_variant_id ON emi_plans(variant_id);
