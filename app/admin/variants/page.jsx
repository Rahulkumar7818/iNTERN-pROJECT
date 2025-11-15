'use client';

import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

export default function VariantsPage() {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState('');
  const [variants, setVariants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingVariant, setEditingVariant] = useState(null);
  const [formData, setFormData] = useState({
    color: '',
    storage: '',
    ram: '',
    price: '',
    discount_price: '',
    stock_quantity: '',
    image_url: '',
    is_available: true,
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    if (selectedProduct) {
      fetchVariants(selectedProduct);
    }
  }, [selectedProduct]);

  const fetchProducts = async () => {
    try {
      const res = await fetch('/api/admin/products');
      if (!res.ok) throw new Error('Failed to fetch products');
      const data = await res.json();
      setProducts(data.products);
      if (data.products && data.products.length > 0) {
        setSelectedProduct(data.products[0].id);
      }
    } catch (error) {
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const fetchVariants = async (productId) => {
    try {
      const res = await fetch(`/api/admin/variants?productId=${productId}`);
      if (!res.ok) throw new Error('Failed to fetch variants');
      const data = await res.json();
      setVariants(data.variants);
    } catch (error) {
      toast.error('Failed to load variants');
    }
  };

  const resetForm = () => {
    setFormData({
      color: '',
      storage: '',
      ram: '',
      price: '',
      discount_price: '',
      stock_quantity: '',
      image_url: '',
      is_available: true,
    });
    setEditingVariant(null);
    setShowForm(false);
  };

  const handleEdit = (variant) => {
    setFormData({
      color: variant.color,
      storage: variant.storage || '',
      ram: variant.ram || '',
      price: variant.mrp,
      discount_price: variant.final_price || '',
      stock_quantity: variant.stock_quantity,
      image_url: variant.image_url || '',
      is_available: variant.is_available === 1,
    });
    setEditingVariant(variant);
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const url = editingVariant
        ? `/api/admin/variants/${editingVariant.id}`
        : '/api/admin/variants';
      
      const method = editingVariant ? 'PUT' : 'POST';
      
      // Transform form data to match API field names
      const apiData = {
        variant_name: `${formData.color} ${formData.storage || ''} ${formData.ram || ''}`.trim(),
        color: formData.color,
        storage: formData.storage,
        ram: formData.ram,
        mrp: formData.price,
        final_price: formData.discount_price,
        stock_quantity: formData.stock_quantity,
        image_url: formData.image_url,
        is_available: formData.is_available,
      };
      
      const body = editingVariant
        ? apiData
        : { ...apiData, product_id: selectedProduct };

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      if (!res.ok) throw new Error('Failed to save variant');

      toast.success(editingVariant ? 'Variant updated!' : 'Variant created!');
      resetForm();
      fetchVariants(selectedProduct);
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleDelete = async (id, color) => {
    if (!confirm(`Delete variant "${color}"? This will also delete all associated EMI plans.`)) {
      return;
    }

    try {
      const res = await fetch(`/api/admin/variants/${id}`, {
        method: 'DELETE',
      });

      if (!res.ok) throw new Error('Failed to delete variant');
      
      toast.success('Variant deleted successfully');
      fetchVariants(selectedProduct);
    } catch (error) {
      toast.error('Failed to delete variant');
    }
  };

  if (loading) {
    return (
      <div className="p-8">
        <div className="max-w-7xl mx-auto">
          <div className="h-8 bg-gray-200 rounded w-1/4 mb-6 animate-pulse"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Product Variants & Images</h1>
            <p className="text-gray-600 mt-1">Manage colors, storage options, pricing, and variant images</p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-lg transition-all"
          >
            + Add Variant
          </button>
        </div>

        {/* Product Selector */}
        <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Select Product
          </label>
          <select
            value={selectedProduct}
            onChange={(e) => setSelectedProduct(e.target.value)}
            className="w-full max-w-md px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            {products.map((product) => (
              <option key={product.id} value={product.id}>
                {product.name} ({product.brand})
              </option>
            ))}
          </select>
        </div>

        {/* Variant Form Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                {editingVariant ? 'Edit Variant' : 'Add New Variant'}
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Color *
                    </label>
                    <input
                      type="text"
                      value={formData.color}
                      onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
                      placeholder="e.g., Midnight Black"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Storage
                    </label>
                    <input
                      type="text"
                      value={formData.storage}
                      onChange={(e) => setFormData({ ...formData, storage: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
                      placeholder="e.g., 128GB"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      RAM
                    </label>
                    <input
                      type="text"
                      value={formData.ram}
                      onChange={(e) => setFormData({ ...formData, ram: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
                      placeholder="e.g., 8GB"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Stock Quantity *
                    </label>
                    <input
                      type="number"
                      value={formData.stock_quantity}
                      onChange={(e) => setFormData({ ...formData, stock_quantity: e.target.value })}
                      required
                      min="0"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
                      placeholder="e.g., 50"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Price * (₹)
                    </label>
                    <input
                      type="number"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      required
                      min="0"
                      step="0.01"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
                      placeholder="e.g., 79999"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Discount Price (₹)
                    </label>
                    <input
                      type="number"
                      value={formData.discount_price}
                      onChange={(e) => setFormData({ ...formData, discount_price: e.target.value })}
                      min="0"
                      step="0.01"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
                      placeholder="e.g., 74999"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Image URL
                  </label>
                  <input
                    type="url"
                    value={formData.image_url}
                    onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
                    placeholder="https://example.com/image.jpg"
                  />
                  <p className="text-sm text-gray-500 mt-1">
                    Recommended: 800x800px or higher resolution
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={formData.is_available}
                    onChange={(e) => setFormData({ ...formData, is_available: e.target.checked })}
                    className="w-5 h-5 text-primary border-gray-300 rounded"
                  />
                  <label className="text-sm font-semibold text-gray-700">
                    Available for purchase
                  </label>
                </div>

                <div className="flex items-center gap-4 pt-6 border-t border-gray-200">
                  <button
                    type="submit"
                    className="px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-lg"
                  >
                    {editingVariant ? 'Update Variant' : 'Create Variant'}
                  </button>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-6 py-3 border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Variants List */}
        {variants.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center shadow-sm">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-4xl">🎨</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No variants yet</h3>
            <p className="text-gray-600 mb-6">Add variants for this product</p>
            <button
              onClick={() => setShowForm(true)}
              className="px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-lg"
            >
              Add First Variant
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {variants.map((variant) => (
              <div key={variant.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
                {/* Variant Image */}
                {variant.image_url && (
                  <div className="aspect-square bg-gray-100 relative">
                    <img
                      src={variant.image_url}
                      alt={`${variant.color} variant`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-bold text-lg text-gray-900">{variant.color}</h3>
                      <p className="text-sm text-gray-600">
                        {[variant.storage, variant.ram].filter(Boolean).join(' | ')}
                      </p>
                    </div>
                    {variant.is_available ? (
                      <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                        Available
                      </span>
                    ) : (
                      <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-xs font-medium">
                        Unavailable
                      </span>
                    )}
                  </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">MRP:</span>
                    <span className="font-semibold text-gray-900">₹{parseFloat(variant.mrp).toLocaleString()}</span>
                  </div>
                  {variant.final_price && (
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Final Price:</span>
                      <span className="font-semibold text-green-600">₹{parseFloat(variant.final_price).toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Stock:</span>
                    <span className="font-semibold text-gray-900">{variant.stock_quantity} units</span>
                  </div>
                </div>

                  <div className="flex items-center gap-2 pt-4 border-t border-gray-200">
                    <button
                      onClick={() => handleEdit(variant)}
                      className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm font-medium"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(variant.id, variant.color)}
                      className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm font-medium"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
