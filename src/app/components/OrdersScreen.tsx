import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, Package } from 'lucide-react';
import { BottomNav } from './BottomNav';

type OrderStatus = 'all' | 'new' | 'active' | 'completed';

export function OrdersScreen() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<OrderStatus>('all');

  const tabs = [
    { key: 'all', label: 'All' },
    { key: 'new', label: 'New' },
    { key: 'active', label: 'Active' },
    { key: 'completed', label: 'Completed' }
  ];

  return (
    <div className="size-full flex flex-col bg-white relative">
      <div className="bg-gradient-to-br from-[#8B3A3E] to-[#0D7C7B] pt-12 pb-6 px-6 rounded-b-[2rem]">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => navigate('/business-dashboard')} className="text-white">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl text-white">Orders</h1>
        </div>
      </div>

      <div className="flex border-b border-gray-200 px-6 overflow-x-auto">
        {tabs.map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as OrderStatus)}
            className={`flex-1 min-w-[80px] py-4 relative ${
              activeTab === tab.key ? 'text-[#8B3A3E]' : 'text-gray-500'
            }`}
          >
            {tab.label}
            {activeTab === tab.key && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#8B3A3E]" />
            )}
          </button>
        ))}
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6 pb-20">
        <div className="bg-gray-100 rounded-full w-24 h-24 flex items-center justify-center mb-4">
          <Package className="w-12 h-12 text-gray-400" />
        </div>
        <h3 className="text-lg text-gray-900 mb-2">No orders to display</h3>
        <p className="text-gray-500 text-center text-sm">
          When customers place orders, they will appear here
        </p>
      </div>

      <BottomNav />
    </div>
  );
}
