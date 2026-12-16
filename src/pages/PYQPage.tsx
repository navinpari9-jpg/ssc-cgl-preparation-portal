import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { api } from '../services/api';
import { Question } from '../types';
import { 
  History, 
  Bookmark, 
  CheckCircle2, 
  XCircle, 
  Lightbulb, 
  Zap, 
  Play, 
  Filter, 
  Award,
  BookOpen
} from 'lucide-react';

export const PYQPage: React.FC = () => {
  const { user, toggleBookmark, showToast, setActivePage, setActiveTopicFilter } = useApp();
  
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedYear, setSelectedYear] = useState<number | 'all'>(2023);
  const [selectedSubject, setSelectedSubject] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showExplanations, setShowExplanations] = useState<Record<string, boolean>>({});

  const years = [2024, 2023, 2022, 2021];

  const loadPYQs = async () => {
    setLoading(true);
    try {
      const list = await api.getQuestions({
        pyqYear: selectedYear !== 'all' ? selectedYear : undefined,
        subjectId: selectedSubject !== 'all' ? selectedSubject : undefined,
        difficulty: selectedDifficulty !== 'all' ? selectedDifficulty : undefined
      });
      // Filter only those with pyqYear set
      const pyqList = list.filter(q => q.pyqYear);
      setQuestions(pyqList);
    } catch (err) {
      console.error('Failed to load PYQs:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPYQs();
  }, [selectedYear, selectedSubject, selectedDifficulty]);

  const handleSelectOption = (qid: string, optIdx: number) => {
    if (selectedAnswers[qid] !== undefined) return;
    setSelectedAnswers(prev => ({ ...prev, [qid]: optIdx }));
    setShowExplanations(prev => ({ ...prev, [qid]: true }));
  };

  return (
    <div className="space-y-6 sm:space-y-8 py-2">
      
      {/* Header */}
      <div>
        <div className="editorial-rule text-[#FF5500]">
          <span>SSC Official Archives</span>
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#111111] mt-1">
          Previous Year Questions (PYQ)
        </h1>
        <p className="text-xs sm:text-sm text-[#52525B] mt-1">
          Real questions asked in official SSC CGL Tier-1 and Tier-2 shifts with official keys and time-saving shortcut strategies.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="p-4 rounded-2xl bg-[#FAF8F4] border border-[#E6E2D8] shadow-xs flex flex-wrap items-center justify-between gap-3">
        
        {/* Year Pills */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-medium text-[#71717A]">Exam Year:</span>
          <button
            onClick={() => setSelectedYear('all')}
            className={`py-1.5 px-3.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
              selectedYear === 'all'
                ? 'bg-[#111111] text-white shadow-xs'
                : 'bg-white border border-[#E6E2D8] text-[#52525B] hover:text-[#111111]'
            }`}
          >
            All Years
          </button>
          {years.map(yr => (
            <button
              key={yr}
              onClick={() => setSelectedYear(yr)}
              className={`py-1.5 px-3.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                selectedYear === yr
                  ? 'bg-[#FF5500] text-white shadow-xs'
                  : 'bg-white border border-[#E6E2D8] text-[#52525B] hover:text-[#111111]'
              }`}
            >
              CGL {yr}
            </button>
          ))}
        </div>

        {/* Subject & Difficulty Selectors */}
        <div className="flex items-center gap-2">
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="py-1.5 px-3 rounded-xl bg-white border border-[#E6E2D8] text-xs font-semibold text-[#111111] focus:outline-none focus:border-[#FF5500]"
          >
            <option value="all">All Subjects</option>
            <option value="quantitative-aptitude">Quantitative Aptitude</option>
            <option value="reasoning">Reasoning</option>
            <option value="english">English Comprehension</option>
            <option value="general-awareness">General Awareness</option>
          </select>

          <select
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value)}
            className="py-1.5 px-3 rounded-xl bg-white border border-[#E6E2D8] text-xs font-semibold text-[#111111] focus:outline-none focus:border-[#FF5500]"
          >
            <option value="all">All Difficulties</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </div>

      </div>

      {/* PYQ Question List */}
      {loading ? (
        <div className="py-20 text-center text-xs text-[#71717A]">Loading authentic PYQs...</div>
      ) : questions.length === 0 ? (
        <div className="py-20 text-center text-xs text-[#52525B]">
          No previous year questions found for this filter.
        </div>
      ) : (
        <div className="space-y-6">
          {questions.map((q, idx) => {
            const userChoice = selectedAnswers[q.id];
            const isAnswered = userChoice !== undefined;
            const isSaved = user?.bookmarkedQuestionIds.includes(q.id);

            return (
              <div
                key={q.id}
                className="p-6 sm:p-8 rounded-3xl bg-[#FAF8F4] border border-[#E6E2D8] shadow-xs space-y-5"
              >
                {/* Meta Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs pb-3 border-b border-[#E6E2D8]">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[#FF5500]">
                      Q{idx + 1}
                    </span>
                    <span>·</span>
                    <span className="font-semibold text-[#111111]">
                      {q.topic}
                    </span>
                    <span>·</span>
                    <span className="font-mono text-[11px] font-semibold text-[#52525B]">
                      {q.pyqExam || `SSC CGL ${q.pyqYear}`}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => toggleBookmark('question', q.id)}
                      className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                        isSaved ? 'text-[#FF5500] border-[#FF5500]/40 bg-[#FF5500]/10' : 'text-[#71717A] border-transparent hover:text-[#111111]'
                      }`}
                    >
                      <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                    </button>
                  </div>
                </div>

                {/* Question */}
                <p className="text-sm font-bold text-[#111111] leading-relaxed">
                  {q.question}
                </p>

                {/* Options */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {q.options.map((opt, optIdx) => {
                    const isSelected = userChoice === optIdx;
                    const isCorrectAnswer = optIdx === q.correctAnswer;

                    let optClass = 'bg-white border-[#E6E2D8] hover:border-[#FF5500] text-[#111111]';
                    if (isAnswered) {
                      if (isCorrectAnswer) {
                        optClass = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-bold';
                      } else if (isSelected) {
                        optClass = 'bg-rose-50 border-rose-500 text-rose-900 font-bold';
                      } else {
                        optClass = 'bg-white opacity-50 border-[#E6E2D8]';
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        onClick={() => handleSelectOption(q.id, optIdx)}
                        disabled={isAnswered}
                        className={`p-3.5 rounded-2xl border text-left text-xs font-medium transition-all flex items-start gap-3 cursor-pointer ${optClass}`}
                      >
                        <span className="w-5 h-5 rounded bg-[#F5F3EE] border border-[#E6E2D8] flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5 text-[#111111]">
                          {String.fromCharCode(65 + optIdx)}
                        </span>
                        <span className="flex-1 leading-snug">{opt}</span>
                        {isAnswered && isCorrectAnswer && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        )}
                        {isAnswered && isSelected && !isCorrectAnswer && (
                          <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Solution Drawer */}
                {showExplanations[q.id] && (
                  <div className="p-4 rounded-2xl bg-white border border-[#E6E2D8] text-xs text-[#111111] space-y-2 animate-in fade-in">
                    <div className="font-bold text-[#FF5500] uppercase tracking-wider text-[10px]">
                      Official Examination Solution:
                    </div>
                    <p className="leading-relaxed text-[#374151]">{q.explanation}</p>
                    {q.shortcutTrick && (
                      <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 flex items-start gap-2">
                        <Zap className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-bold">Shortcut Trick: </span>
                          <span>{q.shortcutTrick}</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
