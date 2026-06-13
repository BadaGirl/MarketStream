import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Eye, EyeOff, Loader2, Store, ChevronDown } from 'lucide-react';

const businessCategories = [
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

export function BusinessRegisterScreen() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    // Business Information
    businessName: '',
    businessDescription: '',
    businessCategory: '',
    businessType: 'both', // 'product', 'service', or 'both'

    // Owner Information
    ownerFirstName: '',
    ownerLastName: '',
    email: '',
    phone: '',
    whatsappNumber: '',

    // Location
    estate: 'Midstream Estate',
    address: '',

    // Account
    password: '',
    confirmPassword: '',

    // Terms
    agreeToTerms: false
  });
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [passwordMismatch, setPasswordMismatch] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: Record<string, boolean> = {};

    // Required fields validation
    const requiredFields = [
      'businessName', 'businessDescription', 'businessCategory',
      'ownerFirstName', 'ownerLastName', 'email', 'phone',
      'whatsappNumber', 'address', 'password', 'confirmPassword'
    ];

    requiredFields.forEach(field => {
      if (!formData[field as keyof typeof formData]) {
        newErrors[field] = true;
      }
    });

    // Password match validation
    if (formData.password !== formData.confirmPassword) {
      setPasswordMismatch(true);
      newErrors.confirmPassword = true;
    } else {
      setPasswordMismatch(false);
    }

    // Terms acceptance validation
    if (!formData.agreeToTerms) {
      newErrors.agreeToTerms = true;
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      // Navigate to login or business dashboard
      navigate('/login');
    }, 2000);
  };

  if (loading) {
    return (
      <div className="size-full flex flex-col items-center justify-center bg-white">
        <Loader2 className="w-12 h-12 text-[#8B3A3E] animate-spin mb-4" />
        <p className="text-gray-600">Setting up your business account...</p>
      </div>
    );
  }

  return (
    <div className="size-full flex flex-col bg-white overflow-y-auto">
      <div className="bg-gradient-to-br from-[#8B3A3E] to-[#0D7C7B] pt-16 pb-24 px-6 rounded-b-[3rem]">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
            <Store className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-3xl text-white">Business Account</h1>
        </div>
        <p className="text-white/90">Register your business on MarketStream</p>
      </div>

      <div className="flex-1 px-6 -mt-16 pb-8">
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-xl p-6">

          {/* Business Information Section */}
          <div className="mb-6">
            <h3 className="text-gray-900 mb-4 flex items-center gap-2">
              <div className="w-6 h-6 bg-[#8B3A3E] text-white rounded-full flex items-center justify-center text-xs">1</div>
              Business Information
            </h3>

            <div className="mb-4">
              <label className="block text-gray-700 mb-2 text-sm">Business Name *</label>
              <input
                type="text"
                value={formData.businessName}
                onChange={(e) => {
                  setFormData({ ...formData, businessName: e.target.value });
                  setErrors({ ...errors, businessName: false });
                }}
                className={`w-full px-4 py-3 rounded-xl bg-gray-50 border ${
                  errors.businessName ? 'border-red-500' : 'border-gray-200'
                } focus:border-[#8B3A3E] focus:outline-none transition-colors`}
                placeholder="e.g., Elegance Hair Salon"
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 mb-2 text-sm">Business Description *</label>
              <textarea
                value={formData.businessDescription}
                onChange={(e) => {
                  setFormData({ ...formData, businessDescription: e.target.value });
                  setErrors({ ...errors, businessDescription: false });
                }}
                className={`w-full px-4 py-3 rounded-xl bg-gray-50 border ${
                  errors.businessDescription ? 'border-red-500' : 'border-gray-200'
                } focus:border-[#8B3A3E] focus:outline-none transition-colors resize-none`}
                placeholder="Describe your business and what you offer..."
                rows={3}
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 mb-2 text-sm">Business Category *</label>
              <div className="relative">
                <select
                  value={formData.businessCategory}
                  onChange={(e) => {
                    setFormData({ ...formData, businessCategory: e.target.value });
                    setErrors({ ...errors, businessCategory: false });
                  }}
                  className={`w-full px-4 py-3 rounded-xl bg-gray-50 border ${
                    errors.businessCategory ? 'border-red-500' : 'border-gray-200'
                  } focus:border-[#8B3A3E] focus:outline-none transition-colors appearance-none`}
                >
                  <option value="">Select category</option>
                  {businessCategories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
                <ChevronDown className="w-5 h-5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 mb-2 text-sm">Business Type *</label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, businessType: 'product' })}
                  className={`flex-1 py-3 px-4 rounded-xl text-sm transition-all ${
                    formData.businessType === 'product'
                      ? 'bg-[#8B3A3E] text-white'
                      : 'bg-gray-50 text-gray-700 border border-gray-200'
                  }`}
                >
                  Products
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, businessType: 'service' })}
                  className={`flex-1 py-3 px-4 rounded-xl text-sm transition-all ${
                    formData.businessType === 'service'
                      ? 'bg-[#8B3A3E] text-white'
                      : 'bg-gray-50 text-gray-700 border border-gray-200'
                  }`}
                >
                  Services
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, businessType: 'both' })}
                  className={`flex-1 py-3 px-4 rounded-xl text-sm transition-all ${
                    formData.businessType === 'both'
                      ? 'bg-[#8B3A3E] text-white'
                      : 'bg-gray-50 text-gray-700 border border-gray-200'
                  }`}
                >
                  Both
                </button>
              </div>
            </div>
          </div>

          {/* Owner Information Section */}
          <div className="mb-6">
            <h3 className="text-gray-900 mb-4 flex items-center gap-2">
              <div className="w-6 h-6 bg-[#8B3A3E] text-white rounded-full flex items-center justify-center text-xs">2</div>
              Owner Information
            </h3>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-gray-700 mb-2 text-sm">First Name *</label>
                <input
                  type="text"
                  value={formData.ownerFirstName}
                  onChange={(e) => {
                    setFormData({ ...formData, ownerFirstName: e.target.value });
                    setErrors({ ...errors, ownerFirstName: false });
                  }}
                  className={`w-full px-4 py-3 rounded-xl bg-gray-50 border ${
                    errors.ownerFirstName ? 'border-red-500' : 'border-gray-200'
                  } focus:border-[#8B3A3E] focus:outline-none transition-colors`}
                  placeholder="John"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2 text-sm">Last Name *</label>
                <input
                  type="text"
                  value={formData.ownerLastName}
                  onChange={(e) => {
                    setFormData({ ...formData, ownerLastName: e.target.value });
                    setErrors({ ...errors, ownerLastName: false });
                  }}
                  className={`w-full px-4 py-3 rounded-xl bg-gray-50 border ${
                    errors.ownerLastName ? 'border-red-500' : 'border-gray-200'
                  } focus:border-[#8B3A3E] focus:outline-none transition-colors`}
                  placeholder="Doe"
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 mb-2 text-sm">Email *</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => {
                  setFormData({ ...formData, email: e.target.value });
                  setErrors({ ...errors, email: false });
                }}
                className={`w-full px-4 py-3 rounded-xl bg-gray-50 border ${
                  errors.email ? 'border-red-500' : 'border-gray-200'
                } focus:border-[#8B3A3E] focus:outline-none transition-colors`}
                placeholder="john@example.com"
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 mb-2 text-sm">Phone Number *</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => {
                  setFormData({ ...formData, phone: e.target.value });
                  setErrors({ ...errors, phone: false });
                }}
                className={`w-full px-4 py-3 rounded-xl bg-gray-50 border ${
                  errors.phone ? 'border-red-500' : 'border-gray-200'
                } focus:border-[#8B3A3E] focus:outline-none transition-colors`}
                placeholder="081 234 5678"
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 mb-2 text-sm">WhatsApp Number *</label>
              <input
                type="tel"
                value={formData.whatsappNumber}
                onChange={(e) => {
                  setFormData({ ...formData, whatsappNumber: e.target.value });
                  setErrors({ ...errors, whatsappNumber: false });
                }}
                className={`w-full px-4 py-3 rounded-xl bg-gray-50 border ${
                  errors.whatsappNumber ? 'border-red-500' : 'border-gray-200'
                } focus:border-[#8B3A3E] focus:outline-none transition-colors`}
                placeholder="081 234 5678"
              />
              <p className="text-xs text-gray-500 mt-1">This will be shared with customers after you accept their enquiries</p>
            </div>
          </div>

          {/* Location Section */}
          <div className="mb-6">
            <h3 className="text-gray-900 mb-4 flex items-center gap-2">
              <div className="w-6 h-6 bg-[#8B3A3E] text-white rounded-full flex items-center justify-center text-xs">3</div>
              Business Location
            </h3>

            <div className="mb-4">
              <label className="block text-gray-700 mb-2 text-sm">Estate</label>
              <input
                type="text"
                value={formData.estate}
                disabled
                className="w-full px-4 py-3 rounded-xl bg-gray-100 border border-gray-200 text-gray-600"
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 mb-2 text-sm">Stand/Unit Number or Address *</label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) => {
                  setFormData({ ...formData, address: e.target.value });
                  setErrors({ ...errors, address: false });
                }}
                className={`w-full px-4 py-3 rounded-xl bg-gray-50 border ${
                  errors.address ? 'border-red-500' : 'border-gray-200'
                } focus:border-[#8B3A3E] focus:outline-none transition-colors`}
                placeholder="e.g., Stand 123 or Unit 45B"
              />
            </div>
          </div>

          {/* Account Security Section */}
          <div className="mb-6">
            <h3 className="text-gray-900 mb-4 flex items-center gap-2">
              <div className="w-6 h-6 bg-[#8B3A3E] text-white rounded-full flex items-center justify-center text-xs">4</div>
              Account Security
            </h3>

            <div className="mb-4">
              <label className="block text-gray-700 mb-2 text-sm">Password *</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => {
                    setFormData({ ...formData, password: e.target.value });
                    setErrors({ ...errors, password: false });
                  }}
                  className={`w-full px-4 py-3 rounded-xl bg-gray-50 border ${
                    errors.password ? 'border-red-500' : 'border-gray-200'
                  } focus:border-[#8B3A3E] focus:outline-none transition-colors`}
                  placeholder="Create a strong password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 mb-2 text-sm">Confirm Password *</label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={formData.confirmPassword}
                  onChange={(e) => {
                    setFormData({ ...formData, confirmPassword: e.target.value });
                    setErrors({ ...errors, confirmPassword: false });
                    setPasswordMismatch(false);
                  }}
                  className={`w-full px-4 py-3 rounded-xl bg-gray-50 border ${
                    errors.confirmPassword ? 'border-red-500' : 'border-gray-200'
                  } focus:border-[#8B3A3E] focus:outline-none transition-colors`}
                  placeholder="Confirm your password"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                >
                  {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {passwordMismatch && (
                <p className="text-xs text-red-500 mt-1">Passwords do not match</p>
              )}
            </div>
          </div>

          {/* Terms & Conditions */}
          <div className="mb-6">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.agreeToTerms}
                onChange={(e) => {
                  setFormData({ ...formData, agreeToTerms: e.target.checked });
                  setErrors({ ...errors, agreeToTerms: false });
                }}
                className={`mt-1 w-5 h-5 rounded border-2 ${
                  errors.agreeToTerms ? 'border-red-500' : 'border-gray-300'
                } text-[#8B3A3E] focus:ring-[#8B3A3E]`}
              />
              <span className="text-sm text-gray-700">
                I agree to the Terms & Conditions and Privacy Policy of MarketStream
              </span>
            </label>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-[#8B3A3E] to-[#0D7C7B] text-white py-4 rounded-2xl shadow-lg mb-4 hover:opacity-90 transition-opacity"
          >
            Register Business
          </button>

          <div className="flex items-center gap-2 justify-center">
            <button
              type="button"
              onClick={() => navigate('/register')}
              className="text-[#0D7C7B] py-2 text-sm hover:underline"
            >
              Register as Consumer
            </button>
            <span className="text-gray-400">•</span>
            <button
              type="button"
              onClick={() => navigate('/login')}
              className="text-[#8B3A3E] py-2 text-sm hover:underline"
            >
              Already have an account?
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
