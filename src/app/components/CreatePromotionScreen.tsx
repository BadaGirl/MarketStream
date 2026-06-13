import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, Calendar, ChevronDown } from 'lucide-react';
import { BottomNav } from './BottomNav';

export function CreatePromotionScreen() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    discountType: 'percentage',
    discountValue: '',
    appliesTo: 'all',
    startDate: '',
    endDate: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.title && formData.discountValue && formData.startDate && formData.endDate) {
      alert('Promotion created successfully!');
      navigate('/business-dashboard');
    }
  };

  return (
    <div className="size-full flex flex-col bg-white overflow-y-auto relative">
      <div className="bg-gradient-to-br from-[#8B3A3E] to-[#0D7C7B] pt-12 pb-6 px-6 rounded-b-[2rem]">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/business-dashboard')} className="text-white">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl text-white">Create Promotion</h1>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex-1 px-6 py-6 pb-24">
        <div className="mb-5">
          <label className="block text-gray-700 mb-2">Promotion Title</label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-[#8B3A3E] focus:outline-none transition-colors"
            placeholder="e.g., Summer Special"
          />
        </div>

        <div className="mb-5">
          <label className="block text-gray-700 mb-2">Discount Type</label>
          <div className="relative">
            <select
              value={formData.discountType}
              onChange={(e) => setFormData({ ...formData, discountType: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-[#8B3A3E] focus:outline-none transition-colors appearance-none"
            >
              <option value="percentage">Percentage</option>
              <option value="fixed">Fixed Amount</option>
            </select>
            <ChevronDown className="w-5 h-5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        <div className="mb-5">
          <label className="block text-gray-700 mb-2">Discount Value</label>
          <input
            type="number"
            value={formData.discountValue}
            onChange={(e) => setFormData({ ...formData, discountValue: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-[#8B3A3E] focus:outline-none transition-colors"
            placeholder={formData.discountType === 'percentage' ? '20' : '10'}
          />
        </div>

        <div className="mb-5">
          <label className="block text-gray-700 mb-2">Applies To</label>
          <div className="relative">
            <select
              value={formData.appliesTo}
              onChange={(e) => setFormData({ ...formData, appliesTo: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-[#8B3A3E] focus:outline-none transition-colors appearance-none"
            >
              <option value="all">All Services & Products</option>
              <option value="services">Services Only</option>
              <option value="products">Products Only</option>
              <option value="specific">Specific Items</option>
            </select>
            <ChevronDown className="w-5 h-5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-gray-700 mb-2 text-sm">Start Date</label>
            <div className="relative">
              <input
                type="date"
                value={formData.startDate}
                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-[#8B3A3E] focus:outline-none transition-colors"
              />
              <Calendar className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
          <div>
            <label className="block text-gray-700 mb-2 text-sm">End Date</label>
            <div className="relative">
              <input
                type="date"
                value={formData.endDate}
                onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-[#8B3A3E] focus:outline-none transition-colors"
              />
              <Calendar className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#0D7C7B]/10 to-[#8B3A3E]/10 rounded-2xl p-4 mb-6">
          <h4 className="text-gray-900 mb-2 text-sm">Promotion Preview</h4>
          <p className="text-gray-700 text-sm">
            {formData.title || 'Your promotion title'} -
            {formData.discountValue ? ` ${formData.discountValue}${formData.discountType === 'percentage' ? '%' : '$'}` : ' [discount]'} off
            {formData.appliesTo === 'all' ? ' all items' : ` ${formData.appliesTo}`}
          </p>
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-[#8B3A3E] to-[#0D7C7B] text-white py-4 rounded-2xl shadow-lg"
        >
          Create Promotion
        </button>
      </form>

      <BottomNav />
    </div>
  );
}
