import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { StudyGroup } from '../types';
import { getStudentGroupStatus, isGroupFull } from '../utils/studyLogic';
import {
  Users,
  Calendar,
  MapPin,
  Sparkles,
  ChevronUp,
  ChevronDown,
  Share2,
  Bookmark,
  Check,
  Send,
  Volume2,
  VolumeX,
  Compass,
  CheckCircle2,
  Clock,
  BookOpen,
} from 'lucide-react';

export const ReelsDiscoveryView: React.FC = () => {
  const {
    studyGroups,
    currentUser,
    joinRequests,
    requestToJoin,
    setSelectedGroupForModal,
    setActiveTab,
    showToast,
  } = useApp();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [joinMessage, setJoinMessage] = useState('');
  const [showJoinInput, setShowJoinInput] = useState(false);
  const [isSaved, setIsSaved] = useState<Record<string, boolean>>({});

  // Filter study groups
  const filteredGroups = studyGroups.filter((g) => {
    if (selectedSubject === 'All') return true;
    return g.subject === selectedSubject;
  });

  const activeGroup: StudyGroup | undefined = filteredGroups[currentIndex] || filteredGroups[0];

  // Subject options
  const subjects = ['All', ...Array.from(new Set(studyGroups.map((g) => g.subject)))];

  // Navigate with clamp
  const handlePrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : filteredGroups.length - 1));
    setShowJoinInput(false);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev < filteredGroups.length - 1 ? prev + 1 : 0));
    setShowJoinInput(false);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (showJoinInput) return; // Don't intercept when typing in input
      if (e.key === 'ArrowDown' || e.key === 'j') {
        handleNext();
      } else if (e.key === 'ArrowUp' || e.key === 'k') {
        handlePrev();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, filteredGroups.length, showJoinInput]);

  if (!activeGroup) {
    return (
      <div className="p-12 text-center bg-white rounded-2xl border border-slate-200">
        <p className="text-slate-600 font-medium">No study groups match this subject filter.</p>
        <button
          onClick={() => setSelectedSubject('All')}
          className="mt-3 px-4 py-2 bg-purple-600 text-white rounded-lg text-xs font-semibold"
        >
          Reset Filter
        </button>
      </div>
    );
  }

  const membershipStatus = getStudentGroupStatus(activeGroup, currentUser.id, joinRequests);
  const full = isGroupFull(activeGroup);

  const handleSendJoin = (e: React.FormEvent) => {
    e.preventDefault();
    requestToJoin(activeGroup.id, joinMessage);
    setShowJoinInput(false);
    setJoinMessage('');
  };

  const handleShare = () => {
    showToast(`Copied invite link for ${activeGroup.name}!`, 'success');
  };

  const toggleSave = () => {
    setIsSaved((prev) => {
      const next = !prev[activeGroup.id];
      showToast(next ? 'Saved to bookmarks' : 'Removed from bookmarks', 'info');
      return { ...prev, [activeGroup.id]: next };
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      {/* Top Filter & View Toggle Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider shrink-0 mr-1.5">
            Subject:
          </span>
          {subjects.map((subj) => (
            <button
              key={subj}
              onClick={() => {
                setSelectedSubject(subj);
                setCurrentIndex(0);
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap transition-colors ${
                selectedSubject === subj
                  ? 'bg-purple-700 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {subj}
            </button>
          ))}
        </div>

        <button
          onClick={() => setActiveTab('explore')}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors shrink-0 self-end sm:self-auto"
        >
          <Compass className="w-3.5 h-3.5 text-slate-500" />
          <span>Switch to Grid View</span>
        </button>
      </div>

      {/* Main Reels Card Canvas */}
      <div className="relative w-full h-[620px] sm:h-[660px] rounded-3xl overflow-hidden shadow-2xl flex flex-col justify-between p-6 sm:p-10 text-white select-none transition-all duration-300">
        {/* Dynamic Gradient Backdrop */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${activeGroup.vibeColor} transition-all duration-500`}
        />
        {/* Subtle mesh overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/15 via-black/20 to-black/60 pointer-events-none" />

        {/* Top Floating Badge Bar */}
        <div className="relative z-10 flex items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-black/30 backdrop-blur-md text-xs font-semibold tracking-wide border border-white/20 text-white">
              {activeGroup.subject}
            </span>
            <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-medium border border-white/10 text-white">
              {activeGroup.semester}
            </span>
            <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-medium text-purple-100 hidden sm:inline-block">
              {activeGroup.meetingType}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Reels Counter */}
            <span className="px-3 py-1 rounded-full bg-black/40 backdrop-blur-md text-xs font-bold text-white/90 tabular-nums border border-white/10">
              {currentIndex + 1} / {filteredGroups.length}
            </span>
          </div>
        </div>

        {/* Center / Bottom Content Area */}
        <div className="relative z-10 space-y-4 max-w-2xl">
          {/* Creator / Host Info */}
          <div className="flex items-center gap-3">
            <img
              src={activeGroup.ownerAvatar}
              alt={activeGroup.ownerName}
              className="w-10 h-10 rounded-full border-2 border-white/60 bg-white/20 shadow-md"
            />
            <div>
              <p className="text-xs text-purple-200 font-medium">Study Circle Lead</p>
              <p className="text-sm font-bold text-white leading-tight">{activeGroup.ownerName}</p>
            </div>
          </div>

          {/* Group Title */}
          <h2 className="font-['Outfit'] text-2xl sm:text-4xl font-extrabold tracking-tight text-white drop-shadow-sm">
            {activeGroup.name}
          </h2>

          {/* Group Goal Callout */}
          <div className="p-4 rounded-2xl bg-black/30 backdrop-blur-md border border-white/15 space-y-1.5">
            <div className="flex items-center gap-1.5 text-purple-300 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Circle Goal</span>
            </div>
            <p className="text-sm sm:text-base font-medium text-white/95 leading-relaxed">
              &ldquo;{activeGroup.goal}&rdquo;
            </p>
          </div>

          {/* Description */}
          <p className="text-xs sm:text-sm text-purple-100/90 leading-relaxed line-clamp-2 sm:line-clamp-3">
            {activeGroup.description}
          </p>

          {/* Key Meeting Metadata Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
            <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10">
              <Calendar className="w-4 h-4 text-purple-300 shrink-0" />
              <div className="min-w-0">
                <p className="text-[10px] text-purple-200 uppercase font-medium">Meeting Schedule</p>
                <p className="font-semibold text-white truncate">{activeGroup.meetingSchedule}</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10">
              <MapPin className="w-4 h-4 text-purple-300 shrink-0" />
              <div className="min-w-0">
                <p className="text-[10px] text-purple-200 uppercase font-medium">Location</p>
                <p className="font-semibold text-white truncate">{activeGroup.meetingLocation}</p>
              </div>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            {activeGroup.tags.map((tag) => (
              <span
                key={tag}
                className="text-[11px] font-medium text-white/80 bg-white/15 px-2.5 py-0.5 rounded-md"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Join Request Inline Input Drawer */}
          {showJoinInput && (
            <form
              onSubmit={handleSendJoin}
              className="mt-3 p-3.5 rounded-2xl bg-black/70 backdrop-blur-lg border border-white/20 space-y-2 animate-in fade-in slide-in-from-bottom-2"
            >
              <label htmlFor="join-note-input" className="text-xs font-semibold text-purple-200 block">
                Send a quick introduction to {activeGroup.ownerName}:
              </label>
              <div className="flex gap-2">
                <input
                  id="join-note-input"
                  type="text"
                  value={joinMessage}
                  onChange={(e) => setJoinMessage(e.target.value)}
                  placeholder="e.g. Hi! I'm taking this class this semester and would love to study together."
                  className="flex-1 text-xs bg-white/10 border border-white/20 rounded-xl px-3 py-2 text-white placeholder-white/50 focus:outline-none focus:border-purple-400"
                  autoFocus
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-semibold text-xs rounded-xl hover:from-purple-600 hover:to-indigo-600 flex items-center gap-1.5 shrink-0"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send</span>
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Floating Right Action Sidebar (Reels-Style Controls) */}
        <div className="absolute right-4 sm:right-6 bottom-8 z-20 flex flex-col items-center gap-3">
          
          {/* Join Button */}
          {membershipStatus === 'owner' ? (
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-purple-600/80 backdrop-blur-md border border-white/30 flex items-center justify-center text-white shadow-lg">
                <CheckCircle2 className="w-6 h-6 text-white" />
              </div>
              <span className="text-[10px] font-semibold text-white mt-1">Your Circle</span>
            </div>
          ) : membershipStatus === 'member' ? (
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-emerald-500/80 backdrop-blur-md border border-white/30 flex items-center justify-center text-white shadow-lg">
                <Check className="w-6 h-6 text-white" />
              </div>
              <span className="text-[10px] font-semibold text-white mt-1">Joined</span>
            </div>
          ) : membershipStatus === 'pending' ? (
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-amber-500/80 backdrop-blur-md border border-white/30 flex items-center justify-center text-white shadow-lg">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <span className="text-[10px] font-semibold text-white mt-1">Requested</span>
            </div>
          ) : full ? (
            <div className="flex flex-col items-center opacity-60">
              <div className="w-12 h-12 rounded-full bg-slate-700/80 backdrop-blur-md border border-white/20 flex items-center justify-center text-white">
                <Users className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-semibold text-white mt-1">Full</span>
            </div>
          ) : (
            <button
              onClick={() => setShowJoinInput(!showJoinInput)}
              className="flex flex-col items-center group active:scale-95 transition-transform"
              aria-label="Request to join group"
            >
              <div className="w-12 h-12 rounded-full bg-white text-purple-700 font-bold flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                <Send className="w-5 h-5 text-purple-700 ml-0.5" />
              </div>
              <span className="text-[10px] font-bold text-white mt-1 drop-shadow">Join</span>
            </button>
          )}

          {/* Member Count & Roster */}
          <button
            onClick={() => setSelectedGroupForModal(activeGroup)}
            className="flex flex-col items-center group active:scale-95 transition-transform"
            aria-label="View member roster"
          >
            <div className="w-11 h-11 rounded-full bg-black/40 backdrop-blur-md border border-white/20 flex items-center justify-center text-white group-hover:bg-black/60 transition-colors">
              <Users className="w-5 h-5 text-white" />
            </div>
            <span className="text-[10px] font-bold text-white mt-1 tabular-nums drop-shadow">
              {activeGroup.currentMembers.length}/{activeGroup.maxMembers}
            </span>
          </button>

          {/* Bookmark / Save */}
          <button
            onClick={toggleSave}
            className="flex flex-col items-center group active:scale-95 transition-transform"
            aria-label="Bookmark study group"
          >
            <div className="w-11 h-11 rounded-full bg-black/40 backdrop-blur-md border border-white/20 flex items-center justify-center text-white group-hover:bg-black/60 transition-colors">
              <Bookmark
                className={`w-5 h-5 transition-colors ${
                  isSaved[activeGroup.id] ? 'fill-amber-400 text-amber-400' : 'text-white'
                }`}
              />
            </div>
            <span className="text-[10px] font-medium text-white mt-1 drop-shadow">Save</span>
          </button>

          {/* Share Button */}
          <button
            onClick={handleShare}
            className="flex flex-col items-center group active:scale-95 transition-transform"
            aria-label="Share study group"
          >
            <div className="w-11 h-11 rounded-full bg-black/40 backdrop-blur-md border border-white/20 flex items-center justify-center text-white group-hover:bg-black/60 transition-colors">
              <Share2 className="w-5 h-5 text-white" />
            </div>
            <span className="text-[10px] font-medium text-white mt-1 drop-shadow">Share</span>
          </button>

          {/* Vertical Reels Navigation Arrows */}
          <div className="flex flex-col gap-1.5 mt-2 pt-2 border-t border-white/20">
            <button
              onClick={handlePrev}
              title="Previous group (Up Arrow)"
              className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md hover:bg-white/30 flex items-center justify-center text-white transition-colors active:scale-90"
              aria-label="Previous study circle"
            >
              <ChevronUp className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              title="Next group (Down Arrow)"
              className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md hover:bg-white/30 flex items-center justify-center text-white transition-colors active:scale-90"
              aria-label="Next study circle"
            >
              <ChevronDown className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Helpful keyboard hint */}
      <div className="text-center text-xs text-slate-500 flex items-center justify-center gap-2">
        <span>💡 Tip: Use your keyboard <strong>Up / Down arrows</strong> to flip through study group reels!</span>
      </div>
    </div>
  );
};
