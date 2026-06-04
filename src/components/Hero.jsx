import { motion } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-bg-glow"></div>
      <div className="container hero-content">
        <div className="hero-text">
          <motion.div 
            className="hero-badges"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="badge">100% Halal</span>
            <span className="badge" style={{display: 'flex', alignItems: 'center', gap: '4px'}}>
              <Star size={14} fill="currentColor" /> 4.9/5 Rating
            </span>
          </motion.div>
          
          <motion.h1 
            className="heading-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Rasakan <span className="text-gradient">Gigitan</span> Sempurna Setiap Hari.
          </motion.h1>
          
          <motion.p 
            className="text-sub"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Sandwich premium dibuat dengan bahan segar dan roti artisan pilihan. Nikmati perpaduan rasa mewah yang tak terlupakan.
          </motion.p>
          
          <motion.div 
            className="hero-badges hero-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <a href="#products" className="btn btn-primary">
              Lihat Menu <ArrowRight size={18} />
            </a>
            <a href="#about" className="btn btn-outline">
              Kenali Kami
            </a>
          </motion.div>
        </div>
        
        <motion.div 
          className="hero-image-container"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <img 
            src="/hero_sandwich.png" 
            alt="Premium Artisan Sandwich" 
            className="hero-image"
          />
        </motion.div>
      </div>
    </section>
  );
}
