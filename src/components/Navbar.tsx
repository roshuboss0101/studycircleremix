import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ActiveTab } from '../types';
import {
  Sparkles,
  Compass,
  Film,
  CheckSquare,
  Calendar,
  User,
  PlusCircle,
  HelpCircle,
  Users,
  ChevronDown,
  LayoutDashboard,
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    currentUser,
    allStudents,
    switchStudent,
    setIsCreateGroupOpen,
    setIsTeacherGuideOpen,
    joinRequests,
  } = useApp();

  const [isSwitcherOpen, setIsSwitcherOpen] = useState(false);

  // Check pending requests for groups owned by current user
  const pendingRequestsCount = joinRequests.filter(
    (r) => r.status === 'pending'
  ).length;

  const navLinks: { id: ActiveTab; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'reels', label: 'Reels Feed', icon: <Film className="w-4 h-4" /> },
    { id: 'explore', label: 'Explore Groups', icon: <Compass className="w-4 h-4" /> },
    { id: 'assignments', label: 'Assignments', icon: <CheckSquare className="w-4 h-4" /> },
    { id: 'calendar', label: 'Schedule', icon: <Calendar className="w-4 h-4" /> },
    { id: 'profile', label: 'My Profile', icon: <User className="w-4 h-4" /> },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        
        {/* Zone 1: Brand Wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => setActiveTab('dashboard')}
            className="flex items-center gap-2.5 text-left focus:outline-none group"
            aria-label="StudyCircle Home"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-blue-500 flex items-center justify-center text-white shadow-sm shadow-purple-500/20 group-hover:scale-105 transition-transform">
              <Users className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-['Outfit'] font-bold text-lg tracking-tight bg-gradient-to-r from-purple-700 via-indigo-700 to-blue-600 bg-clip-text text-transparent">
                StudyCircle
              </span>
              <span className="text-[10px] font-medium text-slate-400 tracking-wider uppercase -mt-0.5 hidden sm:block">
                College Study Hub
              </span>
            </div>
          </button>
        </div>

        {/* Zone 2: Navigation Links (Single-line, unboxed text) */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {navLinks.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-3 py-2 text-sm font-medium transition-all rounded-lg whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-purple-700 bg-purple-50/80 font-semibold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                {tab.id === 'reels' && (
                  <span className="text-[10px] font-semibold text-purple-600 bg-purple-100/70 px-1.5 py-0.2 rounded-sm ml-0.5">
                    Live
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Actions & Student Switcher */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* Teacher presentation cheatsheet button */}
          <button
            onClick={() => setIsTeacherGuideOpen(true)}
            title="College Teacher Demo Guide"
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-purple-700 bg-purple-50 border border-purple-200/80 rounded-lg hover:bg-purple-100/80 transition-colors whitespace-nowrap shrink-0"
          >
            <HelpCircle className="w-3.5 h-3.5 text-purple-600" />
            <span>Teacher Guide</span>
          </button>

          {/* Create Study Group CTA */}
          <button
            onClick={() => setIsCreateGroupOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all shadow-sm shadow-purple-600/20 active:scale-95 whitespace-nowrap shrink-0"
          >
            <PlusCircle className="w-4 h-4" />
            <span className="hidden sm:inline">Create Group</span>
            <span className="sm:hidden">Create</span>
          </button>

          {/* Student Profile Switcher Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsSwitcherOpen(!isSwitcherOpen)}
              className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-slate-100 border border-slate-200/80 transition-colors text-left"
              aria-label="Student Account Menu"
              aria-expanded={isSwitcherOpen}
            >
              <img
                src={currentUser.avatarUrl}
                alt={currentUser.name}
                className="w-7 h-7 rounded-full bg-purple-100 border border-purple-200"
              />
              <div className="hidden lg:flex flex-col text-left text-xs leading-tight">
                <span className="font-semibold text-slate-800 truncate max-w-[100px]">
                  {currentUser.name}
                </span>
                <span className="text-[10px] text-slate-500 truncate max-w-[100px]">
                  {currentUser.semester}
                </span>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {/* Dropdown Menu */}
            {isSwitcherOpen && (
              <div
                className="absolute right-0 mt-2 w-72 bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-50 text-slate-800 text-sm animate-in fade-in slide-in-from-top-2 duration-150"
                onClick={() => setIsSwitcherOpen(false)}
              >
                <div className="px-3.5 py-2 border-b border-slate-100">
                  <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                    Demo Student Accounts
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Switch between classmates to test owner & joiner views!
                  </p>
                </div>

                <div className="py-1">
                  {allStudents.map((student) => {
                    const isSelected = student.id === currentUser.id;
                    return (
                      <button
                        key={student.id}
                        onClick={() => switchStudent(student.id)}
                        className={`w-full flex items-center gap-3 px-3.5 py-2 text-left hover:bg-purple-50/60 transition-colors ${
                          isSelected ? 'bg-purple-50/80 text-purple-900 font-medium' : 'text-slate-700'
                        }`}
                      >
                        <img
                          src={student.avatarUrl}
                          alt={student.name}
                          className="w-8 h-8 rounded-full border border-slate-200 bg-slate-50"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold truncate">{student.name}</span>
                            {isSelected && (
                              <span className="text-[10px] text-purple-700 bg-purple-100 px-1.5 py-0.5 rounded font-medium">
                                Active
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-slate-500 truncate">{student.major}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="border-t border-slate-100 mt-1 pt-1.5 px-3 py-1">
                  <button
                    onClick={() => {
                      setActiveTab('profile');
                      setIsSwitcherOpen(false);
                    }}
                    className="w-full text-center text-xs text-purple-700 hover:text-purple-800 font-medium py-1"
                  >
                    View & Edit Profile Details →
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Bottom Navigation Bar (Thumb Zone) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 py-1.5 px-2">
        <div className="grid grid-cols-5 items-center">
          {navLinks.slice(0, 5).map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center justify-center py-1 transition-colors ${
                  isActive ? 'text-purple-700' : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                <div className="w-5 h-5 flex items-center justify-center">
                  {tab.icon}
                </div>
                <span className={`text-[10px] mt-0.5 tracking-tight ${isActive ? 'font-bold' : 'font-medium'}`}>
                  {tab.label.split(' ')[0]}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
