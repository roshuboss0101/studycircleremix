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
  Bell,
} from 'lucide-react';

export const Navbar: React.FC<{ onSignOut: () => void }> = ({ onSignOut }) => {
  const {
    activeTab,
    setActiveTab,
    currentUser,
    allStudents,
    switchStudent,
    setIsCreateGroupOpen,
    setIsTeacherGuideOpen,
    joinRequests,
    studyGroups,
  } = useApp();

  const [isSwitcherOpen, setIsSwitcherOpen] = useState(false);

  // Check pending requests for groups owned by current user
  const pendingRequestsCount = joinRequests.filter(
    (r) => r.status === 'pending' && studyGroups.some((g) => g.id === r.groupId && g.ownerId === currentUser.id)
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
    <header className="sticky top-0 z-40 bg-[#fafafa]/95 backdrop-blur-md border-b border-zinc-200 md:fixed md:inset-y-0 md:left-0 md:w-60 md:h-screen md:border-r md:border-b-0">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6 md:max-w-none md:mx-0 md:h-full md:flex-col md:items-stretch md:justify-start md:px-4 md:py-6">
        
        {/* Zone 1: Brand Wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => setActiveTab('dashboard')}
            className="flex items-center gap-2 text-left focus:outline-none group"
            aria-label="StudyCircle Home"
          >
            <div className="w-8 h-8 rounded-lg bg-zinc-900 flex items-center justify-center text-white group-hover:bg-zinc-700 transition-colors">
              <Users className="w-4 h-4 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-['Outfit'] font-bold text-lg tracking-tight text-zinc-900">
                StudyCircle
              </span>
              <span className="text-[10px] font-medium text-zinc-400 tracking-wider uppercase -mt-0.5 hidden sm:block">
                College Study Hub
              </span>
            </div>
          </button>
        </div>

        {/* Zone 2: Navigation Links (Single-line, unboxed text) */}
        <nav className="hidden md:flex md:flex-col md:items-stretch md:gap-1 md:mt-10">
          {navLinks.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-3 py-2.5 text-sm font-medium transition-all rounded-md whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-zinc-950 bg-zinc-200 font-semibold'
                    : 'text-zinc-500 hover:text-zinc-950 hover:bg-zinc-100'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                {tab.id === 'reels' && (
                  <span className="text-[10px] font-semibold text-zinc-500 bg-zinc-100 px-1.5 py-0.2 rounded-sm ml-0.5">
                    Live
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Actions & Student Switcher */}
        <div className="flex items-center gap-2.5 shrink-0 md:flex-col md:items-stretch md:gap-3 md:mt-auto">
          <button onClick={() => setActiveTab('notifications')} aria-label={`Notifications${pendingRequestsCount ? `, ${pendingRequestsCount} pending` : ''}`} className={`relative flex items-center gap-2 p-2 rounded-lg hover:bg-zinc-100 md:w-full ${activeTab === 'notifications' ? 'bg-zinc-200 text-zinc-950' : 'text-zinc-600'}`}>
            <Bell className="w-5 h-5" />
            <span className="hidden md:inline text-sm font-medium">Notifications</span>
            {pendingRequestsCount > 0 && <span className="absolute -top-1 -right-1 min-w-4 h-4 px-1 rounded-full bg-zinc-900 text-white text-[10px] leading-4 text-center">{pendingRequestsCount}</span>}
          </button>
          {/* Teacher presentation cheatsheet button */}
          <button
            onClick={() => setIsTeacherGuideOpen(true)}
            title="College Teacher Demo Guide"
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-600 hover:text-zinc-950 transition-colors whitespace-nowrap shrink-0 md:w-full"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Teacher Guide</span>
          </button>

          {/* Create Study Group CTA */}
          <button
            onClick={() => setIsCreateGroupOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-zinc-900 rounded-lg hover:bg-zinc-700 transition-all active:scale-95 whitespace-nowrap shrink-0 md:w-full md:justify-center"
          >
            <PlusCircle className="w-4 h-4" />
            <span className="hidden sm:inline">Create Group</span>
            <span className="sm:hidden">Create</span>
          </button>

          {/* Student Profile Switcher Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsSwitcherOpen(!isSwitcherOpen)}
              className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-zinc-100 border border-zinc-200 transition-colors text-left md:w-full"
              aria-label="Student Account Menu"
              aria-expanded={isSwitcherOpen}
            >
              <img
                src={currentUser.avatarUrl}
                alt={currentUser.name}
                className="w-7 h-7 rounded-full bg-zinc-100 border border-zinc-200"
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
                        className={`w-full flex items-center gap-3 px-3.5 py-2 text-left hover:bg-zinc-50/60 transition-colors ${
                          isSelected ? 'bg-zinc-50/80 text-zinc-900 font-medium' : 'text-slate-700'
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
                              <span className="text-[10px] text-zinc-700 bg-zinc-100 px-1.5 py-0.5 rounded font-medium">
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
                    className="w-full text-center text-xs text-zinc-700 hover:text-zinc-800 font-medium py-1"
                  >
                    View & Edit Profile Details →
                  </button>
                  <button onClick={onSignOut} className="w-full text-center text-xs text-zinc-700 hover:text-zinc-950 font-medium py-2">Sign out of demo</button>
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
                  isActive ? 'text-zinc-700' : 'text-slate-400 hover:text-slate-600'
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
