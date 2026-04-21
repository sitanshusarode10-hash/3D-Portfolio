import { motion } from 'framer-motion';
import { Download, Briefcase, GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export default function Resume() {
  return (
    <div id="resume" className="scroll-mt-32">
      <div className="flex flex-col md:flex-row justify-between items-baseline mb-14 gap-6">
        <h2>Professional Journey</h2>
        <motion.a
          href={portfolioData.resumeLink}
          whileHover={{ scale: 1.03, y: -2 }}
          whileTap={{ scale: 0.97 }}
          className="group inline-flex items-center gap-2.5 bg-white/[0.04] border border-white/[0.08] hover:border-brand-orange/30 text-white/70 hover:text-white px-6 py-3 rounded-full text-[10px] uppercase tracking-[0.15em] font-bold transition-all duration-500"
        >
          <Download size={14} className="text-brand-orange" />
          Download Resume
        </motion.a>
      </div>

      <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
        {/* Work Experience */}
        <motion.div
           initial={{ opacity: 0, x: -20 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
           className="card space-y-8"
        >
           <h3 className="text-lg font-bold flex items-center gap-3 text-white/90">
             <div className="p-2 rounded-lg bg-brand-orange/10 border border-brand-orange/20">
               <Briefcase className="text-brand-orange" size={16} />
             </div>
             Work Experience
           </h3>
           <div className="space-y-8 relative before:absolute before:left-[9px] before:top-2 before:bottom-2 before:w-[1px] before:bg-white/[0.04]">
              {portfolioData.experience.map((exp, i) => (
                <motion.div 
                  key={i} 
                  className="pl-8 relative group"
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.3 }}
                >
                   <div className="absolute left-0 top-1.5 w-[18px] h-[18px] rounded-full bg-black border border-brand-orange/60 z-10 group-hover:border-brand-orange group-hover:shadow-[0_0_12px_rgba(245,158,11,0.2)] transition-all duration-500"></div>
                   <div>
                     <span className="text-brand-orange/80 text-[10px] font-bold block mb-2 tracking-wider uppercase">{exp.period}</span>
                     <h4 className="text-base font-bold mb-1 text-white">{exp.role}</h4>
                     <p className="text-white/50 text-sm mb-3 font-medium">{exp.company}</p>
                     <p className="text-white/30 text-[13px] leading-relaxed">{exp.description}</p>
                   </div>
                </motion.div>
              ))}
           </div>
        </motion.div>

        {/* Education */}
        <motion.div
           initial={{ opacity: 0, x: 20 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
           className="card space-y-8"
        >
           <h3 className="text-lg font-bold flex items-center gap-3 text-white/90">
             <div className="p-2 rounded-lg bg-brand-orange/10 border border-brand-orange/20">
               <GraduationCap className="text-brand-orange" size={16} />
             </div>
             Education
           </h3>
           <div className="space-y-8 relative before:absolute before:left-[9px] before:top-2 before:bottom-2 before:w-[1px] before:bg-white/[0.04]">
              {portfolioData.education.map((edu, i) => (
                <motion.div 
                  key={i} 
                  className="pl-8 relative group"
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.3 }}
                >
                   <div className="absolute left-0 top-1.5 w-[18px] h-[18px] rounded-full bg-black border border-brand-orange/60 z-10 group-hover:border-brand-orange group-hover:shadow-[0_0_12px_rgba(245,158,11,0.2)] transition-all duration-500"></div>
                   <div>
                     <span className="text-brand-orange/80 text-[10px] font-bold block mb-2 tracking-wider uppercase">{edu.period}</span>
                     <h4 className="text-base font-bold mb-1 text-white">{edu.degree}</h4>
                     <p className="text-white/50 text-sm">{edu.school}</p>
                   </div>
                </motion.div>
              ))}
           </div>
        </motion.div>
      </div>
    </div>
  );
}
