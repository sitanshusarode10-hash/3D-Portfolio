import { portfolioData } from '../data/portfolio';
import { ArrowUpRight } from 'lucide-react';

const footerLinks = [
  { name: 'LinkedIn', href: portfolioData.socials.linkedin },
  { name: 'GitHub', href: portfolioData.socials.github },
  { name: 'Twitter', href: portfolioData.socials.twitter },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.04]">
      {/* Top gradient line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-brand-orange/20 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 py-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="w-1.5 h-1.5 rounded-full bg-brand-orange/40" />
          <span className="text-[9px] text-white/25 uppercase tracking-[0.2em]">
            © {new Date().getFullYear()} {portfolioData.name} — All rights reserved
          </span>
        </div>

        <div className="flex gap-6">
          {footerLinks.map(link => (
            <a 
              key={link.name}
              href={link.href} 
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 text-[9px] uppercase tracking-[0.2em] font-bold text-white/25 hover:text-brand-orange transition-colors duration-400"
            >
              {link.name}
              <ArrowUpRight size={8} className="opacity-0 group-hover:opacity-100 -translate-y-0.5 transition-all duration-300" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
