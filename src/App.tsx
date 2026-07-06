/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useEffect, useRef, useState, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';


const Logo: React.FC<{ color?: string }> = ({ color = 'rgb(84, 84, 84)' }) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 256 256"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      fill={color}
      d="M 160 88 L 194 34 L 216 0 L 256 0 L 256 40 L 221.5 93.5 L 200 128 L 256 128 L 256 256 L 96 256 L 96 168 L 64.246 220 L 40 256 L 0 256 L 0 216 L 34 162 L 56 128 L 0 128 L 0 0 L 160 0 Z"
    />
  </svg>
);

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const navLinks = ['Story', 'Products', 'Help', 'Support', 'About Us'];

  /* ─── Video ref — force play on mount ─── */
  const videoRef = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.play().catch(() => {});
  }, []);

  const scrollToSection = useCallback((section: string) => {
    const sectionProgressMap: Record<string, number> = {
      hero: 0.0,
      story: 0.265,
      products: 0.535,
      help: 0.79,
      support: 1.0
    };
    const progress = sectionProgressMap[section.toLowerCase()];
    if (progress !== undefined) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      window.scrollTo({
        top: progress * docHeight,
        behavior: 'smooth'
      });
    }
  }, []);

  const handleNavClick = (link: string) => {
    if (link === 'About Us') {
      navigate('/about');
    } else {
      scrollToSection(link.toLowerCase());
    }
  };

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const section = searchParams.get('section');
    if (section) {
      const timer = setTimeout(() => {
        scrollToSection(section);
        navigate('/', { replace: true });
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [location.search, navigate, scrollToSection]);


  /* ─── Global scroll progress: 0 at top of page, 1 at bottom ─── */
  const [scrollProgress, setScrollProgress] = useState(0);

  const onScroll = useCallback(() => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (docHeight <= 0) return;
    setScrollProgress(Math.min(Math.max(scrollTop / docHeight, 0), 1));
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [onScroll]);

  /* ─── Section visibility derived from global scroll ─── */
  // With 7 viewport-heights of scroll content:
  // 0.00 – 0.12 = Hero
  // 0.15 – 0.38 = About
  // 0.42 – 0.65 = Features
  // 0.70 – 0.88 = Stats
  // 0.90 – 1.00 = Footer

  const clamp01 = (v: number) => Math.min(Math.max(v, 0), 1);

  const heroOpacity = clamp01(1 - scrollProgress * 8);
  const heroY = scrollProgress * -150;

  const aboutIn = clamp01((scrollProgress - 0.13) / 0.06);
  const aboutOut = clamp01((0.38 - scrollProgress) / 0.05);
  const aboutOpacity = Math.min(aboutIn, aboutOut);
  const aboutY = aboutIn < 1 ? (1 - aboutIn) * 50 : 0;

  const featIn = clamp01((scrollProgress - 0.42) / 0.06);
  const featOut = clamp01((0.68 - scrollProgress) / 0.05);
  const featuresOpacity = Math.min(featIn, featOut);
  const featuresY = featIn < 1 ? (1 - featIn) * 50 : 0;

  const statsIn = clamp01((scrollProgress - 0.70) / 0.06);
  const statsOut = clamp01((0.90 - scrollProgress) / 0.05);
  const statsOpacity = Math.min(statsIn, statsOut);
  const statsY = statsIn < 1 ? (1 - statsIn) * 50 : 0;

  const footerOpacity = clamp01((scrollProgress - 0.92) / 0.06);
  const footerY = footerOpacity < 1 ? (1 - footerOpacity) * 30 : 0;

  return (
    <div className="bg-black font-sans selection:bg-blue-500 selection:text-white">

      {/* ═══════════════════════════════════════════════
          NAVBAR — fixed, floating
      ═══════════════════════════════════════════════ */}
      <nav className="fixed top-0 left-0 right-0 flex items-center justify-center pt-4 sm:pt-6 px-4 sm:px-8 gap-2 sm:gap-3 z-50">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('hero');
          }}
          className="flex items-center justify-center rounded-full w-10 h-10 sm:w-11 sm:h-11 shrink-0 transition-transform active:scale-95 duration-200 backdrop-blur-md bg-white/80 border border-white/30 shadow-lg"
          aria-label="Home"
        >
          <Logo color="rgb(0,0,0)" />
        </a>
        <div className="flex items-center gap-4 sm:gap-10 rounded-xl px-4 sm:px-8 py-2.5 sm:py-3 backdrop-blur-md bg-white/80 border border-white/30 shadow-lg">
          {navLinks.map((link) => {
            const isAboutUs = link === 'About Us';
            return (
              <a
                key={link}
                href={isAboutUs ? '/about' : `#${link.toLowerCase()}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link);
                }}
                className="text-[12px] sm:text-[14px] font-medium text-black/80 hover:text-black transition-colors duration-200"
              >
                {link}
              </a>
            );
          })}
        </div>
      </nav>

      {/* ═══════════════════════════════════════════════
          FULL-PAGE VIDEO ZONE
          The video spans from first pixel to last pixel.
          Total height = 800vh (enough for all sections)
      ═══════════════════════════════════════════════ */}
      <div className="relative" style={{ height: '800vh' }}>

        {/* ── Sticky layer: video + all content ── */}
        <div className="sticky top-0 h-screen w-full overflow-hidden">

          {/* Continuous background video */}
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full object-cover pointer-events-none"
            style={{
              height: '200%',
              top: '0',
              transform: `translateY(${scrollProgress * -50}%) scale(${1 + scrollProgress * 0.15})`,
            }}
          >
            <source src="/hero_video.mp4" type="video/mp4" />
          </video>

          {/* Light gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-white/20" />

          {/* Subtle white wash — increases as scroll goes deeper for readability */}
          <div
            className="absolute inset-0 bg-white"
            style={{ opacity: clamp01(scrollProgress * 0.3) }}
          />

          {/* ────────────────────────────────────────────
              HERO TEXT
          ──────────────────────────────────────────── */}
          <div
            className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
            style={{
              opacity: heroOpacity,
              transform: `translateY(${heroY}px)`,
              pointerEvents: heroOpacity < 0.1 ? 'none' : 'auto',
            }}
          >
            <span className="text-[11px] sm:text-[12px] font-semibold tracking-[0.2em] uppercase text-black/60 mb-5">
              Introducing Aether
            </span>
            <h1 className="text-[2rem] sm:text-[3rem] md:text-[4rem] leading-[1.05] font-medium text-black tracking-tight mb-5 max-w-3xl">
              Clean air, clear mind, anywhere.
            </h1>
            <p className="text-[13px] sm:text-[16px] text-black/50 font-normal max-w-md">
              Experience pure, breathable air wherever life takes you.
            </p>
          </div>

          {/* ────────────────────────────────────────────
              ABOUT US TEXT
          ──────────────────────────────────────────── */}
          <div
            className="absolute inset-0 flex items-center px-8 sm:px-16 md:px-24 lg:px-32"
            style={{
              opacity: aboutOpacity,
              transform: `translateY(${aboutY}px)`,
              pointerEvents: aboutOpacity < 0.1 ? 'none' : 'auto',
            }}
          >
            <div className="max-w-xl flex flex-col gap-5">
              <span className="text-[11px] sm:text-[12px] font-semibold tracking-[0.15em] uppercase text-black/50">
                Our Story
              </span>
              <h2 className="text-[1.35rem] sm:text-[2rem] md:text-[2.5rem] leading-[1.15] font-medium text-black tracking-tight">
                Designed around the way you breathe.
              </h2>
              <p className="text-[13px] sm:text-[15px] leading-[1.85] text-black/50 font-normal max-w-md">
                We started with a simple question — why should clean air be a luxury? Our team of engineers and environmental scientists spent three years crafting a filtration system that's portable, whisper‑quiet, and powerful enough to transform any space into a sanctuary.
              </p>
              <p className="text-[13px] sm:text-[15px] leading-[1.85] text-black/50 font-normal max-w-md">
                Every detail — from the medical‑grade HEPA membrane to the brushless DC motor — was chosen with one goal: air so clean you can feel the difference in your first breath.
              </p>
            </div>
          </div>

          {/* ────────────────────────────────────────────
              FEATURES
          ──────────────────────────────────────────── */}
          <div
            className="absolute inset-0 flex items-center justify-center px-6 sm:px-12 md:px-20"
            style={{
              opacity: featuresOpacity,
              transform: `translateY(${featuresY}px)`,
              pointerEvents: featuresOpacity < 0.1 ? 'none' : 'auto',
            }}
          >
            <div className="max-w-5xl w-full">
              <div className="text-center mb-10 sm:mb-14">
                <span className="text-[11px] sm:text-[12px] font-semibold tracking-[0.15em] uppercase text-black/50">
                  Features
                </span>
                <h2 className="mt-4 text-[1.35rem] sm:text-[2rem] md:text-[2.5rem] leading-[1.15] font-medium text-black tracking-tight">
                  Technology that works silently.
                </h2>
                <p className="mt-4 text-[13px] sm:text-[15px] text-black/50 font-normal max-w-lg mx-auto leading-[1.75]">
                  Every component is engineered for performance, efficiency, and an experience you'll notice from the very first breath.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                <div className="rounded-2xl sm:rounded-3xl border border-black/10 bg-white/60 backdrop-blur-xl p-7 sm:p-9 flex flex-col gap-4 hover:bg-white/80 transition-all duration-500">
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center bg-black/8">
                    <svg className="w-5 h-5 text-black/70" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
                    </svg>
                  </div>
                  <h3 className="text-[1rem] sm:text-[1.15rem] font-medium text-black tracking-tight">
                    Ultra‑HEPA Filtration
                  </h3>
                  <p className="text-[13px] sm:text-[14px] leading-[1.75] text-black/50 font-normal">
                    Our proprietary five‑layer membrane captures 99.97% of airborne particles down to 0.3 microns — pollen, dust, smoke, and microscopic allergens — delivering medical‑grade purity in minutes.
                  </p>
                </div>

                <div className="rounded-2xl sm:rounded-3xl border border-black/10 bg-white/60 backdrop-blur-xl p-7 sm:p-9 flex flex-col gap-4 hover:bg-white/80 transition-all duration-500">
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center bg-black/8">
                    <svg className="w-5 h-5 text-black/70" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                    </svg>
                  </div>
                  <h3 className="text-[1rem] sm:text-[1.15rem] font-medium text-black tracking-tight">
                    Whisper‑Quiet Motor
                  </h3>
                  <p className="text-[13px] sm:text-[14px] leading-[1.75] text-black/50 font-normal">
                    The brushless DC motor runs at just 18 dB on its lowest setting — quieter than a whisper. Engineered for bedrooms, studios, and anywhere silence matters as much as air quality.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ────────────────────────────────────────────
              STATS
          ──────────────────────────────────────────── */}
          <div
            className="absolute inset-0 flex items-center justify-center px-6 sm:px-12 md:px-20"
            style={{
              opacity: statsOpacity,
              transform: `translateY(${statsY}px)`,
              pointerEvents: statsOpacity < 0.1 ? 'none' : 'auto',
            }}
          >
            <div className="max-w-5xl w-full">
              <div className="text-center mb-14 sm:mb-20">
                <h2 className="text-[1.35rem] sm:text-[2rem] md:text-[2.5rem] leading-[1.15] font-medium text-black tracking-tight">
                  The numbers speak for themselves.
                </h2>
                <p className="mt-4 text-[13px] sm:text-[15px] text-black/50 font-normal max-w-lg mx-auto leading-[1.75]">
                  From research labs to living rooms, our technology is making an impact that's measurable.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-10 sm:gap-6">
                {[
                  { number: '99.97%', label: 'Particle capture rate' },
                  { number: '18 dB', label: 'Whisper‑quiet operation' },
                  { number: '360°', label: 'Air intake coverage' },
                  { number: '12 hr', label: 'Battery life per charge' },
                  { number: '50K+', label: 'Units worldwide' },
                ].map((stat) => (
                  <div key={stat.label} className="flex flex-col items-center text-center gap-2">
                    <span className="text-[1.75rem] sm:text-[2.25rem] md:text-[2.75rem] font-medium text-black tracking-tight leading-none">
                      {stat.number}
                    </span>
                    <span className="text-[12px] sm:text-[13px] text-black/50 font-normal">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ────────────────────────────────────────────
              FOOTER
          ──────────────────────────────────────────── */}
          <div
            className="absolute inset-x-0 bottom-0 px-6 sm:px-12 md:px-20 lg:px-28 py-8 sm:py-10"
            style={{
              opacity: footerOpacity,
              transform: `translateY(${footerY}px)`,
              pointerEvents: footerOpacity < 0.1 ? 'none' : 'auto',
            }}
          >
            <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-black/10 pt-8">
              <div className="flex items-center gap-2.5">
                <Logo color="rgba(0,0,0,0.7)" />
                <span className="text-[13px] sm:text-[14px] font-medium text-black/80 tracking-tight">Aether</span>
              </div>
              <div className="flex items-center gap-6 sm:gap-8">
                {['Privacy', 'Terms', 'Contact'].map((link) => (
                  <a
                    key={link}
                    href={`#${link.toLowerCase()}`}
                    className="text-[12px] sm:text-[13px] text-black/40 hover:text-black/70 transition-colors duration-200 font-normal"
                  >
                    {link}
                  </a>
                ))}
              </div>
              <p className="text-[11px] sm:text-[12px] text-black/25 font-normal">
                © 2026 Aether Inc. All rights reserved.
              </p>
            </div>
          </div>

          {/* Scroll cue — only at very top */}
          <div
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            style={{ opacity: clamp01(1 - scrollProgress * 10) }}
          >
            <span className="text-[11px] tracking-[0.15em] uppercase text-black/50 font-medium">Scroll</span>
            <div className="w-[1px] h-8 bg-white/30 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-full bg-white/80 animate-pulse" />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
