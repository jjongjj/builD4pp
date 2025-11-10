'use client';

import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import Header from '@/components/layout/Header';

export default function HomePage() {
  const { user, loading } = useAuth();

  return (
    <>
      <Header />
      <main className="flex min-h-screen flex-col items-center justify-center p-8">
        <div className="max-w-4xl text-center">
          <h1 className="mb-6 text-6xl font-bold text-gray-900">
            builD<span className="text-indigo-600">4</span>pp
          </h1>
          <p className="mb-8 text-xl text-gray-700">
            스마트 아이디 생성기 및 웹 유틸리티 플랫폼
          </p>

          {!loading && user && (
            <div className="mb-8 rounded-lg bg-indigo-50 p-4">
              <p className="text-sm text-indigo-700">
                환영합니다, {user.displayName || user.email}님! 🎉
              </p>
            </div>
          )}

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-lg bg-white p-6 shadow-lg transition-all hover:shadow-xl">
              <h2 className="mb-2 text-2xl font-semibold text-gray-900">
                🎯 아이디 생성기
              </h2>
              <p className="text-gray-600">
                키워드를 입력하면 멋진 아이디를 추천해드립니다
              </p>
              {user ? (
                <Link href="/id-generator">
                  <button className="mt-4 rounded-lg bg-indigo-600 px-6 py-2 text-white transition-colors hover:bg-indigo-700">
                    시작하기
                  </button>
                </Link>
              ) : (
                <Link href="/login">
                  <button className="mt-4 rounded-lg bg-indigo-600 px-6 py-2 text-white transition-colors hover:bg-indigo-700">
                    로그인하고 시작하기
                  </button>
                </Link>
              )}
            </div>

            <div className="rounded-lg bg-white p-6 shadow-lg opacity-50">
              <h2 className="mb-2 text-2xl font-semibold text-gray-900">
                🚀 더 많은 기능 준비 중
              </h2>
              <p className="text-gray-600">곧 다양한 유틸리티가 추가됩니다</p>
              <button
                disabled
                className="mt-4 cursor-not-allowed rounded-lg bg-gray-400 px-6 py-2 text-white"
              >
                Coming Soon
              </button>
            </div>
          </div>

          <div className="mt-12 text-sm text-gray-500">
            <p>서버리스 아키텍처 | Next.js 14 | TypeScript</p>
          </div>
        </div>
      </main>
    </>
  );
}
