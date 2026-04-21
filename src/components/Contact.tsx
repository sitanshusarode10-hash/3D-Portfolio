import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, Twitter, Send, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const contactInfo = [
  { icon: Mail, label: 'Email', value: portfolioData.email },
  { icon: Linkedin, label: 'LinkedIn', value: 'Sitanshu Sarode' },
];

const socialLinks = [
  { icon: Linkedin, href: portfolioData.socials.linkedin, label: 'LinkedIn' },
  { icon: Github, href: portfolioData.socials.github, label: 'GitHub' },
  { icon: Twitter, href: portfolioData.socials.twitter, label: 'Twitter' },
];

export default function Contact() {
  return (
    <div id="contact" className="scroll-mt-32">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        <motion.div
           initial={{ opacity: 0, x: -30 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="mb-8">Get in Touch</h2>
          <p className="text-3xl md:text-4xl lg:text-5xl font-display font-bold leading-tight mb-10">
            Let's create something <span className="text-brand-orange">impactful</span> together.
          </p>
          
          <div className="space-y-5 mb-12">
            {contactInfo.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-4 group">
                <div className="p-3.5 bg-white/[0.02] border border-white/[0.06] rounded-xl group-hover:border-brand-orange/25 group-hover:bg-brand-orange/[0.04] transition-all duration-500">
                  <Icon className="text-brand-orange/70 group-hover:text-brand-orange transition-colors duration-500" size={18} />
                </div>
                <div>
                  <p className="text-[9px] uppercase tracking-[0.3em] text-white/30 mb-0.5 font-bold">{label}</p>
                  <p className="text-sm font-medium text-white/70">{value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Social Links */}
          <div className="flex gap-3">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <motion.a 
                key={label}
                href={href} 
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3 }}
                className="group p-3.5 bg-white/[0.02] border border-white/[0.06] rounded-xl hover:border-brand-orange/25 hover:bg-brand-orange/[0.04] transition-all duration-500 relative"
                title={label}
              >
                <Icon size={18} className="text-white/40 group-hover:text-brand-orange transition-colors duration-500" />
                <ArrowUpRight size={8} className="absolute top-2 right-2 text-white/0 group-hover:text-brand-orange/60 transition-all duration-300" />
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
           initial={{ opacity: 0, x: 30 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
           className="card relative"
        >
          <div className="absolute top-0 right-0 w-48 h-48 bg-brand-orange/[0.03] blur-[80px] rounded-full -mr-24 -mt-24 pointer-events-none"></div>
          
          <form className="space-y-5 relative z-10" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <input 
                type="text" 
                placeholder="Name" 
                className="w-full bg-white/[0.02] border border-white/[0.06] p-4 rounded-xl text-sm text-white placeholder:text-white/20 transition-all duration-400"
              />
              <input 
                type="email" 
                placeholder="Email" 
                className="w-full bg-white/[0.02] border border-white/[0.06] p-4 rounded-xl text-sm text-white placeholder:text-white/20 transition-all duration-400"
              />
            </div>
            <input 
              type="text" 
              placeholder="Subject" 
              className="w-full bg-white/[0.02] border border-white/[0.06] p-4 rounded-xl text-sm text-white placeholder:text-white/20 transition-all duration-400"
            />
            <textarea 
              placeholder="Your message..." 
              className="w-full bg-white/[0.02] border border-white/[0.06] p-4 rounded-xl text-sm text-white placeholder:text-white/20 h-36 resize-none transition-all duration-400"
            ></textarea>
            <motion.button 
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="w-full flex items-center justify-center gap-3 py-4 rounded-xl bg-brand-orange text-black font-bold text-[10px] uppercase tracking-[0.2em] hover:shadow-[0_0_40px_rgba(245,158,11,0.2)] transition-all duration-500 group"
            >
              <Send size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
              Send Message
            </motion.button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
