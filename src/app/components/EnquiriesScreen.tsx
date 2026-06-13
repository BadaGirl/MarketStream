import { useNavigate } from 'react-router';
import { ChevronLeft, Clock, MessageCircle, Phone } from 'lucide-react';
import { BottomNav } from './BottomNav';

interface ContactRecord {
  id: number;
  customerName: string;
  customerPhone: string;
  contactedAt: string;
  topic: string;
  avatarColor: string;
}

const contactHistory: ContactRecord[] = [
  {
    id: 1,
    customerName: 'Sarah Johnson',
    customerPhone: '081 234 5678',
    contactedAt: '2 hours ago',
    topic: 'Full Grooming Package',
    avatarColor: '#8B3A3E'
  },
  {
    id: 2,
    customerName: 'Michael Chen',
    customerPhone: '082 345 6789',
    contactedAt: '5 hours ago',
    topic: 'Nail Trim & Paw Care',
    avatarColor: '#0D7C7B'
  },
  {
    id: 3,
    customerName: 'Emma Wilson',
    customerPhone: '083 456 7890',
    contactedAt: '1 day ago',
    topic: 'Basic Bath & Brush',
    avatarColor: '#8B3A3E'
  },
  {
    id: 4,
    customerName: 'Thabo Nkosi',
    customerPhone: '084 567 8901',
    contactedAt: '2 days ago',
    topic: 'General Enquiry',
    avatarColor: '#0D7C7B'
  },
  {
    id: 5,
    customerName: 'Lindi Dlamini',
    customerPhone: '085 678 9012',
    contactedAt: '3 days ago',
    topic: 'Full Grooming Package',
    avatarColor: '#8B3A3E'
  }
];

export function EnquiriesScreen() {
  const navigate = useNavigate();

  return (
    <div className="size-full flex flex-col bg-gray-50">
      {/* Header */}
      <div
        className="pt-12 pb-6 px-5 rounded-b-[2rem] flex-shrink-0"
        style={{ background: 'linear-gradient(135deg, #8B3A3E 0%, #0D7C7B 100%)' }}
      >
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/business-dashboard')}
            className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center"
          >
            <ChevronLeft className="w-5 h-5 text-white" />
          </button>
          <div>
            <h1 className="text-white text-lg font-semibold">Contact History</h1>
            <p className="text-white/70 text-xs">Customers who reached out via WhatsApp</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5 pb-24">
        {contactHistory.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24">
            <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mb-4">
              <MessageCircle className="w-8 h-8 text-gray-300" />
            </div>
            <h3 className="text-gray-900 font-semibold mb-1">No contacts yet</h3>
            <p className="text-gray-400 text-sm text-center">
              Customers who contact you via WhatsApp will appear here
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {contactHistory.map(record => (
              <div key={record.id} className="bg-white rounded-2xl p-4 shadow-sm flex items-center gap-3">
                {/* Avatar */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 text-white font-semibold"
                  style={{ background: record.avatarColor }}
                >
                  {record.customerName[0]}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h4 className="text-gray-900 text-sm font-semibold">{record.customerName}</h4>
                  <p className="text-gray-400 text-xs mt-0.5 truncate">{record.topic}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Clock className="w-3 h-3 text-gray-300" />
                    <span className="text-gray-400 text-xs">{record.contactedAt}</span>
                  </div>
                </div>

                {/* WhatsApp back */}
                <a
                  href={`https://wa.me/${record.customerPhone.replace(/\s/g, '')}?text=Hi%20${encodeURIComponent(record.customerName.split(' ')[0])}%2C%20thanks%20for%20reaching%20out%20via%20MarketStream!`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: '#25D36618' }}
                >
                  <Phone className="w-4 h-4" style={{ color: '#25D366' }} />
                </a>
              </div>
            ))}
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
