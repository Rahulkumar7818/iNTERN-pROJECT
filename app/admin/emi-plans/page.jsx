'use client';

import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

export default function EMIPlansPage() {
  const [products, setProducts] = useState([]);
  const [variants, setVariants] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState('');
  const [selectedVariant, setSelectedVariant] = useState('');
  const [emiPlans, setEmiPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingPlan, setEditingPlan] = useState(null);
  const [formData, setFormData] = useState({
    tenure_months: '',
    interest_rate: '',
    monthly_emi: '',
    total_amount: '',
    cashback: '',
    is_popular: false,
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    if (selectedProduct) {
      fetchVariants(selectedProduct);
    }
  }, [selectedProduct]);

  useEffect(() => {
    if (selectedVariant) {
      fetchEMIPlans(selectedVariant);
    }
  }, [selectedVariant]);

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
      if (data.variants && data.variants.length > 0) {
        setSelectedVariant(data.variants[0].id);
      }
    } catch (error) {
      toast.error('Failed to load variants');
      setVariants([]);
    }
  };

  const fetchEMIPlans = async (variantId) => {
    try {
      const res = await fetch(`/api/admin/emi-plans?variantId=${variantId}`);
      if (!res.ok) throw new Error('Failed to fetch EMI plans');
      const data = await res.json();
      setEmiPlans(data.emiPlans || data.plans || []);
    } catch (error) {
      toast.error('Failed to load EMI plans');
    }
  };

  const resetForm = () => {
    setFormData({
      tenure_months: '',
      interest_rate: '',
      monthly_emi: '',
      total_amount: '',
      cashback: '',
      is_popular: false,
    });
    setEditingPlan(null);
    setShowForm(false);
  };

  const handleEdit = (plan) => {
    setFormData({
      tenure_months: plan.tenure_months,
      interest_rate: plan.interest_rate,
      monthly_emi: plan.monthly_emi,
      total_amount: plan.total_amount,
      cashback: plan.cashback || '',
      is_popular: plan.is_popular === 1,
    });
    setEditingPlan(plan);
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const url = editingPlan
        ? `/api/admin/emi-plans/${editingPlan.id}`
        : '/api/admin/emi-plans';
      
      const method = editingPlan ? 'PUT' : 'POST';
      
      const body = editingPlan
        ? formData
        : { ...formData, variant_id: selectedVariant };

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      if (!res.ok) throw new Error('Failed to save EMI plan');

      toast.success(editingPlan ? 'EMI plan updated!' : 'EMI plan created!');
      resetForm();
      fetchEMIPlans(selectedVariant);
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleDelete = async (id, tenure) => {
    if (!confirm(`Delete ${tenure} months EMI plan?`)) return;

    try {
      const res = await fetch(`/api/admin/emi-plans/${id}`, {
        method: 'DELETE',
      });

      if (!res.ok) throw new Error('Failed to delete EMI plan');
      
      toast.success('EMI plan deleted successfully');
      fetchEMIPlans(selectedVariant);
    } catch (error) {
      toast.error('Failed to delete EMI plan');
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
            <h1 className="text-3xl font-bold text-gray-900">EMI Plans</h1>
            <p className="text-gray-600 mt-1">Manage financing options for products</p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            disabled={!selectedVariant}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              selectedVariant
                ? 'bg-gradient-to-r from-primary to-secondary text-white hover:shadow-lg'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            + Add EMI Plan
          </button>
        </div>

        {/* Selectors */}
        <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Select Product
              </label>
              <select
                value={selectedProduct}
                onChange={(e) => setSelectedProduct(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                {products.map((product) => (
                  <option key={product.id} value={product.id}>
                    {product.name} ({product.brand})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Select Variant
              </label>
              {variants.length === 0 ? (
                <div className="px-4 py-3 border border-gray-300 rounded-lg text-gray-500">
                  No variants available - Add variants first
                </div>
              ) : (
                <select
                  value={selectedVariant}
                  onChange={(e) => setSelectedVariant(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  {variants.map((variant) => (
                    <option key={variant.id} value={variant.id}>
                      {variant.color} {variant.storage && `- ${variant.storage}`} {variant.ram && `- ${variant.ram}`}
                    </option>
                  ))}
                </select>
              )}
            </div>
          </div>
        </div>

        {/* EMI Plan Form Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                {editingPlan ? 'Edit EMI Plan' : 'Add New EMI Plan'}
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Tenure (Months) *
                    </label>
                    <input
                      type="number"
                      value={formData.tenure_months}
                      onChange={(e) => setFormData({ ...formData, tenure_months: e.target.value })}
                      required
                      min="1"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
                      placeholder="e.g., 12"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Interest Rate (%) *
                    </label>
                    <input
                      type="number"
                      value={formData.interest_rate}
                      onChange={(e) => setFormData({ ...formData, interest_rate: e.target.value })}
                      required
                      min="0"
                      step="0.01"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
                      placeholder="e.g., 8.99"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Monthly EMI (₹) *
                    </label>
                    <input
                      type="number"
                      value={formData.monthly_emi}
                      onChange={(e) => setFormData({ ...formData, monthly_emi: e.target.value })}
                      required
                      min="0"
                      step="0.01"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
                      placeholder="e.g., 7083"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Total Amount (₹) *
                    </label>
                    <input
                      type="number"
                      value={formData.total_amount}
                      onChange={(e) => setFormData({ ...formData, total_amount: e.target.value })}
                      required
                      min="0"
                      step="0.01"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
                      placeholder="e.g., 85000"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Cashback (₹)
                    </label>
                    <input
                      type="number"
                      value={formData.cashback}
                      onChange={(e) => setFormData({ ...formData, cashback: e.target.value })}
                      min="0"
                      step="0.01"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
                      placeholder="e.g., 2000"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={formData.is_popular}
                    onChange={(e) => setFormData({ ...formData, is_popular: e.target.checked })}
                    className="w-5 h-5 text-primary border-gray-300 rounded"
                  />
                  <label className="text-sm font-semibold text-gray-700">
                    Mark as popular (shown prominently)
                  </label>
                </div>

                <div className="flex items-center gap-4 pt-6 border-t border-gray-200">
                  <button
                    type="submit"
                    className="px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-lg"
                  >
                    {editingPlan ? 'Update Plan' : 'Create Plan'}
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

        {/* EMI Plans List */}
        {!selectedVariant ? (
          <div className="bg-white rounded-xl p-12 text-center shadow-sm">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-4xl">💳</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Select a variant</h3>
            <p className="text-gray-600">Choose a product variant to manage its EMI plans</p>
          </div>
        ) : emiPlans.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center shadow-sm">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-4xl">💳</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No EMI plans yet</h3>
            <p className="text-gray-600 mb-6">Add EMI plans for this variant</p>
            <button
              onClick={() => setShowForm(true)}
              className="px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-lg"
            >
              Add First EMI Plan
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {emiPlans.map((plan) => (
              <div key={plan.id} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-2xl text-gray-900">{plan.tenure_months} Months</h3>
                    <p className="text-sm text-gray-600">@ {plan.interest_rate}% interest</p>
                  </div>
                  {plan.is_popular === 1 && (
                    <span className="px-3 py-1 bg-gradient-to-r from-primary to-secondary text-white rounded-full text-xs font-bold">
                      POPULAR
                    </span>
                  )}
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center justify-between py-2 border-b border-gray-100">
                    <span className="text-sm text-gray-600">Monthly EMI:</span>
                    <span className="font-bold text-lg text-gray-900">₹{parseFloat(plan.monthly_emi).toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-gray-100">
                    <span className="text-sm text-gray-600">Total Amount:</span>
                    <span className="font-semibold text-gray-900">₹{parseFloat(plan.total_amount).toLocaleString()}</span>
                  </div>
                  {plan.cashback && parseFloat(plan.cashback) > 0 && (
                    <div className="flex items-center justify-between py-2">
                      <span className="text-sm text-gray-600">Cashback:</span>
                      <span className="font-semibold text-green-600">₹{parseFloat(plan.cashback).toLocaleString()}</span>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2 pt-4 border-t border-gray-200">
                  <button
                    onClick={() => handleEdit(plan)}
                    className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm font-medium"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(plan.id, plan.tenure_months)}
                    className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm font-medium"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
