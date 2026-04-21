import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export default function Projects() {
  return (
    <div id="projects" className="scroll-mt-32">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
        <div>
          <h2>Archives</h2>
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-display font-medium text-white tracking-tight">
            Case <span className="italic font-light text-white/40">Studies.</span>
          </h3>
        </div>
        <div className="text-right hidden md:block">
          <span className="text-5xl lg:text-6xl font-display font-black text-white/[0.04] leading-none">
            {String(portfolioData.projects.length).padStart(2, '0')}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {portfolioData.projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="group relative"
          >
            <div className="card h-full flex flex-col !p-4 !border-white/[0.04] hover:!border-white/[0.12] transition-all duration-700 !bg-zinc-950/30">
              {/* Image */}
              <div className="relative aspect-[16/10] overflow-hidden rounded-[18px] mb-7">
                 <motion.img 
                   src={project.image} 
                   alt={project.title}
                   whileHover={{ scale: 1.08 }}
                   transition={{ duration: 1.2, ease: [0.33, 1, 0.68, 1] }}
                   className="w-full h-full object-cover opacity-30 group-hover:opacity-80 transition-all duration-1000 grayscale group-hover:grayscale-0"
                   referrerPolicy="no-referrer"
                 />
                 <div className="absolute inset-0 bg-black/30 group-hover:bg-transparent transition-colors duration-700"></div>
                 
                 {/* Case Badge */}
                 <div className="absolute top-3 left-3">
                    <span className="text-[9px] font-black font-display text-white/40 tracking-[0.2em] px-3 py-1.5 bg-black/50 backdrop-blur-md rounded-full border border-white/[0.06]">
                      CASE {(index + 1).toString().padStart(2, '0')}
                    </span>
                 </div>

                 {/* Tech Tags — appear on hover */}
                 <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-1.5 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                   {project.tech.map(t => (
                     <span key={t} className="text-[8px] font-bold uppercase tracking-wider px-2 py-1 bg-black/60 backdrop-blur-md rounded-full text-white/70 border border-white/10">
                       {t}
                     </span>
                   ))}
                 </div>
              </div>
              
              {/* Content */}
              <div className="px-3 pb-3 flex flex-col flex-1">
                <h3 className="text-xl font-display font-semibold text-white mb-3 group-hover:text-brand-orange transition-colors duration-500">
                  {project.title}
                </h3>

                <p className="text-[13px] text-white/30 mb-8 line-clamp-2 font-light leading-relaxed">
                  {project.description}
                </p>
                
                {/* Action Buttons */}
                <div className="mt-auto grid grid-cols-2 gap-3">
                  <a 
                    href={project.liveUrl} 
                    className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.06] text-[9px] uppercase tracking-[0.15em] font-bold text-white/60 hover:text-white hover:border-brand-orange/30 hover:bg-white/[0.06] transition-all duration-400"
                  >
                    <ExternalLink size={11} />
                    Launch
                  </a>
                  <a 
                    href={project.githubUrl} 
                    className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.06] text-[9px] uppercase tracking-[0.15em] font-bold text-white/60 hover:text-white hover:border-white/20 hover:bg-white/[0.06] transition-all duration-400"
                  >
                    <Github size={11} />
                    Source
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
