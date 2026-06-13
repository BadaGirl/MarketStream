import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, Lock, Eye, EyeOff, Shield, Smartphone, Trash2, ChevronRight } from 'lucide-react';
import { BottomNav } from './BottomNav';

export function PrivacySecurityScreen() {
  const navigate = useNavigate();
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [twoFAEnabled, setTwoFAEnabled] = useState(false);
  const [passwords, setPasswords] = useState({ current: '', newPass: '', confirm: '' });
  const [saved, setSaved] = useState(false);

  const handleSavePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwords.newPass && passwords.newPass === passwords.confirm) {
      setSaved(true);
      setPasswords({ current: '', newPass: '', confirm: '' });
      setTimeout(() => setSaved(false), 3000);
    }
  };

  return (
    <div className="size-full flex flex-col bg-gray-50">
      {/* Header */}
      <div
        className="pt-12 pb-6 px-5 rounded-b-[2rem] flex-shrink-0"
        style={{ background: 'linear-gradient(135deg, #8B3A3E 0%, #0D7C7B 100%)' }}
      >
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/profile')}
            className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center"
          >
            <ChevronLeft className="w-5 h-5 text-white" />
          </button>
          <div>
            <h1 className="text-white text-lg font-semibold">Privacy & Security</h1>
            <p className="text-white/70 text-xs">Keep your account safe</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pt-5 pb-24 space-y-4">

        {/* Success banner */}
        {saved && (
          <div className="bg-green-50 border border-green-200 rounded-2xl px-4 py-3 flex items-center gap-2">
            <Shield className="w-4 h-4 text-green-600" />
            <p className="text-green-700 text-sm">Password updated successfully.</p>
          </div>
        )}

        {/* Change Password */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="px-4 py-3 border-b border-gray-50 flex items-center gap-2">
            <Lock className="w-4 h-4 text-gray-400" />
            <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Change Password</p>
          </div>
          <form onSubmit={handleSavePassword} className="px-4 py-4 space-y-3">
            {[
              { label: 'Current Password', key: 'current', show: showCurrent, setShow: setShowCurrent },
              { label: 'New Password', key: 'newPass', show: showNew, setShow: setShowNew },
              { label: 'Confirm New Password', key: 'confirm', show: showConfirm, setShow: setShowConfirm }
            ].map(field => (
              <div key={field.key}>
                <label className="block text-gray-500 text-xs mb-1.5">{field.label}</label>
                <div className="relative">
                  <input
                    type={field.show ? 'text' : 'password'}
                    value={passwords[field.key as keyof typeof passwords]}
                    onChange={e => setPasswords({ ...passwords, [field.key]: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none pr-10"
                    onFocus={e => (e.target.style.borderColor = '#8B3A3E')}
                    onBlur={e => (e.target.style.borderColor = '')}
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => field.setShow(!field.show)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                  >
                    {field.show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            ))}

            {passwords.confirm && passwords.newPass !== passwords.confirm && (
              <p className="text-red-500 text-xs">Passwords do not match</p>
            )}

            <button
              type="submit"
              disabled={!passwords.current || !passwords.newPass || passwords.newPass !== passwords.confirm}
              className="w-full py-3 rounded-xl text-white text-sm font-semibold hover:opacity-90 transition-opacity disabled:opacity-40 mt-1"
              style={{ background: 'linear-gradient(135deg, #8B3A3E 0%, #0D7C7B 100%)' }}
            >
              Update Password
            </button>
          </form>
        </div>

        {/* Two-Factor Auth */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="px-4 py-3 border-b border-gray-50 flex items-center gap-2">
            <Smartphone className="w-4 h-4 text-gray-400" />
            <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Two-Factor Authentication</p>
          </div>
          <div className="flex items-center gap-3 px-4 py-4">
            <div className="flex-1">
              <p className="text-gray-900 text-sm font-medium">SMS Verification</p>
              <p className="text-gray-400 text-xs mt-0.5">
                {twoFAEnabled ? 'Enabled — code sent to your phone on login' : 'Add an extra layer of security to your account'}
              </p>
            </div>
            <button
              onClick={() => setTwoFAEnabled(!twoFAEnabled)}
              className="relative w-11 h-6 rounded-full transition-colors flex-shrink-0"
              style={{ background: twoFAEnabled ? '#0D7C7B' : '#E5E7EB' }}
            >
              <span
                className="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform"
                style={{ transform: twoFAEnabled ? 'translateX(22px)' : 'translateX(2px)' }}
              />
            </button>
          </div>
        </div>

        {/* Privacy */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="px-4 py-3 border-b border-gray-50">
            <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Privacy</p>
          </div>
          {[
            { label: 'Terms & Conditions', desc: 'Read our terms of service' },
            { label: 'Privacy Policy', desc: 'How we handle your data' }
          ].map((item, i) => (
            <button
              key={i}
              className={`w-full flex items-center gap-3 px-4 py-3.5 hover:bg-gray-50 transition-colors ${i === 0 ? 'border-b border-gray-50' : ''}`}
            >
              <div className="flex-1 text-left">
                <p className="text-sm text-gray-800">{item.label}</p>
                <p className="text-xs text-gray-400">{item.desc}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-300" />
            </button>
          ))}
        </div>

        {/* Danger zone */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="px-4 py-3 border-b border-gray-50">
            <p className="text-xs text-red-400 font-semibold uppercase tracking-wider">Danger Zone</p>
          </div>
          <button className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-red-50 transition-colors">
            <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center">
              <Trash2 className="w-4 h-4 text-red-500" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-sm text-red-600">Delete Account</p>
              <p className="text-xs text-gray-400">Permanently remove your account</p>
            </div>
            <ChevronRight className="w-4 h-4 text-red-300" />
          </button>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
