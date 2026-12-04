import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateAssignmentProgress,
  getStudentGroupStatus,
  isGroupFull,
  canRequestJoin,
  filterGroups,
  getRecommendedGroups,
  formatDueBadge,
} from './studyLogic';
import { Assignment, StudyGroup, JoinRequest } from '../types';

test('calculateAssignmentProgress correctly computes percentages and counts', () => {
  const assignments: Assignment[] = [
    {
      id: '1',
      title: 'Problem Set 1',
      subject: 'Math',
      description: 'Calc problems',
      dueDate: '2026-11-20',
      status: 'Completed',
      priority: 'High',
      assignedTo: 'user-1',
    },
    {
      id: '2',
      title: 'Lab 2',
      subject: 'CS',
      description: 'Binary trees',
      dueDate: '2026-11-22',
      status: 'In Progress',
      priority: 'Medium',
      assignedTo: 'user-1',
    },
    {
      id: '3',
      title: 'Essay Draft',
      subject: 'English',
      description: 'First draft',
      dueDate: '2026-11-25',
      status: 'Pending',
      priority: 'Low',
      assignedTo: 'user-1',
    },
    {
      id: '4',
      title: 'Quiz Prep',
      subject: 'Physics',
      description: 'Vectors',
      dueDate: '2026-11-21',
      status: 'Completed',
      priority: 'High',
      assignedTo: 'user-1',
    },
  ];

  const result = calculateAssignmentProgress(assignments);
  assert.equal(result.total, 4);
  assert.equal(result.completed, 2);
  assert.equal(result.inProgress, 1);
  assert.equal(result.pending, 1);
  assert.equal(result.percentComplete, 50); // 2 out of 4 = 50%
});

test('calculateAssignmentProgress handles empty assignments gracefully', () => {
  const result = calculateAssignmentProgress([]);
  assert.equal(result.total, 0);
  assert.equal(result.percentComplete, 0);
});

test('getStudentGroupStatus distinguishes owner, member, pending, and not_joined', () => {
  const mockGroup: StudyGroup = {
    id: 'grp-1',
    name: 'Calc Group',
    subject: 'Calculus I',
    semester: 'Semester 1',
    goal: 'Pass midterms',
    description: 'Weekly study',
    meetingSchedule: 'Wed 5pm',
    meetingType: 'Campus Library',
    meetingLocation: 'Floor 2',
    maxMembers: 5,
    currentMembers: [
      { studentId: 'student-owner', name: 'Owner', avatarUrl: '', role: 'owner', joinedAt: '2026-09-01' },
      { studentId: 'student-member', name: 'Member', avatarUrl: '', role: 'member', joinedAt: '2026-09-02' },
    ],
    ownerId: 'student-owner',
    ownerName: 'Owner',
    ownerAvatar: '',
    tags: ['Math'],
    vibeColor: 'purple',
    createdAt: '2026-09-01',
  };

  const requests: JoinRequest[] = [
    {
      id: 'req-1',
      groupId: 'grp-1',
      groupName: 'Calc Group',
      studentId: 'student-pending',
      studentName: 'Applicant',
      studentEmail: 'app@test.com',
      studentSemester: 'Semester 1',
      studentMajor: 'CS',
      avatarUrl: '',
      message: 'Can I join?',
      status: 'pending',
      createdAt: '2026-11-01',
    },
  ];

  assert.equal(getStudentGroupStatus(mockGroup, 'student-owner', requests), 'owner');
  assert.equal(getStudentGroupStatus(mockGroup, 'student-member', requests), 'member');
  assert.equal(getStudentGroupStatus(mockGroup, 'student-pending', requests), 'pending');
  assert.equal(getStudentGroupStatus(mockGroup, 'student-stranger', requests), 'not_joined');
});

test('isGroupFull and canRequestJoin enforce member capacity limits', () => {
  const fullGroup: StudyGroup = {
    id: 'grp-full',
    name: 'Full Group',
    subject: 'Physics',
    semester: 'Semester 1',
    goal: 'Full study',
    description: 'No slots left',
    meetingSchedule: 'Thu',
    meetingType: 'Campus Library',
    meetingLocation: 'Room 1',
    maxMembers: 2,
    currentMembers: [
      { studentId: 'p1', name: 'P1', avatarUrl: '', role: 'owner', joinedAt: '2026-09-01' },
      { studentId: 'p2', name: 'P2', avatarUrl: '', role: 'member', joinedAt: '2026-09-02' },
    ],
    ownerId: 'p1',
    ownerName: 'P1',
    ownerAvatar: '',
    tags: ['Physics'],
    vibeColor: 'blue',
    createdAt: '2026-09-01',
  };

  assert.equal(isGroupFull(fullGroup), true);
  assert.equal(canRequestJoin(fullGroup, 'p3', []), false);
});

test('filterGroups filters by text query, subject, and semester', () => {
  const groups: StudyGroup[] = [
    {
      id: '1',
      name: 'Python Coders',
      subject: 'Intro to Programming (Python)',
      semester: 'Semester 1',
      goal: 'Learn loops',
      description: 'Coding lab',
      meetingSchedule: 'Mon',
      meetingType: 'Online (Google Meet)',
      meetingLocation: 'Meet link',
      maxMembers: 5,
      currentMembers: [],
      ownerId: 'u1',
      ownerName: 'U1',
      ownerAvatar: '',
      tags: ['Python', 'Coding'],
      vibeColor: 'blue',
      createdAt: '2026-09-01',
    },
    {
      id: '2',
      name: 'Calc Wizards',
      subject: 'Calculus I',
      semester: 'Semester 1',
      goal: 'Integrals prep',
      description: 'Math practice',
      meetingSchedule: 'Tue',
      meetingType: 'Campus Library',
      meetingLocation: 'Library',
      maxMembers: 6,
      currentMembers: [],
      ownerId: 'u2',
      ownerName: 'U2',
      ownerAvatar: '',
      tags: ['Calculus'],
      vibeColor: 'purple',
      createdAt: '2026-09-01',
    },
  ];

  const pyResults = filterGroups(groups, 'python', 'All', 'All', 'All');
  assert.equal(pyResults.length, 1);
  assert.equal(pyResults[0].id, '1');

  const calcResults = filterGroups(groups, '', 'Calculus I', 'All', 'All');
  assert.equal(calcResults.length, 1);
  assert.equal(calcResults[0].id, '2');
});

test('formatDueBadge returns appropriate urgency labels', () => {
  const refTime = new Date('2026-11-12T12:00:00Z');

  // Overdue
  const overdue = formatDueBadge('2026-11-11', '10:00', refTime);
  assert.equal(overdue.isOverdue, true);

  // Due in 5 hours
  const soon = formatDueBadge('2026-11-12', '17:00', refTime);
  assert.equal(soon.isUrgent, true);
  assert.equal(soon.isOverdue, false);
});
