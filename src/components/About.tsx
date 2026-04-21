import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';

export default function About() {
  return (
    <div id="about" className="scroll-mt-32">
      <h2>Curriculum Vitae</h2>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="card !p-0 overflow-hidden"
      >
        <div>
          <div className="p-10 md:p-14 lg:p-16">
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-display font-medium mb-8 text-white tracking-tight leading-tight">
              An architect of <span className="text-brand-orange">digital transformation</span> based in modern hubs.
            </h3>
            
            <p className="text-base md:text-lg text-white/35 leading-relaxed font-light mb-12 max-w-3xl">
              {portfolioData.about.long}
            </p>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 md:gap-12 pt-10 border-t border-white/5">
              <motion.div 
                whileHover={{ y: -4 }}
                transition={{ duration: 0.4 }}
                className="group"
              >
                <p className="text-white font-bold text-3xl md:text-4xl font-display mb-2 group-hover:text-brand-orange transition-colors duration-500">05+</p>
                <p className="text-[8px] md:text-[9px] uppercase tracking-[0.3em] text-white/30 font-bold">Years Industry Tenure</p>
              </motion.div>
              <motion.div 
                whileHover={{ y: -4 }}
                transition={{ duration: 0.4 }}
                className="group"
              >
                <p className="text-white font-bold text-3xl md:text-4xl font-display mb-2 group-hover:text-brand-orange transition-colors duration-500">20+</p>
                <p className="text-[8px] md:text-[9px] uppercase tracking-[0.3em] text-white/30 font-bold">Global Deployments</p>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
