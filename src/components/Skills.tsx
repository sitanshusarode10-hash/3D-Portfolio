import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';

// Mapping techs to high-quality SVG logos
const logoMap: Record<string, string> = {
  'React': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  'TypeScript': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
  'Next.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg',
  'Tailwind CSS': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg',
  'Node.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
  'Express': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg',
  'Python': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
  'PostgreSQL': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',
  'MongoDB': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
  'Redis': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg',
  'Docker': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
  'AWS': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg',
  'Git': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
  'Pandas': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg',
};

interface Ball {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  vx: number;
  vy: number;
  radius: number;
  text: string;
  img?: HTMLImageElement;
}

export default function Skills() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ballsRef = useRef<Ball[]>([]);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const allSkills = portfolioData.skills.flatMap(s => s.items);

    const initBalls = () => {
      const width = canvas.width = containerRef.current?.offsetWidth || 800;
      const height = canvas.height = 650;
      
      const centerX = width / 2;
      const centerY = height / 1.7;

      ballsRef.current = allSkills.map((skill, i) => {
        // Create an organic horizontal cloud distribution target
        const cloudWidth = width * 0.6;
        const cloudHeight = height * 0.2;
        
        // Use a more distributed target so they "gather" but don't strictly "ball"
        const tx = centerX + (Math.random() - 0.5) * cloudWidth;
        const ty = centerY + (Math.random() - 0.5) * cloudHeight;

        const ball: Ball = {
          x: tx + (Math.random() - 0.5) * 400,
          y: ty + (Math.random() - 0.5) * 400,
          targetX: tx,
          targetY: ty,
          vx: (Math.random() - 0.5) * 2,
          vy: (Math.random() - 0.5) * 2,
          radius: 54,
          text: skill,
        };

        if (logoMap[skill]) {
          const img = new Image();
          img.src = logoMap[skill];
          img.onload = () => { ball.img = img; };
        }
        
        return ball;
      });
    };

    initBalls();

    let animationFrame: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const friction = 0.95; // More viscous feel
      const springEase = 0.02; // Very gentle attraction to home
      const mouseRepulsion = 1.0;
      const mouseRadius = 250;

      ballsRef.current.forEach((ball, i) => {
        // 1. Gentle Spring Attraction to home position (creates a fluid cloud)
        const dx = ball.targetX - ball.x;
        const dy = ball.targetY - ball.y;
        ball.vx += dx * springEase;
        ball.vy += dy * springEase;

        // 2. Mouse Repulsion (smoother curve)
        const mdx = ball.x - mouseRef.current.x;
        const mdy = ball.y - mouseRef.current.y;
        const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
        
        if (mdist < mouseRadius) {
          const force = (mouseRadius - mdist) / mouseRadius;
          const power = Math.pow(force, 2) * 15;
          ball.vx += (mdx / mdist) * power * mouseRepulsion;
          ball.vy += (mdy / mdist) * power * mouseRepulsion;
        }

        // 3. Fluid Collision (Soft separation)
        for (let j = i + 1; j < ballsRef.current.length; j++) {
          const other = ballsRef.current[j];
          const bdx = other.x - ball.x;
          const bdy = other.y - ball.y;
          const bdist = Math.sqrt(bdx * bdx + bdy * bdy);
          const minDist = ball.radius + other.radius + 15; // More breathing room
          
          if (bdist < minDist) {
            const angle = Math.atan2(bdy, bdx);
            const overlap = minDist - bdist;
            const force = overlap * 0.05; // Very soft bounce
            
            ball.vx -= Math.cos(angle) * force;
            ball.vy -= Math.sin(angle) * force;
            other.vx += Math.cos(angle) * force;
            other.vy += Math.sin(angle) * force;
          }
        }

        // 4. Update Position
        ball.vx *= friction;
        ball.vy *= friction;
        ball.x += ball.vx;
        ball.y += ball.vy;

        // 5. Realistic Rendering (Per Reference)
        // Main sphere gradient with occlusion
        const gradient = ctx.createRadialGradient(
          ball.x - ball.radius * 0.35, 
          ball.y - ball.radius * 0.35, 
          ball.radius * 0.1, 
          ball.x, 
          ball.y, 
          ball.radius
        );
        
        gradient.addColorStop(0, '#FFFFFF'); // Hot spot
        gradient.addColorStop(0.4, '#F8F9FA'); // Main color
        gradient.addColorStop(0.8, '#D1D5DB'); // Transition
        gradient.addColorStop(1, '#9CA3AF'); // Darkest rim
        
        // Deep Soft Shadow
        ctx.shadowBlur = 45;
        ctx.shadowColor = 'rgba(0,0,0,0.55)';
        
        ctx.beginPath();
        ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
        ctx.shadowBlur = 0;

        // Top Gloss Sheen
        const sheen = ctx.createRadialGradient(
          ball.x - ball.radius * 0.3,
          ball.y - ball.radius * 0.3,
          0,
          ball.x - ball.radius * 0.3,
          ball.y - ball.radius * 0.3,
          ball.radius * 0.8
        );
        sheen.addColorStop(0, 'rgba(255,255,255,0.25)');
        sheen.addColorStop(1, 'transparent');
        ctx.fillStyle = sheen;
        ctx.fill();

        // Logo Rendering (Scaled precisely as reference)
        if (ball.img && ball.img.complete) {
            const logoSize = ball.radius * 1.05; // Slightly bleed for realistic "print" look
            ctx.save();
            ctx.beginPath();
            ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
            ctx.clip(); // Mask logo to sphere
            ctx.drawImage(ball.img, ball.x - logoSize / 2, ball.y - logoSize / 2, logoSize, logoSize);
            ctx.restore();
        } else {
            ctx.fillStyle = 'rgba(0,0,0,0.4)';
            ctx.font = '700 11px "Inter"';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(ball.text.toUpperCase(), ball.x, ball.y);
        }
      });

      animationFrame = requestAnimationFrame(animate);
    };

    animate();

    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        mouseRef.current = {
          x: e.clientX - rect.left,
          y: e.clientY - rect.top
        };
      }
    };

    const handleResize = () => {
      initBalls();
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div id="skills" className="scroll-mt-32 relative">
      <div 
        ref={containerRef}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => {
          setIsHovering(false);
          mouseRef.current = { x: -1000, y: -1000 };
        }}
        className="w-full h-[600px] cursor-none relative"
      >
        {/* Title layer BEHIND the balls */}
        <div className="absolute inset-0 flex items-start justify-center pt-24 pointer-events-none select-none z-0">
          <h2 className="!m-0 !after:hidden text-[6vw] md:text-[5vw] font-display font-semibold text-white/20 opacity-80 uppercase tracking-[0.2em]">
            My Techstack
          </h2>
        </div>

        <canvas 
          ref={canvasRef}
          className="w-full h-full relative z-10"
        />

        {/* Custom Interactive Cursor */}
        {isHovering && (
          <motion.div 
            className="fixed w-32 h-32 bg-white/5 blur-3xl rounded-full pointer-events-none z-50"
            style={{ 
              left: mouseRef.current.x + (containerRef.current?.getBoundingClientRect().left || 0) - 64,
              top: mouseRef.current.y + (containerRef.current?.getBoundingClientRect().top || 0) - 64 
            }}
          />
        )}
      </div>
    </div>
  );
}
