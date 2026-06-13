import { useNavigate } from 'react-router';
import { Search, Star, Scissors, Utensils, ShoppingBag, Wrench, Heart, Cpu, BookOpen, Leaf } from 'lucide-react';
import { BottomNav } from './BottomNav';
import { useUser } from '../context/UserContext';

const categories = [
  { icon: Heart, label: 'Beauty', color: '#FFE4E8', iconColor: '#E11D48' },
  { icon: Utensils, label: 'Food', color: '#FFF3E0', iconColor: '#F57C00' },
  { icon: ShoppingBag, label: 'Shopping', color: '#E8F5E9', iconColor: '#388E3C' },
  { icon: Wrench, label: 'Home', color: '#E3F2FD', iconColor: '#1976D2' },
  { icon: Scissors, label: 'Services', color: '#F3E5F5', iconColor: '#7B1FA2' },
  { icon: Cpu, label: 'Tech', color: '#E0F2F1', iconColor: '#00796B' },
  { icon: BookOpen, label: 'Tutoring', color: '#FFF8E1', iconColor: '#F9A825' },
  { icon: Leaf, label: 'Garden', color: '#F1F8E9', iconColor: '#558B2F' }
];

const businesses = [
  {
    id: 1,
    name: 'Paw and Groom',
    category: 'Pet Services',
    rating: 4.9,
    reviews: 87,
    image: 'https://images.unsplash.com/photo-1626383137804-ff908d2753a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400',
    badge: 'Popular'
  },
  {
    id: 2,
    name: "Emma's Cleaning Services",
    category: 'Home Services',
    rating: 4.8,
    reviews: 64,
    image: 'https://images.unsplash.com/photo-1643622226325-2ecb88acf189?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400',
    badge: null
  },
  {
    id: 3,
    name: 'Coastal Glow Spa',
    category: 'Beauty & Wellness',
    rating: 4.7,
    reviews: 112,
    image: 'https://images.unsplash.com/photo-1687422808191-93810cd07ab0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400',
    badge: 'New'
  },
  {
    id: 4,
    name: 'AR Welding & Fabrication',
    category: 'Professional Services',
    rating: 4.9,
    reviews: 43,
    image: 'https://images.unsplash.com/photo-1651449815993-706eaa7a936a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400',
    badge: null
  }
];

export function HomeScreen() {
  const navigate = useNavigate();
  const { user } = useUser();

  return (
    <div className="size-full flex flex-col bg-gray-50 relative overflow-hidden">
      {/* Header */}
      <div
        className="pt-12 pb-8 px-5 rounded-b-[2.5rem] relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #8B3A3E 0%, #6B2A2E 100%)' }}
      >
        <div className="absolute top-[-20px] right-[-20px] w-32 h-32 rounded-full opacity-10 bg-white" />
        <div className="absolute bottom-[-40px] left-20 w-24 h-24 rounded-full opacity-5 bg-white" />

        <div className="flex items-center justify-between mb-5 relative">
          <div>
            <p className="text-white/70 text-xs mb-0.5">Good morning 👋</p>
            <h1 className="text-white text-xl font-semibold">{user.name.split(' ')[0]}</h1>
          </div>
          <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center">
            <span className="text-white text-xs font-bold">MS</span>
          </div>
        </div>

        {/* Search */}
        <button
          onClick={() => navigate('/search')}
          className="w-full bg-white rounded-2xl px-4 py-3.5 flex items-center gap-3 relative shadow-sm"
        >
          <Search className="w-4 h-4 text-gray-400" />
          <span className="text-gray-400 text-sm">Search businesses in Midstream...</span>
        </button>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto pb-20">
        {/* Promo Banner */}
        <div className="px-5 pt-5 pb-4">
          <div
            className="rounded-2xl p-4 relative overflow-hidden cursor-pointer"
            style={{ background: 'linear-gradient(135deg, #0D7C7B 0%, #085958 100%)' }}
            onClick={() => navigate('/business/1')}
          >
            <div className="absolute right-[-10px] top-[-10px] w-24 h-24 rounded-full opacity-10 bg-white" />
            <div className="relative">
              <p className="text-white/80 text-xs mb-1">Limited Offer 🎉</p>
              <p className="text-white text-base font-semibold mb-1">Up to 50% Off!</p>
              <p className="text-white/80 text-xs">Selected services in Midstream Estate</p>
              <div className="mt-3 inline-flex items-center gap-1 bg-white/20 rounded-lg px-3 py-1.5">
                <span className="text-white text-xs font-medium">Explore Offers</span>
              </div>
            </div>
          </div>
        </div>

        {/* Categories */}
        <div className="px-5 pb-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-gray-900 text-sm font-semibold">Categories</h3>
            <button
              onClick={() => navigate('/search')}
              className="text-xs font-medium"
              style={{ color: '#8B3A3E' }}
            >
              View all
            </button>
          </div>
          <div className="grid grid-cols-4 gap-3">
            {categories.map((cat, i) => {
              const Icon = cat.icon;
              return (
                <button
                  key={i}
                  onClick={() => navigate('/search')}
                  className="flex flex-col items-center gap-2 p-3 rounded-2xl hover:opacity-80 transition-opacity"
                  style={{ background: cat.color }}
                >
                  <Icon className="w-6 h-6" style={{ color: cat.iconColor }} />
                  <span className="text-gray-700 text-[10px] font-medium text-center leading-tight">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Businesses */}
        <div
          className="rounded-t-[2rem] px-5 pt-5 pb-5"
          style={{ background: 'linear-gradient(180deg, #0D7C7B 0%, #085958 100%)' }}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white text-sm font-semibold">Nearby Businesses</h3>
            <button
              onClick={() => navigate('/search')}
              className="text-xs font-medium text-white/70"
            >
              See all
            </button>
          </div>

          <div className="space-y-3">
            {businesses.map(biz => (
              <div
                key={biz.id}
                onClick={() => navigate(`/business/${biz.id}`)}
                className="bg-white rounded-2xl p-3 cursor-pointer hover:shadow-md transition-shadow flex gap-3"
              >
                <img
                  src={biz.image}
                  alt={biz.name}
                  className="w-20 h-20 rounded-xl object-cover flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h4 className="text-gray-900 text-sm font-semibold leading-tight">{biz.name}</h4>
                    {biz.badge && (
                      <span
                        className="text-[10px] font-semibold px-2 py-0.5 rounded-full flex-shrink-0"
                        style={{
                          background: biz.badge === 'Popular' ? '#8B3A3E15' : '#0D7C7B15',
                          color: biz.badge === 'Popular' ? '#8B3A3E' : '#0D7C7B'
                        }}
                      >
                        {biz.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-gray-400 text-xs mb-2">{biz.category}</p>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                      <span className="text-xs text-gray-700 font-medium">{biz.rating}</span>
                      <span className="text-xs text-gray-400">({biz.reviews})</span>
                    </div>
                    <span className="text-gray-300">•</span>
                    <span className="text-xs text-gray-400">Midstream</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
