import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { StudyGroup } from '../types';
import { getStudentGroupStatus, isGroupFull } from '../utils/studyLogic';
import {
  X,
  Users,
  Calendar,
  MapPin,
  Sparkles,
  Send,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Check,
  Share2,
} from 'lucide-react';

export const GroupDetailModal: React.FC = () => {
  const {
    selectedGroupForModal,
    setSelectedGroupForModal,
    currentUser,
    joinRequests,
    requestToJoin,
    respondToJoinRequest,
    showToast,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'overview' | 'members' | 'requests'>('overview');
  const [joinMessage, setJoinMessage] = useState('');
  const [isSending, setIsSending] = useState(false);

  if (!selectedGroupForModal) return null;

  const group = selectedGroupForModal;
  const isOwner = group.ownerId === currentUser.id;
  const status = getStudentGroupStatus(group, currentUser.id, joinRequests);
  const full = isGroupFull(group);

  // Pending requests for this group (visible to owner)
  const groupRequests = joinRequests.filter(
    (r) => r.groupId === group.id && r.status === 'pending'
  );

  const handleSendRequest = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    requestToJoin(group.id, joinMessage);
    setIsSending(false);
    setJoinMessage('');
  };

  const handleShare = () => {
    showToast(`StudyCircle invite link copied for "${group.name}"!`, 'success');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-150 my-8 space-y-6">
        
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold">
              <span className="text-purple-700">{group.subject}</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="text-slate-500">{group.semester}</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="text-slate-500">{group.meetingType}</span>
            </div>
            <h2 className="font-['Outfit'] text-xl sm:text-2xl font-extrabold text-slate-900">
              {group.name}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              title="Share Group"
              className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
            >
              <Share2 className="w-5 h-5" />
            </button>
            <button
              onClick={() => setSelectedGroupForModal(null)}
              className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab selection */}
        <div className="flex items-center gap-2 border-b border-slate-100 pb-2 text-xs">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-3 py-1.5 font-semibold rounded-lg transition-colors ${
              activeTab === 'overview'
                ? 'bg-purple-100 text-purple-800'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Overview & Details
          </button>
          <button
            onClick={() => setActiveTab('members')}
            className={`px-3 py-1.5 font-semibold rounded-lg transition-colors flex items-center gap-1.5 ${
              activeTab === 'members'
                ? 'bg-purple-100 text-purple-800'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <span>Member Roster</span>
            <span className="px-1.5 py-0.2 rounded-full bg-slate-200 text-slate-700 text-[10px]">
              {group.currentMembers.length}/{group.maxMembers}
            </span>
          </button>

          {isOwner && (
            <button
              onClick={() => setActiveTab('requests')}
              className={`px-3 py-1.5 font-semibold rounded-lg transition-colors flex items-center gap-1.5 ${
                activeTab === 'requests'
                  ? 'bg-purple-100 text-purple-800'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span>Join Requests</span>
              {groupRequests.length > 0 && (
                <span className="px-1.5 py-0.2 rounded-full bg-amber-500 text-white text-[10px] font-bold">
                  {groupRequests.length}
                </span>
              )}
            </button>
          )}
        </div>

        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-5 text-xs sm:text-sm">
            {/* Goal Callout */}
            <div className="p-4 rounded-2xl bg-purple-50/70 border border-purple-100 space-y-1.5">
              <div className="flex items-center gap-1.5 text-purple-700 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Primary Goal</span>
              </div>
              <p className="font-semibold text-slate-900 leading-relaxed">
                {group.goal}
              </p>
            </div>

            {/* Description */}
            <div className="space-y-1">
              <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider">
                About this study group
              </h4>
              <p className="text-slate-600 leading-relaxed">
                {group.description}
              </p>
            </div>

            {/* Meeting metadata */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Schedule</span>
                <p className="font-semibold text-slate-800 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-purple-600" />
                  <span>{group.meetingSchedule}</span>
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Location / Link</span>
                <p className="font-semibold text-slate-800 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-purple-600" />
                  <span className="truncate">{group.meetingLocation}</span>
                </p>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              {group.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 text-xs font-medium"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* Join status actions */}
            <div className="pt-4 border-t border-slate-100">
              {status === 'owner' ? (
                <div className="p-3 rounded-xl bg-purple-50 text-purple-800 flex items-center gap-2 text-xs font-semibold">
                  <ShieldCheck className="w-4 h-4 text-purple-600" />
                  <span>You created and manage this study circle as Circle Lead.</span>
                </div>
              ) : status === 'member' ? (
                <div className="p-3 rounded-xl bg-emerald-50 text-emerald-800 flex items-center gap-2 text-xs font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>You are an active member of this study group!</span>
                </div>
              ) : status === 'pending' ? (
                <div className="p-3 rounded-xl bg-amber-50 text-amber-800 flex items-center gap-2 text-xs font-semibold">
                  <Clock className="w-4 h-4 text-amber-600" />
                  <span>Your request to join this circle is pending approval from {group.ownerName}.</span>
                </div>
              ) : full ? (
                <div className="p-3 rounded-xl bg-slate-100 text-slate-600 text-xs font-semibold">
                  This study circle has reached its maximum capacity of {group.maxMembers} members.
                </div>
              ) : (
                <form onSubmit={handleSendRequest} className="space-y-3">
                  <label className="text-xs font-bold text-slate-800 block">
                    Introduce yourself to {group.ownerName} to request to join:
                  </label>
                  <textarea
                    rows={2}
                    value={joinMessage}
                    onChange={(e) => setJoinMessage(e.target.value)}
                    placeholder={`Hi ${group.ownerName}! I'm in ${currentUser.semester} taking ${group.subject}. I would love to join your study group!`}
                    className="w-full text-xs px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-purple-500 focus:bg-white resize-none"
                  />
                  <button
                    type="submit"
                    disabled={isSending}
                    className="w-full py-2.5 px-4 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-semibold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Join Request</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: MEMBER ROSTER */}
        {activeTab === 'members' && (
          <div className="space-y-3">
            <p className="text-xs text-slate-500">
              Students collaborating in this circle ({group.currentMembers.length} of {group.maxMembers}):
            </p>
            <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl overflow-hidden">
              {group.currentMembers.map((member) => (
                <div
                  key={member.studentId}
                  className="p-3.5 bg-white flex items-center justify-between gap-3 text-xs"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={member.avatarUrl}
                      alt={member.name}
                      className="w-9 h-9 rounded-full bg-slate-100 border border-slate-200"
                    />
                    <div>
                      <p className="font-bold text-slate-900">{member.name}</p>
                      <p className="text-[11px] text-slate-400">Joined {member.joinedAt}</p>
                    </div>
                  </div>

                  <span
                    className={`px-2.5 py-1 rounded-md text-[11px] font-semibold ${
                      member.role === 'owner'
                        ? 'bg-purple-100 text-purple-800'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {member.role === 'owner' ? 'Circle Lead' : 'Member'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: JOIN REQUESTS (OWNER ONLY) */}
        {activeTab === 'requests' && isOwner && (
          <div className="space-y-3">
            <p className="text-xs text-slate-500">
              Review and accept classmates who want to join your circle:
            </p>

            {groupRequests.length === 0 ? (
              <div className="p-8 text-center rounded-2xl bg-slate-50 border border-slate-200">
                <Check className="w-6 h-6 text-slate-300 mx-auto mb-1" />
                <p className="text-xs font-semibold text-slate-700">No pending join requests</p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  When other students request to join, you will review them here.
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {groupRequests.map((req) => (
                  <div
                    key={req.id}
                    className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2"
                  >
                    <div className="flex items-start justify-between gap-3 text-xs">
                      <div className="flex items-center gap-3">
                        <img
                          src={req.avatarUrl}
                          alt={req.studentName}
                          className="w-9 h-9 rounded-full bg-slate-100"
                        />
                        <div>
                          <h4 className="font-bold text-slate-900">{req.studentName}</h4>
                          <p className="text-[11px] text-slate-500">
                            {req.studentMajor} · {req.studentSemester}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => respondToJoinRequest(req.id, 'approved')}
                          className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-semibold text-xs hover:bg-emerald-700 transition-colors"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => respondToJoinRequest(req.id, 'rejected')}
                          className="px-3 py-1.5 rounded-lg bg-slate-200 text-slate-700 font-semibold text-xs hover:bg-slate-300 transition-colors"
                        >
                          Decline
                        </button>
                      </div>
                    </div>

                    <p className="text-xs text-slate-700 bg-white p-2.5 rounded-lg border border-slate-200 italic">
                      &ldquo;{req.message}&rdquo;
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
