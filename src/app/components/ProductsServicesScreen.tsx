import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, Plus, MoreVertical } from 'lucide-react';
import { BottomNav } from './BottomNav';

const services = [
  { id: 1, name: 'Haircut & Style', duration: '60 min', price: '$45', status: 'Active' },
  { id: 2, name: 'Hair Coloring', duration: '120 min', price: '$95', status: 'Active' },
  { id: 3, name: 'Deep Conditioning', duration: '45 min', price: '$35', status: 'Active' },
  { id: 4, name: 'Special Event Styling', duration: '90 min', price: '$75', status: 'Inactive' }
];

const products = [
  { id: 1, name: 'Professional Shampoo', stock: 24, price: '$28', status: 'Active' },
  { id: 2, name: 'Hair Treatment Serum', stock: 15, price: '$42', status: 'Active' },
  { id: 3, name: 'Styling Gel', stock: 8, price: '$18', status: 'Low Stock' }
];

export function ProductsServicesScreen() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'services' | 'products'>('services');

  return (
    <div className="size-full flex flex-col bg-white overflow-y-auto relative">
      <div className="bg-gradient-to-br from-[#8B3A3E] to-[#0D7C7B] pt-12 pb-6 px-6 rounded-b-[2rem]">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => navigate('/business-dashboard')} className="text-white">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl text-white">Products & Services</h1>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('services')}
            className={`flex-1 py-2 px-4 rounded-xl transition-all ${
              activeTab === 'services'
                ? 'bg-white text-[#8B3A3E]'
                : 'bg-white/20 backdrop-blur-sm text-white'
            }`}
          >
            Services
          </button>
          <button
            onClick={() => setActiveTab('products')}
            className={`flex-1 py-2 px-4 rounded-xl transition-all ${
              activeTab === 'products'
                ? 'bg-white text-[#8B3A3E]'
                : 'bg-white/20 backdrop-blur-sm text-white'
            }`}
          >
            Products
          </button>
        </div>
      </div>

      <div className="flex-1 px-6 py-6 pb-20">
        {activeTab === 'services' ? (
          <>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg text-gray-900">Your Services</h2>
              <button
                onClick={() => navigate('/business-add-item', { state: { type: 'service' } })}
                className="bg-[#8B3A3E] text-white px-4 py-2 rounded-xl flex items-center gap-2 shadow-md"
              >
                <Plus className="w-4 h-4" />
                Add Service
              </button>
            </div>

            <div className="space-y-3">
              {services.map(service => (
                <div
                  key={service.id}
                  className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="text-gray-900 mb-1">{service.name}</h3>
                      <div className="flex gap-4 text-sm text-gray-600">
                        <span>{service.duration}</span>
                        <span className="text-[#8B3A3E]">{service.price}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => alert('Edit/Delete options would appear here')}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <MoreVertical className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs ${
                        service.status === 'Active'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {service.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg text-gray-900">Your Products</h2>
              <button
                onClick={() => navigate('/business-add-item', { state: { type: 'product' } })}
                className="bg-[#0D7C7B] text-white px-4 py-2 rounded-xl flex items-center gap-2 shadow-md"
              >
                <Plus className="w-4 h-4" />
                Add Product
              </button>
            </div>

            <div className="space-y-3">
              {products.map(product => (
                <div
                  key={product.id}
                  className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="text-gray-900 mb-1">{product.name}</h3>
                      <div className="flex gap-4 text-sm text-gray-600">
                        <span>Stock: {product.stock}</span>
                        <span className="text-[#0D7C7B]">{product.price}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => alert('Edit/Delete options would appear here')}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <MoreVertical className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs ${
                        product.status === 'Active'
                          ? 'bg-green-100 text-green-700'
                          : product.status === 'Low Stock'
                          ? 'bg-orange-100 text-orange-700'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {product.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
      <BottomNav />
    </div>
  );
}
