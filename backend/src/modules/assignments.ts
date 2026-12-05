export type AssignmentStatus = 'pending' | 'in_progress' | 'completed';

export interface AssignmentRecord {
  id: string;
  assignedTo: string;
  groupId?: string;
  title: string;
  subject: string;
  description: string;
  dueDate: string;
  dueTime?: string;
  status: AssignmentStatus;
  priority: 'low' | 'medium' | 'high';
}

export interface AssignmentsModule {
  list(userId: string): Promise<AssignmentRecord[]>;
  create(userId: string, assignment: Omit<AssignmentRecord, 'id' | 'assignedTo'>): Promise<AssignmentRecord>;
  updateStatus(userId: string, assignmentId: string, status: AssignmentStatus): Promise<AssignmentRecord>;
  remove(userId: string, assignmentId: string): Promise<void>;
}
