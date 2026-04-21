/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MusicToggle from './components/MusicToggle';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import About from './components/About';
import Projects from './components/Projects';
import Resume from './components/Resume';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';

import { portfolioData } from './data/portfolio';

/* Section wrapper with staggered fade-in animation */
function Section({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.section>
  );
}

export default function App() {
  return (
    <>
      <Preloader />
      <CustomCursor />
      <div className="min-h-screen bg-black text-white selection:bg-brand-orange selection:text-white relative overflow-x-hidden grain font-sans">
      {/* Cinematic Atmospheric Layers */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] glow-primary opacity-20"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] glow-white opacity-15"></div>
        <div className="absolute top-[40%] right-[5%] w-[25%] h-[25%] glow-primary opacity-8"></div>
      </div>

      {/* Large Background Text — ultra subtle watermark */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none flex items-center justify-center">
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 3 }}
          className="text-[22vw] font-display font-black text-white/[0.012] whitespace-nowrap uppercase tracking-tighter leading-none"
        >
          {portfolioData.name}
        </motion.h1>
      </div>

      <Navbar />
      <MusicToggle />

      <main className="relative z-10">
        {/* Full-screen Hero */}
        <Hero />

        {/* Main Content Sections — generous spacing */}
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
          {/* Section divider after hero */}
          <div className="section-divider my-0" />

          <div className="py-28 md:py-36">
            <Section>
              <About />
            </Section>
          </div>

          <div className="section-divider" />

          <div className="py-28 md:py-36">
            <Section>
              <Projects />
            </Section>
          </div>

          <div className="section-divider" />

          <div className="py-28 md:py-36">
            <Section>
              <Resume />
            </Section>
          </div>

          <div className="section-divider" />

          <div className="py-28 md:py-36">
            <Section>
              <Skills />
            </Section>
          </div>

          <div className="section-divider" />

          <div className="py-28 md:py-36">
            <Section>
              <Contact />
            </Section>
          </div>
        </div>
      </main>

      <Footer />
      </div>
    </>
  );
}
