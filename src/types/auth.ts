/**
 * 인증 관련 타입 정의
 */

export type SignUpFormData = {
  email: string;
  password: string;
  confirmPassword: string;
  displayName?: string;
};

export type SignInFormData = {
  email: string;
  password: string;
};

export type ResetPasswordFormData = {
  email: string;
};

export type AuthError = {
  code: string;
  message: string;
};

/**
 * Firebase Auth 에러 메시지 한글화
 */
export const getAuthErrorMessage = (errorCode: string): string => {
  const errorMessages: Record<string, string> = {
    'auth/email-already-in-use': '이미 사용 중인 이메일입니다.',
    'auth/invalid-email': '올바른 이메일 형식이 아닙니다.',
    'auth/operation-not-allowed': '이메일/비밀번호 로그인이 비활성화되어 있습니다.',
    'auth/weak-password': '비밀번호는 최소 6자 이상이어야 합니다.',
    'auth/user-disabled': '비활성화된 사용자입니다.',
    'auth/user-not-found': '존재하지 않는 사용자입니다.',
    'auth/wrong-password': '잘못된 비밀번호입니다.',
    'auth/invalid-credential': '이메일 또는 비밀번호가 올바르지 않습니다.',
    'auth/too-many-requests': '너무 많은 요청이 발생했습니다. 잠시 후 다시 시도해주세요.',
    'auth/network-request-failed': '네트워크 오류가 발생했습니다.',
  };

  return errorMessages[errorCode] || '알 수 없는 오류가 발생했습니다.';
};
