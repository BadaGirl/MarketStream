import { useNavigate } from 'react-router';
import { ChevronLeft, User, Store, ChevronRight, Info } from 'lucide-react';

export function RegisterSelectScreen() {
  const navigate = useNavigate();

  return (
    <div className="size-full flex flex-col bg-gray-50">
      {/* Header */}
      <div
        className="relative pt-14 pb-10 px-6 rounded-b-[2.5rem] overflow-hidden flex-shrink-0"
        style={{ background: 'linear-gradient(135deg, #8B3A3E 0%, #0D7C7B 100%)' }}
      >
        <div className="absolute top-[-40px] right-[-40px] w-40 h-40 rounded-full opacity-10 bg-white" />
        <button
          onClick={() => navigate('/login')}
          className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center mb-6 relative"
        >
          <ChevronLeft className="w-5 h-5 text-white" />
        </button>
        <h1 className="text-white text-2xl font-bold mb-1 relative">Create Account</h1>
        <p className="text-white/80 text-sm relative">Choose how you'd like to join</p>
      </div>

      <div className="flex-1 px-5 pt-8 pb-10 flex flex-col gap-4">
        {/* Consumer option */}
        <button
          onClick={() => navigate('/register')}
          className="w-full bg-white rounded-2xl p-5 flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow text-left"
        >
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
            style={{ background: '#8B3A3E15' }}
          >
            <User className="w-7 h-7" style={{ color: '#8B3A3E' }} />
          </div>
          <div className="flex-1">
            <p className="text-gray-900 font-semibold mb-0.5">Consumer Account</p>
            <p className="text-gray-400 text-xs leading-relaxed">
              Browse businesses, contact them via WhatsApp, and leave reviews.
            </p>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-300 flex-shrink-0" />
        </button>

        {/* Business option */}
        <button
          onClick={() => navigate('/register-business')}
          className="w-full bg-white rounded-2xl p-5 flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow text-left"
        >
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
            style={{ background: '#0D7C7B15' }}
          >
            <Store className="w-7 h-7" style={{ color: '#0D7C7B' }} />
          </div>
          <div className="flex-1">
            <p className="text-gray-900 font-semibold mb-0.5">Business Account</p>
            <p className="text-gray-400 text-xs leading-relaxed">
              List your products and services, manage your profile, and get discovered by residents.
            </p>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-300 flex-shrink-0" />
        </button>

        {/* Note */}
        <div
          className="rounded-2xl p-4 flex items-start gap-3"
          style={{ background: '#0D7C7B0D', border: '1px solid #0D7C7B25' }}
        >
          <Info className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: '#0D7C7B' }} />
          <p className="text-xs leading-relaxed" style={{ color: '#0D7C7B' }}>
            <span className="font-semibold">Business owners are also consumers.</span> Registering a business account gives you a Business tab to manage your listing — while still letting you browse and contact other businesses in Midstream just like any other resident.
          </p>
        </div>
      </div>
    </div>
  );
}
