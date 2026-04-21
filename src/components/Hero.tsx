/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Hero Component — Premium Cinematic Hero Section
 *
 * BACKGROUND MODES:
 *   Change the `mode` variable below to switch between background types:
 *     - 'images'  → Plays the image sequence from /public/hero/ folder
 *     - 'video'   → Plays a video file (place your .mp4/.webm in /public/hero/)
 *
 * CUSTOMIZATION:
 *   - To change text: edit portfolioData in src/data/portfolio.ts
 *   - To change frame count: update `totalFrames`
 *   - To change playback speed: update `frameRate` (frames per second)
 *   - To use video: set mode to 'video' and place hero-video.mp4 in /public/hero/
 */

import { useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';

/* ─── Configuration ─────────────────────────────────────────────── */
const HERO_CONFIG = {
  // Switch between 'images' and 'video'
  mode: 'images' as 'video' | 'images',

  // Image sequence settings
  totalFrames: 192,
  frameRate: 24,

  // Video path (only used when mode is 'video')
  videoSrc: '/hero/hero-video.mp4',

  // Background opacity (0–1). Lower = darker overlay, more readable text.
  bgOpacity: 0.75,
};

/* ─── Animation Variants ────────────────────────────────────────── */
const stagger = {
  container: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.3 },
    },
  },
  item: {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
    },
  },
};

/* ─── Component ─────────────────────────────────────────────────── */
export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const frameRef = useRef(0);

  /* ── Image Sequence Renderer ──────────────────────────────────── */
  const drawFrame = useCallback((canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) => {
    const img = imagesRef.current[frameRef.current];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    // Match canvas resolution to display size for crisp rendering
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2); // cap at 2x for performance
    const w = rect.width * dpr;
    const h = rect.height * dpr;

    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      ctx.scale(dpr, dpr);
    }

    // Draw image as "object-cover"
    const scale = Math.max(rect.width / img.naturalWidth, rect.height / img.naturalHeight);
    const iw = img.naturalWidth * scale;
    const ih = img.naturalHeight * scale;
    const ix = (rect.width - iw) / 2;
    const iy = (rect.height - ih) / 2;

    ctx.clearRect(0, 0, rect.width, rect.height);
    ctx.drawImage(img, ix, iy, iw, ih);

    frameRef.current = (frameRef.current + 1) % HERO_CONFIG.totalFrames;
  }, []);

  useEffect(() => {
    if (HERO_CONFIG.mode !== 'images') return;

    // Preload all frames
    const images: HTMLImageElement[] = [];
    for (let i = 1; i <= HERO_CONFIG.totalFrames; i++) {
      const img = new Image();
      img.src = `/hero/ezgif-frame-${String(i).padStart(3, '0')}.jpg`;
      images.push(img);
    }
    imagesRef.current = images;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    let animId: number;
    let lastTime = 0;
    const interval = 1000 / HERO_CONFIG.frameRate;

    const loop = (time: number) => {
      animId = requestAnimationFrame(loop);
      const delta = time - lastTime;
      if (delta >= interval) {
        lastTime = time - (delta % interval);
        drawFrame(canvas, ctx);
      }
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [drawFrame]);

  return (
    <section
      id="hero"
      className="relative w-full h-screen min-h-[600px] overflow-hidden bg-black flex items-end"
    >
      {/* ═══════════════════════════════════════════════════════════
          1. BACKGROUND LAYER
          — Image sequence rendered via <canvas>
          — OR Video via <video> autoplay
       ═══════════════════════════════════════════════════════════ */}
      <div className="absolute inset-0 z-0">
        {HERO_CONFIG.mode === 'images' ? (
          <canvas
            ref={canvasRef}
            className="w-full h-full"
            style={{ opacity: HERO_CONFIG.bgOpacity }}
          />
        ) : (
          /* Replace /hero/hero-video.mp4 with your video file */
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
            style={{ opacity: HERO_CONFIG.bgOpacity }}
          >
            <source src={HERO_CONFIG.videoSrc} type="video/mp4" />
            <source src={HERO_CONFIG.videoSrc.replace('.mp4', '.webm')} type="video/webm" />
          </video>
        )}

        {/* Dark cinematic overlays — only darkens the bottom for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent z-10" />
      </div>

      {/* ═══════════════════════════════════════════════════════════
          2. CONTENT LAYER — Left-aligned, cinematic typography
       ═══════════════════════════════════════════════════════════ */}
      <motion.div
        variants={stagger.container}
        initial="hidden"
        animate="visible"
        className="relative z-20 w-full max-w-7xl mx-auto px-8 md:px-16 lg:px-24 pb-20 md:pb-24"
      >
        <div className="max-w-3xl">
          {/* Accent Tag */}
          <motion.div variants={stagger.item} className="flex items-center gap-3 mb-5">
            <div className="w-8 h-[1px] bg-brand-orange shadow-[0_0_10px_rgba(245,158,11,0.5)]" />
            <span className="text-[8px] md:text-[9px] font-bold tracking-[0.4em] uppercase text-brand-orange/80">
              Portfolio — 2026
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={stagger.item}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-black tracking-tighter leading-[0.9] mb-4"
          >
            {portfolioData.name.split(' ')[0]}{' '}
            <span className="text-white/20">
              {portfolioData.name.split(' ').slice(1).join(' ')}
            </span>
          </motion.h1>

          {/* Title */}
          <motion.p
            variants={stagger.item}
            className="text-sm sm:text-base md:text-lg font-light tracking-tight text-white/60 mb-6 max-w-xl text-balance"
          >
            {portfolioData.title}
          </motion.p>

          {/* Tagline */}
          <motion.p
            variants={stagger.item}
            className="text-[11px] md:text-xs max-w-md font-sans leading-relaxed text-white/35 border-l border-brand-orange/25 pl-4 mb-8"
          >
            {portfolioData.about.short}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={stagger.item} className="flex flex-wrap items-center gap-4">
            {/* Primary: View Projects */}
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 bg-brand-orange text-black font-bold text-[9px] md:text-[10px] uppercase tracking-[0.15em] px-5 py-2.5 rounded-full shadow-[0_0_25px_rgba(245,158,11,0.12)] hover:shadow-[0_0_40px_rgba(245,158,11,0.3)] hover:-translate-y-0.5 transition-all duration-500"
            >
              View Projects
              <span className="inline-block group-hover:translate-x-1 transition-transform duration-300">
                →
              </span>
            </a>

            {/* Secondary: Contact Me */}
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-white/10 text-white/60 hover:text-white hover:border-brand-orange/40 font-bold text-[9px] md:text-[10px] uppercase tracking-[0.15em] px-5 py-2.5 rounded-full transition-all duration-500 hover:bg-white/[0.03]"
            >
              Contact Me
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* ═══════════════════════════════════════════════════════════
          3. UI EFFECTS — Atmospheric glows & scroll indicator
       ═══════════════════════════════════════════════════════════ */}

      {/* Orange ambient glow — left side */}
      <div className="absolute top-1/3 -left-32 w-[500px] h-[500px] bg-brand-orange/[0.04] blur-[160px] rounded-full pointer-events-none z-0" />

      {/* Orange ambient glow — bottom right */}
      <div className="absolute -bottom-20 -right-20 w-[400px] h-[400px] bg-brand-orange/[0.03] blur-[180px] rounded-full pointer-events-none z-0" />

      {/* Corner Detail — desktop only */}
      <div className="absolute bottom-12 right-12 z-20 hidden lg:flex flex-col items-end gap-2">
        <div className="w-14 h-[1px] bg-white/10" />
        <span className="text-[7px] uppercase tracking-[0.5em] text-white/15 font-bold">
          2026 — v1.0
        </span>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-20"
      >
        <span className="text-[7px] uppercase tracking-[0.5em] text-white/20 font-bold">
          Scroll
        </span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-brand-orange/60 to-transparent" />
      </motion.div>
    </section>
  );
}
