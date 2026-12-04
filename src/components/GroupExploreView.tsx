import React from 'react';
import { useApp } from '../context/AppContext';
import { filterGroups, getStudentGroupStatus, isGroupFull } from '../utils/studyLogic';
import {
  Search,
  Filter,
  Plus,
  Users,
  Calendar,
  MapPin,
  Film,
  Sparkles,
  CheckCircle2,
  Clock,
  X,
} from 'lucide-react';

export const GroupExploreView: React.FC = () => {
  const {
    studyGroups,
    currentUser,
    joinRequests,
    searchQuery,
    setSearchQuery,
    selectedSubjectFilter,
    setSelectedSubjectFilter,
    selectedSemesterFilter,
    setSelectedSemesterFilter,
    selectedMeetingTypeFilter,
    setSelectedMeetingTypeFilter,
    setIsCreateGroupOpen,
    setSelectedGroupForModal,
    setActiveTab,
  } = useApp();

  const subjects = ['All', ...Array.from(new Set(studyGroups.map((g) => g.subject)))];
  const semesters = ['All', 'Semester 1', 'Semester 2', 'Semester 3', 'Semester 4'];
  const meetingTypes = ['All', 'Campus Library', 'Online (Google Meet)', 'Hybrid', 'Student Center'];

  const filtered = filterGroups(
    studyGroups,
    searchQuery,
    selectedSubjectFilter,
    selectedSemesterFilter,
    selectedMeetingTypeFilter
  );

  return (
    <div className="space-y-6 pb-12">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-['Outfit'] text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Explore Study Circles
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Browse through active college study groups or start your own circle
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveTab('reels')}
            className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-purple-700 bg-purple-50 hover:bg-purple-100 rounded-xl transition-colors"
          >
            <Film className="w-4 h-4 text-purple-600" />
            <span>Reels View</span>
          </button>
          <button
            onClick={() => setIsCreateGroupOpen(true)}
            className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 rounded-xl shadow-sm shadow-purple-600/20 transition-all active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Create Study Group</span>
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
        {/* Search input */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by group name, subject (e.g. Calculus), goal, or topic tags..."
            className="w-full pl-10 pr-10 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-purple-500 focus:bg-white transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Dropdowns row */}
        <div className="flex flex-wrap items-center gap-2.5 pt-1 text-xs">
          <div className="flex items-center gap-1.5 text-slate-500 font-medium">
            <Filter className="w-3.5 h-3.5" />
            <span>Filters:</span>
          </div>

          {/* Subject Filter */}
          <select
            value={selectedSubjectFilter}
            onChange={(e) => setSelectedSubjectFilter(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-700 font-medium focus:outline-none focus:border-purple-500"
          >
            <option value="All">All Subjects</option>
            {subjects.filter((s) => s !== 'All').map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>

          {/* Semester Filter */}
          <select
            value={selectedSemesterFilter}
            onChange={(e) => setSelectedSemesterFilter(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-700 font-medium focus:outline-none focus:border-purple-500"
          >
            <option value="All">All Semesters</option>
            {semesters.filter((s) => s !== 'All').map((sem) => (
              <option key={sem} value={sem}>{sem}</option>
            ))}
          </select>

          {/* Meeting Type Filter */}
          <select
            value={selectedMeetingTypeFilter}
            onChange={(e) => setSelectedMeetingTypeFilter(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-700 font-medium focus:outline-none focus:border-purple-500"
          >
            <option value="All">All Formats</option>
            {meetingTypes.filter((m) => m !== 'All').map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>

          {/* Reset Filters */}
          {(searchQuery || selectedSubjectFilter !== 'All' || selectedSemesterFilter !== 'All' || selectedMeetingTypeFilter !== 'All') && (
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedSubjectFilter('All');
                setSelectedSemesterFilter('All');
                setSelectedMeetingTypeFilter('All');
              }}
              className="text-purple-700 hover:text-purple-800 font-semibold underline ml-auto text-xs"
            >
              Reset all
            </button>
          )}
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs text-slate-500 px-1">
        <span>Showing <strong>{filtered.length}</strong> study circles</span>
      </div>

      {/* Grid of Study Groups */}
      {filtered.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-white border border-slate-200 space-y-3">
          <p className="text-slate-700 font-semibold text-sm">No study groups found</p>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Try adjusting your search keywords or filters, or be the first to start a circle for your class!
          </p>
          <button
            onClick={() => setIsCreateGroupOpen(true)}
            className="mt-2 px-4 py-2 bg-purple-600 text-white rounded-xl text-xs font-semibold hover:bg-purple-700 transition-colors inline-flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Create This Study Group</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((group) => {
            const status = getStudentGroupStatus(group, currentUser.id, joinRequests);
            const full = isGroupFull(group);
            const memberCount = group.currentMembers.length;
            const percentFilled = Math.round((memberCount / group.maxMembers) * 100);

            return (
              <div
                key={group.id}
                className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm hover:shadow-md hover:border-purple-300 transition-all flex flex-col justify-between space-y-4 group"
              >
                <div className="space-y-3">
                  {/* Top Subject & Semester line */}
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-purple-700">{group.subject}</span>
                    <span className="text-slate-400">{group.semester}</span>
                  </div>

                  {/* Title */}
                  <h3 className="font-['Outfit'] font-bold text-lg text-slate-900 group-hover:text-purple-950 transition-colors line-clamp-1">
                    {group.name}
                  </h3>

                  {/* Goal box */}
                  <div className="p-3 rounded-xl bg-purple-50/50 border border-purple-100/80 space-y-1">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-purple-700">Goal</p>
                    <p className="text-xs text-slate-700 line-clamp-2 leading-relaxed">
                      {group.goal}
                    </p>
                  </div>

                  {/* Meeting schedule & location */}
                  <div className="space-y-1.5 text-xs text-slate-600 pt-1">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">{group.meetingSchedule}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate text-slate-500">{group.meetingLocation}</span>
                    </div>
                  </div>

                  {/* Member Capacity Progress */}
                  <div className="pt-2">
                    <div className="flex items-center justify-between text-xs text-slate-500 mb-1.5">
                      <span className="flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-slate-400" />
                        <span>Members</span>
                      </span>
                      <span className="font-semibold text-slate-700 tabular-nums">
                        {memberCount} / {group.maxMembers}
                      </span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                      <div
                        className={`h-1.5 rounded-full ${
                          full ? 'bg-amber-500' : 'bg-purple-600'
                        }`}
                        style={{ width: `${percentFilled}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Card Action Buttons */}
                <div className="pt-3 border-t border-slate-100 flex items-center gap-2">
                  <button
                    onClick={() => setSelectedGroupForModal(group)}
                    className="flex-1 px-3 py-2 text-xs font-semibold rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors text-center"
                  >
                    Details & Roster
                  </button>

                  <button
                    onClick={() => {
                      if (status === 'not_joined') {
                        setSelectedGroupForModal(group);
                      }
                    }}
                    disabled={status !== 'not_joined'}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-xl transition-all ${
                      status === 'owner'
                        ? 'bg-purple-100 text-purple-700 cursor-default'
                        : status === 'member'
                        ? 'bg-emerald-50 text-emerald-700 cursor-default'
                        : status === 'pending'
                        ? 'bg-amber-50 text-amber-700 border border-amber-200'
                        : full
                        ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                        : 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:from-purple-700 hover:to-indigo-700 shadow-sm shadow-purple-600/20'
                    }`}
                  >
                    {status === 'owner'
                      ? 'Owner'
                      : status === 'member'
                      ? 'Member'
                      : status === 'pending'
                      ? 'Pending'
                      : full
                      ? 'Full'
                      : 'Join'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
