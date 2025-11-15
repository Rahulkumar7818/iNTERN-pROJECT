'use client';

import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

export default function ImagesPage() {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState('');
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingImage, setEditingImage] = useState(null);
  const [formData, setFormData] = useState({
    image_url: '',
    alt_text: '',
    display_order: 1,
    is_primary: false,
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    if (selectedProduct) {
      fetchImages(selectedProduct);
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

  const fetchImages = async (productId) => {
    try {
      const res = await fetch(`/api/admin/images?productId=${productId}`);
      if (!res.ok) throw new Error('Failed to fetch images');
      const data = await res.json();
      setImages(data.images);
    } catch (error) {
      toast.error('Failed to load images');
    }
  };

  const resetForm = () => {
    setFormData({
      image_url: '',
      alt_text: '',
      display_order: 1,
      is_primary: false,
    });
    setEditingImage(null);
    setShowForm(false);
  };

  const handleEdit = (image) => {
    setFormData({
      image_url: image.image_url,
      alt_text: image.alt_text,
      display_order: image.display_order,
      is_primary: image.is_primary === 1,
    });
    setEditingImage(image);
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const url = editingImage
        ? `/api/admin/images/${editingImage.id}`
        : '/api/admin/images';
      
      const method = editingImage ? 'PUT' : 'POST';
      
      const body = editingImage
        ? formData
        : { ...formData, product_id: selectedProduct };

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      if (!res.ok) throw new Error('Failed to save image');

      toast.success(editingImage ? 'Image updated!' : 'Image added!');
      resetForm();
      fetchImages(selectedProduct);
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this image?')) return;

    try {
      const res = await fetch(`/api/admin/images/${id}`, {
        method: 'DELETE',
      });

      if (!res.ok) throw new Error('Failed to delete image');
      
      toast.success('Image deleted successfully');
      fetchImages(selectedProduct);
    } catch (error) {
      toast.error('Failed to delete image');
    }
  };

  const handleSetPrimary = async (id) => {
    try {
      const res = await fetch(`/api/admin/images/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ is_primary: true }),
      });

      if (!res.ok) throw new Error('Failed to set primary image');
      
      toast.success('Primary image updated!');
      fetchImages(selectedProduct);
    } catch (error) {
      toast.error('Failed to update image');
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
            <h1 className="text-3xl font-bold text-gray-900">Product Images</h1>
            <p className="text-gray-600 mt-1">Manage product photos and display order</p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-lg transition-all"
          >
            + Add Image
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

        {/* Image Form Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl p-8 max-w-2xl w-full">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                {editingImage ? 'Edit Image' : 'Add New Image'}
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Image URL *
                  </label>
                  <input
                    type="url"
                    value={formData.image_url}
                    onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
                    placeholder="https://example.com/image.jpg"
                  />
                  <p className="text-sm text-gray-500 mt-1">
                    Recommended: 800x800px or higher
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Alt Text *
                  </label>
                  <input
                    type="text"
                    value={formData.alt_text}
                    onChange={(e) => setFormData({ ...formData, alt_text: e.target.value })}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
                    placeholder="e.g., iPhone 15 Pro Midnight Black Front View"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Display Order *
                  </label>
                  <input
                    type="number"
                    value={formData.display_order}
                    onChange={(e) => setFormData({ ...formData, display_order: e.target.value })}
                    required
                    min="1"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
                    placeholder="1"
                  />
                  <p className="text-sm text-gray-500 mt-1">
                    Lower numbers appear first
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={formData.is_primary}
                    onChange={(e) => setFormData({ ...formData, is_primary: e.target.checked })}
                    className="w-5 h-5 text-primary border-gray-300 rounded"
                  />
                  <label className="text-sm font-semibold text-gray-700">
                    Set as primary image
                  </label>
                </div>

                <div className="flex items-center gap-4 pt-6 border-t border-gray-200">
                  <button
                    type="submit"
                    className="px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-lg"
                  >
                    {editingImage ? 'Update Image' : 'Add Image'}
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

        {/* Images Grid */}
        {images.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center shadow-sm">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-4xl">🖼️</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No images yet</h3>
            <p className="text-gray-600 mb-6">Add images for this product</p>
            <button
              onClick={() => setShowForm(true)}
              className="px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-lg"
            >
              Add First Image
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((image) => (
              <div key={image.id} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative aspect-square bg-gray-100">
                  <img
                    src={image.image_url}
                    alt={image.alt_text}
                    className="w-full h-full object-cover"
                  />
                  {image.is_primary === 1 && (
                    <div className="absolute top-3 right-3 px-3 py-1 bg-gradient-to-r from-primary to-secondary text-white rounded-full text-xs font-bold">
                      PRIMARY
                    </div>
                  )}
                  <div className="absolute top-3 left-3 px-3 py-1 bg-black bg-opacity-60 text-white rounded-full text-xs font-bold">
                    Order: {image.display_order}
                  </div>
                </div>
                
                <div className="p-4">
                  <p className="text-sm text-gray-700 mb-4 line-clamp-2">{image.alt_text}</p>
                  
                  <div className="flex items-center gap-2">
                    {image.is_primary !== 1 && (
                      <button
                        onClick={() => handleSetPrimary(image.id)}
                        className="flex-1 px-3 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors text-sm font-medium"
                      >
                        Set Primary
                      </button>
                    )}
                    <button
                      onClick={() => handleEdit(image)}
                      className="flex-1 px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm font-medium"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(image.id)}
                      className="flex-1 px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm font-medium"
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
