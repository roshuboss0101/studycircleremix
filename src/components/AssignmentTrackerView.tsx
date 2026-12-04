import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Assignment, AssignmentStatus, AssignmentPriority } from '../types';
import { calculateAssignmentProgress, formatDueBadge } from '../utils/studyLogic';
import {
  CheckSquare,
  Plus,
  Clock,
  Calendar,
  AlertCircle,
  Trash2,
  CheckCircle2,
  Circle,
  Filter,
  Check,
  Sparkles,
} from 'lucide-react';

export const AssignmentTrackerView: React.FC = () => {
  const {
    assignments,
    currentUser,
    studyGroups,
    createAssignment,
    updateAssignmentStatus,
    deleteAssignment,
  } = useApp();

  const [activeStatusTab, setActiveStatusTab] = useState<'All' | AssignmentStatus>('All');
  const [selectedSubjectFilter, setSelectedSubjectFilter] = useState('All');
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);

  // Form states for creating an assignment
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState(currentUser.subjects[0] || 'Calculus I');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [dueTime, setDueTime] = useState('23:59');
  const [priority, setPriority] = useState<AssignmentPriority>('Medium');
  const [linkedGroupId, setLinkedGroupId] = useState('');

  const myAssignments = assignments.filter((a) => a.assignedTo === currentUser.id);
  const progress = calculateAssignmentProgress(myAssignments);

  // Available subjects
  const allSubjects = ['All', ...Array.from(new Set(myAssignments.map((a) => a.subject)))];

  const filteredAssignments = myAssignments.filter((a) => {
    const matchesStatus = activeStatusTab === 'All' || a.status === activeStatusTab;
    const matchesSubject = selectedSubjectFilter === 'All' || a.subject === selectedSubjectFilter;
    return matchesStatus && matchesSubject;
  });

  const handleCreateAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !dueDate) return;

    const linkedGroup = studyGroups.find((g) => g.id === linkedGroupId);

    createAssignment({
      title: title.trim(),
      subject,
      description: description.trim(),
      dueDate,
      dueTime,
      priority,
      status: 'Pending',
      groupId: linkedGroup?.id,
      groupName: linkedGroup?.name,
    });

    // Reset
    setTitle('');
    setDescription('');
    setDueDate('');
    setIsNewModalOpen(false);
  };

  const priorityClasses: Record<AssignmentPriority, string> = {
    High: 'text-red-700 bg-red-50 border-red-200',
    Medium: 'text-amber-700 bg-amber-50 border-amber-200',
    Low: 'text-blue-700 bg-blue-50 border-blue-200',
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Header & Metrics */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-['Outfit'] text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Assignment Tracker
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Organize coursework, track deadlines, and sync with your study groups
          </p>
        </div>

        <button
          onClick={() => setIsNewModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 rounded-xl shadow-sm shadow-purple-600/20 transition-all active:scale-95 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Assignment</span>
        </button>
      </div>

      {/* Progress Card */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-purple-700">
              Semester Coursework Progress
            </span>
            <div className="flex items-baseline gap-3 mt-1">
              <span className="text-3xl font-extrabold text-slate-900 font-['Outfit'] tabular-nums">
                {progress.percentComplete}% Completed
              </span>
              <span className="text-xs text-slate-500 tabular-nums">
                ({progress.completed} of {progress.total} tasks finished)
              </span>
            </div>
          </div>

          {/* Micro breakdown counters */}
          <div className="flex items-center gap-4 text-xs font-medium text-slate-600">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-300 inline-block" />
              <span>Pending: <strong className="tabular-nums text-slate-900">{progress.pending}</strong></span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" />
              <span>In Progress: <strong className="tabular-nums text-slate-900">{progress.inProgress}</strong></span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
              <span>Done: <strong className="tabular-nums text-slate-900">{progress.completed}</strong></span>
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
          <div
            className="bg-gradient-to-r from-purple-600 to-emerald-500 h-2.5 rounded-full transition-all duration-500"
            style={{ width: `${progress.percentComplete}%` }}
          />
        </div>
      </div>

      {/* Status Segmented Tabs & Subject Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-2.5 rounded-2xl border border-slate-200 shadow-sm">
        {/* Status segmented buttons */}
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
          {(['All', 'Pending', 'In Progress', 'Completed'] as const).map((tab) => {
            const isActive = activeStatusTab === tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveStatusTab(tab)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap transition-colors ${
                  isActive
                    ? 'bg-purple-700 text-white shadow-sm font-semibold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Subject dropdown */}
        <div className="flex items-center gap-2 text-xs">
          <span className="text-slate-400 font-medium hidden sm:inline">Subject:</span>
          <select
            value={selectedSubjectFilter}
            onChange={(e) => setSelectedSubjectFilter(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-700 font-medium focus:outline-none focus:border-purple-500"
          >
            {allSubjects.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Assignments List */}
      <div className="space-y-3">
        {filteredAssignments.length === 0 ? (
          <div className="p-12 text-center rounded-2xl bg-white border border-slate-200 space-y-2">
            <CheckSquare className="w-8 h-8 text-slate-300 mx-auto" />
            <p className="text-sm font-semibold text-slate-800">No assignments found</p>
            <p className="text-xs text-slate-500">
              {activeStatusTab !== 'All'
                ? `You don't have any assignments marked as "${activeStatusTab}".`
                : 'Click "Add New Assignment" above to log your first homework or problem set!'}
            </p>
          </div>
        ) : (
          filteredAssignments.map((asg) => {
            const dueInfo = formatDueBadge(asg.dueDate, asg.dueTime);
            const isDone = asg.status === 'Completed';

            return (
              <div
                key={asg.id}
                className={`p-4 rounded-xl bg-white border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  isDone
                    ? 'border-slate-200 bg-slate-50/50 opacity-80'
                    : 'border-slate-200 hover:border-purple-300 shadow-sm'
                }`}
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  {/* Complete checkbox trigger */}
                  <button
                    onClick={() =>
                      updateAssignmentStatus(
                        asg.id,
                        isDone ? 'Pending' : 'Completed'
                      )
                    }
                    className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center transition-colors shrink-0 ${
                      isDone
                        ? 'bg-emerald-600 border-emerald-600 text-white'
                        : 'border-slate-300 hover:border-purple-500'
                    }`}
                    aria-label={`Toggle completion for ${asg.title}`}
                  >
                    {isDone && <Check className="w-3.5 h-3.5" />}
                  </button>

                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-bold text-purple-700">{asg.subject}</span>
                      <span aria-hidden="true" className="text-slate-300">·</span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${priorityClasses[asg.priority]}`}>
                        {asg.priority} Priority
                      </span>
                      {asg.groupName && (
                        <>
                          <span aria-hidden="true" className="text-slate-300">·</span>
                          <span className="text-slate-500 text-[11px] font-medium">
                            Linked: {asg.groupName}
                          </span>
                        </>
                      )}
                    </div>

                    <h3 className={`text-sm font-bold text-slate-900 ${isDone ? 'line-through text-slate-500' : ''}`}>
                      {asg.title}
                    </h3>

                    {asg.description && (
                      <p className="text-xs text-slate-600 leading-relaxed max-w-2xl">
                        {asg.description}
                      </p>
                    )}

                    <div className="flex items-center gap-3 text-xs pt-0.5">
                      <span className={`flex items-center gap-1 font-medium ${
                        dueInfo.isOverdue
                          ? 'text-red-600 font-semibold'
                          : dueInfo.isUrgent
                          ? 'text-amber-600 font-semibold'
                          : 'text-slate-500'
                      }`}>
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        <span>Due: {asg.dueDate} {asg.dueTime && `· ${asg.dueTime}`} ({dueInfo.label})</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Actions: Status Select & Delete */}
                <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                  <select
                    value={asg.status}
                    onChange={(e) => updateAssignmentStatus(asg.id, e.target.value as AssignmentStatus)}
                    className="text-xs font-semibold bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-700 focus:outline-none focus:border-purple-500"
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>

                  <button
                    onClick={() => deleteAssignment(asg.id)}
                    title="Delete Assignment"
                    className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Modal: Create Assignment */}
      {isNewModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-150">
            <h2 className="font-['Outfit'] text-xl font-bold text-slate-900 mb-1">
              Add New Course Assignment
            </h2>
            <p className="text-xs text-slate-500 mb-4">
              Keep track of deadlines, problem sets, and lab checkpoints
            </p>

            <form onSubmit={handleCreateAssignment} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Assignment Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Calculus I - Homework Set 4"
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
                    Priority
                  </label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as AssignmentPriority)}
                    className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-purple-500"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Due Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-purple-500"
                  >
                  </input>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Due Time
                  </label>
                  <input
                    type="time"
                    value={dueTime}
                    onChange={(e) => setDueTime(e.target.value)}
                    className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-purple-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Link with Study Group (Optional)
                </label>
                <select
                  value={linkedGroupId}
                  onChange={(e) => setLinkedGroupId(e.target.value)}
                  className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-purple-500"
                >
                  <option value="">None (Personal Task)</option>
                  {studyGroups.map((g) => (
                    <option key={g.id} value={g.id}>{g.name} ({g.subject})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Description / Specific Problem Numbers
                </label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="e.g. Problems 12-25 on page 94. Focus on integration by parts."
                  className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-purple-500 focus:bg-white resize-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsNewModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 rounded-xl shadow-sm transition-all"
                >
                  Save Assignment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
