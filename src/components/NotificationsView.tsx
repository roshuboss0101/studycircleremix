import React from 'react';
import { Bell } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const NotificationsView: React.FC = () => {
  const { currentUser, studyGroups, joinRequests, respondToJoinRequest } = useApp();
  const requests = joinRequests.filter((request) => request.status === 'pending' &&
    studyGroups.some((group) => group.id === request.groupId && group.ownerId === currentUser.id));

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="border-b border-zinc-200 pb-7">
        <p className="text-xs uppercase tracking-wider font-semibold text-zinc-500">Your updates</p>
        <h1 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950">Notifications</h1>
        <p className="mt-2 text-sm text-zinc-500">Review requests to join your study circles.</p>
      </div>
      {requests.length === 0 ? (
        <div className="rounded-xl border border-zinc-200 bg-white p-10 text-center text-zinc-500">
          <Bell className="w-6 h-6 mx-auto mb-3 text-zinc-400" />
          <p className="font-semibold text-zinc-900">You're all caught up</p>
          <p className="mt-1 text-sm">New join requests will appear here.</p>
        </div>
      ) : (
        <div className="rounded-xl border border-zinc-200 bg-white divide-y divide-zinc-200">
          {requests.map((request) => (
            <div key={request.id} className="p-5 sm:p-6 flex flex-col sm:flex-row gap-4 sm:items-center">
              <img src={request.avatarUrl} alt="" className="w-10 h-10 rounded-full bg-zinc-100" />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-zinc-600"><strong className="text-zinc-950">{request.studentName}</strong> wants to join <strong className="text-zinc-950">{request.groupName}</strong></p>
                <p className="mt-1 text-sm text-zinc-500">{request.message}</p>
              </div>
              <div className="flex gap-2 shrink-0">
                <button onClick={() => respondToJoinRequest(request.id, 'approved')} className="px-4 py-2 rounded-lg bg-zinc-900 text-white text-xs font-semibold hover:bg-zinc-700">Approve</button>
                <button onClick={() => respondToJoinRequest(request.id, 'rejected')} className="px-4 py-2 rounded-lg border border-zinc-200 text-zinc-700 text-xs font-semibold hover:bg-zinc-50">Decline</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
