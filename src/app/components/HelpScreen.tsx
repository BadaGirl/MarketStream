import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, ChevronDown, ChevronUp, MessageCircle, Mail } from 'lucide-react';
import { BottomNav } from './BottomNav';

const faqs = [
  {
    question: 'How do I contact a business?',
    answer: 'Open any business profile and tap the green WhatsApp button. This opens a direct WhatsApp chat with the business owner.'
  },
  {
    question: 'How does the History tab work?',
    answer: 'The History tab keeps a log of businesses you have contacted via WhatsApp, so you can easily reach out again or leave a review.'
  },
  {
    question: 'How do I leave a review?',
    answer: 'Go to your History tab, find the business you interacted with, and tap the Review button. You can rate your experience and write a comment.'
  },
  {
    question: 'How do I register my business?',
    answer: 'On the login screen, tap "Business" under the sign-up options and fill in your business details. Once registered, you\'ll get a Business tab in your navigation.'
  },
  {
    question: 'How does the business Contact History work?',
    answer: 'When customers WhatsApp your business through MarketStream, their details are logged in your Contact History so you can keep track of who reached out and follow up easily.'
  },
  {
    question: 'Can I be both a consumer and a business owner?',
    answer: 'Yes — it\'s one account. If you register a business, you\'ll see an extra Business tab in your navigation while still being able to browse and contact other businesses as a consumer.'
  },
  {
    question: 'How do I add products or services to my listing?',
    answer: 'Go to your Business Dashboard and tap "Add Item", or navigate to Products & Services. You can add images, descriptions, pricing, and more.'
  },
  {
    question: 'Is MarketStream only for Midstream Estate?',
    answer: 'Yes, MarketStream is a hyperlocal marketplace exclusively for the Midstream Estate community, connecting residents with nearby businesses.'
  }
];

export function HelpScreen() {
  const navigate = useNavigate();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  return (
    <div className="size-full flex flex-col bg-gray-50">
      {/* Header */}
      <div
        className="pt-12 pb-6 px-5 rounded-b-[2rem] flex-shrink-0"
        style={{ background: 'linear-gradient(135deg, #8B3A3E 0%, #0D7C7B 100%)' }}
      >
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/profile')}
            className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center"
          >
            <ChevronLeft className="w-5 h-5 text-white" />
          </button>
          <div>
            <h1 className="text-white text-lg font-semibold">Help & Support</h1>
            <p className="text-white/70 text-xs">FAQs and contact options</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pt-5 pb-24 space-y-4">
        {/* FAQs */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="px-4 py-3 border-b border-gray-50">
            <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Frequently Asked Questions</p>
          </div>
          {faqs.map((faq, i) => (
            <div key={i} className={i < faqs.length - 1 ? 'border-b border-gray-50' : ''}>
              <button
                onClick={() => toggle(i)}
                className="w-full flex items-center justify-between px-4 py-4 hover:bg-gray-50 transition-colors text-left gap-3"
              >
                <p className="text-sm text-gray-800 font-medium flex-1">{faq.question}</p>
                {openIndex === i
                  ? <ChevronUp className="w-4 h-4 text-gray-400 flex-shrink-0" />
                  : <ChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0" />
                }
              </button>
              {openIndex === i && (
                <div className="px-4 pb-4">
                  <p className="text-sm text-gray-500 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Contact support */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="px-4 py-3 border-b border-gray-50">
            <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Still need help?</p>
          </div>
          <a
            href="https://wa.me/27800000000?text=Hi%2C%20I%20need%20help%20with%20MarketStream"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-4 py-4 border-b border-gray-50 hover:bg-gray-50 transition-colors"
          >
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: '#25D36618' }}>
              <MessageCircle className="w-4 h-4" style={{ color: '#25D366' }} />
            </div>
            <div className="flex-1">
              <p className="text-sm text-gray-800">Chat with Support</p>
              <p className="text-xs text-gray-400">WhatsApp — typically replies in minutes</p>
            </div>
            <ChevronLeft className="w-4 h-4 text-gray-300 rotate-180" />
          </a>
          <a
            href="mailto:support@marketstream.co.za"
            className="flex items-center gap-3 px-4 py-4 hover:bg-gray-50 transition-colors"
          >
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: '#8B3A3E15' }}>
              <Mail className="w-4 h-4" style={{ color: '#8B3A3E' }} />
            </div>
            <div className="flex-1">
              <p className="text-sm text-gray-800">Email Support</p>
              <p className="text-xs text-gray-400">support@marketstream.co.za</p>
            </div>
            <ChevronLeft className="w-4 h-4 text-gray-300 rotate-180" />
          </a>
        </div>

        <p className="text-center text-gray-300 text-xs pb-2">MarketStream v1.0 — Midstream Estate</p>
      </div>

      <BottomNav />
    </div>
  );
}
