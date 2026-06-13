import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Search, Star, ChevronLeft, Filter, MapPin } from 'lucide-react';
import { BottomNav } from './BottomNav';

const allBusinesses = [
  {
    id: 1,
    name: 'Elegance Hair Salon',
    owner: 'Sarah Johnson',
    category: 'Beauty & Wellness',
    rating: 4.8,
    reviews: 64,
    type: 'service',
    image: 'https://images.unsplash.com/photo-1626383137804-ff908d2753a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400'
  },
  {
    id: 2,
    name: 'Fresh Market Stand',
    owner: 'Michael Chen',
    category: 'Food & Beverages',
    rating: 4.9,
    reviews: 112,
    type: 'product',
    image: 'https://images.unsplash.com/photo-1643622226325-2ecb88acf189?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400'
  },
  {
    id: 3,
    name: 'Paw and Groom',
    owner: 'Lebogang M',
    category: 'Pet Services',
    rating: 4.7,
    reviews: 87,
    type: 'service',
    image: 'https://images.unsplash.com/photo-1687422808191-93810cd07ab0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400'
  },
  {
    id: 4,
    name: 'Tech Repairs Pro',
    owner: 'David Brown',
    category: 'Technology & Repairs',
    rating: 4.6,
    reviews: 43,
    type: 'service',
    image: 'https://images.unsplash.com/photo-1651449815993-706eaa7a936a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400'
  },
  {
    id: 5,
    name: "Emma's Cleaning Services",
    owner: 'Emma Wilson',
    category: 'Home Services',
    rating: 4.8,
    reviews: 56,
    type: 'service',
    image: 'https://images.unsplash.com/photo-1643622226325-2ecb88acf189?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400'
  }
];

type FilterType = 'all' | 'service' | 'product';

export function SearchScreen() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');

  const filtered = allBusinesses.filter(b => {
    const matchSearch = b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchFilter = activeFilter === 'all' || b.type === activeFilter;
    return matchSearch && matchFilter;
  });

  return (
    <div className="size-full flex flex-col bg-gray-50 relative overflow-hidden">
      {/* Header */}
      <div
        className="pt-10 pb-5 px-5 rounded-b-[2rem]"
        style={{ background: '#8B3A3E' }}
      >
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={() => navigate(-1)}
            className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center"
          >
            <ChevronLeft className="w-5 h-5 text-white" />
          </button>
          <div className="flex-1 relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-white rounded-xl pl-9 pr-4 py-2.5 text-sm outline-none"
              placeholder="Search businesses, services..."
              autoFocus
            />
          </div>
          <button className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center">
            <Filter className="w-4 h-4 text-white" />
          </button>
        </div>

        {/* Filter Chips */}
        <div className="flex gap-2">
          {[
            { key: 'all', label: 'All' },
            { key: 'service', label: 'Services' },
            { key: 'product', label: 'Products' }
          ].map(f => (
            <button
              key={f.key}
              onClick={() => setActiveFilter(f.key as FilterType)}
              className="px-4 py-1.5 rounded-full text-xs font-medium transition-all"
              style={{
                background: activeFilter === f.key ? 'white' : 'rgba(255,255,255,0.2)',
                color: activeFilter === f.key ? '#8B3A3E' : 'rgba(255,255,255,0.9)'
              }}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      <div className="flex-1 overflow-y-auto px-5 py-5 pb-20">
        {searchQuery && (
          <p className="text-gray-400 text-xs mb-4">
            {filtered.length} result{filtered.length !== 1 ? 's' : ''} for "{searchQuery}"
          </p>
        )}

        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mb-4">
              <Search className="w-8 h-8 text-gray-300" />
            </div>
            <h3 className="text-gray-900 text-base font-semibold mb-1">No results found</h3>
            <p className="text-gray-400 text-sm text-center">
              Try a different search term or filter
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map(biz => (
              <div
                key={biz.id}
                onClick={() => navigate(`/business/${biz.id}`)}
                className="bg-white rounded-2xl p-3 cursor-pointer hover:shadow-md transition-shadow flex gap-3 shadow-sm"
              >
                <img
                  src={biz.image}
                  alt={biz.name}
                  className="w-20 h-20 rounded-xl object-cover flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="text-gray-900 text-sm font-semibold mb-0.5">{biz.name}</h4>
                  <p className="text-gray-400 text-xs mb-2">{biz.category}</p>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                      <span className="text-xs text-gray-700 font-medium">{biz.rating}</span>
                      <span className="text-xs text-gray-400">({biz.reviews})</span>
                    </div>
                    <span className="text-gray-300">•</span>
                    <div className="flex items-center gap-0.5">
                      <MapPin className="w-3 h-3 text-gray-400" />
                      <span className="text-xs text-gray-400">Midstream</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
