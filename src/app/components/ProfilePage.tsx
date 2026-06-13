import { useNavigate } from 'react-router';
import { User, MapPin, Mail, Phone, LogOut, ChevronRight, Shield, Bell, HelpCircle } from 'lucide-react';
import { BottomNav } from './BottomNav';
import { useUser } from '../context/UserContext';

export function ProfilePage() {
  const navigate = useNavigate();
  const { user } = useUser();

  return (
    <div className="size-full flex flex-col bg-gray-50">
      {/* Header — fixed, does not scroll */}
      <div
        className="relative pt-12 pb-6 px-5 rounded-b-[2.5rem] overflow-hidden flex-shrink-0"
        style={{ background: 'linear-gradient(135deg, #8B3A3E 0%, #0D7C7B 100%)' }}
      >
        <div className="absolute top-[-30px] right-[-30px] w-32 h-32 rounded-full opacity-10 bg-white" />
        <h1 className="text-white text-xl font-semibold mb-5 relative">My Profile</h1>

        <div className="flex items-center gap-4 relative">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center bg-white/20 backdrop-blur-sm">
            <User className="w-8 h-8 text-white" />
          </div>
          <div>
            <h2 className="text-white text-lg font-semibold">{user.name}</h2>
            <div className="flex items-center gap-1 mt-0.5">
              <MapPin className="w-3.5 h-3.5 text-white/70" />
              <p className="text-white/80 text-sm">{user.community}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto px-5 pt-5 pb-24 space-y-4">
        {/* Personal Info */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="px-4 py-3 border-b border-gray-50">
            <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Personal Info</p>
          </div>
          {[
            { icon: Mail, label: 'Email', value: user.email },
            { icon: Phone, label: 'Phone', value: user.phone },
            { icon: MapPin, label: 'Community', value: user.community }
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3 px-4 py-3.5 border-b border-gray-50 last:border-0">
              <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center">
                <item.icon className="w-4 h-4 text-gray-400" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-400">{item.label}</p>
                <p className="text-sm text-gray-800">{item.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Settings */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="px-4 py-3 border-b border-gray-50">
            <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Settings</p>
          </div>
          <button
            onClick={() => navigate('/notifications')}
            className="w-full flex items-center gap-3 px-4 py-3.5 border-b border-gray-50 hover:bg-gray-50 transition-colors"
          >
            <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center">
              <Bell className="w-4 h-4 text-gray-400" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-sm text-gray-800">Notifications</p>
              <p className="text-xs text-gray-400">Manage alerts</p>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-300" />
          </button>
          <button
            onClick={() => navigate('/privacy-security')}
            className="w-full flex items-center gap-3 px-4 py-3.5 border-b border-gray-50 hover:bg-gray-50 transition-colors"
          >
            <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center">
              <Shield className="w-4 h-4 text-gray-400" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-sm text-gray-800">Privacy & Security</p>
              <p className="text-xs text-gray-400">Password, 2FA</p>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-300" />
          </button>
          <button
            onClick={() => navigate('/help')}
            className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-gray-50 transition-colors"
          >
            <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center">
              <HelpCircle className="w-4 h-4 text-gray-400" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-sm text-gray-800">Help</p>
              <p className="text-xs text-gray-400">FAQs & support</p>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-300" />
          </button>
        </div>

        {/* Logout */}
        <button
          onClick={() => navigate('/login')}
          className="w-full bg-white rounded-2xl shadow-sm px-4 py-4 flex items-center gap-3 hover:bg-red-50 transition-colors"
        >
          <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center">
            <LogOut className="w-4 h-4 text-red-500" />
          </div>
          <span className="text-red-500 font-medium text-sm">Logout</span>
          <ChevronRight className="w-4 h-4 text-red-300 ml-auto" />
        </button>

        <p className="text-center text-gray-300 text-xs pb-2">MarketStream v1.0 — Midstream Estate</p>
      </div>

      <BottomNav />
    </div>
  );
}
