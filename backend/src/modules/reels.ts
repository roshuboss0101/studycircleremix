export interface ReelRecord {
  id: string;
  groupId: string;
  title: string;
  description: string;
  mediaUrl?: string;
  createdAt: string;
}

export interface ReelsModule {
  list(cursor?: string, limit?: number): Promise<{ items: ReelRecord[]; nextCursor?: string }>;
  save(userId: string, reelId: string): Promise<void>;
  unsave(userId: string, reelId: string): Promise<void>;
}
