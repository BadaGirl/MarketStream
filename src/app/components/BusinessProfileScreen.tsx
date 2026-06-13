import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, Star, User } from 'lucide-react';
import { BottomNav } from './BottomNav';

const services = [
  {
    id: 1,
    name: 'Full Grooming Package',
    description: 'Complete grooming service including bath, haircut, nail trim, and ear cleaning for your pet.',
    price: 'R450',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1626383137804-ff908d2753a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxoYWlyJTIwc2Fsb24lMjBpbnRlcmlvcnxlbnwxfHx8fDE3NzgxODM5OTJ8MA&ixlib=rb-4.1.0&q=80&w=400'
  },
  {
    id: 2,
    name: 'Basic Bath & Brush',
    description: 'Refreshing bath with premium shampoo and thorough brushing to keep your pet clean and healthy.',
    price: 'R250',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1643622226325-2ecb88acf189?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxmcmVzaCUyMHByb2R1Y2UlMjB2ZWdldGFibGVzfGVufDF8fHx8MTc3ODE4Mzk5M3ww&ixlib=rb-4.1.0&q=80&w=400'
  },
  {
    id: 3,
    name: 'Nail Trim & Paw Care',
    description: 'Professional nail trimming and paw pad care to keep your pet comfortable and mobile.',
    price: 'R150',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1687422808191-93810cd07ab0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFsbCUyMGJ1c2luZXNzJTIwc2hvcCUyMG93bmVyfGVufDF8fHx8MTc3ODE4Mzk5Mnww&ixlib=rb-4.1.0&q=80&w=400'
  }
];

const products = [
  {
    id: 101,
    name: 'Premium Pet Shampoo',
    description: 'Gentle, hypoallergenic shampoo suitable for all breeds and skin types.',
    price: 'R180',
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1651449815993-706eaa7a936a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxzbWFsbCUyMGJ1c2luZXNzJTIwc2hvcCUyMG93bmVyfGVufDF8fHx8MTc3ODE4Mzk5Mnww&ixlib=rb-4.1.0&q=80&w=400'
  }
];

const reviews = [
  {
    id: 1,
    author: 'Jane Smith',
    rating: 5,
    date: '2 days ago',
    comment: 'Excellent service! Very professional and friendly. Highly recommended for anyone in the estate.'
  },
  {
    id: 2,
    author: 'Robert Johnson',
    rating: 4,
    date: '1 week ago',
    comment: 'Great experience overall. The quality is top-notch and prices are very reasonable.'
  }
];

type TabType = 'all' | 'products' | 'services' | 'reviews';

export function BusinessProfileScreen() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabType>('all');
  const allItems = [...services, ...products];

  return (
    <div className="size-full flex flex-col bg-[#8B3A3E] overflow-y-auto relative pb-20">
      <div className="relative h-72">
        <img
          src="https://images.unsplash.com/photo-1626383137804-ff908d2753a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxoYWlyJTIwc2Fsb24lMjBpbnRlcmlvcnxlbnwxfHx8fDE3NzgxODM5OTJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Business"
          className="w-full h-full object-cover"
        />
        <button
          onClick={() => navigate(-1)}
          className="absolute top-4 left-4 w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg"
        >
          <ChevronLeft className="w-5 h-5 text-gray-800" />
        </button>
      </div>

      <div className="flex-1 bg-white rounded-t-[2rem] px-5 py-5">
        <h2 className="text-2xl text-gray-900 mb-1">Paw and Groom</h2>

        <div className="border-b border-gray-300 mb-4 pb-4">
          <div className="flex items-center gap-2 text-sm text-gray-700 mb-3">
            <div className="flex items-center gap-1">
              <User className="w-4 h-4" />
              <span>Lebogang M</span>
            </div>
            <span className="text-gray-400">•</span>
            <span className="text-gray-600">Midstream Estate</span>
          </div>
        </div>

        <h3 className="text-xl text-gray-900 mb-3">About Business</h3>
        <p className="text-gray-700 text-sm leading-relaxed mb-6">
          Paw and Groom is your one-stop-shop for professional pet grooming services tailored to the needs of your furry friends. Our experienced groomers provide gentle care with attention to detail, ensuring your pets not only look their best but also feel pampered and loved.
        </p>

        <div className="flex gap-3 mb-6">
          <a
            href="https://wa.me/27815568910?text=Hi%2C%20I%20found%20your%20business%20on%20MarketStream%20and%20would%20like%20to%20enquire%20about%20your%20services."
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 text-white py-3 rounded-xl text-sm hover:opacity-90 transition-opacity"
            style={{ background: '#25D366' }}
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            WhatsApp
          </a>
          <button
            onClick={() => navigate('/leave-review', {
              state: {
                businessName: 'Paw and Groom',
                businessImage: 'https://images.unsplash.com/photo-1626383137804-ff908d2753a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxoYWlyJTIwc2Fsb24lMjBpbnRlcmlvcnxlbnwxfHx8fDE3NzgxODM5OTJ8MA&ixlib=rb-4.1.0&q=80&w=400',
                serviceReceived: ''
              }
            })}
            className="flex-1 bg-white border-2 border-[#8B3A3E] text-[#8B3A3E] py-3 rounded-xl text-sm hover:bg-[#8B3A3E]/5 transition-colors flex items-center justify-center gap-2"
          >
            <Star className="w-4 h-4" />
            Review
          </button>
        </div>

        <div className="flex gap-3 mb-5 overflow-x-auto pb-2">
          {[
            { key: 'all', label: 'All' },
            { key: 'products', label: 'Products' },
            { key: 'services', label: 'Services' },
            { key: 'reviews', label: 'Reviews' }
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as TabType)}
              className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap transition-all ${
                activeTab === tab.key
                  ? 'border border-[#8B3A3E] text-[#8B3A3E] bg-[#8B3A3E0D]'
                  : 'text-gray-500 bg-gray-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="pb-6">
          {activeTab === 'reviews' ? (
            <div className="space-y-3">
              {reviews.map(review => (
                <div key={review.id} className="bg-gray-50 rounded-xl p-3">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-gradient-to-br from-[#8B3A3E] to-[#0D7C7B] rounded-full flex items-center justify-center text-white text-xs">
                        {review.author[0]}
                      </div>
                      <div>
                        <h5 className="text-gray-900 text-xs">{review.author}</h5>
                        <p className="text-gray-500 text-xs">{review.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                      <span className="text-xs text-gray-700">{review.rating}</span>
                    </div>
                  </div>
                  <p className="text-gray-600 text-xs leading-relaxed">{review.comment}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {(activeTab === 'all' ? allItems : activeTab === 'services' ? services : products).map(item => (
                <div key={item.id} className="bg-white rounded-2xl overflow-hidden border border-gray-200">
                  <div className="flex gap-3 p-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-28 h-32 rounded-xl object-cover flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-gray-900 text-base mb-2">{item.name}</h4>
                      <p className="text-gray-600 text-xs leading-relaxed mb-3 line-clamp-2">
                        {item.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                          <span className="text-xs text-gray-700">{item.rating}</span>
                        </div>
                        <span className="text-[#004f59] text-sm font-medium">{item.price}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
