export interface StudySessionRecord {
  id: string;
  groupId: string;
  hostId: string;
  title: string;
  description: string;
  date: string;
  startTime: string;
  endTime: string;
  location: string;
  meetingLink?: string;
}

export interface ScheduleModule {
  list(userId: string): Promise<StudySessionRecord[]>;
  create(hostId: string, session: Omit<StudySessionRecord, 'id' | 'hostId'>): Promise<StudySessionRecord>;
  setRsvp(userId: string, sessionId: string, attending: boolean): Promise<void>;
}
