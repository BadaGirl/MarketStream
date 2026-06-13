import { useState } from 'react';
import { X, Info } from 'lucide-react';
import { useUser } from '../context/UserContext';

interface ContactEnquiryFormProps {
  businessName: string;
  onClose: () => void;
  onSubmit: (data: EnquiryData) => void;
}

export interface EnquiryData {
  name: string;
  phone: string;
  email: string;
  serviceInterested: string;
  message: string;
  preferredDate?: string;
}

export function ContactEnquiryForm({ businessName, onClose, onSubmit }: ContactEnquiryFormProps) {
  const { user } = useUser();
  const [formData, setFormData] = useState<EnquiryData>({
    name: user.name || '',
    phone: user.phone || '',
    email: user.email || '',
    serviceInterested: '',
    message: '',
    preferredDate: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.phone && formData.message) {
      onSubmit(formData);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-end backdrop-blur-sm">
      <div className="bg-white w-full max-h-[92vh] rounded-t-3xl overflow-y-auto">
        {/* Handle */}
        <div className="flex justify-center pt-3 pb-1">
          <div className="w-10 h-1 rounded-full bg-gray-200" />
        </div>

        {/* Header */}
        <div className="sticky top-0 bg-white px-5 py-4 flex items-center justify-between border-b border-gray-100">
          <div>
            <h2 className="text-gray-900 font-semibold">Contact {businessName}</h2>
            <p className="text-gray-400 text-xs mt-0.5">Send an enquiry to this business</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
          >
            <X className="w-4 h-4 text-gray-600" />
          </button>
        </div>

        {/* Info banner */}
        <div className="mx-5 mt-4 p-3 rounded-xl flex items-start gap-2" style={{ background: '#0D7C7B12' }}>
          <Info className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: '#0D7C7B' }} />
          <p className="text-xs" style={{ color: '#0D7C7B' }}>
            Your WhatsApp contact will only be visible to you after the business owner accepts your enquiry.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-5 pb-10 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-gray-700 text-sm mb-1.5">Your Name *</label>
              <input
                type="text"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none text-sm"
                onFocus={e => (e.target.style.borderColor = '#8B3A3E')}
                onBlur={e => (e.target.style.borderColor = '')}
                placeholder="John Doe"
                required
              />
            </div>
            <div>
              <label className="block text-gray-700 text-sm mb-1.5">Phone *</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={e => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-3 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none text-sm"
                onFocus={e => (e.target.style.borderColor = '#8B3A3E')}
                onBlur={e => (e.target.style.borderColor = '')}
                placeholder="081 234 5678"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-700 text-sm mb-1.5">Email (Optional)</label>
            <input
              type="email"
              value={formData.email}
              onChange={e => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none text-sm"
              onFocus={e => (e.target.style.borderColor = '#8B3A3E')}
              onBlur={e => (e.target.style.borderColor = '')}
              placeholder="john@example.com"
            />
          </div>

          <div>
            <label className="block text-gray-700 text-sm mb-1.5">Interested In</label>
            <input
              type="text"
              value={formData.serviceInterested}
              onChange={e => setFormData({ ...formData, serviceInterested: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none text-sm"
              onFocus={e => (e.target.style.borderColor = '#8B3A3E')}
              onBlur={e => (e.target.style.borderColor = '')}
              placeholder="e.g., Full Grooming Package"
            />
          </div>

          <div>
            <label className="block text-gray-700 text-sm mb-1.5">Preferred Date (Optional)</label>
            <input
              type="date"
              value={formData.preferredDate}
              onChange={e => setFormData({ ...formData, preferredDate: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none text-sm"
              onFocus={e => (e.target.style.borderColor = '#8B3A3E')}
              onBlur={e => (e.target.style.borderColor = '')}
            />
          </div>

          <div>
            <label className="block text-gray-700 text-sm mb-1.5">Message *</label>
            <textarea
              value={formData.message}
              onChange={e => setFormData({ ...formData, message: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none resize-none text-sm"
              onFocus={e => (e.target.style.borderColor = '#8B3A3E')}
              onBlur={e => (e.target.style.borderColor = '')}
              placeholder="Please describe what you need..."
              rows={4}
              required
            />
          </div>

          <button
            type="submit"
            disabled={!formData.name || !formData.phone || !formData.message}
            className="w-full text-white py-4 rounded-2xl font-semibold hover:opacity-90 transition-opacity disabled:opacity-40"
            style={{ background: 'linear-gradient(135deg, #8B3A3E 0%, #0D7C7B 100%)' }}
          >
            Send Enquiry
          </button>
        </form>
      </div>
    </div>
  );
}
