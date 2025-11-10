/**
 * 공통 타입 정의
 */

export type User = {
  id: string;
  email: string;
  displayName?: string;
  photoURL?: string;
  createdAt: Date;
};

export type AuthState = {
  user: User | null;
  loading: boolean;
  error: Error | null;
};

export type ApiResponse<T> = {
  success: boolean;
  data?: T;
  error?: string;
};
