import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { currentUser } from '../data/currentUser';
import { 
  Bell, 
  Search, 
  Menu, 
  User, 
  LogOut,
  Settings as SettingsIcon,
  ChevronDown,
  Award,
  Sparkles,
  ArrowRight,
  X
} from 'lucide-react';

interface NavbarProps {
  onOpenMobileMenu: () => void;
  onOpenAuthModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenMobileMenu }) => {
  const { 
    user, 
    isAuthenticated,
    logoutUser,
    notifications, 
    unreadNotifCount, 
    markNotifAsRead, 
    activePage,
    setActivePage, 
    showToast 
  } = useApp();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [publicMobileOpen, setPublicMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const notifRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLDivElement>(null);

  const isPublicView = ['landing', 'login', 'register', 'forgot-password', 'not-found'].includes(activePage);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setShowNotifications(false);
      }
      if (userRef.current && !userRef.current.contains(e.target as Node)) {
        setShowUserMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      showToast({
        type: 'info',
        title: 'Search',
        message: `Searching questions and topics for "${searchQuery.trim()}"`
      });
      setActivePage('practice');
    }
  };

  const displayName = user?.name || currentUser.name;
  const displayEmail = user?.email || currentUser.email;

  const publicNavLinks = [
    { id: 'landing', label: 'Home' },
    { id: 'subjects', label: 'Subjects' },
    { id: 'mock-tests', label: 'Mock Tests' },
    { id: 'ai-tutor', label: 'AI Tutor' },
    { id: 'daily-planner', label: 'Study Plan' }
  ];

  // Clean Brand Mark (Black + Blaze Orange)
  const BrandLogoMark = () => (
    <svg className="w-7 h-7 shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M5 7h8.5c3.5 0 5.5 1.8 5.5 4.8 0 2.1-1.1 3.7-3 4.3L22 25h-5.2l-5-8.2H9.5V25H5V7zm4.5 3.6v3.8h3.7c1.4 0 2.2-.7 2.2-1.9s-.8-1.9-2.2-1.9H9.5z" fill="#111111" />
      <path d="M22.5 7H27v13.8L22.5 25V7z" fill="#FF5500" />
    </svg>
  );

  // =========================================================================
  // 1. PUBLIC / LANDING TOP BAR (3-Zone Editorial Studio Contract)
  // =========================================================================
  if (isPublicView) {
    return (
      <header className="sticky top-0 z-30 h-[72px] bg-[#F5F3EE]/92 backdrop-blur-md border-b border-[#111111]/8 shrink-0">
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          
          {/* Zone 1: Brand Mark + Single-Line Wordmark */}
          <button
            onClick={() => {
              setActivePage('landing');
              setPublicMobileOpen(false);
            }}
            className="flex items-center gap-2.5 cursor-pointer shrink-0 group"
          >
            <BrandLogoMark />
            <span className="font-display font-bold text-base tracking-tight text-[#111111] whitespace-nowrap">
              SSC CGL Portal
            </span>
          </button>

          {/* Zone 2: Single-Line Navigation Links */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
            {publicNavLinks.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActivePage(item.id)}
                  className={`relative py-1 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#111111]'
                      : 'text-[#5C5B57] hover:text-[#111111]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#FF5500] rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={() => setActivePage(isAuthenticated ? 'dashboard' : 'login')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#111111]/25 bg-transparent hover:bg-[#111111] hover:text-white text-[#111111] text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer"
            >
              <span>{isAuthenticated ? 'Dashboard' : 'Get Started'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => setPublicMobileOpen((prev) => !prev)}
              className="md:hidden p-2 rounded-full border border-[#111111]/15 text-[#111111] hover:bg-black/5 cursor-pointer"
              aria-label="Toggle navigation"
            >
              {publicMobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Clean Mobile Drawer for Public View */}
        {publicMobileOpen && (
          <div className="md:hidden bg-[#F5F3EE] border-b border-[#111111]/10 px-4 py-3 space-y-1">
            {publicNavLinks.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActivePage(item.id);
                    setPublicMobileOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer flex items-center justify-between ${
                    isActive
                      ? 'bg-[#111111] text-white'
                      : 'text-[#111111] hover:bg-black/5'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#FF5500]" />}
                </button>
              );
            })}
          </div>
        )}
      </header>
    );
  }

  // =========================================================================
  // 2. WORKSPACE TOP BAR (Paired with Jet-Black Docked Sidebar)
  // =========================================================================
  return (
    <header className="sticky top-0 z-30 h-16 border-b border-[#111111]/10 bg-[#FAF8F4]/95 backdrop-blur-md transition-colors shrink-0">
      <div className="w-full h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        
        {/* Left Section: Mobile Menu Trigger & Brand Fallback on <md */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenMobileMenu}
            className="md:hidden p-2 rounded-xl text-[#111111] hover:bg-black/5 focus:outline-none cursor-pointer transition-colors"
            aria-label="Open navigation menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <button
            onClick={() => setActivePage('landing')}
            className="md:hidden flex items-center gap-2 text-left cursor-pointer"
          >
            <BrandLogoMark />
            <span className="font-display text-sm font-bold text-[#111111] whitespace-nowrap">
              SSC CGL Portal
            </span>
          </button>
        </div>

        {/* Center Section: Global Search Box */}
        <div className="flex-1 max-w-xl mx-2">
          <form onSubmit={handleSearchSubmit} className="relative w-full">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5C5B57]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search topics, questions, or PYQs..."
              className="w-full h-10 pl-10 pr-4 rounded-full border border-[#111111]/12 bg-white text-xs sm:text-sm text-[#111111] placeholder:text-[#8A8882] focus:outline-none focus:ring-2 focus:ring-[#FF5500]/20 focus:border-[#FF5500] transition-all"
            />
          </form>
        </div>

        {/* Right Section: AI Doubt Button + Notifications + Profile */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          
          <button
            onClick={() => setActivePage('ai-tutor')}
            className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FFF1EB] hover:bg-[#FF5500] text-[#FF5500] hover:text-white border border-[#FF5500]/25 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            title="Open AI Doubt Support Center"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Doubt Solver</span>
          </button>

          {/* Notifications Dropdown */}
          <div className="relative" ref={notifRef}>
            <button
              onClick={() => setShowNotifications(prev => !prev)}
              className="relative p-2 rounded-full text-[#111111] hover:bg-black/5 transition-colors cursor-pointer"
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5" />
              {unreadNotifCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#FF5500] text-white text-[10px] font-bold flex items-center justify-center border-2 border-[#FAF8F4]">
                  {unreadNotifCount > 9 ? '9+' : unreadNotifCount}
                </span>
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl bg-white border border-[#111111]/12 shadow-xl py-3 z-50">
                <div className="px-4 pb-3 border-b border-[#111111]/8 flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-[#111111]">Notifications</h3>
                    <p className="text-[11px] text-[#5C5B57]">Exam alerts & study milestones</p>
                  </div>
                  {unreadNotifCount > 0 && (
                    <button
                      onClick={() => {
                        notifications.forEach(n => markNotifAsRead(n.id));
                        showToast({ type: 'info', message: 'All marked as read' });
                      }}
                      className="text-xs font-semibold text-[#FF5500] hover:underline cursor-pointer"
                    >
                      Mark all read
                    </button>
                  )}
                </div>

                <div className="max-h-80 overflow-y-auto divide-y divide-[#111111]/8">
                  {notifications.length === 0 ? (
                    <div className="p-6 text-center text-xs text-[#5C5B57]">
                      No notifications yet
                    </div>
                  ) : (
                    notifications.map(n => (
                      <div
                        key={n.id}
                        onClick={() => markNotifAsRead(n.id)}
                        className={`p-3.5 flex items-start gap-3 hover:bg-[#FAF8F4] transition-colors cursor-pointer ${
                          !n.read ? 'bg-[#FFF1EB]/40' : ''
                        }`}
                      >
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                          n.type === 'test' ? 'bg-amber-100 text-amber-700' :
                          n.type === 'achievement' ? 'bg-emerald-100 text-emerald-700' :
                          'bg-[#FFF1EB] text-[#FF5500]'
                        }`}>
                          <Award className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-[#111111] truncate">
                              {n.title}
                            </span>
                            <span className="text-[10px] text-[#5C5B57] tabular-nums">
                              {new Date(n.timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                            </span>
                          </div>
                          <p className="text-xs text-[#5C5B57] mt-0.5 line-clamp-2 leading-relaxed">
                            {n.message}
                          </p>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <div className="px-4 pt-2 border-t border-[#111111]/8 text-center">
                  <button
                    onClick={() => {
                      setShowNotifications(false);
                      setActivePage('daily-planner');
                    }}
                    className="text-xs font-semibold text-[#111111] hover:text-[#FF5500] cursor-pointer"
                  >
                    View Study Reminders →
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* User Profile Area */}
          {isAuthenticated ? (
            <div className="relative" ref={userRef}>
              <button
                onClick={() => setShowUserMenu(prev => !prev)}
                className="flex items-center gap-2.5 p-1 sm:px-2 sm:py-1 rounded-full hover:bg-black/5 transition-colors cursor-pointer border border-transparent hover:border-[#111111]/10"
                aria-label="User account menu"
              >
                <div className="w-8 h-8 rounded-full bg-[#111111] text-white flex items-center justify-center font-bold text-xs shrink-0">
                  {displayName.charAt(0).toUpperCase()}
                </div>

                <div className="text-left hidden md:block">
                  <div className="text-xs font-bold text-[#111111] leading-tight truncate max-w-[130px]">
                    {displayName}
                  </div>
                  <div className="text-[10px] font-semibold text-[#FF5500] leading-none mt-0.5">
                    SSC CGL Aspirant
                  </div>
                </div>

                <ChevronDown className="w-3.5 h-3.5 text-[#5C5B57] hidden sm:block mr-1" />
              </button>

              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-64 rounded-2xl bg-white border border-[#111111]/12 shadow-xl py-2 z-50">
                  <div className="px-4 py-3 border-b border-[#111111]/8">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#111111] text-white flex items-center justify-center font-bold text-sm shrink-0">
                        {displayName.charAt(0).toUpperCase()}
                      </div>
                      <div className="truncate">
                        <div className="text-sm font-bold text-[#111111] truncate">
                          {displayName}
                        </div>
                        <div className="text-xs text-[#5C5B57] truncate">
                          {displayEmail}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="py-1">
                    <button
                      onClick={() => {
                        setActivePage('profile');
                        setShowUserMenu(false);
                      }}
                      className="w-full px-4 py-2.5 flex items-center gap-2.5 text-xs font-medium text-[#111111] hover:bg-[#FAF8F4] hover:text-[#FF5500] transition-colors text-left cursor-pointer"
                    >
                      <User className="w-4 h-4 text-[#5C5B57]" />
                      <span>My Profile</span>
                    </button>

                    <button
                      onClick={() => {
                        setActivePage('analytics');
                        setShowUserMenu(false);
                      }}
                      className="w-full px-4 py-2.5 flex items-center gap-2.5 text-xs font-medium text-[#111111] hover:bg-[#FAF8F4] hover:text-[#FF5500] transition-colors text-left cursor-pointer"
                    >
                      <Award className="w-4 h-4 text-[#5C5B57]" />
                      <span>Performance Analytics</span>
                    </button>

                    <button
                      onClick={() => {
                        setActivePage('settings');
                        setShowUserMenu(false);
                      }}
                      className="w-full px-4 py-2.5 flex items-center gap-2.5 text-xs font-medium text-[#111111] hover:bg-[#FAF8F4] hover:text-[#FF5500] transition-colors text-left cursor-pointer"
                    >
                      <SettingsIcon className="w-4 h-4 text-[#5C5B57]" />
                      <span>Settings & Preferences</span>
                    </button>
                  </div>

                  <div className="pt-1 border-t border-[#111111]/8">
                    <button
                      onClick={async () => {
                        setShowUserMenu(false);
                        await logoutUser();
                        setActivePage('landing');
                      }}
                      className="w-full px-4 py-2.5 flex items-center gap-2.5 text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-colors text-left cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActivePage('login')}
                className="px-4 py-2 rounded-full bg-[#FF5500] hover:bg-[#E64D00] text-white font-semibold text-xs transition-colors cursor-pointer"
              >
                Sign In
              </button>
            </div>
          )}

        </div>
      </div>
    </header>
  );
};
