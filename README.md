# EMI Product Platform 🛒💳

A complete full-stack web application built with **Next.js 14 (App Router)** and **MySQL** for browsing smartphones and purchasing them through flexible EMI (Equated Monthly Installment) plans.

## 🌟 Live Demo

- **Frontend**: Deploy on [Vercel](https://vercel.com)
- **Database**: MySQL on [FreeSQLDatabase](https://freesqldatabase.com)

## ✨ Features

### Customer-Facing Features
- 🎯 **Dynamic Product Pages** - Each product has a unique URL (e.g., `/products/iphone-17-pro`)
- 🎨 **Multiple Variants** - Color, storage, and RAM options for each product
- 💰 **Flexible EMI Plans** - 0% interest, standard, and extended plans
- 💸 **Cashback Offers** - Instant cashback on select EMI plans
- 📱 **Responsive Design** - Mobile-first design using Tailwind CSS
- ⚡ **Server-Side Rendering** - Fast page loads with Next.js App Router
- 🔄 **Real-time Data** - All data fetched from MySQL database

### Admin Panel Features 🔐
- 🔐 **Secure Authentication** - NextAuth.js with credentials provider
- 📊 **Dashboard Analytics** - Real-time stats and quick actions
- ✏️ **Product Management** - Full CRUD operations for products
- 🎨 **Variant Management** - Manage colors, storage, pricing, and stock
- 🖼️ **Image Management** - Upload and organize product images with ordering
- 💳 **EMI Plan Management** - Configure flexible financing options
- 🔔 **Toast Notifications** - Real-time feedback on all actions
- 🎯 **User-Friendly UI** - Intuitive interface with modern design

## 🚀 Tech Stack

### Frontend & Backend
- **Framework**: Next.js 14 (App Router)
- **UI Library**: React 18
- **Styling**: Tailwind CSS
- **Authentication**: NextAuth.js 4.24.5
- **Notifications**: react-hot-toast 2.4.1

### Database & Security
- **Database**: MySQL 8.0
- **Query Client**: mysql2 (connection pooling)
- **Password Hashing**: bcryptjs
- **Session Management**: JWT tokens

### Deployment
- **Frontend**: Vercel
- **Database**: FreeSQLDatabase
- **Image Hosting**: Unsplash CDN

## 📁 Project Structure

```
iNTERN-pROJECT/
├── app/
│   ├── admin/                         # Admin Panel
│   │   ├── login/
│   │   │   └── page.jsx              # Admin login page
│   │   ├── products/
│   │   │   ├── page.jsx              # Product list
│   │   │   ├── new/
│   │   │   │   └── page.jsx          # Add new product
│   │   │   └── [id]/edit/
│   │   │       └── page.jsx          # Edit product
│   │   ├── variants/
│   │   │   └── page.jsx              # Variant management
│   │   ├── images/
│   │   │   └── page.jsx              # Image management
│   │   ├── emi-plans/
│   │   │   └── page.jsx              # EMI plan management
│   │   ├── layout.jsx                # Admin layout with navigation
│   │   └── page.jsx                  # Admin dashboard
│   ├── api/
│   │   ├── auth/
│   │   │   └── [...nextauth]/
│   │   │       └── route.js          # NextAuth configuration
│   │   ├── admin/
│   │   │   ├── products/
│   │   │   │   ├── route.js          # Admin: List/Create products
│   │   │   │   └── [id]/route.js     # Admin: Get/Update/Delete product
│   │   │   ├── variants/
│   │   │   │   ├── route.js          # Admin: List/Create variants
│   │   │   │   └── [id]/route.js     # Admin: Get/Update/Delete variant
│   │   │   ├── images/
│   │   │   │   ├── route.js          # Admin: Add/List images
│   │   │   │   └── [id]/route.js     # Admin: Update/Delete image
│   │   │   ├── emi-plans/
│   │   │   │   ├── route.js          # Admin: Create/List EMI plans
│   │   │   │   └── [id]/route.js     # Admin: Get/Update/Delete plan
│   │   │   └── stats/
│   │   │       └── route.js          # Dashboard statistics
│   │   └── products/
│   │       ├── route.js              # GET all products (public)
│   │       └── [slug]/
│   │           └── route.js          # GET single product (public)
│   ├── products/
│   │   └── [slug]/
│   │       └── page.jsx              # Product detail page
│   ├── layout.jsx                     # Root layout
│   ├── page.jsx                       # Homepage (product listing)
│   └── globals.css                    # Global styles
├── components/
│   ├── ProductCard.jsx                # Product card for listing
│   ├── VariantSelector.jsx            # Variant selection UI
│   ├── EMIPlanCard.jsx                # EMI plan card with details
│   ├── ProceedButton.jsx              # Checkout button
│   └── LoadingSpinner.jsx             # Loading state
├── lib/
│   ├── db.js                          # MySQL connection pool
│   └── auth.js                        # Authentication helpers
├── database/
│   ├── schema.sql                     # Main database schema
│   ├── seed.sql                       # Sample data
│   ├── admin-schema.sql               # Admin & images tables
│   ├── script.js                      # Main setup script
│   └── admin-setup.js                 # Admin setup script
├── .env.local                         # Environment variables
├── next.config.js                     # Next.js configuration
├── tailwind.config.js                 # Tailwind CSS configuration
├── postcss.config.js                  # PostCSS configuration
├── package.json                       # Dependencies
├── README.md                          # Main documentation
└── ADMIN_PANEL.md                     # Admin panel documentation
```

## 🗄️ Database Schema

### Tables

#### 1. `products`
| Column | Type | Description |
|--------|------|-------------|
| id | INT (PK) | Product ID |
| name | VARCHAR(255) | Product name |
| slug | VARCHAR(255) UNIQUE | URL slug |
| description | TEXT | Product description |
| brand | VARCHAR(100) | Brand name |
| category | VARCHAR(100) | Category |
| created_at | TIMESTAMP | Creation time |
| updated_at | TIMESTAMP | Last update time |

#### 2. `product_variants`
| Column | Type | Description |
|--------|------|-------------|
| id | INT (PK) | Variant ID |
| product_id | INT (FK) | Reference to products |
| variant_name | VARCHAR(255) | Full variant name |
| color | VARCHAR(50) | Color option |
| storage | VARCHAR(50) | Storage capacity |
| ram | VARCHAR(50) | RAM capacity |
| mrp | DECIMAL(10,2) | Maximum Retail Price |
| final_price | DECIMAL(10,2) | Selling price |
| image_url | TEXT | Product image URL |
| stock_quantity | INT | Available stock |
| is_available | BOOLEAN | Availability status |
| created_at | TIMESTAMP | Creation time |
| updated_at | TIMESTAMP | Last update time |

#### 3. `emi_plans`
| Column | Type | Description |
|--------|------|-------------|
| id | INT (PK) | EMI plan ID |
| variant_id | INT (FK) | Reference to product_variants |
| tenure_months | INT | EMI duration in months |
| monthly_installment | DECIMAL(10,2) | Monthly payment amount |
| interest_rate | DECIMAL(5,2) | Interest rate (%) |
| processing_fee | DECIMAL(10,2) | One-time processing fee |
| total_amount | DECIMAL(10,2) | Total payable amount |
| cashback_amount | DECIMAL(10,2) | Cashback offer |
| cashback_description | VARCHAR(255) | Cashback details |
| plan_name | VARCHAR(100) | Plan display name |
| is_popular | BOOLEAN | Popular plan badge |
| created_at | TIMESTAMP | Creation time |

### Database Relationships

```
products (1) ──< (N) product_variants
product_variants (1) ──< (N) emi_plans
```

## 🛠️ Setup Instructions

### Prerequisites

- Node.js 18+ installed
- MySQL database access (provided credentials)
- Git

### Step 1: Clone the Repository

```powershell
git clone <your-repo-url>
cd iNTERN-pROJECT
```

### Step 2: Install Dependencies

```powershell
npm install
```

### Step 3: Configure Environment Variables

Create/verify `.env.local` file with these values:

```env
# Database Configuration
DB_HOST=sql12.freesqldatabase.com
DB_USER=sql12807733
DB_PASSWORD=fhPvT2nV51
DB_NAME=sql12807733
DB_PORT=3306

# NextAuth Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-super-secret-key-change-this-in-production
```

Generate a NEXTAUTH_SECRET:
```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

### Step 4: Setup Database

#### Option A: Using Setup Scripts (Recommended)

```powershell
# Setup main database (products, variants, EMI plans)
node database/script.js

# Setup admin database (admin users, product images)
node database/admin-setup.js
```

#### Option B: Manual MySQL Setup

```powershell
# Connect to database
mysql -h sql12.freesqldatabase.com -u sql12807733 -p sql12807733

# Run schema files
mysql -h sql12.freesqldatabase.com -u sql12807733 -p sql12807733 < database/schema.sql
mysql -h sql12.freesqldatabase.com -u sql12807733 -p sql12807733 < database/seed.sql
mysql -h sql12.freesqldatabase.com -u sql12807733 -p sql12807733 < database/admin-schema.sql
```

### Step 5: Run Development Server

```powershell
npm run dev
```

### Step 6: Access the Application

- **Customer Site**: http://localhost:3000
- **Admin Panel**: http://localhost:3000/admin/login
  - Username: `admin`
  - Password: `admin123`

The application will be available at `http://localhost:3000`

## 📡 API Endpoints

### Public API (Customer-Facing)

#### 1. Get All Products

**Endpoint**: `GET /api/products`

**Response**:
```json
{
  "success": true,
  "count": 3,
  "products": [
    {
      "id": 1,
      "name": "iPhone 17 Pro",
      "slug": "iphone-17-pro",
      "description": "The latest iPhone...",
      "brand": "Apple",
      "category": "Smartphone",
      "variants": [
        {
          "id": 1,
          "product_id": 1,
          "variant_name": "iPhone 17 Pro - Titanium Blue 256GB",
          "color": "Titanium Blue",
          "storage": "256GB",
          "ram": "8GB",
          "mrp": "134900.00",
          "final_price": "129900.00",
          "image_url": "https://...",
          "stock_quantity": 25,
          "is_available": 1
        }
      ]
    }
  ]
}
```

### Admin API (Protected)

All admin API routes require authentication. Include session token in requests.

#### Products
- `GET /api/admin/products` - List all products
- `POST /api/admin/products` - Create product
- `GET /api/admin/products/[id]` - Get product by ID
- `PUT /api/admin/products/[id]` - Update product
- `DELETE /api/admin/products/[id]` - Delete product

#### Variants
- `GET /api/admin/variants?productId={id}` - List variants
- `POST /api/admin/variants` - Create variant
- `PUT /api/admin/variants/[id]` - Update variant
- `DELETE /api/admin/variants/[id]` - Delete variant

#### Images
- `GET /api/admin/images?productId={id}` - List images
- `POST /api/admin/images` - Add image
- `PUT /api/admin/images/[id]` - Update image
- `DELETE /api/admin/images/[id]` - Delete image

#### EMI Plans
- `GET /api/admin/emi-plans?variantId={id}` - List plans
- `POST /api/admin/emi-plans` - Create plan
- `PUT /api/admin/emi-plans/[id]` - Update plan
- `DELETE /api/admin/emi-plans/[id]` - Delete plan

#### Dashboard
- `GET /api/admin/stats` - Get dashboard statistics

**See [ADMIN_PANEL.md](./ADMIN_PANEL.md) for complete admin documentation.**

### 2. Get Single Product by Slug

**Endpoint**: `GET /api/products/:slug`

**Example**: `GET /api/products/iphone-17-pro`

**Response**:
```json
{
  "success": true,
  "product": {
    "id": 1,
    "name": "iPhone 17 Pro",
    "slug": "iphone-17-pro",
    "description": "The latest iPhone...",
    "brand": "Apple",
    "category": "Smartphone",
    "variants": [
      {
        "id": 1,
        "variant_name": "iPhone 17 Pro - Titanium Blue 256GB",
        "color": "Titanium Blue",
        "storage": "256GB",
        "ram": "8GB",
        "mrp": "134900.00",
        "final_price": "129900.00",
        "image_url": "https://...",
        "stock_quantity": 25,
        "is_available": 1,
        "emi_plans": [
          {
            "id": 1,
            "variant_id": 1,
            "tenure_months": 3,
            "monthly_installment": "43300.00",
            "interest_rate": "0.00",
            "processing_fee": "0.00",
            "total_amount": "129900.00",
            "cashback_amount": "1000.00",
            "cashback_description": "Instant cashback on No Cost EMI",
            "plan_name": "3 Months No Cost EMI",
            "is_popular": 1
          }
        ]
      }
    ]
  }
}
```

## 🎨 UI Components

### ProductCard
- Displays product image, name, brand
- Shows starting price and discount
- Multiple variant indicators
- EMI starting price preview

### VariantSelector
- Radio button selection
- Color, storage, RAM display
- Price and discount info
- Stock availability status

### EMIPlanCard
- Monthly installment (prominent)
- Tenure in months
- Interest rate and total amount
- Processing fee display
- Cashback badges
- Popular plan indicator

### ProceedButton
- Sticky bottom bar
- EMI summary display
- Checkout action
- Disabled state when no plan selected

## 🚀 Deployment Guide

### Deploy to Vercel

1. **Push code to GitHub**:
```powershell
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-github-repo>
git push -u origin main
```

2. **Deploy on Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Add environment variables:
     ```
     DB_HOST=sql12.freesqldatabase.com
     DB_USER=sql12807733
     DB_PASSWORD=HSkUmkbd3p
     DB_NAME=sql12807733
     DB_PORT=3306
     NEXT_PUBLIC_BASE_URL=https://your-app.vercel.app
     ```
   - Click "Deploy"

3. **Verify deployment**:
   - Check `/api/products` endpoint
   - Test product pages
   - Verify database connectivity

### Alternative: Railway MySQL

If you want to migrate to Railway:

1. Create account on [railway.app](https://railway.app)
2. Create new MySQL database
3. Export data from FreeSQLDatabase
4. Import to Railway database
5. Update environment variables in Vercel

## 📊 Sample Data

The application includes:
- **3 Products**: iPhone 17 Pro, Samsung Galaxy S24 Ultra, Google Pixel 9 Pro
- **8 Variants** total (2-3 per product)
- **35+ EMI Plans** across all variants
- Plans ranging from 3 to 18 months
- 0% interest and standard interest options
- Cashback offers on select plans

## 🧪 Testing

### Test the API

```powershell
# Test products endpoint
curl http://localhost:3000/api/products

# Test single product
curl http://localhost:3000/api/products/iphone-17-pro
```

### Test the Frontend

1. Visit `http://localhost:3000`
2. Click on any product card
3. Select a variant
4. Choose an EMI plan
5. Click "Proceed to Checkout"

## 🐛 Troubleshooting

### Database Connection Issues

```javascript
// Check connection in lib/db.js
// Enable debug logging
console.log('DB Config:', {
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  database: process.env.DB_NAME,
});
```

### Images Not Loading

- Verify image URLs in database
- Check Next.js `next.config.js` for image domains
- Ensure Unsplash URLs are accessible

### API Returns Empty Data

- Verify database is seeded: `SELECT COUNT(*) FROM products;`
- Check API route logs in terminal
- Verify environment variables are loaded

## 📝 Notes

- All prices are in Indian Rupees (₹)
- Images are hosted on Unsplash CDN
- No authentication required (demo app)
- EMI calculations are illustrative
- Processing fees and interest rates are sample values

## 🤝 Contributing

This is an assignment project. For production use:
- Add user authentication
- Implement payment gateway
- Add order management
- Include admin panel
- Add product reviews
- Implement search and filters

## 📄 License

This project is created for educational purposes.

## 👨‍💻 Developer

Built with ❤️ using Next.js and MySQL

---

**Need Help?** 
- Check the API endpoints at `/api/products`
- Review database schema in `database/schema.sql`
- Inspect sample data in `database/seed.sql`
