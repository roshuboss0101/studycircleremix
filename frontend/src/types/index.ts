export type Semester = 'Semester 1' | 'Semester 2' | 'Semester 3' | 'Semester 4' | 'Semester 5' | 'Semester 6' | 'Semester 7' | 'Semester 8';

export interface StudentProfile {
  id: string;
  name: string;
  email: string;
  college: string;
  major: string;
  semester: Semester;
  subjects: string[];
  avatarUrl: string;
  bio: string;
  studyStreakDays: number;
}

export type JoinStatus = 'not_joined' | 'pending' | 'member' | 'rejected' | 'owner';

export interface JoinRequest {
  id: string;
  groupId: string;
  groupName: string;
  studentId: string;
  studentName: string;
  studentEmail: string;
  studentSemester: Semester;
  studentMajor: string;
  avatarUrl: string;
  message: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}

export interface StudyGroupMember {
  studentId: string;
  name: string;
  avatarUrl: string;
  role: 'owner' | 'member';
  joinedAt: string;
}

export interface StudyGroup {
  id: string;
  name: string;
  subject: string;
  semester: Semester;
  goal: string;
  description: string;
  meetingSchedule: string; // e.g. "Tuesdays & Thursdays, 6:00 PM - 7:30 PM"
  meetingType: 'Hybrid' | 'Online (Google Meet)' | 'Campus Library' | 'Student Center';
  meetingLocation: string; // e.g. "Library 3rd Floor Pod B or Meet Link"
  maxMembers: number;
  currentMembers: StudyGroupMember[];
  ownerId: string;
  ownerName: string;
  ownerAvatar: string;
  tags: string[];
  vibeColor: string; // Tailwind gradient/color tone
  accentEmoji?: string;
  createdAt: string;
}

export type AssignmentStatus = 'Pending' | 'In Progress' | 'Completed';
export type AssignmentPriority = 'Low' | 'Medium' | 'High';

export interface Assignment {
  id: string;
  title: string;
  subject: string;
  description: string;
  dueDate: string; // YYYY-MM-DD
  dueTime?: string; // HH:MM
  status: AssignmentStatus;
  priority: AssignmentPriority;
  groupId?: string; // Optional linked group
  groupName?: string;
  assignedTo: string; // studentId
  completedAt?: string;
}

export interface StudySession {
  id: string;
  groupId: string;
  groupName: string;
  subject: string;
  title: string;
  description: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:MM
  endTime: string; // HH:MM
  location: string;
  meetingLink?: string;
  attendeeIds: string[];
  hostId: string;
  hostName: string;
}

export type ActiveTab = 'dashboard' | 'reels' | 'explore' | 'assignments' | 'calendar' | 'profile' | 'notifications';
