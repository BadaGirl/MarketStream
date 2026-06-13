import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Eye, EyeOff, Loader2 } from 'lucide-react';

export function RegisterScreen() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    estate: 'Midstream Estate',
    password: ''
  });
  const [errors, setErrors] = useState<Record<string, boolean>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: Record<string, boolean> = {};
    const requiredFields = ['firstName', 'lastName', 'email', 'phone', 'password'];

    requiredFields.forEach(field => {
      if (!formData[field as keyof typeof formData]) {
        newErrors[field] = true;
      }
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('/login');
    }, 1500);
  };

  if (loading) {
    return (
      <div className="size-full flex flex-col items-center justify-center bg-white">
        <Loader2 className="w-12 h-12 text-[#8B3A3E] animate-spin mb-4" />
        <p className="text-gray-600">Creating your account...</p>
      </div>
    );
  }

  return (
    <div className="size-full flex flex-col bg-white overflow-y-auto">
      <div className="bg-gradient-to-br from-[#8B3A3E] to-[#0D7C7B] pt-16 pb-24 px-6 rounded-b-[3rem]">
        <h1 className="text-3xl text-white mb-2">Create Account</h1>
        <p className="text-white/90">Join your community marketplace</p>
      </div>

      <div className="flex-1 px-6 -mt-16 pb-8">
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-xl p-6">
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-gray-700 mb-2 text-sm">First Name</label>
              <input
                type="text"
                value={formData.firstName}
                onChange={(e) => {
                  setFormData({ ...formData, firstName: e.target.value });
                  setErrors({ ...errors, firstName: false });
                }}
                className={`w-full px-4 py-3 rounded-xl bg-gray-50 border ${
                  errors.firstName ? 'border-red-500' : 'border-gray-200'
                } focus:border-[#8B3A3E] focus:outline-none transition-colors`}
                placeholder="John"
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-2 text-sm">Last Name</label>
              <input
                type="text"
                value={formData.lastName}
                onChange={(e) => {
                  setFormData({ ...formData, lastName: e.target.value });
                  setErrors({ ...errors, lastName: false });
                }}
                className={`w-full px-4 py-3 rounded-xl bg-gray-50 border ${
                  errors.lastName ? 'border-red-500' : 'border-gray-200'
                } focus:border-[#8B3A3E] focus:outline-none transition-colors`}
                placeholder="Doe"
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 mb-2 text-sm">Email</label>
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
            <label className="block text-gray-700 mb-2 text-sm">Phone Number</label>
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
              placeholder="+1 234 567 890"
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 mb-2 text-sm">Estate</label>
            <input
              type="text"
              value={formData.estate}
              disabled
              className="w-full px-4 py-3 rounded-xl bg-gray-100 border border-gray-200 text-gray-600"
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 mb-2 text-sm">Password</label>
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
                placeholder="Create a password"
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

          <button
            type="submit"
            className="w-full bg-[#8B3A3E] text-white py-4 rounded-2xl shadow-lg mb-4 hover:opacity-90 transition-opacity"
          >
            Create Account
          </button>

          <div className="flex items-center gap-2 justify-center">
            <button
              type="button"
              onClick={() => navigate('/register-business')}
              className="text-[#0D7C7B] py-2 text-sm hover:underline"
            >
              Register as Business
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
