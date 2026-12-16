import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { api } from '../services/api';
import { Question, SubjectId, DifficultyLevel } from '../types';
import { 
  Bookmark, 
  Flag, 
  ArrowLeft, 
  ArrowRight, 
  RotateCcw, 
  HelpCircle, 
  Clock, 
  Filter, 
  Sparkles,
  Bot
} from 'lucide-react';

export const PracticePage: React.FC = () => {
  const { 
    user, 
    activeSubjectFilter, 
    setActiveSubjectFilter, 
    activeTopicFilter, 
    setActiveTopicFilter,
    toggleBookmark, 
    showToast,
    setActivePage 
  } = useApp();

  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number | null>>({});
  const [showExplanation, setShowExplanation] = useState<Record<number, boolean>>({});
  const [filterSubject, setFilterSubject] = useState<string>(activeSubjectFilter || 'all');
  const [filterDifficulty, setFilterDifficulty] = useState<string>('all');
  const [timedMode, setTimedMode] = useState(false);
  const [secondsElapsed, setSecondsElapsed] = useState(0);
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [reportReason, setReportReason] = useState('');

  // Load questions based on filters
  const loadQuestions = async () => {
    setLoading(true);
    try {
      const list = await api.getQuestions({
        subjectId: filterSubject !== 'all' ? filterSubject : undefined,
        topic: activeTopicFilter || undefined,
        difficulty: filterDifficulty !== 'all' ? filterDifficulty : undefined
      });
      setQuestions(list);
      setCurrentIndex(0);
      setSelectedAnswers({});
      setShowExplanation({});
      setSecondsElapsed(0);
    } catch (err) {
      console.error('Failed to load questions:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadQuestions();
  }, [filterSubject, filterDifficulty, activeTopicFilter]);

  // Timed practice counter
  useEffect(() => {
    let interval: any = null;
    if (timedMode) {
      interval = setInterval(() => {
        setSecondsElapsed(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timedMode]);

  const currentQ = questions[currentIndex];

  const handleSelectOption = (optionIndex: number) => {
    if (selectedAnswers[currentIndex] !== undefined && selectedAnswers[currentIndex] !== null) {
      return; // Already answered
    }
    setSelectedAnswers(prev => ({ ...prev, [currentIndex]: optionIndex }));
    setShowExplanation(prev => ({ ...prev, [currentIndex]: true }));

    const isCorrect = optionIndex === currentQ.correctAnswer;
    if (isCorrect) {
      showToast({
        type: 'success',
        title: 'Correct Answer (+2.0)',
        message: 'Great deduction. Check the short trick below.'
      });
    } else {
      showToast({
        type: 'error',
        title: 'Incorrect (-0.50)',
        message: `The correct option was: "${currentQ.options[currentQ.correctAnswer]}".`
      });
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const handleResetSession = () => {
    setSelectedAnswers({});
    setShowExplanation({});
    setCurrentIndex(0);
    setSecondsElapsed(0);
    showToast({ type: 'info', message: 'Practice session reset.' });
  };

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast({
      type: 'info',
      title: 'Report Received',
      message: 'Thank you! Our academic review team will verify this question.'
    });
    setReportModalOpen(false);
    setReportReason('');
  };

  // Performance calculations for session
  const answeredCount = Object.keys(selectedAnswers).length;
  let correctCount = 0;
  Object.entries(selectedAnswers).forEach(([idxStr, chosen]) => {
    const q = questions[parseInt(idxStr, 10)];
    if (q && chosen === q.correctAnswer) {
      correctCount++;
    }
  });
  const accuracy = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;
  const netScore = Math.max(0, Math.round((correctCount * 2.0 - (answeredCount - correctCount) * 0.5) * 10) / 10);

  const formatTimer = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const isBookmarked = user?.bookmarkedQuestionIds.includes(currentQ?.id);

  const handleAskDoubtOnCurrentQ = () => {
    if (!currentQ) {
      setActivePage('ai-tutor');
      return;
    }
    const subjectName = (
      currentQ.subjectId === 'quantitative-aptitude' ? 'Quantitative Aptitude' :
      currentQ.subjectId === 'reasoning' ? 'Reasoning' :
      currentQ.subjectId === 'english' ? 'English' : 'General Awareness'
    );
    const chosen = selectedAnswers[currentIndex];
    const isAnswered = chosen !== undefined && chosen !== null;
    let studentAttemptNote = '';
    if (isAnswered && chosen !== currentQ.correctAnswer) {
      studentAttemptNote = `\n\nStudent's Mistake Note: I chose Option ${['A','B','C','D'][chosen]} ("${currentQ.options[chosen]}"), which is incorrect. Please explain why my deduction was flawed and how to eliminate this trap.`;
    }

    const doubtPayload = {
      question: `Please solve and explain this SSC CGL ${subjectName} question step by step:\n\n"${currentQ.question}"\n\nOptions:\n${currentQ.options.map((opt, i) => `${['A','B','C','D'][i]}. ${opt}`).join('\n')}\n\nCorrect Answer: Option ${['A','B','C','D'][currentQ.correctAnswer]} (${currentQ.options[currentQ.correctAnswer]}).${studentAttemptNote}\nWhat is the fastest shortcut method to solve this in under 45 seconds?`,
      subject: subjectName,
      topic: currentQ.topic
    };
    try {
      sessionStorage.setItem('pending_doubt_question', JSON.stringify(doubtPayload));
    } catch {
      // ignore session error
    }
    setActivePage('ai-tutor');
  };

  return (
    <div className="space-y-6 py-2 select-none">
      
      {/* 1. Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="editorial-rule" />
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5C5B57]">
              Interactive Practice Engine · Verified Solutions
            </span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111111] mt-1.5">
            Topic-Wise <span className="text-[#FF5500]">Practice Drill</span>
          </h1>
          <p className="text-xs text-[#5C5B57] mt-1">
            Solve questions with instant explanations, mathematical shortcut tricks, and timed practice sessions.
          </p>
        </div>

        <button
          onClick={handleAskDoubtOnCurrentQ}
          className="px-4 py-2 rounded-full bg-[#FFF1EB] text-[#FF5500] border border-[#FF5500]/25 hover:bg-[#FF5500] hover:text-white text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
          title="Open AI Doubt Solver with current question"
        >
          <Bot className="w-3.5 h-3.5" />
          <span>Ask AI Doubt Solver</span>
        </button>
      </div>

      {/* 2. Controls & Session Strip */}
      <div className="bg-white border border-[#111111]/10 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
        
        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={filterSubject}
            onChange={(e) => {
              setFilterSubject(e.target.value);
              setActiveSubjectFilter(e.target.value === 'all' ? undefined : e.target.value);
            }}
            className="py-1.5 px-3 rounded-full bg-[#FAF8F4] border border-[#111111]/15 text-xs font-semibold text-[#111111] focus:outline-none focus:border-[#FF5500]"
          >
            <option value="all">All Subjects</option>
            <option value="quantitative-aptitude">Quantitative Aptitude</option>
            <option value="reasoning">General Intelligence &amp; Reasoning</option>
            <option value="english">English Language</option>
            <option value="general-awareness">General Awareness</option>
          </select>

          <select
            value={filterDifficulty}
            onChange={(e) => setFilterDifficulty(e.target.value)}
            className="py-1.5 px-3 rounded-full bg-[#FAF8F4] border border-[#111111]/15 text-xs font-semibold text-[#111111] focus:outline-none focus:border-[#FF5500]"
          >
            <option value="all">All Difficulties</option>
            <option value="Easy">Foundational (Easy)</option>
            <option value="Medium">Moderate (Medium)</option>
            <option value="Hard">Advanced (Hard)</option>
          </select>

          {activeTopicFilter && (
            <div className="flex items-center gap-1.5 text-xs text-[#FF5500] font-semibold">
              <span>Topic: {activeTopicFilter}</span>
              <button
                onClick={() => setActiveTopicFilter(undefined)}
                className="hover:text-rose-600 font-bold ml-1 cursor-pointer"
              >
                ×
              </button>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setTimedMode(!timedMode)}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer border ${
              timedMode
                ? 'bg-[#FFF1EB] border-[#FF5500] text-[#FF5500]'
                : 'bg-[#FAF8F4] border-[#111111]/15 text-[#5C5B57] hover:text-[#111111]'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span className="tabular-nums">{timedMode ? `Timed: ${formatTimer(secondsElapsed)}` : 'Enable Timer'}</span>
          </button>

          <button
            onClick={handleResetSession}
            className="p-2 rounded-full border border-[#111111]/15 bg-[#FAF8F4] text-[#5C5B57] hover:text-[#111111] transition-colors cursor-pointer"
            title="Reset Session"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* 3. Session Score Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3.5 rounded-2xl bg-white border border-[#111111]/10 text-center">
          <div className="text-[11px] font-semibold text-[#5C5B57]">Attempted</div>
          <div className="font-display text-xl font-bold text-[#111111] mt-0.5 tabular-nums">
            {answeredCount} / {questions.length}
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-white border border-[#111111]/10 text-center">
          <div className="text-[11px] font-semibold text-[#5C5B57]">Correct</div>
          <div className="font-display text-xl font-bold text-emerald-600 mt-0.5 tabular-nums">
            {correctCount}
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-white border border-[#111111]/10 text-center">
          <div className="text-[11px] font-semibold text-[#5C5B57]">Accuracy</div>
          <div className="font-display text-xl font-bold text-[#FF5500] mt-0.5 tabular-nums">
            {accuracy}%
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-white border border-[#111111]/10 text-center">
          <div className="text-[11px] font-semibold text-[#5C5B57]">Net Score</div>
          <div className="font-display text-xl font-bold text-[#111111] mt-0.5 tabular-nums">
            {netScore} <span className="text-xs text-[#5C5B57] font-normal">marks</span>
          </div>
        </div>
      </div>

      {/* 4. Question Card */}
      {loading ? (
        <div className="py-24 text-center text-xs text-[#5C5B57]">
          Loading practice questions...
        </div>
      ) : questions.length === 0 ? (
        <div className="py-20 text-center p-8 rounded-2xl bg-white border border-[#111111]/10 space-y-3">
          <HelpCircle className="w-8 h-8 mx-auto text-[#5C5B57]" />
          <h3 className="font-bold text-[#111111]">No questions found for this filter</h3>
          <p className="text-xs text-[#5C5B57] max-w-sm mx-auto">
            Try choosing a different topic or select &quot;All Subjects&quot;.
          </p>
        </div>
      ) : currentQ ? (
        <div className="space-y-4">
          
          <div className="p-6 rounded-3xl bg-white border border-[#111111]/10 space-y-5">
            
            <div className="flex items-center justify-between pb-3 border-b border-[#111111]/10 text-xs text-[#5C5B57]">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-bold text-[#111111] tabular-nums">
                  Question {currentIndex + 1} of {questions.length}
                </span>
                <span aria-hidden="true">·</span>
                <span>{currentQ.topic}</span>
                <span aria-hidden="true">·</span>
                <span className={
                  currentQ.difficulty === 'Easy' ? 'text-emerald-600 font-semibold' :
                  currentQ.difficulty === 'Medium' ? 'text-[#FF5500] font-semibold' :
                  'text-rose-600 font-semibold'
                }>
                  {currentQ.difficulty}
                </span>
                {currentQ.pyqExam && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{currentQ.pyqExam}</span>
                  </>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => toggleBookmark('question', currentQ.id)}
                  className={`p-1.5 rounded-full border text-xs flex items-center gap-1 transition-colors cursor-pointer ${
                    isBookmarked
                      ? 'bg-amber-50 border-amber-500 text-amber-600'
                      : 'border-[#111111]/15 text-[#5C5B57] hover:text-[#111111]'
                  }`}
                  title="Bookmark question"
                >
                  <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-amber-500' : ''}`} />
                  <span className="text-[11px] font-medium hidden sm:inline pr-1">Save</span>
                </button>

                <button
                  onClick={() => setReportModalOpen(true)}
                  className="p-1.5 rounded-full border border-[#111111]/15 text-[#5C5B57] hover:text-rose-600 text-xs flex items-center gap-1 transition-colors cursor-pointer"
                  title="Report question"
                >
                  <Flag className="w-3.5 h-3.5" />
                  <span className="text-[11px] font-medium hidden sm:inline pr-1">Report</span>
                </button>
              </div>
            </div>

            <div className="text-base font-semibold text-[#111111] leading-relaxed">
              {currentQ.question}
            </div>

            <div className="space-y-2.5 pt-1">
              {currentQ.options.map((optText, oIdx) => {
                const isSelected = selectedAnswers[currentIndex] === oIdx;
                const isAnswered = selectedAnswers[currentIndex] !== undefined && selectedAnswers[currentIndex] !== null;
                const isCorrect = oIdx === currentQ.correctAnswer;

                let optStyle = 'bg-[#FAF8F4] border-[#111111]/12 hover:border-[#FF5500] text-[#111111]';
                if (isAnswered) {
                  if (isCorrect) {
                    optStyle = 'bg-emerald-50 border-emerald-600 text-emerald-700 font-semibold';
                  } else if (isSelected) {
                    optStyle = 'bg-rose-50 border-rose-600 text-rose-700 font-semibold';
                  }
                } else if (isSelected) {
                  optStyle = 'bg-[#FFF1EB] border-[#FF5500] text-[#FF5500]';
                }

                return (
                  <button
                    key={oIdx}
                    onClick={() => handleSelectOption(oIdx)}
                    disabled={isAnswered}
                    className={`w-full p-3.5 rounded-2xl border text-left text-xs transition-colors flex items-start gap-3 cursor-pointer ${optStyle}`}
                  >
                    <span className="font-bold shrink-0 mt-0.5">
                      {['A', 'B', 'C', 'D'][oIdx]}.
                    </span>
                    <span className="leading-relaxed flex-1">
                      {optText}
                    </span>
                    {isAnswered && isCorrect && (
                      <span className="text-[11px] font-bold text-emerald-600">✓ Correct</span>
                    )}
                    {isAnswered && isSelected && !isCorrect && (
                      <span className="text-[11px] font-bold text-rose-600">✗ Selected</span>
                    )}
                  </button>
                );
              })}
            </div>

            {showExplanation[currentIndex] && (
              <div className="mt-4 p-4 rounded-2xl bg-[#FAF8F4] border border-[#111111]/10 space-y-2 text-xs">
                <div className="font-bold text-[#111111]">
                  Step-by-Step Solution:
                </div>
                <p className="text-[#111111] leading-relaxed whitespace-pre-line">
                  {currentQ.explanation}
                </p>

                {currentQ.shortcutTrick && (
                  <div className="mt-2 pt-2 border-t border-[#111111]/10 text-[11px] text-[#FF5500] font-medium">
                    <span className="font-bold">Shortcut Trick:</span> {currentQ.shortcutTrick}
                  </div>
                )}

                <div className="mt-3 pt-3 border-t border-[#111111]/10 flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-[11px] text-[#5C5B57]">Still have questions on this concept?</span>
                  <button
                    onClick={handleAskDoubtOnCurrentQ}
                    className="px-3.5 py-1.5 rounded-full bg-[#111111] hover:bg-[#FF5500] text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <Bot className="w-3.5 h-3.5" />
                    <span>Ask Doubt Support</span>
                  </button>
                </div>
              </div>
            )}

          </div>

          <div className="flex items-center justify-between p-3 bg-white border border-[#111111]/10 rounded-full">
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className="px-4 py-1.5 rounded-full border border-[#111111]/15 hover:bg-[#FAF8F4] text-[#111111] text-xs font-semibold transition-colors flex items-center gap-1 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Previous</span>
            </button>

            <span className="text-xs text-[#5C5B57] tabular-nums font-mono">
              {currentIndex + 1} / {questions.length}
            </span>

            <button
              onClick={handleNext}
              disabled={currentIndex === questions.length - 1}
              className="px-4 py-1.5 rounded-full bg-[#FF5500] hover:bg-[#E64D00] text-white text-xs font-semibold transition-colors flex items-center gap-1 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <span>Next Question</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      ) : null}

      {/* Report Modal */}
      {reportModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl border border-[#111111]/12 p-6 max-w-md w-full shadow-2xl space-y-4">
            <h3 className="font-display font-bold text-sm text-[#111111]">Report Question Discrepancy</h3>
            <p className="text-xs text-[#5C5B57]">
              Please describe the issue with this question (incorrect answer, typographical error, ambiguous phrasing).
            </p>
            <form onSubmit={handleReportSubmit} className="space-y-3">
              <textarea
                value={reportReason}
                onChange={(e) => setReportReason(e.target.value)}
                placeholder="Describe the discrepancy..."
                rows={3}
                required
                className="w-full p-3 text-xs rounded-2xl border border-[#111111]/15 bg-[#FAF8F4] text-[#111111] focus:outline-none focus:border-[#FF5500]"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setReportModalOpen(false)}
                  className="px-4 py-1.5 rounded-full border border-[#111111]/15 text-xs font-semibold text-[#111111] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-full bg-[#FF5500] hover:bg-[#E64D00] text-white text-xs font-semibold cursor-pointer"
                >
                  Submit Report
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
