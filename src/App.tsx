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
import { Semester } from './types';

const AppContent: React.FC = () => {
  const { activeTab, toast, setIsTeacherGuideOpen, allStudents, switchStudent, createDemoStudent, setActiveTab, hasSelectedStudent } = useApp();
  const [creatingAccount, setCreatingAccount] = React.useState(false);
  const [name, setName] = React.useState('');
  const [major, setMajor] = React.useState('');
  const [college, setCollege] = React.useState('');
  const [semester, setSemester] = React.useState<Semester>('Semester 1');
  const [subjects, setSubjects] = React.useState('');
  const [formError, setFormError] = React.useState('');
  const [signedIn, setSignedIn] = React.useState(() => {
    try { return sessionStorage.getItem('studycircle_demo_signed_in') === 'true'; } catch { return false; }
  });

  const signIn = (id: string) => {
    switchStudent(id);
    setActiveTab('dashboard');
    try { sessionStorage.setItem('studycircle_demo_signed_in', 'true'); } catch { /* Session remains active in memory. */ }
    setSignedIn(true);
  };
  const signOut = () => {
    try { sessionStorage.removeItem('studycircle_demo_signed_in'); } catch { /* Session ends in memory. */ }
    setSignedIn(false);
  };

  const createAccount = (event: React.FormEvent) => {
    event.preventDefault();
    const subjectList = subjects.split(',').map(subject => subject.trim()).filter(Boolean);
    if (!name.trim() || !college.trim() || !major.trim() || subjectList.length === 0) {
      setFormError('Please fill in every field and add at least one subject.');
      return;
    }
    createDemoStudent({ name: name.trim(), college: college.trim(), major: major.trim(), semester, subjects: subjectList });
    setActiveTab('dashboard');
    try { sessionStorage.setItem('studycircle_demo_signed_in', 'true'); } catch { /* Session remains active in memory. */ }
    setSignedIn(true);
    setCreatingAccount(false);
    setName('');
    setMajor('');
    setCollege('');
    setSemester('Semester 1');
    setSubjects('');
    setFormError('');
  };

  if (!signedIn || !hasSelectedStudent) return (
    <main className="min-h-screen bg-[#fafafa] text-zinc-900 flex items-center justify-center px-5 py-12">
      <div className="w-full max-w-md">
        <div className="flex items-center gap-2 font-bold text-lg tracking-tight"><span className="w-9 h-9 rounded-lg bg-zinc-900 text-white flex items-center justify-center"><Users className="w-5 h-5" /></span>StudyCircle</div>
        <div className="mt-12"><p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Demo access</p><h1 className="mt-3 text-3xl font-bold tracking-tight">{creatingAccount ? 'Create a demo account.' : 'Welcome to your study space.'}</h1><p className="mt-3 text-sm leading-relaxed text-zinc-500">{creatingAccount ? 'Add a profile to explore StudyCircle on this browser.' : 'Choose a student to explore StudyCircle. No password is needed.'}</p></div>
        {creatingAccount ? <form onSubmit={createAccount} className="mt-8 space-y-4">
          <label className="block text-sm font-medium">Name<input required maxLength={80} value={name} onChange={e => setName(e.target.value)} className="mt-2 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2.5 outline-none focus:border-zinc-900" /></label>
          <label className="block text-sm font-medium">College<input required maxLength={120} value={college} onChange={e => setCollege(e.target.value)} className="mt-2 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2.5 outline-none focus:border-zinc-900" /></label>
          <label className="block text-sm font-medium">Major<input required maxLength={100} value={major} onChange={e => setMajor(e.target.value)} className="mt-2 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2.5 outline-none focus:border-zinc-900" /></label>
          <label className="block text-sm font-medium">Semester<select value={semester} onChange={e => setSemester(e.target.value as Semester)} className="mt-2 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2.5 outline-none focus:border-zinc-900">{Array.from({ length: 8 }, (_, index) => <option key={index} value={`Semester ${index + 1}`}>Semester {index + 1}</option>)}</select></label>
          <label className="block text-sm font-medium">Subjects <span className="font-normal text-zinc-500">(separate with commas)</span><input required maxLength={500} value={subjects} onChange={e => setSubjects(e.target.value)} placeholder="e.g. Calculus I, Physics I" className="mt-2 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2.5 outline-none focus:border-zinc-900" /></label>
          {formError && <p role="alert" className="text-sm text-red-700">{formError}</p>}
          <button type="submit" className="w-full rounded-lg bg-zinc-900 px-4 py-3 text-sm font-semibold text-white hover:bg-zinc-700">Create demo account</button>
          <button type="button" onClick={() => setCreatingAccount(false)} className="w-full py-2 text-sm text-zinc-600 hover:text-zinc-950">Back to sign in</button>
        </form> : <><div className="mt-8 overflow-hidden rounded-xl border border-zinc-200 bg-white divide-y divide-zinc-100">
          {allStudents.map(student => <button key={student.id} onClick={() => signIn(student.id)} className="w-full flex items-center gap-4 p-4 text-left hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-zinc-900 focus-visible:outline-offset-[-2px]">
            <img src={student.avatarUrl} alt="" className="w-10 h-10 rounded-full bg-zinc-100" /><span className="flex-1 min-w-0"><span className="block text-sm font-semibold">{student.name}</span><span className="block text-xs text-zinc-500 mt-1">{student.major}</span></span><span aria-hidden="true" className="text-zinc-400">→</span>
          </button>)}
        </div>{allStudents.length === 0 && <p className="mt-4 text-sm text-zinc-500">No accounts yet. Create one to get started.</p>}<button onClick={() => setCreatingAccount(true)} className="mt-4 w-full rounded-lg border border-zinc-300 bg-white px-4 py-3 text-sm font-semibold hover:bg-zinc-50">Create a demo account</button></>}
        <p className="mt-5 text-xs leading-relaxed text-zinc-500">This is a demo, not a secure login. Data is stored in this browser.</p>
      </div>
    </main>
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#fafafa] text-zinc-900 selection:bg-zinc-200 selection:text-zinc-900">
      {/* Top Bar */}
      <Navbar onSignOut={signOut} />

      {/* Main Content Viewport */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-5 sm:px-8 pt-8 sm:pt-12 pb-20 md:pb-16 md:ml-60 md:max-w-none">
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
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 md:ml-60 md:max-w-none">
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
