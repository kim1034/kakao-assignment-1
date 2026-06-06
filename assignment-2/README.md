# 🟡 Todo Calendar (React 버전)

Vanilla JavaScript로 만든 Todo 앱을 **React 18 + Vite + Tailwind CSS v4**로 마이그레이션한 프로젝트입니다.

## 📌 주요 기능

- ✅ **할 일 CRUD**: 추가 / 조회 / 인라인 수정 / 삭제
- ✅ **완료 처리**: 체크 시 취소선 표시
- 🏷️ **카테고리**: 개인 / 공부 / 기타 (색상 배지)
- 🔍 **상태 필터**: 전체 / 진행중 / 완료
- 🗓️ **월간 캘린더**: 날짜 선택, 월 이동, 날짜별 할 일 점(•) 표시
- 💾 **데이터 영속성**: localStorage 자동 저장 (새로고침해도 유지)

## 🛠️ 기술 스택

| 분류 | 기술 |
|------|------|
| 프레임워크 | React 18 |
| 빌드 도구 | Vite 5 |
| 스타일링 | Tailwind CSS v4 |
| 상태 관리 | React Hooks (useState, useEffect, Custom Hook) |
| 데이터 저장 | localStorage |

## 🚀 실행 방법

\`\`\`bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build
\`\`\`

## 📁 프로젝트 구조

\`\`\`
src/
├─ components/    # UI 컴포넌트
├─ hooks/         # useTodos (CRUD + localStorage)
└─ utils/         # date.js (날짜 헬퍼)
\`\`\`

## 🧩 아키텍처

- **상태 허브**: `TodoApp.jsx`가 모든 상태(todos, filter, selectedDate)를 관리
- **Custom Hook**: `useTodos`로 CRUD·저장 로직을 캡슐화 → 관심사 분리
- **파생 상태**: `filteredTodos`, `activeCount`는 저장하지 않고 렌더 시 계산
- **단방향 데이터 흐름**: 부모 → 자식(props), 자식 → 부모(콜백)

## 💡 Vanilla JS → React 마이그레이션 포인트

| Vanilla JS | React |
|-----------|-------|
| `todos.push()` + `renderTodos()` | `setTodos([...prev, new])` (선언적 렌더링) |
| `document.querySelector` 직접 조작 | JSX + state 기반 렌더링 |
| 전역 `todos` 변수 | `useState`로 캡슐화 |
| 수동 DOM 업데이트 | state 변경 → 자동 리렌더링 |

## 📝 배운 점

- 명령형(DOM 직접 조작) → 선언형(state로 UI 표현) 사고 전환
- 상태 끌어올리기(Lifting State Up)와 단방향 데이터 흐름
- Custom Hook으로 로직 재사용 및 관심사 분리
- 파생 상태 패턴 ("계산 가능한 건 상태로 만들지 않기")
- useEffect로 사이드 이펙트(localStorage) 관리
