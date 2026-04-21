import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';

export default function HeroPlaceholder() {
  return (
    <section className="w-full h-screen flex flex-col items-center justify-center bg-transparent relative overflow-hidden">
      {/* Cinematic Background Glow instead of image */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full glow-white opacity-20"></div>
      </div>

      <div className="relative z-10 text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-6"
        >
          <span className="text-[10px] uppercase font-bold tracking-[0.6em] text-brand-orange/60">
            Available for premium creative work
          </span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-6xl md:text-9xl font-display font-black tracking-tighter leading-none mb-8 text-balance"
        >
          Crafting <span className="text-white/20">Digital</span> <br /> 
          <span className="italic font-light">Experiences.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="max-w-xl mx-auto text-lg md:text-xl font-light leading-relaxed mb-12 text-balance"
        >
          {portfolioData.about.short}
        </motion.p>

        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 1, delay: 1.2 }}
           className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <a href="#projects" className="btn-primary group">
            Explore Works
            <motion.span 
              animate={{ x: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              →
            </motion.span>
          </a>
          <a href="#contact" className="btn-secondary">
            Get In Touch
          </a>
        </motion.div>
      </div>
      
      {/* Scroll indicator for aesthetic */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-[8px] uppercase tracking-[0.4em] text-white/20 font-bold">Scroll to navigate</span>
        <div className="w-[1px] h-16 bg-gradient-to-b from-brand-orange/40 to-transparent"></div>
      </motion.div>
    </section>
  );
}
