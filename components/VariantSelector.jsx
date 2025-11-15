'use client';

import Image from 'next/image';

export default function VariantSelector({ variants, selectedVariant, onSelect }) {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-800">Choose Variant</h3>
      
      <div className="grid grid-cols-1 gap-3">
        {variants.map((variant) => {
          const isSelected = selectedVariant?.id === variant.id;
          const discount = Math.round(((variant.mrp - variant.final_price) / variant.mrp) * 100);
          
          return (
            <div
              key={variant.id}
              onClick={() => onSelect(variant)}
              className={`border-2 rounded-xl p-4 cursor-pointer transition-all duration-200 ${
                isSelected
                  ? 'border-primary bg-primary/5 shadow-md'
                  : 'border-gray-200 hover:border-primary/50 hover:shadow-sm'
              } ${!variant.is_available ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <div className="flex items-center gap-4">
                {/* Radio Button */}
                <div className="flex-shrink-0">
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      isSelected ? 'border-primary bg-primary' : 'border-gray-300'
                    }`}
                  >
                    {isSelected && <div className="w-2 h-2 bg-white rounded-full" />}
                  </div>
                </div>

                {/* Variant Image (small) */}
                <div className="relative w-16 h-16 bg-gray-50 rounded-lg overflow-hidden flex-shrink-0">
                  {variant.image_url && (
                    <Image
                      src={variant.image_url}
                      alt={variant.variant_name}
                      fill
                      className="object-contain p-1"
                      sizes="64px"
                    />
                  )}
                </div>

                {/* Variant Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-800 text-sm mb-1">
                        {variant.color}
                      </h4>
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <span className="bg-gray-100 px-2 py-0.5 rounded">{variant.storage}</span>
                        {variant.ram && (
                          <span className="bg-gray-100 px-2 py-0.5 rounded">{variant.ram} RAM</span>
                        )}
                      </div>
                    </div>

                    {/* Price */}
                    <div className="text-right">
                      <div className="flex items-baseline gap-1">
                        <span className="text-lg font-bold text-gray-900">
                          ₹{variant.final_price.toLocaleString('en-IN')}
                        </span>
                      </div>
                      {discount > 0 && (
                        <div className="flex items-center gap-1 justify-end">
                          <span className="text-xs text-gray-400 line-through">
                            ₹{variant.mrp.toLocaleString('en-IN')}
                          </span>
                          <span className="text-xs text-green-600 font-semibold">
                            {discount}% off
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Stock Status */}
                  {variant.is_available ? (
                    <p className="text-xs text-green-600 mt-1">
                      ✓ In Stock ({variant.stock_quantity} units)
                    </p>
                  ) : (
                    <p className="text-xs text-red-600 mt-1">✗ Out of Stock</p>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
