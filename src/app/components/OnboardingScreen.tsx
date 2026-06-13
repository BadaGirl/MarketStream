import { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight } from 'lucide-react';

const slides = [
  {
    emoji: '🏘️',
    title: 'Your Local Marketplace',
    subtitle: 'Quickly connect with trusted service providers right where you live in Midstream Estate.',
    color: '#8B3A3E'
  },
  {
    emoji: '🔍',
    title: 'Find & Enquire Easily',
    subtitle: 'Browse businesses, send enquiries, and get connected directly via WhatsApp once accepted.',
    color: '#0D7C7B'
  },
  {
    emoji: '🚀',
    title: 'Grow Your Business',
    subtitle: 'Showcase your services to nearby residents, manage enquiries, and build your reputation.',
    color: '#8B3A3E'
  }
];

export function OnboardingScreen() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      navigate('/login');
    }
  };

  const slide = slides[currentSlide];
  const isLast = currentSlide === slides.length - 1;

  return (
    <div className="size-full flex flex-col bg-white overflow-hidden">
      {/* Header */}
      <div className="px-6 pt-12 pb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm" style={{ background: '#8B3A3E' }}>
            MS
          </div>
          <span className="text-gray-900" style={{ fontWeight: 600 }}>MarketStream</span>
        </div>
        <button
          onClick={() => navigate('/login')}
          className="text-gray-400 text-sm hover:text-gray-600 transition-colors"
        >
          Skip
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="flex flex-col items-center text-center"
          >
            {/* Illustration */}
            <div
              className="w-40 h-40 rounded-full flex items-center justify-center mb-10 shadow-lg"
              style={{ background: slide.color + '15' }}
            >
              <span className="text-8xl">{slide.emoji}</span>
            </div>

            <h2 className="text-gray-900 text-2xl mb-4" style={{ fontWeight: 700, lineHeight: 1.2 }}>
              {slide.title}
            </h2>
            <p className="text-gray-500 text-base leading-relaxed">
              {slide.subtitle}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom */}
      <div className="px-8 pb-12">
        {/* Dots */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {slides.map((_, i) => (
            <motion.button
              key={i}
              onClick={() => setCurrentSlide(i)}
              animate={{ width: i === currentSlide ? 24 : 8 }}
              className="h-2 rounded-full transition-colors"
              style={{ background: i === currentSlide ? '#8B3A3E' : '#E5E7EB' }}
            />
          ))}
        </div>

        {/* Next Button */}
        <button
          onClick={handleNext}
          className="w-full py-4 rounded-2xl text-white flex items-center justify-center gap-2 shadow-lg hover:opacity-90 transition-opacity"
          style={{ background: isLast ? '#0D7C7B' : '#8B3A3E' }}
        >
          <span style={{ fontWeight: 600 }}>
            {isLast ? 'Get Started' : 'Continue'}
          </span>
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
