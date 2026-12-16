import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { api } from '../services/api';
import { currentUser } from '../data/currentUser';
import { DailyStudyPlan, StudyTask, SubjectId } from '../types';
import { 
  CalendarDays, 
  Clock, 
  CheckCircle2, 
  Flame, 
  Target, 
  Sparkles, 
  Check, 
  Play, 
  AlertCircle, 
  BookOpen, 
  Plus 
} from 'lucide-react';

export const DailyStudyPlanPage: React.FC = () => {
  const { user, showToast, setActivePage } = useApp();
  const [studyPlan, setStudyPlan] = useState<DailyStudyPlan | null>(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);

  // Form State for Customizing Plan
  const [targetDate, setTargetDate] = useState('2026-12-15');
  const [dailyHours, setDailyHours] = useState(4.5);
  const [level, setLevel] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Intermediate');
  const [weakSubjects, setWeakSubjects] = useState<SubjectId[]>(['quantitative-aptitude']);

  const loadPlan = async () => {
    setLoading(true);
    try {
      const plan = await api.getStudyPlan();
      setStudyPlan(plan);
      setTargetDate(plan.examTargetDate);
      setDailyHours(plan.dailyHours);
      setLevel(plan.level);
      setWeakSubjects(plan.weakSubjects);
    } catch (err) {
      console.error('Failed to load study plan:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPlan();
  }, []);

  const handleToggleTask = async (taskId: string) => {
    try {
      const updated = await api.toggleStudyTask(taskId);
      setStudyPlan(updated);
      showToast({
        type: 'success',
        title: 'Task Status Updated',
        message: 'Your daily study streak and task records are in sync.'
      });
    } catch (err) {
      showToast({ type: 'error', message: 'Failed to update task' });
    }
  };

  const handleSavePlan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!studyPlan) return;

    // Generate dynamic schedule based on inputs
    const newTasks: StudyTask[] = [
      {
        id: `task-${Date.now()}-1`,
        timeSlot: '07:30 AM - 09:00 AM',
        subjectId: weakSubjects.includes('quantitative-aptitude') ? 'quantitative-aptitude' : 'reasoning',
        subjectName: weakSubjects.includes('quantitative-aptitude') ? 'Quantitative Aptitude' : 'Reasoning',
        topic: 'Speed Drill & Targeted Weak Topic (90 min)',
        taskType: 'Practice Drill',
        durationMinutes: 90,
        completed: false
      },
      {
        id: `task-${Date.now()}-2`,
        timeSlot: '09:30 AM - 10:30 AM',
        subjectId: 'english',
        subjectName: 'English Language',
        topic: '50 Vocab Words & Grammar Error Rules',
        taskType: 'Vocab / GK',
        durationMinutes: 60,
        completed: false
      },
      {
        id: `task-${Date.now()}-3`,
        timeSlot: '02:00 PM - 03:00 PM',
        subjectId: 'general-awareness',
        subjectName: 'General Awareness',
        topic: 'Indian Polity Articles & Static GK Capsule',
        taskType: 'Theory / Notes',
        durationMinutes: 60,
        completed: false
      },
      {
        id: `task-${Date.now()}-4`,
        timeSlot: '05:00 PM - 06:00 PM',
        subjectId: 'reasoning',
        subjectName: 'General Intelligence',
        topic: 'Syllogism & Number Series Practice',
        taskType: 'Practice Drill',
        durationMinutes: 60,
        completed: false
      },
      {
        id: `task-${Date.now()}-5`,
        timeSlot: '08:00 PM - 09:00 PM',
        subjectId: 'quantitative-aptitude',
        subjectName: 'All Sections',
        topic: 'Full Speed Sectional Mock Test & Error Diary Review',
        taskType: 'Mock Test',
        durationMinutes: 60,
        completed: false
      }
    ];

    try {
      const updated = await api.updateStudyPlan({
        examTargetDate: targetDate,
        dailyHours,
        level,
        weakSubjects,
        schedule: newTasks
      });
      setStudyPlan(updated);
      setIsEditing(false);
      showToast({
        type: 'success',
        title: 'Daily Study Plan Regenerated!',
        message: 'Your study timetable has been optimized for your target date and hours.'
      });
    } catch (err) {
      showToast({ type: 'error', message: 'Failed to update plan' });
    }
  };

  const completedCount = studyPlan?.schedule.filter(t => t.completed).length || 0;
  const totalCount = studyPlan?.schedule.length || 0;
  const percentComplete = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="space-y-6 sm:space-y-8 py-2 max-w-5xl mx-auto">
      
      {/* Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#0D0D0D] text-white border border-white/10 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4 relative overflow-hidden">
        <div className="absolute -right-24 -top-24 w-72 h-72 rounded-full bg-[#FF5500]/15 blur-3xl pointer-events-none" />
        <div className="relative z-10">
          <div className="flex items-center gap-2 text-[#FF7733] text-xs font-bold uppercase tracking-wider">
            <CalendarDays className="w-4 h-4 text-[#FF5500]" />
            <span>Target SSC CGL Timetable · {user?.name || currentUser.name}</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold mt-1">
            Personalized Daily Study Planner
          </h1>
          <p className="text-xs sm:text-sm text-[#A1A1AA] mt-1 max-w-xl">
            Aspirant: <span className="font-bold text-white">{user?.name || currentUser.name}</span> · Target Exam Date: <span className="font-bold text-amber-300">{studyPlan?.examTargetDate || 'Dec 2026'}</span> · Allocated: <span className="font-bold text-[#FF7733]">{studyPlan?.dailyHours || 4.5} hrs/day</span>
          </p>
        </div>

        <button
          onClick={() => setIsEditing(!isEditing)}
          className="relative z-10 py-2.5 px-5 rounded-full bg-[#FF5500] hover:bg-[#E64D00] text-white text-xs font-bold transition-colors shrink-0 cursor-pointer shadow-sm"
        >
          {isEditing ? 'Close Customizer' : 'Customize Target & Hours'}
        </button>
      </div>

      {/* Customizer Drawer */}
      {isEditing && (
        <form onSubmit={handleSavePlan} className="p-6 rounded-3xl bg-[#FAF8F4] border border-[#E6E2D8] shadow-sm space-y-4 animate-in fade-in">
          <h3 className="font-bold text-xs uppercase tracking-wider text-[#111111]">
            Configure Your Preparation Roadmap
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#52525B] mb-1">
                Target Exam Date
              </label>
              <input
                type="date"
                value={targetDate}
                onChange={(e) => setTargetDate(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-white border border-[#E6E2D8] text-xs text-[#111111] focus:outline-none focus:border-[#FF5500]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#52525B] mb-1">
                Available Daily Hours
              </label>
              <select
                value={dailyHours}
                onChange={(e) => setDailyHours(parseFloat(e.target.value))}
                className="w-full p-2.5 rounded-xl bg-white border border-[#E6E2D8] text-xs text-[#111111] focus:outline-none focus:border-[#FF5500]"
              >
                <option value={2}>2 Hours (Working Professional)</option>
                <option value={4}>4 Hours (Dedicated Routine)</option>
                <option value={6}>6 Hours (Full-Time Aspirant)</option>
                <option value={8}>8 Hours (Intensive Sprint)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#52525B] mb-1">
                Current Preparation Stage
              </label>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value as any)}
                className="w-full p-2.5 rounded-xl bg-white border border-[#E6E2D8] text-xs text-[#111111] focus:outline-none focus:border-[#FF5500]"
              >
                <option value="Beginner">Beginner (Foundations First)</option>
                <option value="Intermediate">Intermediate (Speed & Practice)</option>
                <option value="Advanced">Advanced (Full Mock Focus)</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="py-2 px-4 rounded-full text-xs font-semibold text-[#52525B] hover:bg-[#F5F3EE] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="py-2.5 px-5 rounded-full bg-[#FF5500] hover:bg-[#E64D00] text-white text-xs font-bold shadow-sm cursor-pointer"
            >
              Regenerate Daily Schedule
            </button>
          </div>
        </form>
      )}

      {/* Today's Schedule Execution Board */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#FAF8F4] border border-[#E6E2D8] shadow-xs space-y-6">
        
        {/* Progress Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E6E2D8]">
          <div>
            <h2 className="font-display text-base font-bold text-[#111111]">
              Today's Step-by-Step Study Tasks
            </h2>
            <p className="text-xs text-[#52525B] mt-0.5">
              Check off completed blocks to keep your streak intact.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right">
              <span className="text-xs font-bold text-[#FF5500]">
                {percentComplete}% Completed
              </span>
              <div className="text-[10px] text-[#71717A]">
                {completedCount} of {totalCount} sessions done
              </div>
            </div>

            <div className="w-20 h-2.5 rounded-full bg-[#E6E2D8] overflow-hidden">
              <div
                className="h-full bg-[#FF5500] rounded-full transition-all duration-500"
                style={{ width: `${percentComplete}%` }}
              />
            </div>
          </div>
        </div>

        {/* Tasks List */}
        <div className="space-y-3">
          {studyPlan?.schedule.map((task) => (
            <div
              key={task.id}
              onClick={() => handleToggleTask(task.id)}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                task.completed
                  ? 'bg-[#F5F3EE] border-[#E6E2D8] opacity-70'
                  : 'bg-white border-[#E6E2D8] hover:border-[#FF5500] shadow-2xs'
              }`}
            >
              <div className="flex items-start gap-3.5 min-w-0">
                <div
                  className={`mt-0.5 w-6 h-6 rounded-lg flex items-center justify-center border transition-colors shrink-0 ${
                    task.completed
                      ? 'bg-[#FF5500] border-[#FF5500] text-white'
                      : 'border-[#D4CFC4] hover:border-[#FF5500]'
                  }`}
                >
                  {task.completed && <Check className="w-4 h-4" />}
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-[#71717A] font-mono font-medium">{task.timeSlot}</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FF5500]/10 text-[#FF5500]">
                      {task.taskType}
                    </span>
                  </div>

                  <h3 className={`text-sm font-bold mt-1 truncate ${task.completed ? 'line-through text-[#71717A]' : 'text-[#111111]'}`}>
                    {task.topic}
                  </h3>

                  <div className="flex items-center gap-2 text-xs text-[#52525B] mt-1">
                    <span>{task.subjectName}</span>
                    <span>·</span>
                    <span>{task.durationMinutes} mins</span>
                  </div>
                </div>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setActivePage('practice');
                }}
                className="py-1.5 px-3.5 rounded-full bg-[#111111] hover:bg-[#FF5500] text-[11px] font-bold text-white transition-colors shrink-0 hidden sm:flex items-center gap-1 cursor-pointer"
              >
                <Play className="w-3 h-3 fill-current" />
                <span>Launch</span>
              </button>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
};
