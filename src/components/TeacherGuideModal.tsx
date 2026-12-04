import React from 'react';
import { useApp } from '../context/AppContext';
import {
  X,
  GraduationCap,
  Sparkles,
  CheckCircle2,
  Film,
  Users,
  CheckSquare,
  Calendar,
  Layers,
  ArrowRight,
} from 'lucide-react';

export const TeacherGuideModal: React.FC = () => {
  const { isTeacherGuideOpen, setIsTeacherGuideOpen, setActiveTab } = useApp();

  if (!isTeacherGuideOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-150 my-8 space-y-6">
        
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center shrink-0">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-['Outfit'] text-xl sm:text-2xl font-bold text-slate-900">
                StudyCircle Demo & Teacher Guide
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                First-Year Student Presentation Cheatsheet & Walkthrough
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsTeacherGuideOpen(false)}
            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content sections */}
        <div className="space-y-5 text-xs sm:text-sm text-slate-700">
          
          {/* Section 1: The Problem & Solution */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-50 via-indigo-50 to-blue-50 border border-purple-200/80 space-y-2">
            <h3 className="font-bold text-purple-950 flex items-center gap-2 text-sm">
              <Sparkles className="w-4 h-4 text-purple-700" />
              <span>The Problem We Are Solving</span>
            </h3>
            <p className="text-purple-900/90 leading-relaxed text-xs">
              <strong>College freshmen face high isolation and overwhelming coursework</strong> in difficult foundational classes like Calculus, Programming, and Chemistry. Traditional group chats quickly become cluttered, and students don&apos;t know which classmates share their goals.
            </p>
            <p className="text-purple-900/90 leading-relaxed text-xs">
              <strong>StudyCircle provides an all-in-one hub:</strong> modern Reels-based discovery, structured group size limits, owner approval workflows, integrated assignment tracking with progress calculation, and shared calendar scheduling.
            </p>
          </div>

          {/* Section 2: Recommended 3-Minute Demo Sequence */}
          <div className="space-y-3">
            <h3 className="font-['Outfit'] text-base font-bold text-slate-900">
              3-Minute Live Demonstration Script for Your Professor
            </h3>

            <div className="space-y-2.5">
              {/* Step 1 */}
              <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/70 flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-purple-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                  1
                </span>
                <div>
                  <h4 className="font-bold text-slate-900 text-xs">
                    Start on Dashboard & Explain the Student Hub
                  </h4>
                  <p className="text-slate-500 text-[11px] mt-0.5">
                    Show the welcome message, active study streak, coursework progress meter, and urgent upcoming problem sets. Mention the pending join request alert waiting for review!
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/70 flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-purple-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                  2
                </span>
                <div>
                  <h4 className="font-bold text-slate-900 text-xs flex items-center gap-1.5">
                    <span>Show the Reels Discovery Feed</span>
                    <Film className="w-3.5 h-3.5 text-purple-600" />
                  </h4>
                  <p className="text-slate-500 text-[11px] mt-0.5">
                    Click <strong>&quot;Reels Feed&quot;</strong> in the top bar. Press the Up/Down arrow buttons to showcase vertical cards with group goals, meeting times, member limits, and the interactive &quot;Join&quot; button.
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/70 flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-purple-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                  3
                </span>
                <div>
                  <h4 className="font-bold text-slate-900 text-xs">
                    Demonstrate Request to Join & Owner Approval
                  </h4>
                  <p className="text-slate-500 text-[11px] mt-0.5">
                    Show how students can request to join. Then switch to Alex Rivera&apos;s account via the top-right profile switcher to approve Marcus Vance into the Calculus Circle!
                  </p>
                </div>
              </div>

              {/* Step 4 */}
              <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/70 flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-purple-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                  4
                </span>
                <div>
                  <h4 className="font-bold text-slate-900 text-xs">
                    Assignment Tracker & Interactive Calendar
                  </h4>
                  <p className="text-slate-500 text-[11px] mt-0.5">
                    Mark an assignment as Complete to watch the progress bar jump in real time. Switch to the Calendar to schedule a midterm study session.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Technical Highlights */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <h3 className="font-bold text-slate-900 flex items-center gap-2 text-xs uppercase tracking-wider">
              <Layers className="w-4 h-4 text-purple-600" />
              <span>Technical Architecture Highlights</span>
            </h3>
            <ul className="list-disc list-inside space-y-1 text-slate-600 text-xs">
              <li><strong>Frontend:</strong> React 19 + TypeScript with strict typings and modular component architecture.</li>
              <li><strong>Styling:</strong> Tailwind CSS v4 with custom responsive thumb-zone ergonomics and professional color palette.</li>
              <li><strong>State & Persistence:</strong> LocalStorage synchronization ensures all newly created groups and join requests persist across sessions.</li>
              <li><strong>Reliability:</strong> Core calculation logic is decoupled into pure utility functions and verified with automated unit tests via <code>node:test</code>.</li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
          <span className="text-xs text-slate-400">
            StudyCircle · Ready for College Presentation
          </span>
          <button
            onClick={() => setIsTeacherGuideOpen(false)}
            className="px-5 py-2 text-xs font-semibold text-white bg-purple-700 hover:bg-purple-800 rounded-xl transition-colors shadow-sm"
          >
            Got It, Let&apos;s Demo!
          </button>
        </div>
      </div>
    </div>
  );
};
