import { useNavigate, useLocation } from 'react-router';
import { Home, Search, Clock, User, Store } from 'lucide-react';
import { useUser } from '../context/UserContext';

export function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useUser();

  const navItems = [
    { icon: Home, label: 'Home', path: '/home' },
    { icon: Search, label: 'Search', path: '/search' },
    { icon: Clock, label: 'History', path: '/enquiries' },
    ...(user.isBusiness ? [{ icon: Store, label: 'Business', path: '/business-dashboard' }] : []),
    { icon: User, label: 'Profile', path: '/profile' }
  ];

  return (
    <div
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white border-t border-gray-100 px-2 py-2 z-50"
      style={{ boxShadow: '0 -4px 20px rgba(0,0,0,0.06)' }}
    >
      <div className="flex items-center justify-around">
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = item.path === '/business-dashboard'
            ? location.pathname.startsWith('/business')
            : location.pathname === item.path;

          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className="flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-all"
              style={{ minWidth: 52 }}
            >
              <div
                className="w-8 h-8 flex items-center justify-center rounded-xl transition-all"
                style={isActive ? { background: '#8B3A3E18' } : {}}
              >
                <Icon className="w-5 h-5" style={{ color: isActive ? '#8B3A3E' : '#9CA3AF' }} />
              </div>
              <span
                className="text-[10px]"
                style={{ color: isActive ? '#8B3A3E' : '#9CA3AF', fontWeight: isActive ? 600 : 400 }}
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
