'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import VariantSelector from '@/components/VariantSelector';
import EMIPlanCard from '@/components/EMIPlanCard';
import ProceedButton from '@/components/ProceedButton';
import LoadingSpinner from '@/components/LoadingSpinner';

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params.slug;

  const [product, setProduct] = useState(null);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchProduct() {
      try {
        setLoading(true);
        const res = await fetch(`/api/products/${slug}`);
        
        if (!res.ok) {
          throw new Error('Product not found');
        }

        const data = await res.json();
        
        if (data.success && data.product) {
          setProduct(data.product);
          // Auto-select first variant
          if (data.product.variants && data.product.variants.length > 0) {
            setSelectedVariant(data.product.variants[0]);
          }
        } else {
          throw new Error(data.error || 'Failed to load product');
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    if (slug) {
      fetchProduct();
    }
  }, [slug]);

  // Reset selected plan when variant changes
  useEffect(() => {
    setSelectedPlan(null);
  }, [selectedVariant]);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-red-600 mb-4">Error</h1>
        <p className="text-gray-600">{error}</p>
        <a href="/" className="inline-block mt-6 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90">
          Back to Home
        </a>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-600 mb-4">Product Not Found</h1>
        <a href="/" className="inline-block mt-6 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90">
          Back to Home
        </a>
      </div>
    );
  }

  const discount = selectedVariant 
    ? Math.round(((selectedVariant.mrp - selectedVariant.final_price) / selectedVariant.mrp) * 100)
    : 0;

  return (
    <div className="min-h-screen pb-32">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="text-sm text-gray-600">
            <a href="/" className="hover:text-primary">Home</a>
            <span className="mx-2">/</span>
            <a href="/" className="hover:text-primary">Products</a>
            <span className="mx-2">/</span>
            <span className="text-gray-900 font-medium">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Left Column - Product Image */}
          <div className="sticky top-20 h-fit">
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
              <div className="relative h-96 md:h-[500px] bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl overflow-hidden mb-4">
                {selectedVariant?.image_url && (
                  <Image
                    src={selectedVariant.image_url}
                    alt={selectedVariant.variant_name}
                    fill
                    className="object-contain p-8"
                    priority
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                )}
                {discount > 0 && (
                  <div className="absolute top-4 left-4 bg-red-500 text-white px-4 py-2 rounded-full text-sm font-bold">
                    {discount}% OFF
                  </div>
                )}
              </div>

              {/* Product Info */}
              <div className="space-y-2">
                <p className="text-sm text-gray-500 font-medium">{product.brand}</p>
                <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>
                {product.description && (
                  <p className="text-gray-600">{product.description}</p>
                )}
              </div>

              {/* Price */}
              {selectedVariant && (
                <div className="mt-6 p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-baseline gap-3">
                    <span className="text-4xl font-bold text-gray-900">
                      ₹{selectedVariant.final_price.toLocaleString('en-IN')}
                    </span>
                    {selectedVariant.mrp > selectedVariant.final_price && (
                      <>
                        <span className="text-xl text-gray-400 line-through">
                          ₹{selectedVariant.mrp.toLocaleString('en-IN')}
                        </span>
                        <span className="text-green-600 font-semibold">
                          Save ₹{(selectedVariant.mrp - selectedVariant.final_price).toLocaleString('en-IN')}
                        </span>
                      </>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mt-2">Inclusive of all taxes</p>
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Variants & EMI Plans */}
          <div className="space-y-8">
            {/* Variant Selection */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
              <VariantSelector
                variants={product.variants || []}
                selectedVariant={selectedVariant}
                onSelect={setSelectedVariant}
              />
            </div>

            {/* EMI Plans */}
            {selectedVariant && selectedVariant.emi_plans && selectedVariant.emi_plans.length > 0 && (
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Choose EMI Plan</h3>
                  <p className="text-gray-600">Select a convenient payment plan for you</p>
                </div>

                <div className="space-y-4">
                  {selectedVariant.emi_plans.map((plan) => (
                    <EMIPlanCard
                      key={plan.id}
                      plan={plan}
                      isSelected={selectedPlan?.id === plan.id}
                      onSelect={() => setSelectedPlan(plan)}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Features */}
            <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl p-6 border border-primary/10">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Product Highlights</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-green-500 text-xl">✓</span>
                  <span className="text-gray-700">Genuine product with manufacturer warranty</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500 text-xl">✓</span>
                  <span className="text-gray-700">Free shipping across India</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500 text-xl">✓</span>
                  <span className="text-gray-700">7-day replacement guarantee</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500 text-xl">✓</span>
                  <span className="text-gray-700">No cost EMI available on select cards</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Proceed Button */}
      <ProceedButton
        variant={selectedVariant}
        selectedPlan={selectedPlan}
        disabled={!selectedVariant || !selectedPlan}
      />
    </div>
  );
}
