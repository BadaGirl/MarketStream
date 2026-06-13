import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Eye, EyeOff, User, Store } from 'lucide-react';
import { useUser } from '../context/UserContext';

const DEMO_ACCOUNTS = {
  consumer: {
    email: 'jane@midstream.co.za',
    password: 'password',
    name: 'Jane Doe',
    phone: '082 111 2233',
    community: 'Midstream Estate',
    isBusiness: false,
    businessName: undefined
  },
  business: {
    email: 'salon@midstream.co.za',
    password: 'password',
    name: 'Lebogang M',
    phone: '081 556 8910',
    community: 'Midstream Estate',
    isBusiness: true,
    businessName: 'Elegance Hair Salon'
  }
};

export function LoginScreen() {
  const navigate = useNavigate();
  const { setUser } = useUser();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const match = Object.values(DEMO_ACCOUNTS).find(
      acc => acc.email === formData.email.trim().toLowerCase() && acc.password === formData.password
    );

    if (match) {
      setUser(match);
      navigate('/home');
    } else {
      setError('Incorrect email or password. Try a demo account below.');
    }
  };

  const loginAs = (type: 'consumer' | 'business') => {
    setUser(DEMO_ACCOUNTS[type]);
    navigate('/home');
  };

  return (
    <div className="size-full flex flex-col bg-white overflow-y-auto">
      {/* Header */}
      <div
        className="relative pt-14 pb-20 px-6 rounded-b-[3rem] overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #8B3A3E 0%, #0D7C7B 100%)' }}
      >
        <div className="absolute top-[-40px] right-[-40px] w-40 h-40 rounded-full opacity-10 bg-white" />
        <div className="flex items-center gap-3 mb-6 relative">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-white/20">
            <span className="text-white text-sm font-bold">MS</span>
          </div>
          <span className="text-white/90 text-lg">MarketStream</span>
        </div>
        <h1 className="text-white text-3xl font-bold mb-1 relative">Welcome Back</h1>
        <p className="text-white/80 relative">Sign in to continue</p>
      </div>

      {/* Form */}
      <div className="px-5 -mt-12 flex-1">
        <form
          onSubmit={handleLogin}
          className="bg-white rounded-3xl p-6 mb-4"
          style={{ boxShadow: '0 8px 40px rgba(0,0,0,0.12)' }}
        >
          <div className="mb-5">
            <label className="block text-gray-700 text-sm mb-2">Email or Phone</label>
            <input
              type="text"
              value={formData.email}
              onChange={e => { setFormData({ ...formData, email: e.target.value }); setError(''); }}
              className="w-full px-4 py-3.5 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none text-sm"
              onFocus={e => (e.target.style.borderColor = '#8B3A3E')}
              onBlur={e => (e.target.style.borderColor = '')}
              placeholder="Enter your email or phone"
            />
          </div>

          <div className="mb-2">
            <label className="block text-gray-700 text-sm mb-2">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={e => { setFormData({ ...formData, password: e.target.value }); setError(''); }}
                className="w-full px-4 py-3.5 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none text-sm pr-12"
                onFocus={e => (e.target.style.borderColor = '#8B3A3E')}
                onBlur={e => (e.target.style.borderColor = '')}
                placeholder="Enter your password"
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

          {error && <p className="text-red-500 text-xs mt-2 mb-1">{error}</p>}

          <button type="button" className="text-xs mb-5 block mt-2" style={{ color: '#8B3A3E' }}>
            Forgot password?
          </button>

          <button
            type="submit"
            disabled={!formData.email || !formData.password}
            className="w-full text-white py-4 rounded-2xl font-semibold mb-5 hover:opacity-90 transition-opacity disabled:opacity-40"
            style={{ background: 'linear-gradient(135deg, #8B3A3E 0%, #0D7C7B 100%)' }}
          >
            Login
          </button>

          <button
            type="button"
            onClick={() => navigate('/register-select')}
            className="w-full py-3.5 rounded-2xl text-sm font-semibold border-2 hover:opacity-80 transition-opacity"
            style={{ borderColor: '#8B3A3E', color: '#8B3A3E' }}
          >
            Create an account
          </button>
        </form>

        {/* Demo switcher */}
        <div className="rounded-2xl p-4 mb-6" style={{ background: '#F9FAFB', border: '1px solid #E5E7EB' }}>
          <p className="text-center text-gray-400 text-xs font-semibold uppercase tracking-wider mb-3">
            Demo — jump straight in
          </p>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => loginAs('consumer')}
              className="flex flex-col items-center gap-2 p-3 rounded-xl bg-white shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: '#8B3A3E15' }}>
                <User className="w-5 h-5" style={{ color: '#8B3A3E' }} />
              </div>
              <div className="text-center">
                <p className="text-gray-900 text-xs font-semibold">Consumer</p>
                <p className="text-gray-400 text-[10px]">Browse & contact</p>
              </div>
            </button>
            <button
              onClick={() => loginAs('business')}
              className="flex flex-col items-center gap-2 p-3 rounded-xl bg-white shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: '#0D7C7B15' }}>
                <Store className="w-5 h-5" style={{ color: '#0D7C7B' }} />
              </div>
              <div className="text-center">
                <p className="text-gray-900 text-xs font-semibold">Business Owner</p>
                <p className="text-gray-400 text-[10px]">+ Business tab</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
