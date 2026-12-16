import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { api } from '../services/api';
import { SubjectMetadata, SubjectId } from '../types';
import { 
  Brain, 
  BookOpen, 
  Globe, 
  Play, 
  FileText, 
  Search, 
  ArrowRight,
  Sparkles
} from 'lucide-react';

export const SubjectsPage: React.FC = () => {
  const { 
    activeSubjectFilter, 
    setActiveSubjectFilter, 
    setActiveTopicFilter, 
    setActivePage 
  } = useApp();

  const [subjects, setSubjects] = useState<SubjectMetadata[]>([]);
  const [selectedSubjectId, setSelectedSubjectId] = useState<SubjectId>(
    (activeSubjectFilter as SubjectId) || 'quantitative-aptitude'
  );
  const [searchTopic, setSearchTopic] = useState('');
  const [loading, setLoading] = useState(true);

  // Default subject progress mapping
  const subjectProgressMap: Record<SubjectId, number> = {
    'quantitative-aptitude': 74,
    'reasoning': 82,
    'english': 68,
    'general-awareness': 52
  };

  useEffect(() => {
    const loadSubjects = async () => {
      try {
        const subs = await api.getSubjects();
        setSubjects(subs);
      } catch (err) {
        console.error('Failed to load subjects:', err);
      } finally {
        setLoading(false);
      }
    };
    loadSubjects();
  }, []);

  useEffect(() => {
    if (activeSubjectFilter) {
      setSelectedSubjectId(activeSubjectFilter as SubjectId);
    }
  }, [activeSubjectFilter]);

  const activeSubject = subjects.find(s => s.id === selectedSubjectId) || subjects[0];

  const filteredTopics = activeSubject?.topics.filter(t => 
    t.name.toLowerCase().includes(searchTopic.toLowerCase())
  ) || [];

  const handlePracticeTopic = (topicName: string) => {
    setActiveSubjectFilter(selectedSubjectId);
    setActiveTopicFilter(topicName);
    setActivePage('practice');
  };

  const handleStudyMaterialTopic = (topicName: string) => {
    setActiveSubjectFilter(selectedSubjectId);
    setActiveTopicFilter(topicName);
    setActivePage('study-materials');
  };

  const getSubjectIcon = (id: SubjectId) => {
    switch (id) {
      case 'quantitative-aptitude':
        return (
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect width="16" height="20" x="4" y="2" rx="2" />
            <line x1="8" x2="16" y1="6" y2="6" />
            <line x1="16" x2="16" y1="14" />
            <path d="M16 10h.01" />
            <path d="M12 10h.01" />
            <path d="M8 10h.01" />
            <path d="M12 14h.01" />
            <path d="M8 14h.01" />
            <path d="M12 18h.01" />
            <path d="M8 18h.01" />
          </svg>
        );
      case 'reasoning':
        return <Brain className="w-5 h-5" />;
      case 'english':
        return <BookOpen className="w-5 h-5" />;
      case 'general-awareness':
        return <Globe className="w-5 h-5" />;
    }
  };

  if (loading) {
    return (
      <div className="py-20 text-center text-[#64748B] text-xs">
        Loading syllabus & subjects...
      </div>
    );
  }

  return (
    <div className="space-y-6 py-2">
      
      {/* Page Header */}
      <div>
        <div className="flex items-center gap-2.5">
          <span className="editorial-rule" />
          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5C5B57]">
            SSC CGL Examination Structure
          </span>
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111111] mt-1.5">
          Subjects &amp; <span className="text-[#FF5500]">Syllabus</span> Architecture
        </h1>
        <p className="text-xs text-[#5C5B57] mt-1">
          Comprehensive curriculum coverage for Tier-1 and Tier-2. Review chapter weightage, formulas, and topic-wise practice questions.
        </p>
      </div>

      {/* Four Required Subject Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {subjects.map(s => {
          const isSelected = s.id === selectedSubjectId;
          const progress = subjectProgressMap[s.id] || 65;
          const totalQuestions = s.topics.reduce((acc, t) => acc + t.questionCount, 0);

          return (
            <div
              key={s.id}
              className={`bg-white border rounded-2xl p-5 flex flex-col justify-between transition-colors ${
                isSelected
                  ? 'border-[#FF5500] ring-1 ring-[#FF5500]'
                  : 'border-[#111111]/10 hover:border-[#FF5500]/50'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    isSelected ? 'bg-[#FF5500] text-white' : 'bg-[#FFF1EB] text-[#FF5500]'
                  }`}>
                    {getSubjectIcon(s.id)}
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold text-[#111111] tabular-nums">
                      {progress}%
                    </span>
                    <div className="text-[10px] text-[#5C5B57]">completed</div>
                  </div>
                </div>

                <h3 className="font-display font-bold text-sm text-[#111111]">
                  {s.name}
                </h3>

                <p className="text-[11px] text-[#5C5B57] mt-1.5 leading-relaxed line-clamp-2">
                  {s.description}
                </p>

                <div className="flex items-center gap-2 text-[11px] text-[#5C5B57] mt-3">
                  <span>{s.topics.length} Topics</span>
                  <span aria-hidden="true">·</span>
                  <span>{totalQuestions} Questions</span>
                </div>

                <div className="w-full h-1.5 bg-[#F5F3EE] rounded-full overflow-hidden mt-2">
                  <div
                    className="h-full bg-[#FF5500] rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[#111111]/8">
                <button
                  onClick={() => setSelectedSubjectId(s.id)}
                  className={`w-full py-2 px-3 rounded-full text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
                    isSelected
                      ? 'bg-[#FF5500] text-white'
                      : 'bg-[#FAF8F4] hover:bg-[#111111] hover:text-white text-[#111111] border border-[#111111]/12'
                  }`}
                >
                  <span>Continue</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Subject In-Depth Topic Explorer */}
      {activeSubject && (
        <div className="bg-white border border-[#111111]/10 rounded-3xl p-6 space-y-5">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#111111]/10">
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="font-display text-lg font-bold text-[#111111]">
                  {activeSubject.name} Topic Directory
                </h2>
                <span className="text-[11px] text-[#5C5B57]">
                  · Tier 1 Weightage: {activeSubject.weightageTier1}
                </span>
              </div>
              <p className="text-xs text-[#5C5B57] mt-0.5">
                Explore individual syllabus modules, key formulas, and launch topic-focused practice drills.
              </p>
            </div>

            <div className="flex items-center gap-2.5 flex-wrap">
              <button
                onClick={() => {
                  setActiveSubjectFilter(selectedSubjectId);
                  setActivePage('practice');
                }}
                className="px-4 py-2 rounded-full bg-[#FF5500] hover:bg-[#E64D00] text-white text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <Play className="w-3.5 h-3.5 fill-white" />
                <span>Practice All {activeSubject.name}</span>
              </button>

              <button
                onClick={() => {
                  setActiveSubjectFilter(selectedSubjectId);
                  setActivePage('study-materials');
                }}
                className="px-4 py-2 rounded-full border border-[#111111]/20 hover:bg-[#111111] hover:text-white text-[#111111] text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Formulas &amp; Notes</span>
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-xs font-semibold text-[#5C5B57]">
              Showing {filteredTopics.length} of {activeSubject.topics.length} topics
            </div>

            <div className="relative max-w-xs w-full">
              <Search className="w-3.5 h-3.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5C5B57]" />
              <input
                type="text"
                placeholder={`Search ${activeSubject.name} topics...`}
                value={searchTopic}
                onChange={(e) => setSearchTopic(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs bg-[#FAF8F4] border border-[#111111]/12 rounded-full text-[#111111] placeholder-[#8A8882] focus:outline-none focus:border-[#FF5500] focus:bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {filteredTopics.map((topic, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl border border-[#111111]/10 bg-[#FAF8F4] hover:border-[#FF5500]/50 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <span className="text-xs font-bold text-[#111111]">
                      {topic.name}
                    </span>
                    <span className={`text-[10px] font-semibold tabular-nums ${
                      topic.importance === 'High' ? 'text-[#FF5500]' : 'text-[#5C5B57]'
                    }`}>
                      {topic.importance} Importance
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-[11px] text-[#5C5B57]">
                    <span>{topic.questionCount} Questions</span>
                    <span aria-hidden="true">·</span>
                    <span>{topic.difficulty} Difficulty</span>
                  </div>
                </div>

                <div className="mt-3 pt-2.5 border-t border-[#111111]/8 flex items-center justify-between gap-2">
                  <button
                    onClick={() => handlePracticeTopic(topic.name)}
                    className="flex-1 py-1.5 px-3 rounded-full bg-[#111111] hover:bg-[#FF5500] text-white text-[11px] font-semibold transition-colors flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Play className="w-3 h-3 fill-white" />
                    <span>Practice Drill</span>
                  </button>

                  <button
                    onClick={() => handleStudyMaterialTopic(topic.name)}
                    className="py-1.5 px-3 rounded-full border border-[#111111]/15 bg-white hover:bg-[#F5F3EE] text-[#111111] text-[11px] font-medium transition-colors flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <FileText className="w-3 h-3 text-[#5C5B57]" />
                    <span>Notes</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

    </div>
  );
};
