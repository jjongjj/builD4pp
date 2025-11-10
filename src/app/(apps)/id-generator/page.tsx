'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import Header from '@/components/layout/Header';
import type {
  IdGeneratorStyle,
  IdGeneratorResponse,
} from '@/types/id-generator';

export default function IdGeneratorPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  const [keyword, setKeyword] = useState('');
  const [style, setStyle] = useState<IdGeneratorStyle>('casual');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<IdGeneratorResponse | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // 인증되지 않은 사용자는 로그인 페이지로 리다이렉트
  if (!authLoading && !user) {
    router.push('/login');
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    setResult(null);

    try {
      const response = await fetch('/api/id-generator', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          keyword,
          style,
          count: 15,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || '아이디 생성에 실패했습니다.');
      }

      setResult(data.data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : '알 수 없는 오류가 발생했습니다.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async (username: string) => {
    try {
      await navigator.clipboard.writeText(username);
      setCopiedId(username);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error('복사 실패:', err);
    }
  };

  const styles: { value: IdGeneratorStyle; label: string; emoji: string }[] = [
    { value: 'casual', label: '캐주얼', emoji: '😎' },
    { value: 'professional', label: '프로페셔널', emoji: '💼' },
    { value: 'gaming', label: '게이밍', emoji: '🎮' },
    { value: 'creative', label: '크리에이티브', emoji: '🎨' },
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen p-8">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 text-center">
            <h1 className="mb-4 text-4xl font-bold text-gray-900">
              🎯 아이디 생성기
            </h1>
            <p className="text-gray-600">
              키워드를 입력하면 멋진 아이디를 추천해드립니다
            </p>
          </div>

          <div className="rounded-lg bg-white p-8 shadow-lg">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="keyword"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  키워드 입력
                </label>
                <input
                  type="text"
                  id="keyword"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  required
                  maxLength={20}
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-lg focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                  placeholder="예: dragon, phoenix, warrior..."
                />
                <p className="mt-1 text-sm text-gray-500">
                  {keyword.length}/20 자
                </p>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  스타일 선택
                </label>
                <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                  {styles.map((s) => (
                    <button
                      key={s.value}
                      type="button"
                      onClick={() => setStyle(s.value)}
                      className={`rounded-lg border-2 p-4 text-center transition-all ${
                        style === s.value
                          ? 'border-indigo-600 bg-indigo-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="mb-1 text-2xl">{s.emoji}</div>
                      <div className="text-sm font-medium text-gray-700">
                        {s.label}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {error && (
                <div className="rounded-lg bg-red-50 p-4 text-sm text-red-600">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading || !keyword.trim()}
                className="w-full rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-gray-400"
              >
                {loading ? '생성 중...' : '아이디 생성하기'}
              </button>
            </form>
          </div>

          {result && (
            <div className="mt-8 rounded-lg bg-white p-8 shadow-lg">
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                생성된 아이디 ({result.usernames.length}개)
              </h2>
              <div className="grid gap-3 md:grid-cols-2">
                {result.usernames.map((username, index) => (
                  <div
                    key={index}
                    className="group flex items-center justify-between rounded-lg border border-gray-200 p-4 transition-all hover:border-indigo-300 hover:bg-indigo-50"
                  >
                    <span className="font-mono text-lg text-gray-700">
                      {username}
                    </span>
                    <button
                      onClick={() => handleCopy(username)}
                      className="rounded bg-gray-100 px-3 py-1 text-sm text-gray-600 transition-colors hover:bg-indigo-600 hover:text-white group-hover:bg-indigo-100"
                    >
                      {copiedId === username ? '✓ 복사됨' : '복사'}
                    </button>
                  </div>
                ))}
              </div>

              <div className="mt-6 text-center">
                <button
                  onClick={() => {
                    setResult(null);
                    setKeyword('');
                  }}
                  className="text-sm text-indigo-600 hover:text-indigo-700"
                >
                  다시 생성하기
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
