import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { api } from '../services/api';
import { currentUser } from '../data/currentUser';
import { 
  Flame, 
  Target, 
  Award, 
  TrendingUp, 
  Play, 
  BookOpen, 
  ArrowRight,
  Brain,
  Compass,
  CheckCircle2,
  Calendar,
  Zap,
  Calculator,
  Languages,
  CheckSquare,
  Clock,
  ChevronRight,
  HelpCircle,
  MessageSquare,
  Sparkles,
  BarChart2,
  AlertCircle
} from 'lucide-react';
import { TestAttemptResult, DailyStudyPlan, SubjectMetadata } from '../types';

export const DashboardPage: React.FC = () => {
  const { user, setActivePage, setActiveSubjectFilter, showToast } = useApp();
  const [recentAttempts, setRecentAttempts] = useState<TestAttemptResult[]>([]);
  const [studyPlan, setStudyPlan] = useState<DailyStudyPlan | null>(null);
  const [subjects, setSubjects] = useState<SubjectMetadata[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        const [attempts, plan, subs] = await Promise.all([
          api.getTestAttempts(),
          api.getStudyPlan(),
          api.getSubjects()
        ]);
        setRecentAttempts(attempts);
        setStudyPlan(plan);
        setSubjects(subs);
      } catch (err) {
        console.error('Failed to load dashboard data:', err);
      } finally {
        setLoading(false);
      }
    };
    loadDashboardData();
  }, []);

  const displayName = user?.name || currentUser.name;
  const displayStreak = user?.streak || 5;
  const displayQuestionsSolved = user?.questionsSolved || 1420;
  const displayCorrectCount = user?.correctCount || 1108;
  const displayAccuracy = user?.accuracy || 78;
  const displayMockTests = user?.mockTestsCompleted || 14;
  const pendingMockTests = 18;

  // Study progress percentage
  const studyProgress = 68;

  // Mock performance trajectory points for SVG chart
  const performanceTrend = [
    { label: 'Mock 1', score: 112, cutoff: 140 },
    { label: 'Mock 2', score: 124, cutoff: 140 },
    { label: 'Mock 3', score: 119, cutoff: 140 },
    { label: 'Mock 4', score: 135, cutoff: 140 },
    { label: 'Mock 5', score: 142, cutoff: 140 },
    { label: 'Mock 6', score: 139, cutoff: 140 },
    { label: 'Mock 7', score: 148, cutoff: 140 },
  ];

  // Subject categories with subtle accents (Orange, Purple, Cyan, Green)
  const subjectCards = [
    {
      id: 'quantitative-aptitude',
      name: 'Quantitative Aptitude',
      category: 'Mathematics & Data Interpretation',
      icon: Calculator,
      topicsCount: 18,
      questionsCount: 850,
      progress: 72,
      accentColor: 'orange',
      badgeBg: 'bg-amber-50 text-amber-700 border-amber-200',
      iconBg: 'bg-amber-500 text-white',
      barColor: 'bg-amber-500',
      borderHover: 'hover:border-amber-300'
    },
    {
      id: 'reasoning',
      name: 'General Intelligence & Reasoning',
      category: 'Verbal & Non-Verbal Logic',
      icon: Brain,
      topicsCount: 15,
      questionsCount: 720,
      progress: 80,
      accentColor: 'purple',
      badgeBg: 'bg-purple-50 text-purple-700 border-purple-200',
      iconBg: 'bg-purple-600 text-white',
      barColor: 'bg-purple-600',
      borderHover: 'hover:border-purple-300'
    },
    {
      id: 'english',
      name: 'English Language & Comprehension',
      category: 'Grammar, Vocab & Reading Passages',
      icon: Languages,
      topicsCount: 16,
      questionsCount: 940,
      progress: 64,
      accentColor: 'cyan',
      badgeBg: 'bg-sky-50 text-sky-700 border-sky-200',
      iconBg: 'bg-sky-600 text-white',
      barColor: 'bg-sky-500',
      borderHover: 'hover:border-sky-300'
    },
    {
      id: 'general-awareness',
      name: 'General Awareness',
      category: 'History, Polity, Science & Current Affairs',
      icon: Compass,
      topicsCount: 22,
      questionsCount: 1100,
      progress: 58,
      accentColor: 'green',
      badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      iconBg: 'bg-emerald-600 text-white',
      barColor: 'bg-emerald-500',
      borderHover: 'hover:border-emerald-300'
    }
  ];

  // Continue Learning topic definition
  const continueLearningTopic = {
    subject: 'Quantitative Aptitude',
    topic: 'Arithmetic: Time, Speed & Distance (Relative Speed & Trains)',
    progress: 65,
    questionsCompleted: 26,
    totalQuestions: 40,
    estimatedMinutes: 18,
    subjectId: 'quantitative-aptitude'
  };

  const handleStartSubject = (subjectId: string) => {
    setActiveSubjectFilter(subjectId);
    setActivePage('subjects');
  };

  return (
    <div className="space-y-8 py-2">
      
      {/* 1. TOP HERO SECTION */}
      <section className="relative overflow-hidden rounded-3xl bg-[#0D0D0D] text-white border border-white/10">
        <div className="pointer-events-none absolute -right-12 -top-12 w-72 h-72 rounded-full bg-[radial-gradient(circle,rgba(255,85,0,0.38)_0%,transparent_70%)]" />
        
        <div className="relative px-6 py-8 sm:px-9 sm:py-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          
          {/* Left Text & CTA */}
          <div className="max-w-2xl space-y-4">
            <div className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF5500]">
              <span className="editorial-rule" />
              <span>SSC CGL 2026–2027 Preparation Studio</span>
            </div>

            <div className="space-y-1">
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
                Welcome back, <span className="text-[#FF5500]">{displayName}</span>
              </h1>
              <p className="font-display text-lg sm:text-xl font-semibold text-neutral-300">
                Sharpen Speed, Accuracy &amp; Cutoff Consistency
              </p>
            </div>

            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
              Attempt full-length Tier-I CBT mocks, practice verified PYQs, and resolve tricky concepts instantly in the AI Doubt Center.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={() => setActivePage('mock-tests')}
                className="px-6 py-3 rounded-full bg-[#FF5500] hover:bg-[#E64D00] text-white font-semibold text-xs sm:text-sm transition-colors cursor-pointer flex items-center gap-2 group"
              >
                <Play className="w-4 h-4 fill-white" />
                <span>Start CBT Mock Test</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                onClick={() => setActivePage('practice')}
                className="px-5 py-3 rounded-full bg-white/8 hover:bg-white/15 text-white font-semibold text-xs sm:text-sm border border-white/15 transition-colors cursor-pointer flex items-center gap-2"
              >
                <CheckSquare className="w-4 h-4 text-[#FF5500]" />
                <span>Topic Practice</span>
              </button>

              <button
                onClick={() => setActivePage('ai-tutor')}
                className="px-5 py-3 rounded-full bg-white/8 hover:bg-white/15 text-white font-semibold text-xs sm:text-sm border border-white/15 transition-colors cursor-pointer flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-[#FF5500]" />
                <span>AI Doubt Solver</span>
              </button>
            </div>
          </div>

          {/* Right Exam Target Card */}
          <div className="lg:w-80 shrink-0 flex justify-center">
            <div className="relative w-72 h-52 rounded-2xl bg-[#161616] border border-white/12 p-5 flex flex-col justify-between">
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#FF5500] text-white flex items-center justify-center font-display font-black text-xs">
                    CGL
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">Tier-I CBT</div>
                    <div className="text-[10px] text-neutral-400">100 Qs · 200 Marks</div>
                  </div>
                </div>
                <span className="text-[11px] font-bold text-[#FF5500] tabular-nums">
                  Target 165+
                </span>
              </div>

              <div className="my-2 p-3 rounded-xl bg-black/50 border border-white/10 flex items-center justify-around text-center">
                <div>
                  <div className="text-[10px] text-neutral-400">Cutoff (UR)</div>
                  <div className="text-sm font-bold text-neutral-200 tabular-nums">~142.5</div>
                </div>
                <div className="w-px h-8 bg-white/10" />
                <div>
                  <div className="text-[10px] text-neutral-400">Your Avg</div>
                  <div className="text-sm font-bold text-emerald-400 tabular-nums">148.0</div>
                </div>
                <div className="w-px h-8 bg-white/10" />
                <div>
                  <div className="text-[10px] text-neutral-400">Accuracy</div>
                  <div className="text-sm font-bold text-[#FF5500] tabular-nums">{displayAccuracy}%</div>
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] text-neutral-300 pt-1 border-t border-white/10">
                <span className="flex items-center gap-1.5 text-neutral-300 font-medium">
                  <Clock className="w-3.5 h-3.5 text-[#FF5500]" />
                  <span>Exam Cycle 2026</span>
                </span>
                <span className="text-[#FF5500] font-semibold">Tier 1 &amp; 2</span>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 2. FOUR STATISTICS CARDS */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        
        <div className="bg-white rounded-2xl border border-[#111111]/10 p-5 flex items-center justify-between gap-4 hover:border-[#FF5500]/40 transition-colors">
          <div className="space-y-1">
            <span className="text-[11px] font-bold text-[#5C5B57] uppercase tracking-wider">
              Study Progress
            </span>
            <div className="font-display text-2xl font-bold text-[#111111] tracking-tight tabular-nums">
              {studyProgress}%
            </div>
            <p className="text-[11px] text-[#5C5B57]">
              48 of 71 topics completed
            </p>
          </div>

          <div className="relative w-14 h-14 shrink-0 flex items-center justify-center">
            <svg className="w-14 h-14 -rotate-90 transform" viewBox="0 0 36 36">
              <path
                className="text-[#F5F3EE]"
                strokeWidth="3.5"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-[#FF5500] transition-all duration-1000 ease-out"
                strokeDasharray={`${studyProgress}, 100`}
                strokeWidth="3.5"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <span className="absolute text-[11px] font-bold text-[#111111] tabular-nums">
              {studyProgress}%
            </span>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#111111]/10 p-5 flex items-center justify-between gap-4 hover:border-[#FF5500]/40 transition-colors">
          <div className="space-y-1">
            <span className="text-[11px] font-bold text-[#5C5B57] uppercase tracking-wider">
              Mock Tests
            </span>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-2xl font-bold text-[#111111] tracking-tight tabular-nums">
                {displayMockTests}
              </span>
              <span className="text-xs text-[#5C5B57] font-medium">Attempted</span>
            </div>
            <p className="text-[11px] text-[#FF5500] font-semibold">
              {pendingMockTests} Pending / Available
            </p>
          </div>

          <div className="w-12 h-12 rounded-xl bg-[#FFF1EB] text-[#FF5500] flex items-center justify-center shrink-0">
            <Award className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#111111]/10 p-5 flex items-center justify-between gap-4 hover:border-[#FF5500]/40 transition-colors">
          <div className="space-y-1">
            <span className="text-[11px] font-bold text-[#5C5B57] uppercase tracking-wider">
              Questions Practiced
            </span>
            <div className="font-display text-2xl font-bold text-[#111111] tracking-tight tabular-nums">
              {displayQuestionsSolved.toLocaleString()}
            </div>
            <p className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{displayCorrectCount.toLocaleString()} Correct Answers</span>
            </p>
          </div>

          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
            <CheckSquare className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#111111]/10 p-5 flex items-center justify-between gap-4 hover:border-[#FF5500]/40 transition-colors">
          <div className="space-y-1">
            <span className="text-[11px] font-bold text-[#5C5B57] uppercase tracking-wider">
              Overall Accuracy
            </span>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-2xl font-bold text-[#111111] tracking-tight tabular-nums">
                {displayAccuracy}%
              </span>
              <span className="text-xs font-bold text-emerald-700">
                +4.2%
              </span>
            </div>
            <div className="text-[11px] text-[#5C5B57]">
              High Performance Band
            </div>
          </div>

          <div className="w-12 h-12 rounded-xl bg-[#111111] text-white flex items-center justify-center shrink-0">
            <TrendingUp className="w-6 h-6 text-[#FF5500]" />
          </div>
        </div>

      </section>

      {/* 3. CONTINUE LEARNING SECTION */}
      <section className="bg-white rounded-3xl border border-[#111111]/10 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#111111]/8">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-bold text-[#FF5500] uppercase tracking-[0.14em]">
              <Zap className="w-3.5 h-3.5" />
              <span>Resume Studying</span>
            </div>
            <h2 className="font-display text-lg font-bold text-[#111111] mt-0.5">
              Continue Learning
            </h2>
          </div>
          
          <button
            onClick={() => setActivePage('daily-planner')}
            className="text-xs font-semibold text-[#FF5500] hover:underline flex items-center gap-1 self-start sm:self-auto cursor-pointer"
          >
            <span>View Full Study Schedule</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="mt-5 p-5 rounded-2xl bg-[#FAF8F4] border border-[#111111]/10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 flex-1">
            <div className="flex items-center gap-2 text-xs text-[#5C5B57]">
              <span className="font-bold text-[#FF5500]">
                {continueLearningTopic.subject}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                Module 4 of 6 · Arithmetic Special
              </span>
            </div>

            <h3 className="font-display text-base font-bold text-[#111111]">
              {continueLearningTopic.topic}
            </h3>

            <div className="space-y-1.5 pt-1">
              <div className="flex items-center justify-between text-xs text-[#5C5B57]">
                <span>Progress: {continueLearningTopic.questionsCompleted}/{continueLearningTopic.totalQuestions} Questions solved</span>
                <span className="font-semibold text-[#111111] tabular-nums">{continueLearningTopic.progress}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-[#111111]/10 overflow-hidden">
                <div 
                  className="h-full bg-[#FF5500] rounded-full transition-all duration-500"
                  style={{ width: `${continueLearningTopic.progress}%` }}
                />
              </div>
            </div>
          </div>

          <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 shrink-0">
            <div className="text-left sm:text-right">
              <div className="text-xs text-[#5C5B57]">Est. Remaining</div>
              <div className="text-sm font-bold text-[#111111] flex items-center gap-1 tabular-nums">
                <Clock className="w-3.5 h-3.5 text-[#5C5B57]" />
                <span>{continueLearningTopic.estimatedMinutes} minutes</span>
              </div>
            </div>

            <button
              onClick={() => {
                setActiveSubjectFilter('quantitative-aptitude');
                setActivePage('practice');
              }}
              className="px-5 py-2.5 rounded-full bg-[#FF5500] hover:bg-[#E64D00] text-white font-semibold text-xs transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <span>Resume Learning</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 4. FOUR SUBJECT CARDS */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-xl font-bold text-[#111111] tracking-tight">
              SSC CGL Syllabus Subjects
            </h2>
            <p className="text-xs text-[#5C5B57] mt-0.5">
              Complete Tier 1 &amp; Tier 2 exam blueprint coverage
            </p>
          </div>

          <button
            onClick={() => setActivePage('subjects')}
            className="text-xs font-semibold text-[#FF5500] hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>All 4 Subjects</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {subjectCards.map(sub => {
            const Icon = sub.icon;
            return (
              <div
                key={sub.id}
                className="p-5 rounded-2xl bg-white border border-[#111111]/10 hover:border-[#FF5500]/50 transition-colors flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-[#111111] text-white flex items-center justify-center">
                      <Icon className="w-5 h-5 text-[#FF5500]" />
                    </div>
                    <span className="text-[11px] font-semibold text-[#5C5B57]">
                      Tier 1 &amp; 2
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-sm font-bold text-[#111111]">
                      {sub.name}
                    </h3>
                    <p className="text-[11px] text-[#5C5B57] mt-0.5">
                      {sub.category}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-xs text-[#5C5B57] pt-1">
                    <span>{sub.topicsCount} Topics</span>
                    <span>{sub.questionsCount} Qs</span>
                  </div>

                  <div className="w-full h-1.5 rounded-full bg-[#F5F3EE] overflow-hidden">
                    <div
                      className="h-full bg-[#FF5500] rounded-full"
                      style={{ width: `${sub.progress}%` }}
                    />
                  </div>
                </div>

                <div className="pt-4 mt-3 border-t border-[#111111]/8 flex items-center justify-between">
                  <span className="text-xs font-bold text-[#111111] tabular-nums">{sub.progress}% completed</span>
                  <button
                    onClick={() => handleStartSubject(sub.id)}
                    className="text-xs font-bold text-[#FF5500] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <span>Continue</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4.5. STUDY LIBRARY & PERSONALIZED RECOMMENDATIONS SECTION */}
      <section className="bg-white rounded-3xl border border-[#111111]/10 p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#111111]/8">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-bold text-[#FF5500] uppercase tracking-[0.14em]">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Digital Study Library</span>
            </div>
            <h2 className="font-display text-xl font-bold text-[#111111] mt-0.5 tracking-tight">
              Study Library &amp; Formula Vault
            </h2>
          </div>

          <button
            onClick={() => setActivePage('study-materials')}
            className="text-xs font-bold text-[#FF5500] hover:underline flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
          >
            <span>Explore Full 140+ Library</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {[
            { val: '98', label: 'Topic Notes' },
            { val: '46', label: 'PDF Books' },
            { val: '14', label: 'Formula Sheets' },
            { val: '35', label: 'Practice Sets' },
            { val: '20+', label: 'PYQ Digest', span: true }
          ].map((stat, idx) => (
            <div
              key={idx}
              onClick={() => setActivePage('study-materials')}
              className={`p-3.5 rounded-2xl bg-[#FAF8F4] hover:bg-[#FFF1EB] border border-[#111111]/10 hover:border-[#FF5500]/40 transition-colors text-center cursor-pointer group ${stat.span ? 'col-span-2 sm:col-span-1' : ''}`}
            >
              <div className="font-display text-xl font-black text-[#111111] group-hover:text-[#FF5500] tabular-nums">{stat.val}</div>
              <div className="text-[11px] font-semibold text-[#5C5B57] mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-2">
          
          <div className="lg:col-span-7 p-5 rounded-2xl bg-[#FFF1EB]/70 border border-[#FF5500]/20 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#FF5500]" />
                <span className="text-xs font-bold text-[#111111] uppercase tracking-wider">
                  Personalized Recommendations
                </span>
              </div>
              <span className="text-[11px] font-bold text-[#FF5500]">
                AI Diagnostic
              </span>
            </div>

            <div>
              <h3 className="text-sm font-bold text-[#111111]">
                Based on your recent mock test performance, revise Algebra and Time &amp; Work.
              </h3>
              <p className="text-xs text-[#5C5B57] mt-1 leading-relaxed">
                Improving your accuracy in algebraic identities and work-efficiency ratios will push your Tier-1 score past 155+.
              </p>
            </div>

            <div className="space-y-2">
              {[
                { title: 'Algebra Complete Notes & Formula Sheet', type: 'Formula Sheet', time: '18 min read' },
                { title: 'Time & Work Shortcuts & 25 Solved PYQs', type: 'Topic Notes', time: '16 min read' },
                { title: '120 Golden Rules of English Grammar', type: 'Revision Capsule', time: '24 min read' }
              ].map((rec, i) => (
                <div 
                  key={i}
                  onClick={() => setActivePage('study-materials')}
                  className="p-3 rounded-xl bg-white border border-[#111111]/10 hover:border-[#FF5500] transition-colors flex items-center justify-between cursor-pointer group"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[#111111] group-hover:text-[#FF5500] transition-colors truncate">
                      {rec.title}
                    </div>
                    <div className="text-[10px] text-[#5C5B57] flex items-center gap-2 mt-0.5">
                      <span className="font-semibold text-[#FF5500]">{rec.type}</span>
                      <span>·</span>
                      <span>{rec.time}</span>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#5C5B57] group-hover:text-[#FF5500] shrink-0" />
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 p-5 rounded-2xl bg-[#FAF8F4] border border-[#111111]/10 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-[#111111] uppercase tracking-wider flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 text-[#FF5500]" />
                  <span>Popular Downloads</span>
                </span>
                <span className="text-[10px] text-[#5C5B57] font-semibold">Tier-1 &amp; 2</span>
              </div>

              <div className="space-y-2.5">
                {[
                  { title: 'Complete Quant Master Formula Book', pages: '56 Pages', dls: '8.9k downloads' },
                  { title: 'SSC CGL 2024 Tier-1 All Shifts Solved', pages: '120 Pages', dls: '16.7k downloads' },
                  { title: '1000 High-Yield Static GK Pocketbook', pages: '60 Pages', dls: '14.8k downloads' }
                ].map((item, idx) => (
                  <div
                    key={idx}
                    onClick={() => setActivePage('study-materials')}
                    className="p-2.5 rounded-xl bg-white border border-[#111111]/10 hover:border-[#FF5500]/50 transition-colors cursor-pointer group"
                  >
                    <div className="text-xs font-bold text-[#111111] group-hover:text-[#FF5500] transition-colors truncate">
                      {item.title}
                    </div>
                    <div className="flex items-center justify-between text-[10px] text-[#5C5B57] mt-1">
                      <span>{item.pages}</span>
                      <span className="font-medium text-emerald-700">{item.dls}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => setActivePage('study-materials')}
              className="w-full py-2.5 rounded-full bg-[#111111] hover:bg-[#FF5500] text-white font-semibold text-xs transition-colors cursor-pointer text-center"
            >
              Open PDF Study Library →
            </button>
          </div>

        </div>
      </section>

      {/* 5. PERFORMANCE CHART & RECENT TEST RESULTS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        <section className="lg:col-span-7 bg-white rounded-3xl border border-[#111111]/10 p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between pb-4 border-b border-[#111111]/8">
            <div>
              <div className="text-[11px] font-bold text-[#FF5500] uppercase tracking-[0.14em]">
                Score Trajectory
              </div>
              <h2 className="font-display text-base font-bold text-[#111111] mt-0.5">
                Mock Test Score vs Qualifying Cutoff
              </h2>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1 text-[#5C5B57]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF5500]" />
                <span>Your Score</span>
              </span>
              <span className="flex items-center gap-1 text-[#5C5B57]">
                <span className="w-2.5 h-0.5 bg-[#111111]" />
                <span>Cutoff (140)</span>
              </span>
            </div>
          </div>

          <div className="py-4">
            <div className="relative h-56 w-full flex items-end pt-6 pb-4">
              
              <div 
                className="absolute w-full border-b border-dashed border-[#111111]/40 z-10 flex items-center justify-between text-[10px] text-[#111111] font-bold px-2 pointer-events-none"
                style={{ bottom: '55%' }}
              >
                <span>Target Cutoff: 140</span>
                <span>UR Benchmark</span>
              </div>

              <div className="w-full h-full flex items-end justify-between gap-2 px-2 z-20">
                {performanceTrend.map((item, idx) => {
                  const heightPercent = (item.score / 200) * 100;
                  const isAboveCutoff = item.score >= item.cutoff;

                  return (
                    <div key={idx} className="flex-1 flex flex-col items-center gap-2 group">
                      <span className="text-[11px] font-bold text-[#111111] opacity-80 group-hover:opacity-100 tabular-nums">
                        {item.score}
                      </span>

                      <div className="w-full max-w-[32px] h-36 bg-[#F5F3EE] rounded-t-lg flex items-end p-0.5 overflow-hidden">
                        <div
                          className={`w-full rounded-t-md transition-all duration-500 ${
                            isAboveCutoff 
                              ? 'bg-[#FF5500] group-hover:bg-[#E64D00]' 
                              : 'bg-[#111111]/40 group-hover:bg-[#111111]/60'
                          }`}
                          style={{ height: `${heightPercent}%` }}
                        />
                      </div>

                      <span className="text-[11px] text-[#5C5B57] font-medium truncate">
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>

            </div>

            <div className="p-3.5 rounded-2xl bg-[#FAF8F4] border border-[#111111]/10 flex items-center justify-between text-xs text-[#111111]">
              <span className="font-semibold">
                Latest Tier 1 Mock: 148 / 200 marks (+8 above expected cutoff)
              </span>
              <button
                onClick={() => setActivePage('analytics')}
                className="font-bold text-[#FF5500] hover:underline cursor-pointer"
              >
                Full Analytics
              </button>
            </div>
          </div>
        </section>

        <section className="lg:col-span-5 bg-white rounded-3xl border border-[#111111]/10 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-[#111111]/8">
              <div>
                <div className="text-[11px] font-bold text-[#FF5500] uppercase tracking-[0.14em]">
                  Test History
                </div>
                <h2 className="font-display text-base font-bold text-[#111111] mt-0.5">
                  Recent Test Results
                </h2>
              </div>
              <button
                onClick={() => setActivePage('mock-tests')}
                className="text-xs font-semibold text-[#FF5500] hover:underline cursor-pointer"
              >
                View All
              </button>
            </div>

            <div className="divide-y divide-[#111111]/8 mt-2">
              {recentAttempts.length > 0 ? (
                recentAttempts.slice(0, 4).map(attempt => (
                  <div key={attempt.id} className="py-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold text-[#111111] truncate">
                        {attempt.testTitle}
                      </h4>
                      <div className="flex items-center gap-2 text-[11px] text-[#5C5B57] mt-0.5">
                        <span>{new Date(attempt.completedAt || attempt.startedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
                        <span>·</span>
                        <span className="font-medium text-emerald-700">{attempt.accuracyPercentage}% Acc</span>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="text-xs font-extrabold text-[#111111] tabular-nums">
                        {attempt.score} <span className="text-[10px] text-[#5C5B57] font-normal">/ {attempt.maxScore}</span>
                      </div>
                      <span className="text-[10px] font-semibold text-[#FF5500]">
                        Qualified
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                [
                  { name: 'Full Mock Test #04 (Tier-1)', date: 'Yesterday', score: '148.0', max: '200', acc: '82%', rank: '94.6%ile' },
                  { name: 'Quantitative Speed Drill #2', date: '2 days ago', score: '44.0', max: '50', acc: '88%', rank: '96.2%ile' },
                  { name: 'Reasoning Sectional Test #3', date: '3 days ago', score: '46.5', max: '50', acc: '93%', rank: '98.1%ile' },
                  { name: 'English Cloze & Vocab Test', date: '5 days ago', score: '38.0', max: '50', acc: '76%', rank: '89.4%ile' }
                ].map((item, idx) => (
                  <div key={idx} className="py-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold text-[#111111] truncate">
                        {item.name}
                      </h4>
                      <div className="flex items-center gap-2 text-[11px] text-[#5C5B57] mt-0.5">
                        <span>{item.date}</span>
                        <span>·</span>
                        <span className="font-semibold text-emerald-700">{item.acc} Acc</span>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="text-xs font-extrabold text-[#111111] tabular-nums">
                        {item.score} <span className="text-[10px] text-[#5C5B57] font-normal">/ {item.max}</span>
                      </div>
                      <span className="text-[10px] font-semibold text-[#FF5500]">
                        {item.rank}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-[#111111]/8">
            <button
              onClick={() => setActivePage('mock-tests')}
              className="w-full py-2.5 rounded-full bg-[#FFF1EB] text-[#FF5500] hover:bg-[#FF5500] hover:text-white font-semibold text-xs transition-colors cursor-pointer text-center"
            >
              Take Another Full Mock Test →
            </button>
          </div>
        </section>

      </div>

      {/* 6. QUICK ACTIONS */}
      <section className="space-y-3">
        <h2 className="font-display text-base font-bold text-[#111111]">
          Quick Actions
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { page: 'mock-tests', title: 'Take Mock Test', sub: 'Full CBT Tier-I Exam', icon: Award },
            { page: 'practice', title: 'Practice Daily Quiz', sub: '15 Rapid mixed questions', icon: Zap },
            { page: 'daily-planner', title: 'Resume Study Plan', sub: "Today's scheduled targets", icon: Calendar },
            { page: 'ai-tutor', title: 'Ask Doubt Support', sub: 'Instant solution helper', icon: MessageSquare }
          ].map((act) => {
            const Icon = act.icon;
            return (
              <button
                key={act.page}
                onClick={() => setActivePage(act.page)}
                className="p-4 rounded-2xl bg-white border border-[#111111]/10 hover:border-[#FF5500] transition-colors text-left group cursor-pointer flex items-center gap-3.5"
              >
                <div className="w-11 h-11 rounded-xl bg-[#FAF8F4] text-[#111111] flex items-center justify-center shrink-0 group-hover:bg-[#FF5500] group-hover:text-white transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#111111] group-hover:text-[#FF5500] transition-colors">
                    {act.title}
                  </div>
                  <div className="text-[11px] text-[#5C5B57] truncate mt-0.5">
                    {act.sub}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

    </div>
  );
};
