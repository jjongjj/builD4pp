import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from '@/contexts/AuthContext';

export const metadata: Metadata = {
  title: 'builD4pp - 스마트 아이디 생성기',
  description:
    '키워드 기반 멋진 아이디를 생성하는 AI 아이디 생성기 및 다양한 웹 유틸리티 플랫폼',
  keywords: ['아이디 생성기', 'username generator', '닉네임 생성', 'ID maker'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 antialiased">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
