# builD4pp

서버리스 아키텍처 기반의 확장 가능한 웹 유틸리티 앱 플랫폼

## 시작하기

### 사전 요구사항

- Node.js 18.x 이상
- npm 또는 yarn

### 설치

```bash
npm install
```

### 환경 변수 설정

`.env.example` 파일을 `.env.local`로 복사하고 필요한 값을 입력하세요:

```bash
cp .env.example .env.local
```

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

## 프로젝트 구조

자세한 내용은 [CLAUDE.md](./CLAUDE.md)를 참조하세요.

## 주요 기능

- 🎯 아이디 생성기 - 키워드 기반 멋진 아이디 생성
- 🔐 이메일 인증 - 서버리스 인증 시스템
- 🚀 서버리스 아키텍처 - Vercel/Netlify 배포 최적화
- 📦 확장 가능한 구조 - 새로운 앱 쉽게 추가

## 기술 스택

- Next.js 14 (App Router)
- React 18
- TypeScript
- TailwindCSS
- Firebase Authentication

## 배포

```bash
npm run build
```

Vercel이나 Netlify에서 자동 배포됩니다.

## 라이선스

MIT
