import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { StudySession } from '../types';
import {
  Calendar as CalendarIcon,
  Clock,
  MapPin,
  ExternalLink,
  Plus,
  Users,
  ChevronLeft,
  ChevronRight,
  Video,
} from 'lucide-react';
export const CalendarScheduleView: React.FC = () => {
  const {
    studySessions,
    studyGroups,
    currentUser,
    createStudySession,
    toggleSessionRSVP,
  } = useApp();

  const [selectedDate, setSelectedDate] = useState<string>('2026-11-13');
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);

  // Form states for new session
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState(currentUser.subjects[0] || 'Calculus I');
  const [groupId, setGroupId] = useState(studyGroups[0]?.id || '');
  const [date, setDate] = useState('2026-12-14');
  const [startTime, setStartTime] = useState('18:00');
  const [endTime, setEndTime] = useState('19:30');
  const [location, setLocation] = useState('Campus Library · Quiet Room 2');
  const [meetingLink, setMeetingLink] = useState('https://meet.google.com/new');
  const [description, setDescription] = useState('');

  // Days in November 2026 (matching simulated semester period)
  // Let's create an interactive mini-calendar for November 2026
  const daysInMonth = Array.from({ length: 31 }, (_, i) => {
    const dayNum = i + 1;
    const dateStr = `2026-12-${String(dayNum).padStart(2, '0')}`;
    const sessionsOnDay = studySessions.filter((s) => s.date === dateStr);
    return {
      dayNum,
      dateStr,
      sessions: sessionsOnDay,
    };
  });

  const sessionsForSelectedDate = studySessions.filter((s) => s.date === selectedDate);

  const handleCreateSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !date || !startTime) return;

    const linkedGroup = studyGroups.find((g) => g.id === groupId);

    createStudySession({
      title: title.trim(),
      subject,
      groupId: linkedGroup?.id || 'general',
      groupName: linkedGroup?.name || 'General Circle',
      date,
      startTime,
      endTime,
      location: location.trim(),
      meetingLink: meetingLink.trim() || undefined,
      description: description.trim(),
    });

    setTitle('');
    setDescription('');
    setIsScheduleModalOpen(false);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-['Outfit'] text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Shared Study Calendar
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Coordinate group problem sessions, midterms prep, and online reviews
          </p>
        </div>

        <button
          onClick={() => setIsScheduleModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 rounded-xl shadow-sm shadow-purple-600/20 transition-all active:scale-95 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Schedule Study Session</span>
        </button>
      </div>

      {/* Main Grid: Interactive Calendar on Left, Timeline Agenda on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Interactive Month Grid (7 cols on lg) */}
        <div className="lg:col-span-7 p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CalendarIcon className="w-5 h-5 text-purple-600" />
              <h2 className="font-['Outfit'] text-lg font-bold text-slate-900">
                December 2026
              </h2>
            </div>
            <span className="text-xs font-semibold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-lg">
              Fall Semester
            </span>
          </div>

          {/* Weekday headers */}
          <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-slate-400 py-1">
            <span>Sun</span>
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
          </div>

          {/* Days Grid (Nov 1 2026 is a Sunday) */}
          <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
            {daysInMonth.map(({ dayNum, dateStr, sessions }) => {
              const isSelected = dateStr === selectedDate;
              const hasSessions = sessions.length > 0;

              return (
                <button
                  key={dateStr}
                  onClick={() => setSelectedDate(dateStr)}
                  className={`min-h-[58px] sm:min-h-[66px] p-1.5 rounded-xl border flex flex-col justify-between text-left transition-all relative ${
                    isSelected
                      ? 'border-purple-600 bg-purple-50/70 shadow-sm ring-1 ring-purple-600'
                      : 'border-slate-100 bg-slate-50/40 hover:bg-slate-100 hover:border-slate-200'
                  }`}
                >
                  <span
                    className={`text-xs font-bold tabular-nums ${
                      isSelected ? 'text-purple-700' : 'text-slate-700'
                    }`}
                  >
                    {dayNum}
                  </span>

                  {hasSessions && (
                    <div className="space-y-0.5">
                      {sessions.slice(0, 2).map((s) => (
                        <div
                          key={s.id}
                          className="text-[9px] font-semibold text-purple-800 bg-purple-100/90 rounded px-1 py-0.2 truncate"
                        >
                          {s.startTime} {s.subject}
                        </div>
                      ))}
                      {sessions.length > 2 && (
                        <span className="text-[8px] font-bold text-slate-400 block text-right">
                          +{sessions.length - 2} more
                        </span>
                      )}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Day Agenda Timeline (5 cols on lg) */}
        <div className="lg:col-span-5 p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
          <div className="border-b border-slate-100 pb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-700">
              Selected Day Agenda
            </span>
            <h3 className="font-['Outfit'] text-lg font-bold text-slate-900 mt-0.5">
              {new Date(`${selectedDate}T00:00:00`).toLocaleDateString('en-US', {
                weekday: 'long',
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </h3>
          </div>

          <div className="space-y-3">
            {sessionsForSelectedDate.length === 0 ? (
              <div className="p-8 text-center rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <CalendarIcon className="w-8 h-8 text-slate-300 mx-auto" />
                <p className="text-xs font-semibold text-slate-700">No sessions on this day</p>
                <p className="text-[11px] text-slate-500">
                  Pick another day on the calendar or schedule a study meetup!
                </p>
                <button
                  onClick={() => {
                    setDate(selectedDate);
                    setIsScheduleModalOpen(true);
                  }}
                  className="mt-2 px-3 py-1.5 bg-purple-600 text-white rounded-lg text-xs font-semibold hover:bg-purple-700 transition-colors"
                >
                  Schedule for this day
                </button>
              </div>
            ) : (
              sessionsForSelectedDate.map((session) => {
                const isAttending = session.attendeeIds.includes(currentUser.id);
                return (
                  <div
                    key={session.id}
                    className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 hover:bg-purple-50/30 hover:border-purple-200 transition-all space-y-2.5"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-purple-700">{session.subject}</span>
                      <span className="text-slate-400 font-medium">{session.groupName}</span>
                    </div>

                    <h4 className="font-bold text-sm text-slate-900">
                      {session.title}
                    </h4>

                    {session.description && (
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {session.description}
                      </p>
                    )}

                    <div className="space-y-1 text-xs text-slate-600 pt-1">
                      <div className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="font-medium text-slate-800">
                          {session.startTime} - {session.endTime}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="truncate">{session.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>{session.attendeeIds.length} Classmates attending</span>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-200 flex items-center justify-between gap-2">
                      {session.meetingLink ? (
                        <a
                          href={session.meetingLink}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-1.5 text-xs text-blue-700 font-semibold hover:underline"
                        >
                          <Video className="w-3.5 h-3.5" />
                          <span>Join Online Meet</span>
                        </a>
                      ) : (
                        <span className="text-[11px] text-slate-400">In-person session</span>
                      )}

                      <button
                        onClick={() => toggleSessionRSVP(session.id)}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                          isAttending
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                            : 'bg-purple-600 text-white hover:bg-purple-700 shadow-sm shadow-purple-600/20'
                        }`}
                      >
                        {isAttending ? 'Attending ✓' : 'RSVP Join'}
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* Modal: Schedule Session */}
      {isScheduleModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-150">
            <h2 className="font-['Outfit'] text-xl font-bold text-slate-900 mb-1">
              Schedule Study Session
            </h2>
            <p className="text-xs text-slate-500 mb-4">
              Set up a group review, exam prep session, or collaborative homework sprint
            </p>

            <form onSubmit={handleCreateSession} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Session Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Calculus Midterm Mock Exam Solve-along"
                  className="w-full text-xs sm:text-sm px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-purple-500 focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Subject *
                  </label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-purple-500"
                  >
                    {currentUser.subjects.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                    <option value="General Study">General Study</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Associated Study Circle
                  </label>
                  <select
                    value={groupId}
                    onChange={(e) => setGroupId(e.target.value)}
                    className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-purple-500"
                  >
                    {studyGroups.map((g) => (
                      <option key={g.id} value={g.id}>{g.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-purple-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Start Time *
                  </label>
                  <input
                    type="time"
                    required
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-purple-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    End Time *
                  </label>
                  <input
                    type="time"
                    required
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-purple-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Location (Campus Room or Online) *
                </label>
                <input
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Science Library Room 204 or Google Meet"
                  className="w-full text-xs px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-purple-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Meeting Link (Google Meet / Zoom URL)
                </label>
                <input
                  type="url"
                  value={meetingLink}
                  onChange={(e) => setMeetingLink(e.target.value)}
                  placeholder="https://meet.google.com/..."
                  className="w-full text-xs px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-purple-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Agenda / Topics to Cover
                </label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="e.g. Solving past 2024 midterm derivatives and answering question 14."
                  className="w-full text-xs px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-purple-500 focus:bg-white resize-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsScheduleModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 rounded-xl shadow-sm transition-all"
                >
                  Confirm & Schedule
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
