import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';

export function SplashScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => navigate('/onboarding'), 2800);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="size-full flex flex-col items-center justify-center relative overflow-hidden" style={{ background: '#8B3A3E' }}>
      {/* Decorative circles */}
      <div className="absolute top-[-80px] right-[-80px] w-64 h-64 rounded-full opacity-10" style={{ background: '#0D7C7B' }} />
      <div className="absolute bottom-[-60px] left-[-60px] w-48 h-48 rounded-full opacity-10" style={{ background: '#0D7C7B' }} />

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="flex flex-col items-center"
      >
        {/* Logo mark */}
        <div className="w-24 h-24 rounded-3xl bg-white/15 backdrop-blur-sm flex items-center justify-center mb-6 shadow-xl">
          <span className="text-white text-4xl" style={{ fontWeight: 700, letterSpacing: '-1px' }}>MS</span>
        </div>

        <h1 className="text-white text-4xl mb-2" style={{ letterSpacing: '-0.5px' }}>MarketStream</h1>

        <div className="w-48 h-1 rounded-full mb-4" style={{ background: '#0D7C7B' }} />

        <p className="text-white/80 text-base text-center px-8">
          Your Estate, Your Marketplace
        </p>
      </motion.div>

      {/* Loading indicator */}
      <motion.div
        className="absolute bottom-16 flex gap-1.5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        {[0, 1, 2].map(i => (
          <motion.div
            key={i}
            className="w-2 h-2 rounded-full bg-white/50"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.3 }}
          />
        ))}
      </motion.div>
    </div>
  );
}
