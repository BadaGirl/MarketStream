import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, Bell, MessageCircle, Star, Tag, Store } from 'lucide-react';
import { BottomNav } from './BottomNav';

interface NotifSetting {
  id: string;
  icon: React.ElementType;
  iconColor: string;
  iconBg: string;
  label: string;
  description: string;
  enabled: boolean;
}

export function NotificationsScreen() {
  const navigate = useNavigate();
  const [settings, setSettings] = useState<NotifSetting[]>([
    {
      id: 'whatsapp_replies',
      icon: MessageCircle,
      iconColor: '#25D366',
      iconBg: '#25D36615',
      label: 'WhatsApp Replies',
      description: 'When a business responds to your message',
      enabled: true
    },
    {
      id: 'new_reviews',
      icon: Star,
      iconColor: '#F9A825',
      iconBg: '#F9A82515',
      label: 'Review Reminders',
      description: 'Remind you to leave a review after contact',
      enabled: true
    },
    {
      id: 'promotions',
      icon: Tag,
      iconColor: '#8B3A3E',
      iconBg: '#8B3A3E15',
      label: 'Promotions & Offers',
      description: 'Special deals from businesses in Midstream',
      enabled: false
    },
    {
      id: 'new_businesses',
      icon: Store,
      iconColor: '#0D7C7B',
      iconBg: '#0D7C7B15',
      label: 'New Businesses',
      description: 'When new businesses join the marketplace',
      enabled: false
    },
    {
      id: 'general',
      icon: Bell,
      iconColor: '#6B7280',
      iconBg: '#6B728015',
      label: 'General Updates',
      description: 'App updates and announcements',
      enabled: true
    }
  ]);

  const toggle = (id: string) => {
    setSettings(prev =>
      prev.map(s => s.id === id ? { ...s, enabled: !s.enabled } : s)
    );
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
            <h1 className="text-white text-lg font-semibold">Notifications</h1>
            <p className="text-white/70 text-xs">Choose what you hear about</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-5 pt-5 pb-24">
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          {settings.map((setting, i) => {
            const Icon = setting.icon;
            return (
              <div
                key={setting.id}
                className={`flex items-center gap-3 px-4 py-4 ${i < settings.length - 1 ? 'border-b border-gray-50' : ''}`}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: setting.iconBg }}
                >
                  <Icon className="w-5 h-5" style={{ color: setting.iconColor }} />
                </div>
                <div className="flex-1">
                  <p className="text-gray-900 text-sm font-medium">{setting.label}</p>
                  <p className="text-gray-400 text-xs mt-0.5">{setting.description}</p>
                </div>
                {/* Toggle */}
                <button
                  onClick={() => toggle(setting.id)}
                  className="relative w-11 h-6 rounded-full transition-colors flex-shrink-0"
                  style={{ background: setting.enabled ? '#0D7C7B' : '#E5E7EB' }}
                >
                  <span
                    className="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform"
                    style={{ transform: setting.enabled ? 'translateX(22px)' : 'translateX(2px)' }}
                  />
                </button>
              </div>
            );
          })}
        </div>

        <p className="text-gray-400 text-xs text-center mt-6 px-4">
          Push notifications require your device's notification permissions to be enabled.
        </p>
      </div>

      <BottomNav />
    </div>
  );
}
