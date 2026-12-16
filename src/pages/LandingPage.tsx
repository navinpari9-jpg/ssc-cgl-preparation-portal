import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  ArrowRight, 
  ArrowLeft, 
  ArrowDown, 
  Play, 
  Award, 
  Sparkles, 
  BookOpen, 
  BarChart3,
  Target,
  Brain
} from 'lucide-react';

import heroScholarImg from '../assets/images/hero_scholar_motion_1797409454072.jpg';
import aboutPortalImg from '../assets/images/about_portal_monolith_1797409453947.jpg';
import moduleWaveImg from '../assets/images/module_liquid_wave_1797409453392.jpg';
import moduleSphereImg from '../assets/images/module_energy_sphere_1797409452638.jpg';
import trackHorizonImg from '../assets/images/track_horizon_monument_1797409456265.jpg';
import processTorusImg from '../assets/images/process_orbital_torus_1797409453366.jpg';

interface LandingPageProps {
  onStartPreparation: () => void;
  onTakeMockTest: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onStartPreparation, onTakeMockTest }) => {
  const { setActivePage, setActiveSubjectFilter, isAuthenticated } = useApp();
  const [trackOffset, setTrackOffset] = useState(0);

  const studyTracks = [
    {
      id: 'quantitative-aptitude',
      title: 'Quantitative Aptitude',
      subtitle: '28 Topics · 1,450 Qs',
      image: trackHorizonImg,
    },
    {
      id: 'reasoning',
      title: 'General Intelligence',
      subtitle: '22 Topics · 1,200 Qs',
      image: aboutPortalImg,
    },
    {
      id: 'english',
      title: 'English Language',
      subtitle: '20 Topics · 1,350 Qs',
      image: moduleSphereImg,
    },
    {
      id: 'general-awareness',
      title: 'General Awareness',
      subtitle: '34 Topics · 1,800 Qs',
      image: processTorusImg,
    }
  ];

  const visibleTracks = [
    studyTracks[trackOffset % studyTracks.length],
    studyTracks[(trackOffset + 1) % studyTracks.length],
    studyTracks[(trackOffset + 2) % studyTracks.length]
  ];

  const handleOpenTrack = (subjectId: string) => {
    setActiveSubjectFilter(subjectId);
    setActivePage('subjects');
  };

  return (
    <div className="relative bg-[#F5F3EE] text-[#111111] overflow-hidden">
      
      {/* Delicate Editorial Orbital Background Lines */}
      <svg
        className="pointer-events-none absolute inset-x-0 top-0 w-full h-[1400px] opacity-[0.07]"
        viewBox="0 0 1440 1400"
        fill="none"
        preserveAspectRatio="xMidYMin slice"
        aria-hidden="true"
      >
        <path d="M-80 260 C 320 40, 920 520, 1520 140" stroke="#111111" strokeWidth="1.2" />
        <path d="M-100 720 C 420 540, 880 980, 1540 690" stroke="#111111" strokeWidth="1.2" />
        <circle cx="1030" cy="280" r="240" stroke="#111111" strokeWidth="1" />
      </svg>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-14 space-y-24 sm:space-y-28">

        {/* ============================================================= */}
        {/* 1. HERO SPLIT SECTION                                         */}
        {/* ============================================================= */}
        <section className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-6 min-h-[540px]">
          
          {/* Left Copy Column */}
          <div className="lg:col-span-6 space-y-6 z-10">
            <div className="flex items-center gap-3">
              <span className="editorial-rule" />
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#5C5B57]">
                SSC CGL 2026 Studio
              </span>
            </div>

            <h1 className="font-display font-black uppercase tracking-[-0.035em] leading-[0.93] text-[clamp(2.9rem,6vw,5.25rem)] text-[#111111] text-balance">
              MAKE
              <br />
              EVERY MARK
              <br />
              <span className="text-[#FF5500]">COUNT.</span>
            </h1>

            <p className="text-sm sm:text-base text-[#5C5B57] leading-relaxed max-w-md">
              A focused exam preparation portal turning daily concept drills and authentic CBT mocks into top Tier-I & Tier-II ranks.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                onClick={onTakeMockTest}
                className="px-6 py-3 rounded-full bg-[#FF5500] hover:bg-[#E64D00] text-white text-xs sm:text-sm font-semibold transition-colors inline-flex items-center gap-2.5 cursor-pointer"
              >
                <span>Start Mock Test</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => setActivePage('subjects')}
                className="inline-flex items-center gap-3 text-xs sm:text-sm font-semibold text-[#111111] hover:text-[#FF5500] transition-colors cursor-pointer group"
              >
                <span className="w-10 h-10 rounded-full border border-[#111111]/25 group-hover:border-[#FF5500] flex items-center justify-center transition-colors">
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                </span>
                <span>Explore Syllabus</span>
              </button>
            </div>
          </div>

          {/* Right Artwork Column */}
          <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end">
            <div className="relative w-full max-w-[490px] aspect-square flex items-center justify-center">
              <img
                src={heroScholarImg}
                alt="Focused SSC CGL aspirant surrounded by kinetic light trails"
                className="w-full h-full object-cover rounded-3xl mix-blend-multiply select-none"
              />

              {/* Subtle 01 / 03 index rail matching reference */}
              <div className="hidden sm:flex flex-col items-center gap-2 absolute -right-2 top-1/2 -translate-y-1/2 text-[#111111]">
                <span className="font-mono text-xs font-bold leading-none">01</span>
                <span className="font-mono text-[10px] text-[#5C5B57] leading-none">03</span>
                <span className="w-px h-10 bg-[#111111]/20 my-1" />
                <a
                  href="#about-portal"
                  aria-label="Scroll to overview"
                  className="text-[#111111]/60 hover:text-[#FF5500] transition-colors"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================= */}
        {/* 2. ABOUT / PORTAL OVERVIEW SPLIT                              */}
        {/* ============================================================= */}
        <section id="about-portal" className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
          
          {/* Left Architectural Sun Image Card */}
          <div className="lg:col-span-5">
            <div
              onClick={onStartPreparation}
              className="relative rounded-3xl overflow-hidden bg-[#111111] aspect-[16/11] cursor-pointer group border border-[#111111]/10"
            >
              <img
                src={aboutPortalImg}
                alt="Minimalist architectural corridor leading to glowing sun"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/25" />
              <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#111111]/85 text-white text-[11px] font-medium">
                <span className="w-2 h-2 rounded-full bg-[#FF5500]" />
                <span>Tier-I & II Workspace</span>
              </div>
            </div>
          </div>

          {/* Right Overview Copy & Key Metrics */}
          <div className="lg:col-span-7 flex gap-6 items-start">
            <div className="flex-1 space-y-5">
              <div className="flex items-center gap-3">
                <span className="editorial-rule" />
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#5C5B57]">
                  About Preparation Portal
                </span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111111] leading-[1.12] text-balance">
                We are an exam studio built on precision and{' '}
                <span className="text-[#FF5500]">consistency.</span>
              </h2>

              <p className="text-sm text-[#5C5B57] leading-relaxed max-w-xl">
                Every mock test, solved previous-year paper, and instant AI doubt breakdown is structured to eliminate calculation bottlenecks and build exam-day speed.
              </p>

              {/* Clean unboxed metrics */}
              <div className="grid grid-cols-3 gap-6 pt-3 max-w-md">
                <div>
                  <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#111111] tabular-nums">
                    5,000+
                  </div>
                  <div className="text-[11px] text-[#5C5B57] mt-0.5">
                    Solved Questions
                  </div>
                </div>
                <div>
                  <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#111111] tabular-nums">
                    100+
                  </div>
                  <div className="text-[11px] text-[#5C5B57] mt-0.5">
                    CBT Mock Sets
                  </div>
                </div>
                <div>
                  <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#111111] tabular-nums">
                    100%
                  </div>
                  <div className="text-[11px] text-[#5C5B57] mt-0.5">
                    Syllabus Focus
                  </div>
                </div>
              </div>
            </div>

            {/* Signature Orange 8-point Asterisk Motif */}
            <div className="hidden sm:flex flex-col items-center gap-4 pt-2 shrink-0" aria-hidden="true">
              <svg className="w-11 h-11 text-[#FF5500]" viewBox="0 0 48 48" fill="none">
                <path d="M24 4v40M4 24h40M9.86 9.86l28.28 28.28M38.14 9.86L9.86 38.14" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
              </svg>
              <span className="w-px h-20 bg-[#111111]/15" />
            </div>
          </div>
        </section>

        {/* ============================================================= */}
        {/* 3. CORE MODULES / SERVICES ROW                                */}
        {/* ============================================================= */}
        <section className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
          
          {/* Left Section Intro */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <span className="editorial-rule" />
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#5C5B57]">
                Core Modules
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111111] leading-[1.12] text-balance">
              From concept to rank —{' '}
              <span className="text-[#FF5500]">we cover it all.</span>
            </h2>

            <div className="pt-1">
              <button
                onClick={onStartPreparation}
                className="px-5 py-2.5 rounded-full border border-[#111111]/25 hover:bg-[#111111] hover:text-white text-[#111111] text-xs font-semibold transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Open Student Dashboard</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right 3 Sculptural Cards */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4 items-stretch">
            
            {/* Module 1: CBT Mock Arena */}
            <div
              onClick={() => setActivePage('mock-tests')}
              className="group rounded-3xl bg-[#FAF8F4] border border-[#111111]/8 overflow-hidden flex flex-col justify-between min-h-[285px] cursor-pointer hover:border-[#FF5500]/50 transition-colors"
            >
              <div className="p-5 space-y-3">
                <div className="w-8 h-8 rounded-full bg-[#111111] text-white flex items-center justify-center">
                  <Award className="w-4 h-4" />
                </div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display font-bold text-base text-[#111111] leading-snug">
                      CBT Mock
                      <br />
                      Exam Engine
                    </h3>
                    <p className="text-[11px] text-[#5C5B57] mt-1 leading-relaxed">
                      100 Qs · 60 mins with -0.50 negative marking.
                    </p>
                  </div>
                  <span className="w-7 h-7 rounded-full bg-[#111111] group-hover:bg-[#FF5500] text-white flex items-center justify-center shrink-0 transition-colors mt-1">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
              <div className="h-32 w-full overflow-hidden">
                <img
                  src={moduleWaveImg}
                  alt="Abstract monochrome wave with orange highlights"
                  className="w-full h-full object-cover object-bottom transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>

            {/* Module 2 (Slightly Elevated Dark Card): Practice & PYQs */}
            <div
              onClick={() => setActivePage('pyq')}
              className="group rounded-3xl bg-[#111111] text-white border border-[#111111] overflow-hidden flex flex-col justify-between min-h-[285px] sm:-translate-y-4 cursor-pointer"
            >
              <div className="p-5 space-y-3">
                <div className="w-8 h-8 rounded-full bg-white text-[#111111] flex items-center justify-center">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display font-bold text-base text-white leading-snug">
                      Topic Drills
                      <br />
                      &amp; Solved PYQs
                    </h3>
                    <p className="text-[11px] text-neutral-400 mt-1 leading-relaxed">
                      Step-by-step shortcuts &amp; formula vaults.
                    </p>
                  </div>
                  <span className="w-7 h-7 rounded-full bg-[#FF5500] text-white flex items-center justify-center shrink-0 transition-transform group-hover:translate-x-0.5 mt-1">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
              <div className="h-32 w-full overflow-hidden relative">
                <img
                  src={trackHorizonImg}
                  alt="Glowing horizon silhouette"
                  className="w-full h-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#111111] via-transparent to-transparent h-8" />
              </div>
            </div>

            {/* Module 3: AI Doubt Support */}
            <div
              onClick={() => setActivePage('ai-tutor')}
              className="group rounded-3xl bg-[#FAF8F4] border border-[#111111]/8 overflow-hidden flex flex-col justify-between min-h-[285px] cursor-pointer hover:border-[#FF5500]/50 transition-colors"
            >
              <div className="p-5 space-y-3">
                <div className="w-8 h-8 rounded-full bg-[#111111] text-white flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-[#FF5500]" />
                </div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display font-bold text-base text-[#111111] leading-snug">
                      AI Doubt
                      <br />
                      Support Center
                    </h3>
                    <p className="text-[11px] text-[#5C5B57] mt-1 leading-relaxed">
                      Instant OCR &amp; topper trick breakdowns.
                    </p>
                  </div>
                  <span className="w-7 h-7 rounded-full bg-[#111111] group-hover:bg-[#FF5500] text-white flex items-center justify-center shrink-0 transition-colors mt-1">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
              <div className="h-32 w-full overflow-hidden">
                <img
                  src={moduleSphereImg}
                  alt="Obsidian sphere glowing with orange energy"
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>

          </div>
        </section>

        {/* ============================================================= */}
        {/* 4. SELECTED TRACKS / SUBJECTS SHOWCASE                        */}
        {/* ============================================================= */}
        <section className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
          
          {/* Left Title + Track Switcher */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <span className="editorial-rule" />
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#5C5B57]">
                Curriculum Tracks
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111111] leading-[1.12] text-balance">
              Subjects We Help You{' '}
              <span className="text-[#FF5500]">Master.</span>
            </h2>

            <div className="flex items-center gap-2.5 pt-1">
              <button
                onClick={() => setTrackOffset((prev) => (prev - 1 + studyTracks.length) % studyTracks.length)}
                className="w-10 h-10 rounded-full border border-[#111111]/20 hover:bg-[#111111] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Previous subject track"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setTrackOffset((prev) => (prev + 1) % studyTracks.length)}
                className="w-10 h-10 rounded-full border border-[#111111]/20 hover:bg-[#111111] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Next subject track"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right 3 Dark Visual Cards */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {visibleTracks.map((track) => (
              <div
                key={track.id}
                onClick={() => handleOpenTrack(track.id)}
                className="group relative aspect-[4/4.3] rounded-3xl overflow-hidden bg-[#111111] cursor-pointer"
              >
                <img
                  src={track.image}
                  alt={track.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Scrim for guaranteed legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-[#0D0D0D]/45 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="font-display font-bold text-sm text-white truncate">
                      {track.title}
                    </h3>
                    <p className="text-[11px] text-neutral-300 truncate mt-0.5">
                      {track.subtitle}
                    </p>
                  </div>
                  <span className="w-7 h-7 rounded-full bg-white text-[#111111] group-hover:bg-[#FF5500] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ============================================================= */}
        {/* 5. SIMPLE PROCESS ROW                                         */}
        {/* ============================================================= */}
        <section className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10">
          
          {/* Left Floating Orbital Ring Artwork */}
          <div className="lg:col-span-4 flex justify-center">
            <div className="w-full max-w-[300px] aspect-square">
              <img
                src={processTorusImg}
                alt="3D black orbital ring with glowing orange accent path"
                className="w-full h-full object-cover rounded-3xl mix-blend-multiply"
              />
            </div>
          </div>

          {/* Center Process Heading */}
          <div className="lg:col-span-4 space-y-3">
            <div className="flex items-center gap-3">
              <span className="editorial-rule" />
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#5C5B57]">
                Our Process
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111111] leading-[1.1] text-balance">
              A Simple Process. A Big{' '}
              <span className="text-[#FF5500]">Impact.</span>
            </h2>
          </div>

          {/* Right Numbered Steps 01 / 02 / 03 */}
          <div className="lg:col-span-4 space-y-5">
            {[
              {
                num: '01',
                title: 'Diagnose',
                desc: 'Attempt a full-length CBT mock to spot weak chapters immediately.'
              },
              {
                num: '02',
                title: 'Practice',
                desc: 'Drill targeted PYQs and resolve doubts with step-by-step shortcuts.'
              },
              {
                num: '03',
                title: 'Qualify',
                desc: 'Track accuracy and speed curves steadily above cutoff benchmarks.'
              }
            ].map((step) => (
              <div key={step.num} className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full border border-[#111111]/20 flex items-center justify-center font-mono text-xs font-bold text-[#111111] shrink-0">
                  {step.num}
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm text-[#111111]">
                    {step.title}
                  </h3>
                  <p className="text-xs text-[#5C5B57] mt-0.5 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ============================================================= */}
        {/* 6. DARK ROUNDED CTA BANNER                                    */}
        {/* ============================================================= */}
        <section className="relative rounded-3xl bg-[#0D0D0D] text-white px-7 py-9 sm:px-12 sm:py-11 overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
          
          {/* Subtle glowing orange star flare */}
          <div
            className="pointer-events-none absolute right-[24%] top-1/2 -translate-y-1/2 w-48 h-48 rounded-full bg-[radial-gradient(circle,rgba(255,85,0,0.45)_0%,transparent_68%)]"
            aria-hidden="true"
          />

          <div className="relative space-y-2 max-w-xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight leading-tight">
              Let&apos;s Build Your{' '}
              <span className="text-[#FF5500]">Top Rank</span> Together.
            </h2>
            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
              Ready to sharpen your speed? Enter the CBT arena, study vault, and AI doubt center right away.
            </p>
          </div>

          <div className="relative flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => setActivePage(isAuthenticated ? 'dashboard' : 'register')}
              className="px-6 py-3 rounded-full bg-[#FF5500] hover:bg-[#E64D00] text-white text-xs sm:text-sm font-semibold transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <span>{isAuthenticated ? 'Open Workspace' : 'Create Free Account'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {!isAuthenticated && (
              <button
                onClick={() => setActivePage('login')}
                className="px-5 py-3 rounded-full border border-white/20 hover:bg-white/10 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                Student Login
              </button>
            )}
          </div>
        </section>

        {/* ============================================================= */}
        {/* 7. CLEAN MINIMAL FOOTER                                       */}
        {/* ============================================================= */}
        <footer className="pt-8 border-t border-[#111111]/10 space-y-5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-5">
            
            {/* Brand */}
            <div className="flex items-center gap-2.5">
              <svg className="w-6 h-6 shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <path d="M5 7h8.5c3.5 0 5.5 1.8 5.5 4.8 0 2.1-1.1 3.7-3 4.3L22 25h-5.2l-5-8.2H9.5V25H5V7zm4.5 3.6v3.8h3.7c1.4 0 2.2-.7 2.2-1.9s-.8-1.9-2.2-1.9H9.5z" fill="#111111" />
                <path d="M22.5 7H27v13.8L22.5 25V7z" fill="#FF5500" />
              </svg>
              <span className="font-display font-bold text-sm text-[#111111]">
                SSC CGL Portal
              </span>
            </div>

            {/* Footer Nav Links */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-[#5C5B57]">
              <button onClick={() => setActivePage('subjects')} className="hover:text-[#FF5500] transition-colors cursor-pointer">
                Syllabus
              </button>
              <button onClick={() => setActivePage('practice')} className="hover:text-[#FF5500] transition-colors cursor-pointer">
                Practice Bank
              </button>
              <button onClick={() => setActivePage('mock-tests')} className="hover:text-[#FF5500] transition-colors cursor-pointer">
                Mock Tests
              </button>
              <button onClick={() => setActivePage('study-materials')} className="hover:text-[#FF5500] transition-colors cursor-pointer">
                Revision Notes
              </button>
              <button onClick={() => setActivePage('ai-tutor')} className="hover:text-[#FF5500] transition-colors cursor-pointer">
                AI Doubt Center
              </button>
            </div>

            {/* Quick Feature Icons */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActivePage('subjects')}
                title="Subjects"
                className="w-8 h-8 rounded-full border border-[#111111]/15 hover:border-[#FF5500] hover:text-[#FF5500] flex items-center justify-center transition-colors cursor-pointer"
              >
                <Target className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setActivePage('mock-tests')}
                title="CBT Mock Tests"
                className="w-8 h-8 rounded-full border border-[#111111]/15 hover:border-[#FF5500] hover:text-[#FF5500] flex items-center justify-center transition-colors cursor-pointer"
              >
                <Award className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setActivePage('analytics')}
                title="Analytics"
                className="w-8 h-8 rounded-full border border-[#111111]/15 hover:border-[#FF5500] hover:text-[#FF5500] flex items-center justify-center transition-colors cursor-pointer"
              >
                <BarChart3 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setActivePage('ai-tutor')}
                title="AI Doubt Solver"
                className="w-8 h-8 rounded-full border border-[#111111]/15 hover:border-[#FF5500] hover:text-[#FF5500] flex items-center justify-center transition-colors cursor-pointer"
              >
                <Brain className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="text-center sm:text-left flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#5C5B57] gap-2">
            <p>© 2026 SSC CGL Preparation Portal. Structured for Tier-I &amp; Tier-II CBT mastery.</p>
            <span>Encrypted Session · Firebase Auth Protected</span>
          </div>
        </footer>

      </div>
    </div>
  );
};
