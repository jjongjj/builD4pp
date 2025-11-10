# builD4pp - 서버리스 웹 유틸리티 앱 플랫폼

## 프로젝트 개요
builD4pp는 서버리스 아키텍처 기반의 확장 가능한 웹 유틸리티 앱 플랫폼입니다.
첫 번째 앱으로 AI 기반 아이디 생성기를 제공하며, 향후 다양한 유틸리티 앱을 추가할 수 있는 구조로 설계되었습니다.

## 핵심 기능
### 1단계: 아이디 생성기 (ID Generator)
- 사용자가 입력한 키워드/단어를 기반으로 멋진 아이디 추천
- AI/알고리즘 기반 아이디 생성
- 실시간 사용 가능 여부 체크 (선택사항)

### 인증 시스템
- 이메일 기반 회원가입/로그인
- 서버리스 인증 (Firebase Auth, Supabase Auth 등)
- JWT 토큰 기반 인증
- 서버에 저장하지 않는 구조

### 확장성
- 마이크로서비스 형태로 새로운 앱 추가 가능
- 공통 인증 시스템 공유
- 모듈형 아키텍처

## 기술 스택

### Frontend
- **React 18+** with TypeScript
- **Next.js 14+** (App Router) - 서버리스 배포 최적화
- **TailwindCSS** - 스타일링
- **React Hook Form** + **Zod** - 폼 검증
- **SWR** or **TanStack Query** - 데이터 페칭

### Backend
- **Next.js API Routes** (서버리스 함수)
- **Vercel** or **Netlify** - 배포 플랫폼
- **Firebase** or **Supabase** - 인증 및 데이터베이스

### 인증
- **Firebase Authentication** or **Supabase Auth**
- 이메일 인증 (Magic Link or OTP)
- JWT 토큰 기반 세션

### 개발 도구
- **TypeScript** - 타입 안정성
- **ESLint** + **Prettier** - 코드 품질
- **Vitest** or **Jest** - 테스트
- **Playwright** - E2E 테스트

## 프로젝트 구조
```
builD4pp/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (apps)/            # 앱별 라우트 그룹
│   │   │   ├── id-generator/  # 아이디 생성기 앱
│   │   │   └── (future-apps)/ # 향후 추가될 앱들
│   │   ├── (auth)/            # 인증 관련 페이지
│   │   │   ├── login/
│   │   │   ├── signup/
│   │   │   └── verify/
│   │   ├── api/               # API Routes (서버리스 함수)
│   │   │   ├── auth/
│   │   │   └── id-generator/
│   │   ├── layout.tsx
│   │   └── page.tsx           # 홈페이지
│   ├── components/            # 공통 컴포넌트
│   │   ├── common/
│   │   ├── layout/
│   │   └── auth/
│   ├── lib/                   # 유틸리티 함수
│   │   ├── auth/
│   │   ├── api/
│   │   └── utils/
│   ├── hooks/                 # 커스텀 React Hooks
│   ├── types/                 # TypeScript 타입 정의
│   └── styles/                # 전역 스타일
├── public/                    # 정적 파일
├── tests/                     # 테스트 파일
├── scripts/                   # 빌드/배포 스크립트
├── .claude/                   # Claude Code 설정
├── CLAUDE.md                  # 이 파일
├── package.json
├── tsconfig.json
├── next.config.js
└── tailwind.config.ts
```

## 코딩 스타일 가이드

### TypeScript
- 모든 파일은 TypeScript로 작성
- `any` 타입 사용 금지 (예외 상황만 허용)
- 명시적 타입 선언 선호
- Interface보다 Type 사용 (일관성)

### 명명 규칙
- 컴포넌트: PascalCase (예: `IdGenerator.tsx`)
- 함수/변수: camelCase (예: `generateUsername`)
- 상수: UPPER_SNAKE_CASE (예: `MAX_LENGTH`)
- 파일명: kebab-case (예: `user-profile.tsx`)

### React 컴포넌트
- 함수형 컴포넌트 사용
- React Hooks 활용
- Props는 타입 정의 필수
- 컴포넌트는 단일 책임 원칙 준수

### 코드 포맷
- Prettier 설정 준수
- 들여쓰기: 2 spaces
- 세미콜론: 사용
- 싱글 쿼트 사용
- Trailing comma: es5

## 일반 명령어

### 개발
```bash
npm run dev          # 개발 서버 실행 (localhost:3000)
npm run build        # 프로덕션 빌드
npm run start        # 프로덕션 서버 실행
npm run lint         # ESLint 실행
npm run lint:fix     # ESLint 자동 수정
npm run format       # Prettier 포맷팅
npm run type-check   # TypeScript 타입 체크
```

### 테스트
```bash
npm run test         # 단위 테스트 실행
npm run test:watch   # 테스트 watch 모드
npm run test:e2e     # E2E 테스트 실행
npm run test:coverage # 테스트 커버리지
```

### Git
```bash
git add .
git commit -m "feat: 기능 추가"
git push -u origin claude/add-claude-config-files-011CUyZZHN3DECTbZJadXtHf
```

## 개발 워크플로우

### 1. 새 기능 개발
1. 기능 설계 및 타입 정의
2. 컴포넌트/API 개발
3. 테스트 작성
4. 린트 및 타입 체크
5. 커밋 및 푸시

### 2. 새 앱 추가
1. `src/app/(apps)/` 에 새 디렉토리 생성
2. 필요한 API Routes 추가
3. 공통 컴포넌트 재사용
4. 인증 시스템 통합

### 3. 배포
- Vercel/Netlify 자동 배포
- main 브랜치 푸시 시 자동 배포
- 환경 변수 설정 필수

## 환경 변수
프로젝트 루트에 `.env.local` 파일 생성:
```env
# Firebase/Supabase 설정
NEXT_PUBLIC_API_KEY=your_api_key
NEXT_PUBLIC_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_PROJECT_ID=your_project_id

# API 엔드포인트
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

## 보안 고려사항
- 환경 변수로 민감 정보 관리
- CORS 정책 설정
- Rate limiting 구현
- XSS, CSRF 방지
- Input validation 철저히

## 성능 최적화
- Next.js Image 컴포넌트 사용
- Dynamic import로 코드 스플리팅
- React.memo, useMemo, useCallback 활용
- 불필요한 리렌더링 방지

## 참고사항
- 서버리스 함수는 stateless로 설계
- 콜드 스타트 최소화
- 번들 사이즈 관리 (< 500KB 목표)
- SEO 최적화 (메타 태그, sitemap)
