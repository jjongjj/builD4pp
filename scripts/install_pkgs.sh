#!/bin/bash

# 원격 환경(웹)에서만 실행
if [ "$CLAUDE_CODE_REMOTE" != "true" ]; then
  echo "로컬 환경에서는 수동으로 npm install을 실행해주세요."
  exit 0
fi

echo "📦 패키지 설치를 시작합니다..."

# Node.js 버전 확인
if ! command -v node &> /dev/null; then
    echo "❌ Node.js가 설치되어 있지 않습니다."
    exit 1
fi

echo "✅ Node.js $(node --version) 확인됨"

# package.json이 있는지 확인
if [ ! -f "package.json" ]; then
    echo "⚠️  package.json이 없습니다. 프로젝트를 먼저 초기화해주세요."
    exit 0
fi

# npm install 실행
echo "📦 npm install 실행 중..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ 패키지 설치 완료!"
else
    echo "❌ 패키지 설치 중 오류가 발생했습니다."
    exit 1
fi

echo "🚀 개발 환경이 준비되었습니다!"
exit 0
