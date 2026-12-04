import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Semester } from '../types';
import {
  User,
  GraduationCap,
  BookOpen,
  Flame,
  Award,
  Users,
  CheckCircle2,
  Edit3,
  Calendar,
  Sparkles,
  HelpCircle,
  RotateCcw,
} from 'lucide-react';

export const ProfileView: React.FC = () => {
  const {
    currentUser,
    updateProfile,
    resetDemoData,
    studyGroups,
    assignments,
    allStudents,
    switchStudent,
    setIsTeacherGuideOpen,
    setSelectedGroupForModal,
  } = useApp();

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [name, setName] = useState(currentUser.name);
  const [college, setCollege] = useState(currentUser.college);
  const [major, setMajor] = useState(currentUser.major);
  const [semester, setSemester] = useState<Semester>(currentUser.semester);
  const [bio, setBio] = useState(currentUser.bio);
  const [subjectsText, setSubjectsText] = useState(currentUser.subjects.join(', '));

  // Sync edit form state when active student changes or demo data is reset
  useEffect(() => {
    setName(currentUser.name);
    setCollege(currentUser.college);
    setMajor(currentUser.major);
    setSemester(currentUser.semester);
    setBio(currentUser.bio);
    setSubjectsText(currentUser.subjects.join(', '));
  }, [currentUser]);

  // Groups user belongs to
  const myGroups = studyGroups.filter(
    (g) => g.ownerId === currentUser.id || g.currentMembers.some((m) => m.studentId === currentUser.id)
  );

  // Completed assignments
  const completedAssignments = assignments.filter(
    (a) => a.assignedTo === currentUser.id && a.status === 'Completed'
  );

  const handleOpenEdit = () => {
    setName(currentUser.name);
    setCollege(currentUser.college);
    setMajor(currentUser.major);
    setSemester(currentUser.semester);
    setBio(currentUser.bio);
    setSubjectsText(currentUser.subjects.join(', '));
    setIsEditOpen(true);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const subjectsArray = subjectsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    updateProfile({
      name: name.trim(),
      college: college.trim(),
      major: major.trim(),
      semester,
      bio: bio.trim(),
      subjects: subjectsArray.length > 0 ? subjectsArray : currentUser.subjects,
    });
    setIsEditOpen(false);
  };

  return (
    <div className="space-y-8 pb-12 max-w-5xl mx-auto">
      {/* Profile Header Card */}
      <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm relative overflow-hidden">
        {/* Subtle top banner strip */}
        <div className="h-28 -mx-6 -mt-6 sm:-mx-8 sm:-mt-8 bg-gradient-to-r from-purple-700 via-indigo-600 to-blue-600 mb-6" />

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 -mt-16 sm:-mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4">
            <img
              src={currentUser.avatarUrl}
              alt={currentUser.name}
              className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl border-4 border-white shadow-xl bg-purple-50 object-cover"
            />
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h1 className="font-['Outfit'] text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  {currentUser.name}
                </h1>
                <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-purple-100 text-purple-700">
                  {currentUser.semester}
                </span>
              </div>
              <p className="text-xs sm:text-sm font-medium text-slate-600 flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-purple-600" />
                <span>{currentUser.major}</span>
                <span aria-hidden="true">·</span>
                <span>{currentUser.college}</span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={handleOpenEdit}
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Edit Profile</span>
            </button>
            <button
              onClick={() => setIsTeacherGuideOpen(true)}
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-purple-700 bg-purple-50 hover:bg-purple-100 rounded-xl transition-colors"
            >
              <HelpCircle className="w-3.5 h-3.5 text-purple-600" />
              <span>Demo Guide</span>
            </button>
            <button
              type="button"
              onClick={resetDemoData}
              title="Clear saved changes and restore default demo data"
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200/80 rounded-xl transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5 text-rose-600" />
              <span>Reset Demo Data</span>
            </button>
          </div>
        </div>

        {/* Bio */}
        <div className="mt-6 pt-6 border-t border-slate-100">
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl">
            {currentUser.bio}
          </p>
        </div>

        {/* Enrolled Subjects Tag List */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-1">
            Enrolled Classes:
          </span>
          {currentUser.subjects.map((subj) => (
            <span
              key={subj}
              className="px-3 py-1 text-xs font-semibold rounded-lg bg-purple-50 text-purple-700 border border-purple-100"
            >
              {subj}
            </span>
          ))}
        </div>
      </div>

      {/* 3 Metric Summary Boxes */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-extrabold text-slate-900 tabular-nums font-['Outfit']">
              {myGroups.length}
            </div>
            <p className="text-xs text-slate-500 font-medium">Study Circles Joined</p>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-extrabold text-slate-900 tabular-nums font-['Outfit']">
              {completedAssignments.length}
            </div>
            <p className="text-xs text-slate-500 font-medium">Assignments Completed</p>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
            <Flame className="w-6 h-6 fill-amber-500 text-amber-500" />
          </div>
          <div>
            <div className="text-2xl font-extrabold text-slate-900 tabular-nums font-['Outfit']">
              {currentUser.studyStreakDays} Days
            </div>
            <p className="text-xs text-slate-500 font-medium">Current Study Streak</p>
          </div>
        </div>
      </div>

      {/* Joined Study Groups */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-['Outfit'] text-xl font-bold text-slate-900">
            My Study Circles ({myGroups.length})
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {myGroups.map((group) => {
            const isOwner = group.ownerId === currentUser.id;
            return (
              <div
                key={group.id}
                onClick={() => setSelectedGroupForModal(group)}
                className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-purple-300 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between space-y-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-purple-700">{group.subject}</span>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded ${
                      isOwner ? 'bg-purple-100 text-purple-800' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {isOwner ? 'Circle Lead' : 'Member'}
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-900 text-base line-clamp-1">
                    {group.name}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-2">
                    {group.goal}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span>{group.meetingSchedule.split('·')[0]}</span>
                  <span>{group.currentMembers.length} Members</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Completed Assignments History */}
      <div className="space-y-4">
        <h2 className="font-['Outfit'] text-xl font-bold text-slate-900">
          Completed Assignments Log
        </h2>

        {completedAssignments.length === 0 ? (
          <div className="p-8 text-center bg-white rounded-2xl border border-slate-200">
            <p className="text-xs text-slate-500">No completed assignments yet. Check off items in Assignment Tracker!</p>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100 overflow-hidden shadow-sm">
            {completedAssignments.map((asg) => (
              <div key={asg.id} className="p-4 flex items-center justify-between gap-4 text-xs">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <div>
                    <h4 className="font-bold text-slate-800">{asg.title}</h4>
                    <span className="text-slate-400 text-[11px]">{asg.subject} · Due {asg.dueDate}</span>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 font-semibold text-[11px]">
                  Finished
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Student Profile Switcher Bar */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-purple-50 via-indigo-50 to-blue-50 border border-purple-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-bold text-purple-950">
            Switch Demo Student Account
          </h3>
          <p className="text-xs text-purple-800/80 mt-0.5">
            Test how StudyCircle looks for classmates with different majors (CS, BioMed, ECE)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {allStudents.map((s) => (
            <button
              key={s.id}
              onClick={() => switchStudent(s.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                s.id === currentUser.id
                  ? 'bg-purple-700 text-white shadow-sm'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-purple-100/50'
              }`}
            >
              {s.name}
            </button>
          ))}
        </div>
      </div>

      {/* Edit Profile Modal */}
      {isEditOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-150">
            <h2 className="font-['Outfit'] text-xl font-bold text-slate-900 mb-1">
              Edit Student Profile
            </h2>
            <p className="text-xs text-slate-500 mb-4">
              Update your college information, subjects, and study bio
            </p>

            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full text-xs px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-purple-500 focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    College / University *
                  </label>
                  <input
                    type="text"
                    required
                    value={college}
                    onChange={(e) => setCollege(e.target.value)}
                    className="w-full text-xs px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-purple-500 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Semester
                  </label>
                  <select
                    value={semester}
                    onChange={(e) => setSemester(e.target.value as Semester)}
                    className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-purple-500"
                  >
                    <option value="Semester 1">Semester 1</option>
                    <option value="Semester 2">Semester 2</option>
                    <option value="Semester 3">Semester 3</option>
                    <option value="Semester 4">Semester 4</option>
                    <option value="Semester 5">Semester 5</option>
                    <option value="Semester 6">Semester 6</option>
                    <option value="Semester 7">Semester 7</option>
                    <option value="Semester 8">Semester 8</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Major / Degree Track *
                </label>
                <input
                  type="text"
                  required
                  value={major}
                  onChange={(e) => setMajor(e.target.value)}
                  className="w-full text-xs px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-purple-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Enrolled Subjects (comma-separated)
                </label>
                <input
                  type="text"
                  value={subjectsText}
                  onChange={(e) => setSubjectsText(e.target.value)}
                  placeholder="Calculus I, Intro to Python, Digital Logic"
                  className="w-full text-xs px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-purple-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Study Bio / Introduction
                </label>
                <textarea
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full text-xs px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-purple-500 focus:bg-white resize-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsEditOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 rounded-xl shadow-sm transition-all"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
