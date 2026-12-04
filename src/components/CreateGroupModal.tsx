import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Semester } from '../types';
import { X, Users, Sparkles, Calendar, MapPin, Tag } from 'lucide-react';

export const CreateGroupModal: React.FC = () => {
  const { isCreateGroupOpen, setIsCreateGroupOpen, createStudyGroup, currentUser } = useApp();

  const [name, setName] = useState('');
  const [subject, setSubject] = useState(currentUser.subjects[0] || 'Calculus I');
  const [semester, setSemester] = useState<Semester>(currentUser.semester);
  const [goal, setGoal] = useState('');
  const [description, setDescription] = useState('');
  const [meetingSchedule, setMeetingSchedule] = useState('Tue & Thu · 6:30 PM - 8:00 PM');
  const [meetingType, setMeetingType] = useState<
    'Hybrid' | 'Online (Google Meet)' | 'Campus Library' | 'Student Center'
  >('Campus Library');
  const [meetingLocation, setMeetingLocation] = useState('Main Library · Study Pod C');
  const [maxMembers, setMaxMembers] = useState(6);
  const [tagsInput, setTagsInput] = useState('Midterms, Practice Problems, Exam Prep');

  if (!isCreateGroupOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !goal.trim()) return;

    const tags = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    createStudyGroup({
      name: name.trim(),
      subject,
      semester,
      goal: goal.trim(),
      description: description.trim() || `Study circle for ${subject} focused on collaborative learning.`,
      meetingSchedule: meetingSchedule.trim(),
      meetingType,
      meetingLocation: meetingLocation.trim(),
      maxMembers,
      tags: tags.length > 0 ? tags : ['StudyGroup', subject],
    });

    // Reset
    setName('');
    setGoal('');
    setDescription('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-150 my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h2 className="font-['Outfit'] text-xl sm:text-2xl font-bold text-slate-900">
              Create New Study Circle
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Form a collaborative study team for your college courses
            </p>
          </div>
          <button
            onClick={() => setIsCreateGroupOpen(false)}
            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 pt-4">
          {/* Group Name */}
          <div>
            <label className="text-xs font-bold text-slate-800 block mb-1">
              Circle Name *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Calculus I Midterm Warriors"
              className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-purple-500 focus:bg-white"
            />
          </div>

          {/* Subject & Semester row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-slate-800 block mb-1">
                Subject *
              </label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full text-xs px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-purple-500"
              >
                {currentUser.subjects.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
                <option value="Calculus I">Calculus I</option>
                <option value="Intro to Programming (Python)">Intro to Programming (Python)</option>
                <option value="General Chemistry">General Chemistry</option>
                <option value="Physics I">Physics I</option>
                <option value="Digital Logic">Digital Logic</option>
                <option value="Academic Writing">Academic Writing</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-800 block mb-1">
                Semester *
              </label>
              <select
                value={semester}
                onChange={(e) => setSemester(e.target.value as Semester)}
                className="w-full text-xs px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-purple-500"
              >
                <option value="Semester 1">Semester 1</option>
                <option value="Semester 2">Semester 2</option>
                <option value="Semester 3">Semester 3</option>
                <option value="Semester 4">Semester 4</option>
              </select>
            </div>
          </div>

          {/* Primary Goal */}
          <div>
            <label className="text-xs font-bold text-slate-800 block mb-1 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-purple-600" />
              <span>Primary Circle Goal *</span>
            </label>
            <input
              type="text"
              required
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              placeholder="e.g. Score an A on Midterm 1 by solving 100+ past exam derivative problems together."
              className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-purple-500 focus:bg-white"
            />
          </div>

          {/* Meeting Schedule & Format */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-slate-800 block mb-1 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-slate-500" />
                <span>Meeting Schedule *</span>
              </label>
              <input
                type="text"
                required
                value={meetingSchedule}
                onChange={(e) => setMeetingSchedule(e.target.value)}
                placeholder="e.g. Tuesdays & Thursdays · 6:30 PM - 8:00 PM"
                className="w-full text-xs px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-purple-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-800 block mb-1">
                Meeting Format *
              </label>
              <select
                value={meetingType}
                onChange={(e) => setMeetingType(e.target.value as any)}
                className="w-full text-xs px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-purple-500"
              >
                <option value="Campus Library">Campus Library</option>
                <option value="Online (Google Meet)">Online (Google Meet)</option>
                <option value="Hybrid">Hybrid (Online & In-Person)</option>
                <option value="Student Center">Student Center</option>
              </select>
            </div>
          </div>

          {/* Location / Meet Link */}
          <div>
            <label className="text-xs font-bold text-slate-800 block mb-1 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-slate-500" />
              <span>Location / Meeting Link *</span>
            </label>
            <input
              type="text"
              required
              value={meetingLocation}
              onChange={(e) => setMeetingLocation(e.target.value)}
              placeholder="e.g. Science Library Room 204 or meet.google.com/xyz"
              className="w-full text-xs px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-purple-500 focus:bg-white"
            />
          </div>

          {/* Max Members & Tags */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-slate-800 block mb-1 flex items-center gap-1">
                <Users className="w-3.5 h-3.5 text-slate-500" />
                <span>Max Members: {maxMembers}</span>
              </label>
              <input
                type="range"
                min={3}
                max={12}
                value={maxMembers}
                onChange={(e) => setMaxMembers(Number(e.target.value))}
                className="w-full accent-purple-600 mt-2"
              />
              <span className="text-[10px] text-slate-400 block mt-1">
                Optimal study groups have 4 to 8 members
              </span>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-800 block mb-1 flex items-center gap-1">
                <Tag className="w-3.5 h-3.5 text-slate-500" />
                <span>Topic Tags (comma-separated)</span>
              </label>
              <input
                type="text"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
                placeholder="Limits, Integrals, Midterm"
                className="w-full text-xs px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-purple-500 focus:bg-white"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="text-xs font-bold text-slate-800 block mb-1">
              Description & Study Routine
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Share how you plan to conduct sessions, work on assignments, or prepare for tests..."
              className="w-full text-xs px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-purple-500 focus:bg-white resize-none"
            />
          </div>

          {/* Action buttons */}
          <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setIsCreateGroupOpen(false)}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 text-xs font-semibold text-white bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 rounded-xl shadow-md shadow-purple-600/20 transition-all active:scale-95"
            >
              Launch Study Circle
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
