import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  LayoutDashboard, 
  CalendarDays, 
  Award, 
  CheckSquare, 
  History, 
  BookOpen, 
  BarChart3, 
  MessageSquare, 
  Settings as SettingsIcon,
  ChevronLeft,
  ChevronRight,
  Flame,
  Sparkles,
  Trophy,
  X,
  Layers,
  ChevronDown,
  Home
} from 'lucide-react';

interface SidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ mobileOpen, onCloseMobile }) => {
  const { 
    activePage, 
    setActivePage, 
    user, 
    isSidebarCollapsed,
    toggleSidebarCollapse
  } = useApp();

  const [extraToolsOpen, setExtraToolsOpen] = React.useState(false);

  const mainNavItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { id: 'daily-planner', label: 'Study Plan', icon: CalendarDays, path: '/study-planner' },
    { 
      id: 'mock-tests', 
      label: 'Mock Tests', 
      icon: Award, 
      path: '/mock-tests',
      matchKeys: ['mock-tests', 'quiz', 'quiz-result']
    },
    { id: 'practice', label: 'Practice Questions', icon: CheckSquare, path: '/practice' },
    { id: 'pyq', label: 'Previous Year Papers', icon: History, path: '/pyq' },
    { id: 'study-materials', label: 'Notes & PDFs', icon: BookOpen, path: '/study-materials' },
    { 
      id: 'analytics', 
      label: 'Performance Analysis', 
      icon: BarChart3, 
      path: '/performance',
      matchKeys: ['analytics', 'performance'] 
    },
    { id: 'ai-tutor', label: 'Doubt Support', icon: MessageSquare, path: '/ai-tutor' },
    { id: 'settings', label: 'Settings', icon: SettingsIcon, path: '/settings' }
  ];

  const extraPrepItems = [
    { id: 'current-affairs', label: 'Current Affairs', icon: Layers },
    { id: 'ai-generator', label: 'AI Question Generator', icon: Sparkles },
    { id: 'leaderboard', label: 'Rank Leaderboard', icon: Trophy }
  ];

  const handleNav = (pageId: string) => {
    setActivePage(pageId);
    onCloseMobile();
  };

  const isItemActive = (item: typeof mainNavItems[0]) => {
    if (item.matchKeys) {
      return item.matchKeys.includes(activePage);
    }
    return activePage === item.id;
  };

  const streakDays = user?.streak || 5;

  return (
    <>
      {mobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-xs md:hidden transition-opacity"
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed md:sticky top-0 z-50 md:z-20 h-screen bg-[#0D0D0D] border-r border-white/10 text-white flex flex-col transition-all duration-300 ease-in-out shrink-0 select-none ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        } ${isSidebarCollapsed ? 'w-20' : 'w-64'}`}
      >
        {/* Brand Header */}
        <div className="h-16 px-4 flex items-center justify-between border-b border-white/10 shrink-0">
          <button
            onClick={() => handleNav('dashboard')}
            className={`flex items-center gap-3 text-left group cursor-pointer overflow-hidden ${
              isSidebarCollapsed ? 'justify-center w-full' : ''
            }`}
            title="SSC CGL Preparation Portal"
          >
            <div className="w-9 h-9 rounded-xl bg-[#FF5500] flex items-center justify-center text-white font-display font-black text-sm group-hover:bg-[#E64D00] transition-colors shrink-0">
              SC
            </div>
            
            {!isSidebarCollapsed && (
              <div className="truncate">
                <div className="font-display text-sm font-extrabold tracking-tight text-white leading-tight">
                  SSC CGL 2026
                </div>
                <span className="text-[10px] font-medium text-neutral-400 tracking-wider uppercase block truncate">
                  Preparation Studio
                </span>
              </div>
            )}
          </button>

          <button
            onClick={onCloseMobile}
            className="md:hidden p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Streak Summary */}
        {!isSidebarCollapsed && (
          <div className="px-3 pt-3 shrink-0">
            <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-[#FF5500]/15 text-[#FF5500] flex items-center justify-center">
                  <Flame className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] font-bold text-white tabular-nums">
                    {streakDays} Day Streak
                  </div>
                  <div className="text-[10px] text-neutral-400">
                    Tier 1 Goal · 160+ Marks
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Scrollable Navigation List */}
        <div className="flex-1 overflow-y-auto px-3 py-3 space-y-1">
          {!isSidebarCollapsed && (
            <div className="px-3 pb-1 text-[10px] font-bold uppercase tracking-widest text-neutral-500">
              Workspace
            </div>
          )}

          {mainNavItems.map(item => {
            const Icon = item.icon;
            const active = isItemActive(item);

            return (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                title={isSidebarCollapsed ? item.label : undefined}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors duration-150 cursor-pointer text-left group relative ${
                  active
                    ? 'bg-[#FF5500] text-white font-bold'
                    : 'text-neutral-300 hover:bg-white/[0.07] hover:text-white'
                } ${isSidebarCollapsed ? 'justify-center px-0' : ''}`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    active ? 'text-white' : 'text-neutral-400 group-hover:text-[#FF5500]'
                  }`}
                />
                
                {!isSidebarCollapsed && (
                  <span className="truncate flex-1 tracking-tight">
                    {item.label}
                  </span>
                )}
              </button>
            );
          })}

          {/* Secondary Exam Modules */}
          <div className="pt-2">
            {!isSidebarCollapsed ? (
              <div className="space-y-1">
                <button
                  onClick={() => setExtraToolsOpen(prev => !prev)}
                  className="w-full flex items-center justify-between px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-neutral-500 hover:text-neutral-200 transition-colors cursor-pointer"
                >
                  <span>More Resources</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      extraToolsOpen ? 'rotate-180 text-[#FF5500]' : ''
                    }`}
                  />
                </button>

                {extraToolsOpen && (
                  <div className="space-y-1 pl-2 pt-1 border-l border-white/10 ml-3">
                    {extraPrepItems.map(tool => {
                      const ToolIcon = tool.icon;
                      const isToolActive = activePage === tool.id;
                      return (
                        <button
                          key={tool.id}
                          onClick={() => handleNav(tool.id)}
                          className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-medium transition-colors text-left cursor-pointer ${
                            isToolActive
                              ? 'bg-[#FF5500]/20 text-[#FF5500]'
                              : 'text-neutral-400 hover:bg-white/[0.06] hover:text-white'
                          }`}
                        >
                          <ToolIcon className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">{tool.label}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : (
              <div className="pt-2 border-t border-white/10 space-y-1">
                {extraPrepItems.map(tool => {
                  const ToolIcon = tool.icon;
                  const isToolActive = activePage === tool.id;
                  return (
                    <button
                      key={tool.id}
                      onClick={() => handleNav(tool.id)}
                      title={tool.label}
                      className={`w-full flex items-center justify-center py-2 rounded-xl transition-colors cursor-pointer ${
                        isToolActive
                          ? 'bg-[#FF5500]/25 text-[#FF5500]'
                          : 'text-neutral-400 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <ToolIcon className="w-4 h-4" />
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Footer Area: Home link & Collapse Toggle */}
        <div className="p-3 border-t border-white/10 bg-[#080808] shrink-0 space-y-1.5">
          <button
            onClick={() => handleNav('landing')}
            title="Back to Studio Home"
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-neutral-400 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer ${
              isSidebarCollapsed ? 'justify-center px-0' : ''
            }`}
          >
            <Home className="w-4 h-4 shrink-0" />
            {!isSidebarCollapsed && <span>Portal Overview</span>}
          </button>

          <div className="hidden md:flex items-center justify-between">
            {!isSidebarCollapsed && (
              <span className="text-[11px] text-neutral-500 font-medium px-3">
                Collapse View
              </span>
            )}
            <button
              onClick={toggleSidebarCollapse}
              className={`p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer ${
                isSidebarCollapsed ? 'w-full flex justify-center' : ''
              }`}
              title={isSidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              aria-label={isSidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {isSidebarCollapsed ? (
                <ChevronRight className="w-4 h-4" />
              ) : (
                <ChevronLeft className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};
