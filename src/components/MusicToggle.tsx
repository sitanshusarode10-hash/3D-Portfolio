/**
 * MusicToggle — Ambient background music player
 * 
 * HOW TO USE:
 *   1. Place your .mp3 file in the /public/ folder
 *   2. Update the MUSIC_SRC path below
 *   3. The button appears in the bottom-left corner
 *   4. Music starts when the user clicks the toggle (browsers block autoplay)
 */

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';

/* ─── Configuration ─────────────────────────────────────────────── */
// Replace with your music file path (place file in /public/)
const MUSIC_SRC = '/music.mp3';
const VOLUME = 0.3; // 0–1 (0.3 = 30% volume, nice ambient level)

export default function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showHint, setShowHint] = useState(true);

  // Create audio element once
  useEffect(() => {
    const audio = new Audio(MUSIC_SRC);
    audio.loop = true;
    audio.volume = VOLUME;
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.src = '';
    };
  }, []);

  // Hide the hint after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => setShowHint(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play().catch(() => {
        // Browser blocked autoplay — user needs to interact first
        console.log('Audio play blocked by browser');
      });
    }
    setIsPlaying(!isPlaying);
    setShowHint(false);
  };

  return (
    <div className="fixed bottom-6 left-6 z-[10000] flex items-center gap-3">
      {/* Toggle Button */}
      <motion.button
        onClick={toggleMusic}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className={`
          relative p-3 rounded-full border backdrop-blur-xl transition-all duration-500 group
          ${isPlaying 
            ? 'bg-brand-orange/10 border-brand-orange/30 shadow-[0_0_20px_rgba(245,158,11,0.1)]' 
            : 'bg-white/[0.03] border-white/[0.08] hover:border-white/20'
          }
        `}
        title={isPlaying ? 'Pause music' : 'Play music'}
      >
        {isPlaying ? (
          <Volume2 size={16} className="text-brand-orange" />
        ) : (
          <VolumeX size={16} className="text-white/40 group-hover:text-white/70 transition-colors" />
        )}

        {/* Pulsing ring when playing */}
        {isPlaying && (
          <motion.div
            className="absolute inset-0 rounded-full border border-brand-orange/20"
            animate={{ scale: [1, 1.4, 1.4], opacity: [0.4, 0, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
          />
        )}
      </motion.button>

      {/* Hint label — appears briefly */}
      <AnimatePresence>
        {showHint && (
          <motion.span
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            className="text-[8px] uppercase tracking-[0.3em] text-white/20 font-bold whitespace-nowrap"
          >
            Toggle Music
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}
