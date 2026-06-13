import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { ChevronLeft, Upload, X, Camera } from 'lucide-react';
import { BottomNav } from './BottomNav';

interface LocationState {
  type?: 'product' | 'service';
}

export function AddProductServiceScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as LocationState;
  const initialType = state?.type || 'service';

  const [formData, setFormData] = useState({
    type: initialType,
    name: '',
    description: '',
    price: '',
    category: '',
    // Product specific
    stock: '',
    sku: '',
    // Service specific
    duration: '',
    // Common
    status: 'active' as 'active' | 'inactive'
  });

  const [images, setImages] = useState<string[]>([]);
  const [errors, setErrors] = useState<Record<string, boolean>>({});

  const categories = [
    'Beauty & Wellness',
    'Food & Beverages',
    'Retail & Shopping',
    'Home Services',
    'Professional Services',
    'Pet Services',
    'Health & Fitness',
    'Education & Tutoring',
    'Technology & Repairs',
    'Other'
  ];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newImages: string[] = [];
      Array.from(files).forEach(file => {
        const reader = new FileReader();
        reader.onloadend = () => {
          newImages.push(reader.result as string);
          if (newImages.length === files.length) {
            setImages([...images, ...newImages].slice(0, 5)); // Max 5 images
          }
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: Record<string, boolean> = {};
    const requiredFields = ['name', 'description', 'price', 'category'];

    if (formData.type === 'product' && !formData.stock) {
      newErrors.stock = true;
    }

    if (formData.type === 'service' && !formData.duration) {
      newErrors.duration = true;
    }

    requiredFields.forEach(field => {
      if (!formData[field as keyof typeof formData]) {
        newErrors[field] = true;
      }
    });

    if (images.length === 0) {
      alert('Please add at least one image');
      return;
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Success - navigate back
    alert(`${formData.type === 'product' ? 'Product' : 'Service'} added successfully!`);
    navigate('/business-products');
  };

  return (
    <div className="size-full flex flex-col bg-white overflow-y-auto relative">
      <div className="bg-gradient-to-br from-[#8B3A3E] to-[#0D7C7B] pt-8 pb-6 px-5 rounded-b-[1.5rem]">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={() => navigate(-1)} className="text-white">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl text-white">
            Add {formData.type === 'product' ? 'Product' : 'Service'}
          </h1>
        </div>

        {/* Type Toggle */}
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setFormData({ ...formData, type: 'service' })}
            className={`flex-1 py-2 px-4 rounded-xl text-sm transition-all ${
              formData.type === 'service'
                ? 'bg-white text-[#8B3A3E]'
                : 'bg-white/20 backdrop-blur-sm text-white'
            }`}
          >
            Service
          </button>
          <button
            type="button"
            onClick={() => setFormData({ ...formData, type: 'product' })}
            className={`flex-1 py-2 px-4 rounded-xl text-sm transition-all ${
              formData.type === 'product'
                ? 'bg-white text-[#8B3A3E]'
                : 'bg-white/20 backdrop-blur-sm text-white'
            }`}
          >
            Product
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex-1 px-5 py-5 pb-24">
        {/* Image Upload Section */}
        <div className="mb-6">
          <label className="block text-gray-700 mb-3 text-sm font-medium">
            Images * (Max 5)
          </label>

          {/* Image Grid */}
          <div className="grid grid-cols-3 gap-3 mb-3">
            {images.map((img, index) => (
              <div key={index} className="relative aspect-square rounded-xl overflow-hidden bg-gray-100">
                <img src={img} alt={`Upload ${index + 1}`} className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => removeImage(index)}
                  className="absolute top-1 right-1 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600"
                >
                  <X className="w-4 h-4" />
                </button>
                {index === 0 && (
                  <div className="absolute bottom-1 left-1 bg-[#8B3A3E] text-white text-xs px-2 py-0.5 rounded">
                    Cover
                  </div>
                )}
              </div>
            ))}

            {/* Upload Button */}
            {images.length < 5 && (
              <label className="aspect-square rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 flex flex-col items-center justify-center cursor-pointer hover:border-[#8B3A3E] hover:bg-[#8B3A3E]/5 transition-colors">
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <Camera className="w-8 h-8 text-gray-400 mb-1" />
                <span className="text-xs text-gray-500">Add Photo</span>
              </label>
            )}
          </div>
          <p className="text-xs text-gray-500">
            First image will be the cover photo. Supported: JPG, PNG (Max 5MB each)
          </p>
        </div>

        {/* Basic Information */}
        <div className="mb-4">
          <label className="block text-gray-700 mb-2 text-sm">
            {formData.type === 'product' ? 'Product' : 'Service'} Name *
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => {
              setFormData({ ...formData, name: e.target.value });
              setErrors({ ...errors, name: false });
            }}
            className={`w-full px-4 py-3 rounded-xl bg-gray-50 border ${
              errors.name ? 'border-red-500' : 'border-gray-200'
            } focus:border-[#8B3A3E] focus:outline-none transition-colors`}
            placeholder={formData.type === 'product' ? 'e.g., Premium Pet Shampoo' : 'e.g., Haircut & Styling'}
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 mb-2 text-sm">Description *</label>
          <textarea
            value={formData.description}
            onChange={(e) => {
              setFormData({ ...formData, description: e.target.value });
              setErrors({ ...errors, description: false });
            }}
            className={`w-full px-4 py-3 rounded-xl bg-gray-50 border ${
              errors.description ? 'border-red-500' : 'border-gray-200'
            } focus:border-[#8B3A3E] focus:outline-none transition-colors resize-none`}
            placeholder="Describe your product/service..."
            rows={4}
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 mb-2 text-sm">Category *</label>
          <select
            value={formData.category}
            onChange={(e) => {
              setFormData({ ...formData, category: e.target.value });
              setErrors({ ...errors, category: false });
            }}
            className={`w-full px-4 py-3 rounded-xl bg-gray-50 border ${
              errors.category ? 'border-red-500' : 'border-gray-200'
            } focus:border-[#8B3A3E] focus:outline-none transition-colors`}
          >
            <option value="">Select a category</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-gray-700 mb-2 text-sm">Price (R) *</label>
            <input
              type="number"
              value={formData.price}
              onChange={(e) => {
                setFormData({ ...formData, price: e.target.value });
                setErrors({ ...errors, price: false });
              }}
              className={`w-full px-4 py-3 rounded-xl bg-gray-50 border ${
                errors.price ? 'border-red-500' : 'border-gray-200'
              } focus:border-[#8B3A3E] focus:outline-none transition-colors`}
              placeholder="450"
            />
          </div>

          {formData.type === 'service' ? (
            <div>
              <label className="block text-gray-700 mb-2 text-sm">Duration *</label>
              <input
                type="text"
                value={formData.duration}
                onChange={(e) => {
                  setFormData({ ...formData, duration: e.target.value });
                  setErrors({ ...errors, duration: false });
                }}
                className={`w-full px-4 py-3 rounded-xl bg-gray-50 border ${
                  errors.duration ? 'border-red-500' : 'border-gray-200'
                } focus:border-[#8B3A3E] focus:outline-none transition-colors`}
                placeholder="60 min"
              />
            </div>
          ) : (
            <div>
              <label className="block text-gray-700 mb-2 text-sm">Stock Quantity *</label>
              <input
                type="number"
                value={formData.stock}
                onChange={(e) => {
                  setFormData({ ...formData, stock: e.target.value });
                  setErrors({ ...errors, stock: false });
                }}
                className={`w-full px-4 py-3 rounded-xl bg-gray-50 border ${
                  errors.stock ? 'border-red-500' : 'border-gray-200'
                } focus:border-[#8B3A3E] focus:outline-none transition-colors`}
                placeholder="24"
              />
            </div>
          )}
        </div>

        {formData.type === 'product' && (
          <div className="mb-4">
            <label className="block text-gray-700 mb-2 text-sm">SKU (Optional)</label>
            <input
              type="text"
              value={formData.sku}
              onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-[#8B3A3E] focus:outline-none transition-colors"
              placeholder="PROD-001"
            />
          </div>
        )}

        {/* Status Toggle */}
        <div className="mb-6">
          <label className="block text-gray-700 mb-3 text-sm">Status</label>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setFormData({ ...formData, status: 'active' })}
              className={`flex-1 py-3 px-4 rounded-xl text-sm transition-all ${
                formData.status === 'active'
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-50 text-gray-700 border border-gray-200'
              }`}
            >
              Active
            </button>
            <button
              type="button"
              onClick={() => setFormData({ ...formData, status: 'inactive' })}
              className={`flex-1 py-3 px-4 rounded-xl text-sm transition-all ${
                formData.status === 'inactive'
                  ? 'bg-gray-600 text-white'
                  : 'bg-gray-50 text-gray-700 border border-gray-200'
              }`}
            >
              Inactive
            </button>
          </div>
        </div>

        {/* Submit Buttons */}
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="flex-1 bg-white border-2 border-gray-300 text-gray-700 py-4 rounded-xl hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex-1 bg-gradient-to-r from-[#8B3A3E] to-[#0D7C7B] text-white py-4 rounded-xl shadow-lg hover:opacity-90 transition-opacity"
          >
            Add {formData.type === 'product' ? 'Product' : 'Service'}
          </button>
        </div>
      </form>

      <BottomNav />
    </div>
  );
}
