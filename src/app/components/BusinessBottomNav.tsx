import { useNavigate, useLocation } from 'react-router';
import { LayoutDashboard, MessageCircle, Package, Star } from 'lucide-react';

export function BusinessBottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/business-dashboard' },
    { icon: MessageCircle, label: 'Enquiries', path: '/business-enquiries' },
    { icon: Package, label: 'Products', path: '/business-products' },
    { icon: Star, label: 'Reviews', path: '/business-reviews' }
  ];

  return (
    <div
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white border-t border-gray-100 px-2 py-2 z-50"
      style={{ boxShadow: '0 -4px 20px rgba(0,0,0,0.06)' }}
    >
      <div className="flex items-center justify-around">
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className="flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-all"
              style={{ minWidth: 52 }}
            >
              <div
                className="w-8 h-8 flex items-center justify-center rounded-xl transition-all"
                style={isActive ? { background: '#0D7C7B18' } : {}}
              >
                <Icon className="w-5 h-5" style={{ color: isActive ? '#0D7C7B' : '#9CA3AF' }} />
              </div>
              <span
                className="text-[10px]"
                style={{ color: isActive ? '#0D7C7B' : '#9CA3AF', fontWeight: isActive ? 600 : 400 }}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
