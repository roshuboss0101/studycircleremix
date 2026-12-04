import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { DashboardView } from './components/DashboardView';
import { ReelsDiscoveryView } from './components/ReelsDiscoveryView';
import { GroupExploreView } from './components/GroupExploreView';
import { AssignmentTrackerView } from './components/AssignmentTrackerView';
import { CalendarScheduleView } from './components/CalendarScheduleView';
import { ProfileView } from './components/ProfileView';
import { NotificationsView } from './components/NotificationsView';
import { CreateGroupModal } from './components/CreateGroupModal';
import { GroupDetailModal } from './components/GroupDetailModal';
import { TeacherGuideModal } from './components/TeacherGuideModal';
import { CheckCircle2, Info, AlertTriangle, Users } from 'lucide-react';

const AppContent: React.FC = () => {
  const { activeTab, toast, setIsTeacherGuideOpen } = useApp();

  return (
    <div className="min-h-screen flex flex-col bg-[#fafafa] text-zinc-900 selection:bg-zinc-200 selection:text-zinc-900">
      {/* Top Bar */}
      <Navbar />

      {/* Main Content Viewport */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-5 sm:px-8 pt-8 sm:pt-12 pb-20 md:pb-16">
        {activeTab === 'dashboard' && <DashboardView />}
        {activeTab === 'reels' && <ReelsDiscoveryView />}
        {activeTab === 'explore' && <GroupExploreView />}
        {activeTab === 'assignments' && <AssignmentTrackerView />}
        {activeTab === 'calendar' && <CalendarScheduleView />}
        {activeTab === 'profile' && <ProfileView />}
        {activeTab === 'notifications' && <NotificationsView />}
      </main>

      {/* Footer (Clean, no pseudo-technical clutter or fake status tickers) */}
      <footer className="border-t border-zinc-200 bg-[#fafafa] py-6 hidden md:block">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <div className="flex items-center gap-2">
            <span className="font-['Outfit'] font-bold text-zinc-900 text-sm">
              StudyCircle
            </span>
            <span aria-hidden="true">·</span>
            <span>College Study Group Discovery &amp; Management Platform</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsTeacherGuideOpen(true)}
              className="hover:text-zinc-700 transition-colors font-medium"
            >
              Teacher Presentation Cheatsheet
            </button>
            <span aria-hidden="true">·</span>
            <span>Built for First-Year College Students</span>
          </div>
        </div>
      </footer>

      {/* Global Modals */}
      <CreateGroupModal />
      <GroupDetailModal />
      <TeacherGuideModal />

      {/* Global Toast Notification */}
      {toast && (
        <div className="fixed bottom-16 md:bottom-6 right-6 z-50 animate-in fade-in slide-in-from-bottom-3 duration-200 pointer-events-none">
          <div
            className={`flex items-center gap-2.5 px-4 py-3 rounded-2xl shadow-xl text-xs font-semibold border pointer-events-auto ${
              toast.type === 'error'
                ? 'bg-red-50 text-red-800 border-red-200 shadow-red-900/10'
                : toast.type === 'info'
                ? 'bg-slate-900 text-white border-slate-800 shadow-slate-900/20'
                : 'bg-emerald-50 text-emerald-900 border-emerald-200 shadow-emerald-900/10'
            }`}
          >
            {toast.type === 'error' ? (
              <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
            ) : toast.type === 'info' ? (
              <Info className="w-4 h-4 text-zinc-300 shrink-0" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            )}
            <span>{toast.message}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
