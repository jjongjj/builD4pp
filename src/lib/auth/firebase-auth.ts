import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendEmailVerification,
  sendPasswordResetEmail,
  updateProfile,
  type User,
  type UserCredential,
} from 'firebase/auth';
import { auth } from '@/lib/firebase/config';

/**
 * 이메일과 비밀번호로 회원가입
 */
export const signUp = async (
  email: string,
  password: string,
  displayName?: string
): Promise<UserCredential> => {
  const userCredential = await createUserWithEmailAndPassword(
    auth,
    email,
    password
  );

  // 사용자 프로필 업데이트 (displayName)
  if (displayName && userCredential.user) {
    await updateProfile(userCredential.user, { displayName });
  }

  // 이메일 인증 메일 발송
  if (userCredential.user) {
    await sendEmailVerification(userCredential.user);
  }

  return userCredential;
};

/**
 * 이메일과 비밀번호로 로그인
 */
export const signIn = async (
  email: string,
  password: string
): Promise<UserCredential> => {
  return await signInWithEmailAndPassword(auth, email, password);
};

/**
 * 로그아웃
 */
export const logOut = async (): Promise<void> => {
  return await signOut(auth);
};

/**
 * 비밀번호 재설정 이메일 발송
 */
export const resetPassword = async (email: string): Promise<void> => {
  return await sendPasswordResetEmail(auth, email);
};

/**
 * 이메일 인증 메일 재발송
 */
export const resendVerificationEmail = async (
  user: User
): Promise<void> => {
  return await sendEmailVerification(user);
};

/**
 * 사용자 프로필 업데이트
 */
export const updateUserProfile = async (
  user: User,
  data: { displayName?: string; photoURL?: string }
): Promise<void> => {
  return await updateProfile(user, data);
};
