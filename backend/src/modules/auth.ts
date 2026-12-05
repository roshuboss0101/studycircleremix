export interface AuthSession {
  userId: string;
  expiresAt: string;
}

export interface AuthModule {
  signIn(email: string, password: string): Promise<AuthSession>;
  signOut(userId: string): Promise<void>;
  getSession(token: string): Promise<AuthSession | null>;
}
