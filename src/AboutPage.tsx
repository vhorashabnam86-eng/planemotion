/**
 * About Us Page
 */
import React, { useEffect, useRef, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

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


/* ─── Timeline data ─── */
const milestones = [
  { year: '2019', title: 'The Spark', desc: 'A team of three engineers began researching portable air purification after witnessing wildfire smoke blanket the West Coast.' },
  { year: '2020', title: 'First Prototype', desc: 'Our initial HEPA prototype achieved 98.2% particle capture in lab testing — but we knew we could do better.' },
  { year: '2021', title: 'Breakthrough', desc: 'The proprietary five-layer membrane was born, achieving 99.97% filtration with a whisper-quiet brushless DC motor.' },
  { year: '2022', title: 'Launch', desc: 'Aether launched to the public. 10,000 units sold in the first quarter, with a 4.9-star average rating.' },
  { year: '2023', title: 'Global Reach', desc: 'Expanded to 30+ countries. Partnered with hospitals, schools, and airlines to bring clean air everywhere.' },
  { year: '2024', title: 'Next Gen', desc: 'Introduced AI-powered air quality sensing, adaptive fan speed, and a companion app for real-time monitoring.' },
];

/* ─── Team data ─── */
const teamMembers = [
  { name: 'Sarah Chen', role: 'CEO & Co-Founder', desc: 'Former environmental engineer at NASA. Passionate about making clean air accessible to everyone.' },
  { name: 'Marcus Rivera', role: 'CTO & Co-Founder', desc: 'Led hardware teams at Dyson for 8 years. Obsessed with motor efficiency and acoustic engineering.' },
  { name: 'Priya Sharma', role: 'Head of R&D', desc: 'PhD in materials science from MIT. Invented our proprietary five-layer HEPA membrane technology.' },
  { name: 'James O\'Brien', role: 'VP of Design', desc: 'Previously at Apple. Believes great design should disappear into the experience.' },
  { name: 'Aisha Patel', role: 'Head of Engineering', desc: 'Systems architect with 12 years at Tesla. Expert in embedded systems and IoT connectivity.' },
  { name: 'David Kim', role: 'VP of Marketing', desc: 'Built brand strategy for Allbirds and Casper. Focused on mission-driven storytelling.' },
  { name: 'Elena Volkov', role: 'Head of Operations', desc: 'Supply chain expert from Amazon. Scaled our manufacturing from 100 to 50,000 units per month.' },
  { name: 'Tom Nakamura', role: 'Lead Firmware Engineer', desc: 'Created the AI-powered adaptive filtration algorithm that learns your air quality patterns.' },
];

/* ─── FAQ data ─── */
const faqs = [
  { q: 'How often do I need to replace the filter?', a: 'The HEPA filter lasts approximately 6-8 months with regular use. The device will notify you when replacement is needed via the companion app.' },
  { q: 'Is the device safe for pets and children?', a: 'Absolutely. Aether produces zero ozone and uses only physical filtration — no chemicals, UV, or ionizers. It\'s certified safe for all environments.' },
  { q: 'How loud is the device?', a: 'On the lowest setting, Aether operates at just 18 dB — quieter than a whisper. On maximum, it reaches 42 dB, comparable to a quiet library.' },
  { q: 'What\'s the warranty?', a: 'Every Aether device comes with a 3-year warranty covering all manufacturing defects. We also offer an extended 5-year plan.' },
  { q: 'Can I use it in my car?', a: 'Yes! Aether includes a USB-C power adapter and a car mount accessory. It\'s designed to work in spaces from 50 to 500 square feet.' },
];

export default function AboutPage() {
  const navigate = useNavigate();
  const navLinks = ['Story', 'Products', 'Help', 'Support', 'About Us'];

  const handleNavClick = (link: string) => {
    if (link === 'About Us') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate(`/?section=${link.toLowerCase()}`);
    }
  };

  /* ─── Video ref — force play on mount ─── */
  const videoRef = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.play().catch(() => {});
  }, []);

  const [pageScroll, setPageScroll] = useState(0);

  /* ─── Scroll-driven timeline ─── */
  const timelineRef = useRef<HTMLDivElement>(null);
  const timelineTrackRef = useRef<HTMLDivElement>(null);
  const [timelineScroll, setTimelineScroll] = useState(0);

  const onScroll = useCallback(() => {
    if (timelineRef.current) {
      const rect = timelineRef.current.getBoundingClientRect();
      const h = timelineRef.current.offsetHeight - window.innerHeight;
      if (h > 0) {
        const progress = Math.min(Math.max(-rect.top / h, 0), 1);
        setTimelineScroll(progress);
      }
    }

    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (docHeight > 0) {
      setPageScroll(Math.min(Math.max(scrollTop / docHeight, 0), 1));
    }
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [onScroll]);

  /* ─── FAQ accordion ─── */
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  /* ─── Scroll-reveal ─── */
  const useReveal = (threshold = 0.15) => {
    const ref = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(false);
    useEffect(() => {
      const el = ref.current;
      if (!el) return;
      const obs = new IntersectionObserver(
        ([e]) => { if (e.isIntersecting) { setVisible(true); obs.unobserve(el); } },
        { threshold }
      );
      obs.observe(el);
      return () => obs.disconnect();
    }, [threshold]);
    return { ref, visible };
  };

  const heroReveal = useReveal(0.1);
  const descReveal = useReveal(0.2);
  const testimonialsReveal = useReveal(0.15);
  const ctaReveal = useReveal(0.2);
  const teamReveal = useReveal(0.1);
  const faqReveal = useReveal(0.1);

  const revealStyle = (visible: boolean, delay = 0) =>
    `transition-all duration-[800ms] ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`;

  return (
    <div className="bg-white font-sans selection:bg-blue-500 selection:text-white relative min-h-screen">

      {/* Global Scroll-Driven Background Video */}
      <div className="fixed inset-0 w-full h-screen overflow-hidden pointer-events-none z-0">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full object-cover"
          style={{
            height: '200%',
            top: '0',
            transform: `translateY(${pageScroll * -50}%) scale(${1 + pageScroll * 0.15})`,
          }}
        >
          <source src="/about_video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-white/20" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-white/40" />
      </div>

      {/* ═══════════════════════════════════════════════
          NAVBAR — fixed, floating
      ═══════════════════════════════════════════════ */}
      <nav className="fixed top-0 left-0 right-0 flex items-center justify-center pt-4 sm:pt-6 px-4 sm:px-8 gap-2 sm:gap-3 z-50">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigate('/');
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
                href={isAboutUs ? '/about' : `/?section=${link.toLowerCase()}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link);
                }}
                className={`text-[12px] sm:text-[14px] font-medium transition-colors duration-200 ${
                  isAboutUs ? 'text-black font-semibold' : 'text-black/80 hover:text-black'
                }`}
              >
                {link}
              </a>
            );
          })}
        </div>
      </nav>

      {/* Content wrapper to sit above background video */}
      <div className="relative z-10">

        {/* ═══ HERO ═══ */}
        <section className="min-h-[90vh] flex flex-col items-center justify-center px-6 sm:px-12 md:px-20 pt-24 pb-16">
          <div
            ref={heroReveal.ref}
            className={`max-w-3xl text-center flex flex-col items-center gap-5 ${revealStyle(heroReveal.visible)}`}
          >
            <span className="text-[11px] sm:text-[12px] font-semibold tracking-[0.15em] uppercase text-black/40">
              About Us
            </span>
            <h1 className="text-[1.75rem] sm:text-[2.5rem] md:text-[3.25rem] leading-[1.1] font-medium text-black tracking-tight max-w-2xl">
              We're building the future of breathable air.
            </h1>
            <p className="text-[13px] sm:text-[15px] text-black/50 font-normal max-w-lg leading-[1.75]">
              From a garage in Oakland to homes, hospitals, and aircraft worldwide — this is the story of how clean air became our mission.
            </p>
          </div>
        </section>

      {/* ═══ TIMELINE — scroll-driven horizontal slider ═══ */}
      <section ref={timelineRef} className="relative" style={{ height: `${milestones.length * 100}vh` }}>
        <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden px-6 sm:px-12 md:px-20">
          {/* Track */}
          <div className="relative w-full overflow-hidden">
            <div
              ref={timelineTrackRef}
              className="flex gap-8 sm:gap-12 md:gap-16 transition-transform duration-100"
              style={{
                transform: `translateX(${-timelineScroll * (milestones.length - 1) * 320}px)`,
              }}
            >
              {milestones.map((m, i) => {
                const isActive = Math.abs(timelineScroll * (milestones.length - 1) - i) < 0.6;
                return (
                  <div
                    key={m.year}
                    className="flex-shrink-0 flex flex-col gap-4 transition-all duration-500"
                    style={{
                      width: '280px',
                      opacity: isActive ? 1 : 0.3,
                      transform: isActive ? 'scale(1)' : 'scale(0.95)',
                    }}
                  >
                    <span className="text-[2.5rem] sm:text-[3.5rem] md:text-[4rem] font-medium text-black tracking-tight leading-none">
                      {m.year}
                    </span>
                    <h3 className="text-[1rem] sm:text-[1.15rem] font-medium text-black tracking-tight">
                      {m.title}
                    </h3>
                    <p className="text-[13px] sm:text-[14px] leading-[1.75] text-black/50 font-normal">
                      {m.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Progress bar */}
            <div className="mt-8 sm:mt-12 w-full h-[1.5px] rounded-full overflow-hidden">
              <div
                className="h-full bg-black rounded-full transition-all duration-100"
                style={{ width: `${timelineScroll * 100}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ═══ DESCRIPTION ═══ */}
      <section className="px-6 sm:px-12 md:px-20 py-20 sm:py-28">
        <div
          ref={descReveal.ref}
          className={`max-w-xl mx-auto text-center ${revealStyle(descReveal.visible)}`}
        >
          <p className="text-[16px] leading-[1.85] text-black/60 font-normal" style={{ maxWidth: '20rem', margin: '0 auto' }}>
            We believe everyone deserves to breathe clean air — not just those who can afford it. That's why we engineer every product to be accessible, sustainable, and genuinely life-changing.
          </p>
        </div>
      </section>

      {/* ═══ TESTIMONIALS ═══ */}
      <section className="px-6 sm:px-12 md:px-20 py-16 sm:py-24">
        <div
          ref={testimonialsReveal.ref}
          className={`max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 ${revealStyle(testimonialsReveal.visible)}`}
        >
          {/* Card 1 */}
          <div className="flex flex-col gap-5">
            <svg className="w-8 h-8 text-black/15" viewBox="0 0 24 24" fill="currentColor">
              <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311C9.591 11.71 11 13.187 11 15c0 1.933-1.567 3.5-3.5 3.5-1.16 0-2.257-.568-2.917-1.179zM14.583 17.321C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311C19.591 11.71 21 13.187 21 15c0 1.933-1.567 3.5-3.5 3.5-1.16 0-2.257-.568-2.917-1.179z"/>
            </svg>
            <p className="text-[14px] sm:text-[15px] leading-[1.75] text-black/60 font-normal">
              "Since installing Aether in our pediatric ward, we've seen a measurable improvement in air quality metrics. The whisper-quiet operation means it doesn't disturb patients. It's become essential equipment."
            </p>
            <div className="flex items-center gap-3 mt-auto">
              <div className="w-10 h-10 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-black/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0" />
                </svg>
              </div>
              <div>
                <p className="text-[13px] font-medium text-black">Dr. Emily Hartman</p>
                <p className="text-[12px] text-black/40">Chief of Pediatrics, UCSF Medical</p>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="flex flex-col gap-5">
            <svg className="w-8 h-8 text-black/15" viewBox="0 0 24 24" fill="currentColor">
              <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311C9.591 11.71 11 13.187 11 15c0 1.933-1.567 3.5-3.5 3.5-1.16 0-2.257-.568-2.917-1.179zM14.583 17.321C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311C19.591 11.71 21 13.187 21 15c0 1.933-1.567 3.5-3.5 3.5-1.16 0-2.257-.568-2.917-1.179z"/>
            </svg>
            <p className="text-[14px] sm:text-[15px] leading-[1.75] text-black/60 font-normal">
              "We deployed 200 units across our airline fleet. Passengers consistently mention the air quality difference on our planes. Aether helped us turn cabin comfort into a competitive advantage."
            </p>
            <div className="flex items-center gap-3 mt-auto">
              <div className="w-10 h-10 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-black/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0" />
                </svg>
              </div>
              <div>
                <p className="text-[13px] font-medium text-black">Richard Tanaka</p>
                <p className="text-[12px] text-black/40">VP of Operations, Pacific Air</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ CTA ═══ */}
      <section className="px-6 sm:px-12 md:px-20 py-16 sm:py-24">
        <div
          ref={ctaReveal.ref}
          className={`max-w-2xl mx-auto text-center flex flex-col items-center gap-6 ${revealStyle(ctaReveal.visible)}`}
        >
          <h2 className="text-[1.35rem] sm:text-[2rem] md:text-[2.25rem] leading-[1.15] font-medium text-black tracking-tight">
            Let's talk about clean air for your space.
          </h2>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-black hover:text-black/80 font-medium text-[14px] sm:text-[15px] underline underline-offset-4 hover:underline-offset-2 active:scale-[0.97] transition-all duration-200"
          >
            Book a Call
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </section>

      {/* ═══ TEAM ═══ */}
      <section className="px-6 sm:px-12 md:px-20 py-20 sm:py-28">
        <div ref={teamReveal.ref} className={`max-w-6xl mx-auto ${revealStyle(teamReveal.visible)}`}>
          <div className="text-center mb-12 sm:mb-16">
            <span className="text-[11px] sm:text-[12px] font-semibold tracking-[0.15em] uppercase text-black/40">
              Our Team
            </span>
            <h2 className="mt-4 text-[1.35rem] sm:text-[2rem] md:text-[2.25rem] leading-[1.15] font-medium text-black tracking-tight">
              The people behind every breath.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, i) => (
              <div
                key={member.name}
                className="flex flex-col items-center text-center gap-4"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <div className="w-14 h-14 rounded-full flex items-center justify-center">
                  <svg className="w-7 h-7 text-black/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0" />
                  </svg>
                </div>
                <div>
                  <p className="text-[14px] font-medium text-black tracking-tight">{member.name}</p>
                  <p className="text-[12px] text-black/40 mt-0.5">{member.role}</p>
                </div>
                <p className="text-[12px] sm:text-[13px] leading-[1.65] text-black/45 font-normal">
                  {member.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FAQ ═══ */}
      <section className="px-6 sm:px-12 md:px-20 py-20 sm:py-28">
        <div ref={faqReveal.ref} className={`max-w-2xl mx-auto ${revealStyle(faqReveal.visible)}`}>
          <div className="text-center mb-12 sm:mb-16">
            <span className="text-[11px] sm:text-[12px] font-semibold tracking-[0.15em] uppercase text-black/40">
              FAQ
            </span>
            <h2 className="mt-4 text-[1.35rem] sm:text-[2rem] md:text-[2.25rem] leading-[1.15] font-medium text-black tracking-tight">
              Frequently asked questions
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between py-4 text-left transition-colors duration-200"
                >
                  <span className="text-[14px] sm:text-[15px] font-medium text-black tracking-tight pr-4">
                    {faq.q}
                  </span>
                  <svg
                    className={`w-5 h-5 text-black/30 flex-shrink-0 transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`}
                    fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                  </svg>
                </button>
                <div
                  className="overflow-hidden transition-all duration-300"
                  style={{
                    maxHeight: openFaq === i ? '200px' : '0',
                    opacity: openFaq === i ? 1 : 0,
                  }}
                >
                  <p className="pb-4 text-[13px] sm:text-[14px] leading-[1.75] text-black/50 font-normal">
                    {faq.a}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer className="px-6 sm:px-12 md:px-20 lg:px-28 py-10 sm:py-14">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <svg width="18" height="18" viewBox="0 0 256 256" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path fill="rgba(0,0,0,0.7)" d="M 160 88 L 194 34 L 216 0 L 256 0 L 256 40 L 221.5 93.5 L 200 128 L 256 128 L 256 256 L 96 256 L 96 168 L 64.246 220 L 40 256 L 0 256 L 0 216 L 34 162 L 56 128 L 0 128 L 0 0 L 160 0 Z" />
            </svg>
            <span className="text-[13px] sm:text-[14px] font-medium text-black/80 tracking-tight">Aether</span>
          </div>
          <div className="flex items-center gap-6 sm:gap-8">
            {['Home', 'Privacy', 'Terms', 'Contact'].map((link) => (
              <a
                key={link}
                href={link === 'Home' ? '/' : `#${link.toLowerCase()}`}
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
      </footer>
      </div>
    </div>
  );
}
