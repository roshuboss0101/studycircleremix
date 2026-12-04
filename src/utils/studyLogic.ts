import { Assignment, StudyGroup, JoinRequest, JoinStatus } from '../types';

export interface ProgressSummary {
  total: number;
  pending: number;
  inProgress: number;
  completed: number;
  percentComplete: number;
}

export function calculateAssignmentProgress(assignments: Assignment[]): ProgressSummary {
  const total = assignments.length;
  if (total === 0) {
    return { total: 0, pending: 0, inProgress: 0, completed: 0, percentComplete: 0 };
  }

  const pending = assignments.filter((a) => a.status === 'Pending').length;
  const inProgress = assignments.filter((a) => a.status === 'In Progress').length;
  const completed = assignments.filter((a) => a.status === 'Completed').length;
  const percentComplete = Math.round((completed / total) * 100);

  return {
    total,
    pending,
    inProgress,
    completed,
    percentComplete,
  };
}

export function getStudentGroupStatus(
  group: StudyGroup,
  studentId: string,
  requests: JoinRequest[]
): JoinStatus {
  if (group.ownerId === studentId) {
    return 'owner';
  }
  const isMember = group.currentMembers.some((m) => m.studentId === studentId);
  if (isMember) {
    return 'member';
  }
  const pendingReq = requests.find(
    (r) => r.groupId === group.id && r.studentId === studentId && r.status === 'pending'
  );
  if (pendingReq) {
    return 'pending';
  }
  const rejectedReq = requests.find(
    (r) => r.groupId === group.id && r.studentId === studentId && r.status === 'rejected'
  );
  if (rejectedReq) {
    return 'rejected';
  }
  return 'not_joined';
}

export function isGroupFull(group: StudyGroup): boolean {
  return group.currentMembers.length >= group.maxMembers;
}

export function canRequestJoin(
  group: StudyGroup,
  studentId: string,
  requests: JoinRequest[]
): boolean {
  if (isGroupFull(group)) return false;
  const status = getStudentGroupStatus(group, studentId, requests);
  return status === 'not_joined';
}

export function filterGroups(
  groups: StudyGroup[],
  query: string,
  subject: string,
  semester: string,
  meetingType: string
): StudyGroup[] {
  const q = query.trim().toLowerCase();

  return groups.filter((g) => {
    const matchesQuery =
      !q ||
      g.name.toLowerCase().includes(q) ||
      g.subject.toLowerCase().includes(q) ||
      g.goal.toLowerCase().includes(q) ||
      g.description.toLowerCase().includes(q) ||
      g.tags.some((t) => t.toLowerCase().includes(q));

    const matchesSubject = !subject || subject === 'All' || g.subject === subject;
    const matchesSemester = !semester || semester === 'All' || g.semester === semester;
    const matchesMeeting = !meetingType || meetingType === 'All' || g.meetingType === meetingType;

    return matchesQuery && matchesSubject && matchesSemester && matchesMeeting;
  });
}

export function getRecommendedGroups(
  groups: StudyGroup[],
  studentSubjects: string[],
  studentSemester: string,
  studentId: string
): StudyGroup[] {
  return groups
    .filter((g) => g.ownerId !== studentId && !g.currentMembers.some((m) => m.studentId === studentId))
    .map((g) => {
      let score = 0;
      if (studentSubjects.includes(g.subject)) score += 5;
      if (g.semester === studentSemester) score += 3;
      if (!isGroupFull(g)) score += 2;
      return { group: g, score };
    })
    .sort((a, b) => b.score - a.score)
    .map((item) => item.group);
}

export function formatDueBadge(
  dueDate: string,
  dueTime: string = '23:59',
  referenceNow?: Date
): { label: string; isUrgent: boolean; isOverdue: boolean } {
  const now = referenceNow || new Date();
  const due = new Date(`${dueDate}T${dueTime}:00`);

  const diffMs = due.getTime() - now.getTime();
  const diffHours = diffMs / (1000 * 60 * 60);
  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

  if (diffMs < 0) {
    return { label: 'Overdue', isUrgent: true, isOverdue: true };
  }
  if (diffHours <= 24) {
    const hours = Math.max(1, Math.round(diffHours));
    return { label: `Due in ${hours}h`, isUrgent: true, isOverdue: false };
  }
  if (diffDays === 1) {
    return { label: 'Due tomorrow', isUrgent: true, isOverdue: false };
  }
  if (diffDays <= 3) {
    return { label: `Due in ${diffDays} days`, isUrgent: false, isOverdue: false };
  }
  return { label: `Due ${dueDate}`, isUrgent: false, isOverdue: false };
}
