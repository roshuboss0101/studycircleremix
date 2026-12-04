import React from 'react';
import { useApp } from '../context/AppContext';
import {
  calculateAssignmentProgress,
  getRecommendedGroups,
  formatDueBadge,
  getStudentGroupStatus,
} from '../utils/studyLogic';
import {
  Users,
  CheckCircle2,
  Calendar,
  Flame,
  ArrowRight,
  Clock,
  MapPin,
  ExternalLink,
  Plus,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  Film,
  BookOpen,
} from 'lucide-react';

export const DashboardView: React.FC = () => {
  const {
    currentUser,
    studyGroups,
    assignments,
    studySessions,
    joinRequests,
    setActiveTab,
    setIsCreateGroupOpen,
    setSelectedGroupForModal,
    respondToJoinRequest,
    updateAssignmentStatus,
    toggleSessionRSVP,
    setIsTeacherGuideOpen,
  } = useApp();

  // Compute metrics
  const myJoinedGroups = studyGroups.filter(
    (g) => g.ownerId === currentUser.id || g.currentMembers.some((m) => m.studentId === currentUser.id)
  );

  const myAssignments = assignments.filter((a) => a.assignedTo === currentUser.id);
  const progress = calculateAssignmentProgress(myAssignments);

  // Pending join requests for groups owned by currentUser
  const myOwnedGroupIds = studyGroups.filter((g) => g.ownerId === currentUser.id).map((g) => g.id);
  const pendingRequestsForMe = joinRequests.filter(
    (r) => myOwnedGroupIds.includes(r.groupId) && r.status === 'pending'
  );

  // Recommended groups
  const recommended = getRecommendedGroups(
    studyGroups,
    currentUser.subjects,
    currentUser.semester,
    currentUser.id
  ).slice(0, 3);

  // Upcoming sessions
  const upcomingSessions = studySessions
    .sort((a, b) => new Date(`${a.date}T${a.startTime}`).getTime() - new Date(`${b.date}T${b.startTime}`).getTime())
    .slice(0, 3);

  // Urgent pending assignments
  const pendingAssignments = myAssignments
    .filter((a) => a.status !== 'Completed')
    .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
    .slice(0, 4);

  return (
    <div className="space-y-8 pb-12">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-purple-700 via-indigo-700 to-blue-700 p-6 sm:p-8 text-white shadow-xl shadow-purple-900/10">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 text-purple-200 text-xs font-semibold uppercase tracking-wider">
              <span>{currentUser.college}</span>
              <span aria-hidden="true">·</span>
              <span>{currentUser.semester}</span>
            </div>
            <h1 className="font-['Outfit'] text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
              Welcome back, {currentUser.name}! 👋
            </h1>
            <p className="text-purple-100 text-sm sm:text-base leading-relaxed">
              Find study partners, conquer problem sets, and prepare for exams together with your classmates.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => setActiveTab('reels')}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-purple-700 font-semibold text-xs sm:text-sm hover:bg-purple-50 transition-all shadow-md active:scale-95"
            >
              <Film className="w-4 h-4 text-purple-600" />
              <span>Watch Reels Feed</span>
            </button>
            <button
              onClick={() => setIsCreateGroupOpen(true)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-purple-900/50 hover:bg-purple-900/70 text-white font-semibold text-xs sm:text-sm border border-purple-400/30 transition-all active:scale-95"
            >
              <Plus className="w-4 h-4" />
              <span>Create Circle</span>
            </button>
          </div>
        </div>

        {/* Subtle decorative circles */}
        <div className="absolute -right-12 -bottom-16 w-64 h-64 rounded-full bg-white/10 blur-2xl pointer-events-none" />
        <div className="absolute left-1/2 -top-24 w-80 h-80 rounded-full bg-indigo-500/20 blur-3xl pointer-events-none" />
      </div>

      {/* Pending Approval Alert for Group Owners (Interactive Request Management) */}
      {pendingRequestsForMe.length > 0 && (
        <div className="p-4 sm:p-5 rounded-xl bg-amber-50 border border-amber-200/80 shadow-sm animate-in fade-in">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center shrink-0 mt-0.5">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-amber-900">
                  {pendingRequestsForMe.length} Pending Join {pendingRequestsForMe.length === 1 ? 'Request' : 'Requests'} to Review!
                </h3>
                <p className="text-xs text-amber-800/90 mt-0.5">
                  Classmates have requested to join study groups that you own. Review and approve them below:
                </p>
                <div className="mt-3 space-y-2">
                  {pendingRequestsForMe.map((req) => (
                    <div
                      key={req.id}
                      className="p-3 bg-white rounded-lg border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                    >
                      <div className="flex items-center gap-2.5">
                        <img src={req.avatarUrl} alt={req.studentName} className="w-7 h-7 rounded-full bg-slate-100" />
                        <div>
                          <span className="font-semibold text-slate-900">{req.studentName}</span>
                          <span className="text-slate-500 text-[11px] ml-1.5">wants to join <strong className="text-slate-700">{req.groupName}</strong></span>
                          <p className="text-slate-600 italic text-[11px] mt-0.5">&ldquo;{req.message}&rdquo;</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
                        <button
                          onClick={() => respondToJoinRequest(req.id, 'approved')}
                          className="px-3 py-1.5 rounded-md bg-emerald-600 text-white font-medium hover:bg-emerald-700 transition-colors"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => respondToJoinRequest(req.id, 'rejected')}
                          className="px-3 py-1.5 rounded-md bg-slate-100 text-slate-700 font-medium hover:bg-slate-200 transition-colors"
                        >
                          Decline
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4 Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {/* Card 1: Active Groups */}
        <div className="p-5 rounded-xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between hover:border-purple-300 transition-colors">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">My Study Circles</span>
            <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 tabular-nums font-['Outfit']">
              {myJoinedGroups.length}
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Active collaborating groups
            </p>
          </div>
        </div>

        {/* Card 2: Assignment Progress */}
        <div className="p-5 rounded-xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between hover:border-indigo-300 transition-colors">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Assignments</span>
            <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 tabular-nums font-['Outfit']">
                {progress.percentComplete}%
              </span>
              <span className="text-xs text-slate-500 tabular-nums">
                ({progress.completed}/{progress.total} done)
              </span>
            </div>
            {/* Progress bar */}
            <div className="w-full bg-slate-100 rounded-full h-1.5 mt-2 overflow-hidden">
              <div
                className="bg-indigo-600 h-1.5 rounded-full transition-all duration-500"
                style={{ width: `${progress.percentComplete}%` }}
              />
            </div>
          </div>
        </div>

        {/* Card 3: Upcoming Study Sessions */}
        <div className="p-5 rounded-xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between hover:border-blue-300 transition-colors">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Scheduled Sessions</span>
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <Calendar className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 tabular-nums font-['Outfit']">
              {studySessions.length}
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Sessions this semester
            </p>
          </div>
        </div>

        {/* Card 4: Study Streak */}
        <div className="p-5 rounded-xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between hover:border-amber-300 transition-colors">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Study Streak</span>
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <Flame className="w-4 h-4 fill-amber-500 text-amber-500" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 tabular-nums font-['Outfit']">
              {currentUser.studyStreakDays} <span className="text-base font-medium text-slate-500">Days</span>
            </div>
            <p className="text-xs text-emerald-600 font-medium mt-1">
              Keep it up! Active this week
            </p>
          </div>
        </div>
      </div>

      {/* Main 2-Column Split: Upcoming Sessions & Assignment Tracker Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left Column: Upcoming Study Sessions */}
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-['Outfit'] text-lg font-bold text-slate-900">
                Upcoming Study Sessions
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Join live problem-solving and review calls
              </p>
            </div>
            <button
              onClick={() => setActiveTab('calendar')}
              className="text-xs font-semibold text-purple-700 hover:text-purple-800 flex items-center gap-1 transition-colors"
            >
              <span>View Calendar</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {upcomingSessions.map((session) => {
              const isAttending = session.attendeeIds.includes(currentUser.id);
              return (
                <div
                  key={session.id}
                  className="p-4 rounded-xl bg-slate-50/70 border border-slate-200/80 hover:bg-purple-50/30 hover:border-purple-200 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5 flex-1 min-w-0">
                    <div className="flex items-center gap-2 text-xs text-purple-700 font-semibold">
                      <span>{session.subject}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-slate-500 font-normal">{session.groupName}</span>
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 truncate">
                      {session.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 pt-0.5">
                      <span className="flex items-center gap-1 font-medium text-slate-700">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        {session.date} · {session.startTime} - {session.endTime}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        {session.location}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                    {session.meetingLink && (
                      <a
                        href={session.meetingLink}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors"
                        title="Open Meeting Link"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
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
            })}
          </div>
        </div>

        {/* Right Column: Assignment Overview */}
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-['Outfit'] text-lg font-bold text-slate-900">
                Assignment Deadlines
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Track status and tackle coursework on time
              </p>
            </div>
            <button
              onClick={() => setActiveTab('assignments')}
              className="text-xs font-semibold text-purple-700 hover:text-purple-800 flex items-center gap-1 transition-colors"
            >
              <span>Manage All</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {pendingAssignments.length === 0 ? (
              <div className="p-8 text-center rounded-xl bg-slate-50 border border-slate-200">
                <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
                <p className="text-sm font-semibold text-slate-800">All caught up!</p>
                <p className="text-xs text-slate-500 mt-1">No pending homework due this week.</p>
              </div>
            ) : (
              pendingAssignments.map((asg) => {
                const dueInfo = formatDueBadge(asg.dueDate, asg.dueTime);
                return (
                  <div
                    key={asg.id}
                    className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-200/80 hover:bg-slate-50 transition-colors flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <button
                        onClick={() => updateAssignmentStatus(asg.id, 'Completed')}
                        title="Mark Complete"
                        className="mt-0.5 w-5 h-5 rounded-md border border-slate-300 hover:border-emerald-500 hover:bg-emerald-50 text-transparent hover:text-emerald-600 flex items-center justify-center transition-colors shrink-0"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </button>
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2 text-slate-500 text-[11px]">
                          <span className="font-semibold text-purple-700">{asg.subject}</span>
                          <span aria-hidden="true">·</span>
                          <span className={dueInfo.isUrgent ? 'text-amber-600 font-semibold' : 'text-slate-500'}>
                            {dueInfo.label}
                          </span>
                        </div>
                        <h4 className="font-semibold text-slate-900 truncate">
                          {asg.title}
                        </h4>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <select
                        value={asg.status}
                        onChange={(e) => updateAssignmentStatus(asg.id, e.target.value as any)}
                        className="text-[11px] font-medium bg-white border border-slate-200 rounded-md px-2 py-1 text-slate-700 focus:outline-none focus:border-purple-500"
                      >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* Recommended Study Groups Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-['Outfit'] text-xl font-bold text-slate-900">
              Recommended Study Groups for You
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Matched based on your freshman semester and subjects ({currentUser.subjects.slice(0, 3).join(', ')})
            </p>
          </div>
          <button
            onClick={() => setActiveTab('explore')}
            className="text-xs font-semibold text-purple-700 hover:text-purple-800 flex items-center gap-1 transition-colors"
          >
            <span>Explore All Groups ({studyGroups.length})</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recommended.map((group) => {
            const status = getStudentGroupStatus(group, currentUser.id, joinRequests);
            return (
              <div
                key={group.id}
                className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm hover:shadow-md hover:border-purple-300 transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="font-semibold text-purple-700">{group.subject}</span>
                    <span>{group.semester}</span>
                  </div>

                  <h3 className="font-['Outfit'] font-bold text-base text-slate-900 line-clamp-1">
                    {group.name}
                  </h3>

                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {group.goal}
                  </p>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-slate-400" />
                      <span>{group.currentMembers.length} / {group.maxMembers} members</span>
                    </span>
                    <span className="truncate max-w-[140px] text-[11px] text-slate-400">
                      {group.meetingSchedule.split('·')[0]}
                    </span>
                  </div>
                </div>

                <div className="pt-2 flex items-center gap-2">
                  <button
                    onClick={() => setSelectedGroupForModal(group)}
                    className="flex-1 px-3 py-2 text-xs font-semibold rounded-lg bg-purple-50 text-purple-700 hover:bg-purple-100 transition-colors text-center"
                  >
                    View Details
                  </button>
                  <button
                    onClick={() => {
                      if (status === 'not_joined') {
                        setSelectedGroupForModal(group);
                      }
                    }}
                    disabled={status !== 'not_joined'}
                    className={`px-3 py-2 text-xs font-semibold rounded-lg transition-colors ${
                      status === 'member'
                        ? 'bg-slate-100 text-slate-500 cursor-default'
                        : status === 'pending'
                        ? 'bg-amber-50 text-amber-700 border border-amber-200'
                        : 'bg-purple-600 text-white hover:bg-purple-700 shadow-sm shadow-purple-600/20'
                    }`}
                  >
                    {status === 'member'
                      ? 'Member'
                      : status === 'pending'
                      ? 'Requested'
                      : 'Join'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
