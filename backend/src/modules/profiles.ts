export interface ProfileRecord {
  userId: string;
  name: string;
  college: string;
  major: string;
  semester: number;
  subjects: string[];
  avatarUrl?: string;
  bio?: string;
}

export interface ProfilesModule {
  get(userId: string): Promise<ProfileRecord | null>;
  update(userId: string, profile: Partial<ProfileRecord>): Promise<ProfileRecord>;
}
