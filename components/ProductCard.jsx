'use client';

import Link from 'next/link';
import Image from 'next/image';

export default function ProductCard({ product }) {
  // Get the cheapest variant for display
  const cheapestVariant = product.variants?.reduce((min, variant) => 
    variant.final_price < min.final_price ? variant : min
  , product.variants[0]);

  const discount = cheapestVariant 
    ? Math.round(((cheapestVariant.mrp - cheapestVariant.final_price) / cheapestVariant.mrp) * 100)
    : 0;

  return (
    <Link href={`/products/${product.slug}`}>
      <div className="group bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 cursor-pointer">
        {/* Product Image */}
        <div className="relative h-72 bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
          {cheapestVariant?.image_url && (
            <Image
              src={cheapestVariant.image_url}
              alt={product.name}
              fill
              className="object-contain p-6 group-hover:scale-110 transition-transform duration-300"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          )}
          {discount > 0 && (
            <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
              {discount}% OFF
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="p-6">
          {/* Brand */}
          <p className="text-sm text-gray-500 font-medium mb-1">{product.brand}</p>
          
          {/* Product Name */}
          <h3 className="text-xl font-bold text-gray-800 mb-3 line-clamp-2 group-hover:text-primary transition-colors">
            {product.name}
          </h3>

          {/* Variants Count */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex -space-x-2">
              {product.variants?.slice(0, 3).map((variant, idx) => (
                <div
                  key={idx}
                  className="w-6 h-6 rounded-full border-2 border-white bg-gradient-to-br from-gray-200 to-gray-300"
                  title={variant.color}
                />
              ))}
            </div>
            <span className="text-sm text-gray-600">
              {product.variants?.length} {product.variants?.length === 1 ? 'variant' : 'variants'}
            </span>
          </div>

          {/* Price Section */}
          <div className="space-y-2 mb-4">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-gray-900">
                ₹{cheapestVariant?.final_price?.toLocaleString('en-IN')}
              </span>
              {cheapestVariant && cheapestVariant.mrp > cheapestVariant.final_price && (
                <span className="text-sm text-gray-400 line-through">
                  ₹{cheapestVariant.mrp.toLocaleString('en-IN')}
                </span>
              )}
            </div>
            <p className="text-sm text-gray-600">Starting price</p>
          </div>

          {/* EMI Info */}
          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-3 border border-primary/20">
            <p className="text-sm font-semibold text-primary">
              EMI starts at ₹{Math.round(cheapestVariant?.final_price / 12).toLocaleString('en-IN')}/month
            </p>
            <p className="text-xs text-gray-600 mt-1">No cost EMI available</p>
          </div>

          {/* View Details Button */}
          <button className="w-full mt-4 bg-primary text-white py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors group-hover:shadow-lg">
            View Details & EMI Plans
          </button>
        </div>
      </div>
    </Link>
  );
}
