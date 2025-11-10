import { NextRequest, NextResponse } from 'next/server';

type IdGeneratorRequest = {
  keyword: string;
  style?: 'casual' | 'professional' | 'gaming' | 'creative';
  count?: number;
};

/**
 * 아이디 생성 API
 * POST /api/id-generator
 */
export async function POST(request: NextRequest) {
  try {
    const body: IdGeneratorRequest = await request.json();
    const { keyword, style = 'casual', count = 10 } = body;

    // 키워드 검증
    if (!keyword || keyword.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: '키워드를 입력해주세요.' },
        { status: 400 }
      );
    }

    if (keyword.length > 20) {
      return NextResponse.json(
        { success: false, error: '키워드는 20자 이하로 입력해주세요.' },
        { status: 400 }
      );
    }

    // 아이디 생성
    const generatedIds = generateUsernames(keyword.trim(), style, count);

    return NextResponse.json({
      success: true,
      data: {
        keyword,
        style,
        usernames: generatedIds,
      },
    });
  } catch (error) {
    console.error('ID 생성 오류:', error);
    return NextResponse.json(
      { success: false, error: '아이디 생성 중 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}

/**
 * 아이디 생성 로직
 */
function generateUsernames(
  keyword: string,
  style: string,
  count: number
): string[] {
  const usernames: Set<string> = new Set();
  const lowerKeyword = keyword.toLowerCase();

  // 스타일별 접두사/접미사
  const stylePrefixes: Record<string, string[]> = {
    casual: ['the', 'hey', 'yo', 'its', 'im'],
    professional: ['mr', 'ms', 'pro', 'expert', 'official'],
    gaming: ['gamer', 'player', 'legend', 'master', 'pro'],
    creative: ['art', 'creative', 'design', 'vibe', 'soul'],
  };

  const styleSuffixes: Record<string, string[]> = {
    casual: ['boi', 'guy', 'dude', 'kid', 'man'],
    professional: ['pro', 'expert', 'official', 'master', 'guru'],
    gaming: ['gg', 'gaming', 'plays', 'wins', 'fps'],
    creative: ['art', 'creative', 'design', 'studio', 'lab'],
  };

  const prefixes = stylePrefixes[style] || stylePrefixes.casual;
  const suffixes = styleSuffixes[style] || styleSuffixes.casual;

  // 다양한 패턴으로 아이디 생성
  const patterns = [
    // 1. 키워드 + 숫자
    () => `${lowerKeyword}${randomNumber(2, 4)}`,
    () => `${lowerKeyword}${randomNumber(3, 4)}`,

    // 2. 접두사 + 키워드
    () => `${randomElement(prefixes)}${lowerKeyword}`,
    () => `${randomElement(prefixes)}_${lowerKeyword}`,

    // 3. 키워드 + 접미사
    () => `${lowerKeyword}${randomElement(suffixes)}`,
    () => `${lowerKeyword}_${randomElement(suffixes)}`,

    // 4. 접두사 + 키워드 + 숫자
    () => `${randomElement(prefixes)}${lowerKeyword}${randomNumber(2, 3)}`,

    // 5. 키워드 + 접미사 + 숫자
    () => `${lowerKeyword}${randomElement(suffixes)}${randomNumber(2, 3)}`,

    // 6. 카멜케이스
    () => `${lowerKeyword}${capitalize(randomElement(suffixes))}`,

    // 7. 언더스코어 조합
    () => `${randomElement(prefixes)}_${lowerKeyword}_${randomNumber(2, 3)}`,

    // 8. 하이픈 조합
    () => `${lowerKeyword}-${randomElement(suffixes)}`,

    // 9. 키워드 반복
    () => `${lowerKeyword}${lowerKeyword}${randomNumber(1, 2)}`,

    // 10. 특수 문자 조합
    () => `${lowerKeyword}.${randomElement(suffixes)}`,
    () => `${lowerKeyword}_x_${randomNumber(2, 3)}`,

    // 11. 연도 조합
    () => `${lowerKeyword}${randomYear()}`,

    // 12. 이모티콘 스타일 (텍스트)
    () => `x${lowerKeyword}x`,
    () => `${lowerKeyword}xd`,

    // 13. 대소문자 조합
    () => `${capitalize(lowerKeyword)}${randomNumber(2, 3)}`,
  ];

  // 중복 없이 아이디 생성
  let attempts = 0;
  const maxAttempts = count * 10;

  while (usernames.size < count && attempts < maxAttempts) {
    const pattern = randomElement(patterns);
    const username = pattern();

    // 유효성 검사
    if (isValidUsername(username)) {
      usernames.add(username);
    }

    attempts++;
  }

  return Array.from(usernames);
}

/**
 * 유틸리티 함수들
 */
function randomNumber(min: number, max: number): string {
  const length = Math.floor(Math.random() * (max - min + 1)) + min;
  let result = '';
  for (let i = 0; i < length; i++) {
    result += Math.floor(Math.random() * 10);
  }
  return result;
}

function randomElement<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function randomYear(): string {
  const currentYear = new Date().getFullYear();
  const years = [currentYear, currentYear - 1, currentYear - 2, 1999, 2000];
  return randomElement(years).toString();
}

function isValidUsername(username: string): boolean {
  // 길이 체크 (3-30자)
  if (username.length < 3 || username.length > 30) {
    return false;
  }

  // 유효한 문자만 포함 (영문, 숫자, -, _, .)
  const validPattern = /^[a-zA-Z0-9._-]+$/;
  return validPattern.test(username);
}
