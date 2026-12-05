export type JoinRequestStatus = 'pending' | 'approved' | 'rejected';

export interface StudyGroupRecord {
  id: string;
  ownerId: string;
  name: string;
  subject: string;
  semester: number;
  goal: string;
  description: string;
  meetingSchedule: string;
  meetingType: string;
  meetingLocation: string;
  maxMembers: number;
  tags: string[];
}

export interface JoinRequestRecord {
  id: string;
  groupId: string;
  studentId: string;
  message: string;
  status: JoinRequestStatus;
}

export interface GroupsModule {
  list(filters?: { subject?: string; semester?: number }): Promise<StudyGroupRecord[]>;
  create(ownerId: string, group: Omit<StudyGroupRecord, 'id' | 'ownerId'>): Promise<StudyGroupRecord>;
  requestToJoin(studentId: string, groupId: string, message: string): Promise<JoinRequestRecord>;
  respondToJoinRequest(ownerId: string, requestId: string, status: Exclude<JoinRequestStatus, 'pending'>): Promise<JoinRequestRecord>;
}
