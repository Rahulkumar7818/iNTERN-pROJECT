'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import toast from 'react-hot-toast';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await fetch('/api/admin/stats');
      if (!res.ok) throw new Error('Failed to fetch stats');
      const data = await res.json();
      setStats(data);
    } catch (error) {
      toast.error('Failed to load dashboard stats');
    } finally {
      setLoading(false);
    }
  };

  const statCards = stats ? [
    {
      label: 'Total Products',
      value: stats.products,
      icon: '📱',
      color: 'from-blue-500 to-blue-600',
      link: '/admin/products',
    },
    {
      label: 'Product Variants',
      value: stats.variants,
      icon: '🎨',
      color: 'from-purple-500 to-purple-600',
      link: '/admin/variants',
    },
    {
      label: 'EMI Plans',
      value: stats.emiPlans,
      icon: '💳',
      color: 'from-green-500 to-green-600',
      link: '/admin/emi-plans',
    },
    {
      label: 'Product Images',
      value: stats.images,
      icon: '🖼️',
      color: 'from-orange-500 to-orange-600',
      link: '/admin/images',
    },
  ] : [];

  if (loading) {
    return (
      <div className="p-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white rounded-xl p-6 shadow-sm animate-pulse">
                <div className="h-12 bg-gray-200 rounded mb-4"></div>
                <div className="h-8 bg-gray-200 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-gray-600">Welcome to the EMI Product Admin Panel</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((card) => (
            <Link
              key={card.label}
              href={card.link}
              className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all transform hover:-translate-y-1"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 bg-gradient-to-br ${card.color} rounded-lg flex items-center justify-center text-2xl`}>
                  {card.icon}
                </div>
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1">{card.value}</h3>
              <p className="text-sm text-gray-600">{card.label}</p>
            </Link>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl p-6 shadow-sm mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link
              href="/admin/products/new"
              className="flex items-center gap-3 p-4 bg-gradient-to-r from-primary to-secondary text-white rounded-lg hover:shadow-lg transition-all"
            >
              <span className="text-2xl">➕</span>
              <span className="font-semibold">Add Product</span>
            </Link>
            <Link
              href="/admin/variants"
              className="flex items-center gap-3 p-4 bg-purple-500 text-white rounded-lg hover:shadow-lg transition-all"
            >
              <span className="text-2xl">🎨</span>
              <span className="font-semibold">Manage Variants</span>
            </Link>
            <Link
              href="/admin/images"
              className="flex items-center gap-3 p-4 bg-orange-500 text-white rounded-lg hover:shadow-lg transition-all"
            >
              <span className="text-2xl">📸</span>
              <span className="font-semibold">Upload Images</span>
            </Link>
            <Link
              href="/admin/emi-plans"
              className="flex items-center gap-3 p-4 bg-green-500 text-white rounded-lg hover:shadow-lg transition-all"
            >
              <span className="text-2xl">💰</span>
              <span className="font-semibold">Add EMI Plans</span>
            </Link>
          </div>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900 mb-4">🚀 Getting Started</h2>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-green-500 font-bold">1.</span>
                <span className="text-gray-700">Add products with details like name, category, brand</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-500 font-bold">2.</span>
                <span className="text-gray-700">Create variants for each product (color, storage, etc.)</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-500 font-bold">3.</span>
                <span className="text-gray-700">Upload product images and set display order</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-500 font-bold">4.</span>
                <span className="text-gray-700">Define EMI plans for each variant with tenure & rates</span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900 mb-4">💡 Tips</h2>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-blue-500">•</span>
                <span className="text-gray-700">Use high-quality product images (recommended: 800x800px)</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-500">•</span>
                <span className="text-gray-700">Set competitive EMI plans to attract more customers</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-500">•</span>
                <span className="text-gray-700">Mark popular EMI plans to highlight them on product pages</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-500">•</span>
                <span className="text-gray-700">Keep product descriptions clear and informative</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
