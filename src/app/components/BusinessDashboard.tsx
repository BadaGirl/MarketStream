import { useNavigate } from 'react-router';
import { Package, Star, ChevronRight, MessageCircle, Plus, TrendingUp, Clock } from 'lucide-react';
import { BottomNav } from './BottomNav';
import { useUser } from '../context/UserContext';

const menuItems = [
  {
    icon: Clock,
    label: 'Contact History',
    description: 'See who reached out via WhatsApp',
    path: '/business-enquiries',
    color: '#0D7C7B18',
    iconColor: '#0D7C7B',
    badge: null
  },
  {
    icon: Package,
    label: 'Products & Services',
    description: 'Manage your offerings',
    path: '/business-products',
    color: '#1976D218',
    iconColor: '#1976D2',
    badge: null
  },
  {
    icon: Star,
    label: 'Reviews',
    description: 'Customer feedback & ratings',
    path: '/business-reviews',
    color: '#F9A82518',
    iconColor: '#F9A825',
    badge: null
  }
];

const stats = [
  { label: 'Rating', value: '4.8', change: '+0.2' },
  { label: 'Reviews', value: '127', change: '+5' },
  { label: 'Enquiries', value: '12', change: '+3' }
];

export function BusinessDashboard() {
  const navigate = useNavigate();
  const { user } = useUser();

  return (
    <div className="size-full flex flex-col bg-gray-50">
      <div className="flex-1 overflow-y-auto pb-20">
        {/* Header */}
        <div
          className="relative pt-12 pb-10 px-5 rounded-b-[2.5rem] overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #8B3A3E 0%, #0D7C7B 100%)' }}
        >
          <div className="absolute top-[-30px] right-[-30px] w-40 h-40 rounded-full opacity-10 bg-white" />
          <div className="flex items-center justify-between mb-6 relative">
            <div>
              <p className="text-white/70 text-xs mb-1">Business Dashboard</p>
              <h1 className="text-white text-xl font-semibold">{user.businessName || 'My Business'}</h1>
            </div>
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3 relative">
            {stats.map((stat, i) => (
              <div key={i} className="bg-white/15 backdrop-blur-sm rounded-2xl p-3 text-center">
                <p className="text-white text-lg font-bold leading-none mb-1">{stat.value}</p>
                <p className="text-white/60 text-[10px]">{stat.label}</p>
                <p className="text-green-300 text-[10px] font-medium mt-0.5">{stat.change}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="px-5 mt-5">
          <div className="grid grid-cols-2 gap-3 mb-5">
            <button
              onClick={() => navigate('/business-add-item')}
              className="bg-white rounded-2xl p-4 flex items-center gap-3 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: '#8B3A3E18' }}>
                <Plus className="w-5 h-5" style={{ color: '#8B3A3E' }} />
              </div>
              <div className="text-left">
                <p className="text-gray-900 text-sm font-semibold">Add Item</p>
                <p className="text-gray-400 text-xs">Products & services</p>
              </div>
            </button>
            <button
              onClick={() => navigate('/business-promotion')}
              className="bg-white rounded-2xl p-4 flex items-center gap-3 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: '#0D7C7B18' }}>
                <TrendingUp className="w-5 h-5" style={{ color: '#0D7C7B' }} />
              </div>
              <div className="text-left">
                <p className="text-gray-900 text-sm font-semibold">Promote</p>
                <p className="text-gray-400 text-xs">Run promotions</p>
              </div>
            </button>
          </div>

          <h2 className="text-gray-900 text-sm font-semibold mb-3">Manage Your Business</h2>
          <div className="space-y-3">
            {menuItems.map((item, i) => {
              const Icon = item.icon;
              return (
                <button
                  key={i}
                  onClick={() => navigate(item.path)}
                  className="w-full bg-white rounded-2xl p-4 flex items-center gap-4 shadow-sm hover:shadow-md transition-all"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 relative"
                    style={{ background: item.color }}
                  >
                    <Icon className="w-6 h-6" style={{ color: item.iconColor }} />
                    {item.badge && (
                      <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <div className="flex-1 text-left">
                    <h3 className="text-gray-900 text-sm font-semibold">{item.label}</h3>
                    <p className="text-gray-400 text-xs mt-0.5">{item.description}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-300" />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}