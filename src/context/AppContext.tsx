import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  StudentProfile,
  StudyGroup,
  Assignment,
  StudySession,
  JoinRequest,
  ActiveTab,
  AssignmentStatus,
  Semester,
} from '../types';
import {
  DEMO_STUDENTS,
  INITIAL_STUDY_GROUPS,
  INITIAL_JOIN_REQUESTS,
  INITIAL_ASSIGNMENTS,
  INITIAL_STUDY_SESSIONS,
} from '../data/mockData';

interface ToastNotification {
  id: string;
  message: string;
  type: 'success' | 'info' | 'error';
}

interface AppContextType {
  currentUser: StudentProfile;
  hasSelectedStudent: boolean;
  allStudents: StudentProfile[];
  switchStudent: (studentId: string) => void;
  createDemoStudent: (profile: Pick<StudentProfile, 'name' | 'college' | 'major' | 'semester' | 'subjects'>) => void;
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  studyGroups: StudyGroup[];
  joinRequests: JoinRequest[];
  assignments: Assignment[];
  studySessions: StudySession[];
  
  // Group actions
  createStudyGroup: (groupData: {
    name: string;
    subject: string;
    semester: Semester;
    goal: string;
    description: string;
    meetingSchedule: string;
    meetingType: 'Hybrid' | 'Online (Google Meet)' | 'Campus Library' | 'Student Center';
    meetingLocation: string;
    maxMembers: number;
    tags: string[];
  }) => void;
  requestToJoin: (groupId: string, message: string) => void;
  respondToJoinRequest: (requestId: string, decision: 'approved' | 'rejected') => void;
  
  // Assignment actions
  createAssignment: (asgData: Omit<Assignment, 'id' | 'assignedTo'>) => void;
  updateAssignmentStatus: (assignmentId: string, status: AssignmentStatus) => void;
  deleteAssignment: (assignmentId: string) => void;
  
  // Study session actions
  createStudySession: (sessionData: Omit<StudySession, 'id' | 'hostId' | 'hostName' | 'attendeeIds'>) => void;
  toggleSessionRSVP: (sessionId: string) => void;
  
  // Profile & Demo Reset
  updateProfile: (updated: Partial<StudentProfile>) => void;
  resetDemoData: () => void;
  
  // Filter and modal states
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedSubjectFilter: string;
  setSelectedSubjectFilter: (s: string) => void;
  selectedSemesterFilter: string;
  setSelectedSemesterFilter: (s: string) => void;
  selectedMeetingTypeFilter: string;
  setSelectedMeetingTypeFilter: (m: string) => void;
  isCreateGroupOpen: boolean;
  setIsCreateGroupOpen: (open: boolean) => void;
  selectedGroupForModal: StudyGroup | null;
  setSelectedGroupForModal: (g: StudyGroup | null) => void;
  isTeacherGuideOpen: boolean;
  setIsTeacherGuideOpen: (open: boolean) => void;
  
  // Toasts
  toast: ToastNotification | null;
  showToast: (message: string, type?: 'success' | 'info' | 'error') => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEY_PREFIX = 'studycircle_app_v1_';

const STORAGE_KEYS = {
  students: `${STORAGE_KEY_PREFIX}students`,
  currentUserId: `${STORAGE_KEY_PREFIX}current_user_id`,
  groups: `${STORAGE_KEY_PREFIX}groups`,
  requests: `${STORAGE_KEY_PREFIX}requests`,
  assignments: `${STORAGE_KEY_PREFIX}assignments`,
  sessions: `${STORAGE_KEY_PREFIX}sessions`,
} as const;

function loadFromStorage<T>(key: string, fallback: T, validate?: (val: unknown) => val is T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null || raw === '') {
      return fallback;
    }
    const parsed: unknown = JSON.parse(raw);
    if (validate && !validate(parsed)) {
      return fallback;
    }
    return parsed as T;
  } catch {
    return fallback;
  }
}

function loadStringFromStorage(key: string, fallback: string): string {
  try {
    const raw = window.localStorage.getItem(key);
    return raw && raw.trim().length > 0 ? raw : fallback;
  } catch {
    return fallback;
  }
}

function saveToStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Keep user-created demo accounts while removing the original preset accounts.
  const [allStudents, setAllStudents] = useState<StudentProfile[]>(() =>
    loadFromStorage<StudentProfile[]>(STORAGE_KEYS.students, [], Array.isArray)
      .filter((student) => !['student-1', 'student-2', 'student-3'].includes(student.id))
  );

  // Current active student
  const [currentUserId, setCurrentUserId] = useState<string>(() =>
    loadStringFromStorage(STORAGE_KEYS.currentUserId, '')
  );

  const currentUser = allStudents.find((s) => s.id === currentUserId) || allStudents[0] || DEMO_STUDENTS[0];

  // Active navigation tab
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');

  // Study Groups
  const [studyGroups, setStudyGroups] = useState<StudyGroup[]>(() =>
    loadFromStorage<StudyGroup[]>(STORAGE_KEYS.groups, INITIAL_STUDY_GROUPS, Array.isArray)
  );

  // Join Requests
  const [joinRequests, setJoinRequests] = useState<JoinRequest[]>(() =>
    loadFromStorage<JoinRequest[]>(STORAGE_KEYS.requests, INITIAL_JOIN_REQUESTS, Array.isArray)
  );

  // Assignments
  const [assignments, setAssignments] = useState<Assignment[]>(() =>
    loadFromStorage<Assignment[]>(STORAGE_KEYS.assignments, INITIAL_ASSIGNMENTS, Array.isArray)
  );

  // Study Sessions
  const [studySessions, setStudySessions] = useState<StudySession[]>(() =>
    loadFromStorage<StudySession[]>(STORAGE_KEYS.sessions, INITIAL_STUDY_SESSIONS, Array.isArray)
  );

  // Filtering states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubjectFilter, setSelectedSubjectFilter] = useState('All');
  const [selectedSemesterFilter, setSelectedSemesterFilter] = useState('All');
  const [selectedMeetingTypeFilter, setSelectedMeetingTypeFilter] = useState('All');

  // Modals
  const [isCreateGroupOpen, setIsCreateGroupOpen] = useState(false);
  const [selectedGroupForModal, setSelectedGroupForModal] = useState<StudyGroup | null>(null);
  const [isTeacherGuideOpen, setIsTeacherGuideOpen] = useState(false);

  // Toast
  const [toast, setToast] = useState<ToastNotification | null>(null);

  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    const newToast = { id: String(Date.now()), message, type };
    setToast(newToast);
    setTimeout(() => {
      setToast((current) => (current?.id === newToast.id ? null : current));
    }, 3500);
  };

  // Automatically sync all changes to browser localStorage
  useEffect(() => {
    saveToStorage(STORAGE_KEYS.students, allStudents);
  }, [allStudents]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.currentUserId, currentUserId);
    } catch {
      // Ignore storage errors gracefully
    }
  }, [currentUserId]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.groups, studyGroups);
  }, [studyGroups]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.requests, joinRequests);
  }, [joinRequests]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.assignments, assignments);
  }, [assignments]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.sessions, studySessions);
  }, [studySessions]);

  // Keep modal group in sync with latest studyGroups state
  const activeSelectedGroup = selectedGroupForModal
    ? studyGroups.find((g) => g.id === selectedGroupForModal.id) || selectedGroupForModal
    : null;

  // Switch student
  const switchStudent = (studentId: string) => {
    setCurrentUserId(studentId);
    const target = allStudents.find((s) => s.id === studentId);
    if (target) {
      showToast(`Switched account to ${target.name} (${target.major})`, 'info');
    }
  };

  const createDemoStudent = (profile: Pick<StudentProfile, 'name' | 'college' | 'major' | 'semester' | 'subjects'>) => {
    const id = `student-${crypto.randomUUID()}`;
    const student: StudentProfile = {
      id, ...profile, email: '', bio: '', studyStreakDays: 0,
      avatarUrl: `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(id)}`,
    };
    setAllStudents((students) => [...students, student]);
    setCurrentUserId(id);
  };

  // Update profile and propagate name/avatar updates to groups, requests, and sessions
  const updateProfile = (updated: Partial<StudentProfile>) => {
    const targetId = currentUser.id;
    const nextName = updated.name ?? currentUser.name;
    const nextAvatar = updated.avatarUrl ?? currentUser.avatarUrl;

    setAllStudents((prev) =>
      prev.map((s) => (s.id === targetId ? { ...s, ...updated } : s))
    );

    if (updated.name !== undefined || updated.avatarUrl !== undefined) {
      setStudyGroups((prev) =>
        prev.map((g) => ({
          ...g,
          ownerName: g.ownerId === targetId ? nextName : g.ownerName,
          ownerAvatar: g.ownerId === targetId ? nextAvatar : g.ownerAvatar,
          currentMembers: g.currentMembers.map((m) =>
            m.studentId === targetId
              ? { ...m, name: nextName, avatarUrl: nextAvatar }
              : m
          ),
        }))
      );

      setJoinRequests((prev) =>
        prev.map((r) =>
          r.studentId === targetId
            ? {
                ...r,
                studentName: nextName,
                avatarUrl: nextAvatar,
                studentMajor: updated.major ?? r.studentMajor,
                studentSemester: updated.semester ?? r.studentSemester,
              }
            : r
        )
      );

      setStudySessions((prev) =>
        prev.map((s) =>
          s.hostId === targetId ? { ...s, hostName: nextName } : s
        )
      );
    }

    showToast('Profile updated and saved!', 'success');
  };

  // Reset all data back to mockData.ts defaults and clear saved localStorage state
  const resetDemoData = () => {
    try {
      Object.values(STORAGE_KEYS).forEach((key) => {
        if (key !== STORAGE_KEYS.students && key !== STORAGE_KEYS.currentUserId) {
          window.localStorage.removeItem(key);
        }
      });
    } catch {
      // Ignore storage errors gracefully
    }

    // Preserve locally created accounts when resetting the sample study data.
    setStudyGroups(INITIAL_STUDY_GROUPS);
    setJoinRequests(INITIAL_JOIN_REQUESTS);
    setAssignments(INITIAL_ASSIGNMENTS);
    setStudySessions(INITIAL_STUDY_SESSIONS);
    setSelectedGroupForModal(null);
    showToast('Demo data restored to defaults!', 'info');
  };

  // Create study group
  const createStudyGroup = (groupData: {
    name: string;
    subject: string;
    semester: Semester;
    goal: string;
    description: string;
    meetingSchedule: string;
    meetingType: 'Hybrid' | 'Online (Google Meet)' | 'Campus Library' | 'Student Center';
    meetingLocation: string;
    maxMembers: number;
    tags: string[];
  }) => {
    const gradients = [
      'from-zinc-600 via-zinc-600 to-blue-700',
      'from-blue-600 via-zinc-600 to-zinc-800',
      'from-zinc-600 via-zinc-600 to-pink-600',
      'from-zinc-600 via-zinc-600 to-zinc-700',
      'from-sky-600 via-blue-600 to-zinc-700',
    ];
    const vibeColor = gradients[Math.floor(Math.random() * gradients.length)];

    const newGroup: StudyGroup = {
      id: `group-${Date.now()}`,
      ...groupData,
      currentMembers: [
        {
          studentId: currentUser.id,
          name: currentUser.name,
          avatarUrl: currentUser.avatarUrl,
          role: 'owner',
          joinedAt: new Date().toISOString().split('T')[0],
        },
      ],
      ownerId: currentUser.id,
      ownerName: currentUser.name,
      ownerAvatar: currentUser.avatarUrl,
      vibeColor,
      createdAt: new Date().toISOString().split('T')[0],
    };

    setStudyGroups((prev) => [newGroup, ...prev]);
    setIsCreateGroupOpen(false);
    showToast(`Created study group "${newGroup.name}"!`, 'success');
  };

  // Request to join group
  const requestToJoin = (groupId: string, message: string) => {
    const group = studyGroups.find((g) => g.id === groupId);
    if (!group) return;

    if (group.currentMembers.length >= group.maxMembers) {
      showToast('This study group has reached its maximum member limit.', 'error');
      return;
    }

    const newRequest: JoinRequest = {
      id: `req-${Date.now()}`,
      groupId: group.id,
      groupName: group.name,
      studentId: currentUser.id,
      studentName: currentUser.name,
      studentEmail: currentUser.email,
      studentSemester: currentUser.semester,
      studentMajor: currentUser.major,
      avatarUrl: currentUser.avatarUrl,
      message: message.trim() || `Hi! I would love to join ${group.name} to study ${group.subject}.`,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    setJoinRequests((prev) => [newRequest, ...prev]);
    showToast(`Join request sent to ${group.name}! Group owner will review.`, 'success');
  };

  // Owner responds to join request
  const respondToJoinRequest = (requestId: string, decision: 'approved' | 'rejected') => {
    const targetReq = joinRequests.find((r) => r.id === requestId);
    if (!targetReq) return;

    setJoinRequests((prev) =>
      prev.map((r) => (r.id === requestId ? { ...r, status: decision } : r))
    );

    if (decision === 'approved') {
      setStudyGroups((prev) =>
        prev.map((g) => {
          if (g.id === targetReq.groupId) {
            const alreadyIn = g.currentMembers.some((m) => m.studentId === targetReq.studentId);
            if (alreadyIn) return g;
            return {
              ...g,
              currentMembers: [
                ...g.currentMembers,
                {
                  studentId: targetReq.studentId,
                  name: targetReq.studentName,
                  avatarUrl: targetReq.avatarUrl,
                  role: 'member',
                  joinedAt: new Date().toISOString().split('T')[0],
                },
              ],
            };
          }
          return g;
        })
      );
      showToast(`Approved ${targetReq.studentName}'s request to join ${targetReq.groupName}!`, 'success');
    } else {
      showToast(`Declined ${targetReq.studentName}'s request.`, 'info');
    }
  };

  // Create Assignment
  const createAssignment = (asgData: Omit<Assignment, 'id' | 'assignedTo'>) => {
    const newAsg: Assignment = {
      id: `asg-${Date.now()}`,
      ...asgData,
      assignedTo: currentUser.id,
    };
    setAssignments((prev) => [newAsg, ...prev]);
    showToast(`Added assignment: "${newAsg.title}"`, 'success');
  };

  // Update assignment status
  const updateAssignmentStatus = (assignmentId: string, status: AssignmentStatus) => {
    setAssignments((prev) =>
      prev.map((a) => {
        if (a.id === assignmentId) {
          return {
            ...a,
            status,
            completedAt: status === 'Completed' ? new Date().toISOString() : undefined,
          };
        }
        return a;
      })
    );
    showToast(`Assignment marked as ${status}`, 'success');
  };

  // Delete assignment
  const deleteAssignment = (assignmentId: string) => {
    setAssignments((prev) => prev.filter((a) => a.id !== assignmentId));
    showToast('Assignment removed', 'info');
  };

  // Create study session
  const createStudySession = (
    sessionData: Omit<StudySession, 'id' | 'hostId' | 'hostName' | 'attendeeIds'>
  ) => {
    const newSession: StudySession = {
      id: `ses-${Date.now()}`,
      ...sessionData,
      hostId: currentUser.id,
      hostName: currentUser.name,
      attendeeIds: [currentUser.id],
    };
    setStudySessions((prev) => [newSession, ...prev]);
    showToast(`Study session "${newSession.title}" scheduled!`, 'success');
  };

  // Toggle RSVP
  const toggleSessionRSVP = (sessionId: string) => {
    setStudySessions((prev) =>
      prev.map((s) => {
        if (s.id === sessionId) {
          const isAttending = s.attendeeIds.includes(currentUser.id);
          const attendeeIds = isAttending
            ? s.attendeeIds.filter((id) => id !== currentUser.id)
            : [...s.attendeeIds, currentUser.id];

          showToast(
            isAttending ? `Left session "${s.title}"` : `RSVP confirmed for "${s.title}"!`,
            isAttending ? 'info' : 'success'
          );
          return { ...s, attendeeIds };
        }
        return s;
      })
    );
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        hasSelectedStudent: allStudents.some((student) => student.id === currentUserId),
        allStudents,
        switchStudent,
        createDemoStudent,
        activeTab,
        setActiveTab,
        studyGroups,
        joinRequests,
        assignments,
        studySessions,
        createStudyGroup,
        requestToJoin,
        respondToJoinRequest,
        createAssignment,
        updateAssignmentStatus,
        deleteAssignment,
        createStudySession,
        toggleSessionRSVP,
        updateProfile,
        resetDemoData,
        searchQuery,
        setSearchQuery,
        selectedSubjectFilter,
        setSelectedSubjectFilter,
        selectedSemesterFilter,
        setSelectedSemesterFilter,
        selectedMeetingTypeFilter,
        setSelectedMeetingTypeFilter,
        isCreateGroupOpen,
        setIsCreateGroupOpen,
        selectedGroupForModal: activeSelectedGroup,
        setSelectedGroupForModal,
        isTeacherGuideOpen,
        setIsTeacherGuideOpen,
        toast,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
