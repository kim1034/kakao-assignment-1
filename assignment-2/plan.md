# Todo 앱 React 마이그레이션 Plan

> Vanilla JS로 제작한 Todo 앱을 **React Function Component** 구조로 변환하는 과제 계획서입니다.
> 각 기능을 독립적인 단위로 구현하고, 기능별로 **commit**할 수 있도록 단계를 나눴습니다.
>
> ✅ **방향: 옵션 A** — 1차 코드의 기존 기능(카테고리 · 월간 달력)을 **모두 유지**하면서,
> 과제가 요구하는 **상태별 필터(전체/진행중/완료)** 를 신규 기능으로 추가합니다.

---

## 🎯 과제 목표 (요약)

- 컴포넌트 단위로 UI 분리, `props`와 `state`의 역할 이해
- AI 활용 마이그레이션 → 생성된 코드를 직접 읽고 수정
- 에러 메시지를 AI와 함께 분석/해결하는 디버깅 흐름 익히기
- Vanilla JS ↔ React 개발 방식 차이 이해
- 명령형 DOM 조작(`createElement`, `appendChild`) → 선언형 렌더링 전환
- 기존 기능 유지: **카테고리 + 월간 달력**
- 신규 기능 추가: **상태별 필터(전체 / 진행중 / 완료)**

## 🧱 활용 스택

| 구분 | 기술 |
|------|------|
| Framework | React (v18+) |
| Build Tool | Vite (v5.x) |
| Styling | Tailwind CSS (v4.x, `@tailwindcss/vite` 플러그인) |
| Language | JavaScript |
| Storage | Web Storage API (localStorage) |

---

## 🗂 폴더 구조 (목표)

```text
src/
├─ components/
│  ├─ TodoApp.jsx          # 최상위 컨테이너 (state 관리 허브)
│  ├─ Calendar.jsx         # 월간 달력: 이전/다음 달 이동 + 날짜 선택 + 카테고리 점(dot)
│  ├─ TodoInput.jsx        # 입력창 + 카테고리 선택 + 추가 버튼
│  ├─ FilterTabs.jsx       # 전체 / 진행 중 / 완료 필터 (신규)
│  ├─ TodoList.jsx         # 필터링된 목록 렌더링
│  ├─ TodoItem.jsx         # 개별 항목 (수정/완료/삭제 + 인라인 수정 + 카테고리 배지)
│  └─ CategoryBadge.jsx    # 카테고리 배지 (개인/공부/기타)
├─ hooks/
│  ├─ useLocalStorage.js   # localStorage 동기화 커스텀 훅
│  └─ useTodos.js          # todos 상태 + CRUD 로직 캡슐화 커스텀 훅
├─ utils/
│  └─ date.js              # 날짜 포맷(formatDate)/비교 유틸
├─ App.jsx
├─ main.jsx
└─ index.css               # Tailwind 지시문 (@import "tailwindcss";)
```

---

## 🧠 시작 전 설계 결정 (생각해보기 답변)

### 1. `prompt()` / 수동 DOM 수정 → React에서 수정 기능?
- Vanilla JS: `isEditing` 플래그로 `<input>` 요소를 직접 생성/교체 (`createElement`)
- React: **`isEditing` 상태**(boolean)로 "보기 모드 ↔ 수정 모드"를 선언적으로 전환
  - `isEditing === true` → `<input>` + 저장 버튼 렌더링
  - `isEditing === false` → 일반 텍스트 + 카테고리 배지 + 수정 버튼 렌더링

### 2. 필터링 → DOM 직접 조작 대신?
- Vanilla JS: `todoList.innerHTML = ''` 후 다시 그림 (명령형)
- React: **`filter` 상태**만 바꾸면, 렌더링 시 `todos.filter(...)`로 자동 재계산 (선언형)

### 3. 날짜와 Todo 연결? (월간 달력)
- 각 Todo 객체에 `date` 필드(예: `"2026-06-06"`)를 저장
- **`selectedDateStr` 상태**가 바뀌면 `todos.filter(t => t.date === selectedDateStr)`로 목록 자동 갱신
- 달력의 각 날짜에는 해당 날짜 Todo의 **카테고리별 점(dot)** 을 표시

### 4. 저장 로직을 한 곳에서?
- Vanilla JS: 추가/수정/삭제 함수마다 `saveTodosToStorage()` 직접 호출
- React: **`useEffect`**로 `todos`가 바뀔 때마다 자동 저장 (의존성 배열 `[todos]`)
  - `useLocalStorage` 커스텀 훅으로 캡슐화

### 5. 카테고리 관리?
- 3종: `personal`(개인) / `study`(공부) / `etc`(기타)
- 입력 시 `<select>`로 선택, 항목에는 **배지(badge)** 로 표시
- 달력에는 카테고리별 색상 **점(dot)** 으로 표시

### Todo 데이터 모델
```js
{
  id: number,            // 고유 식별자 (Date.now())
  text: string,          // 할 일 내용
  date: string,          // "YYYY-MM-DD" (선택된 날짜)
  category: string,      // 'personal' | 'study' | 'etc'
  isCompleted: boolean,  // 완료 여부
  isEditing: boolean     // 인라인 수정 모드 여부
}
```

---

## 🚀 단계별 구현 & Commit 계획

> 각 단계가 끝날 때마다 동작을 확인하고 **개별 commit** 합니다.
> 커밋 컨벤션: `type: 설명` (feat / fix / chore / refactor / style / docs)

### ✅ Step 0. 프로젝트 셋업  *(완료)*
- Vite + React 프로젝트 생성, Tailwind CSS v4 설정 (`@tailwindcss/vite`)
- 불필요한 보일러플레이트 제거, 기본 레이아웃 구성
```bash
git commit -m "chore: Vite + React + Tailwind 초기 셋업"
```

### ✅ Step 1. 컴포넌트 골격 분리 + 커스텀 훅 자리잡기
- `TodoApp`, `Calendar`, `TodoInput`, `FilterTabs`, `TodoList`, `TodoItem` 빈 컴포넌트 작성
- `useLocalStorage`, `useTodos` 커스텀 훅 시그니처(빈 껍데기) 작성
- props 흐름(부모→자식) 뼈대만 연결
```bash
git commit -m "feat: 컴포넌트 구조 분리 및 커스텀 훅 골격 구성"
```

### ✅ Step 2. Todo CRUD 기능 (과제 2번)
- 입력창 + 카테고리 선택 + 추가 버튼으로 Todo 생성 (`useTodos` 훅으로 관리)
- **빈 입력값 검증** → 안내 메시지 표시
- 목록 렌더링 (`map`)
- **완료 처리** (`isCompleted` 토글) → 취소선 등 시각적 구분
- **삭제** 기능
- **인라인 수정 UI** (`isEditing` 상태로 `<input>` 전환)
- **카테고리 배지** 표시 (개인/공부/기타)
```bash
git commit -m "feat: Todo CRUD(생성/조회/수정/삭제) · 완료 처리 · 카테고리 구현"
```

### ✅ Step 3. 상태별 필터링 (과제 3번 · 신규 기능)
- `filter` 상태(`all` / `active` / `completed`) `useState`로 관리
- 필터 탭 UI + 선택된 탭 시각적 강조
- `todos.filter(...)`로 조건부 렌더링 (선택 날짜 필터와 조합)
- 탭 전환 후 새 Todo 추가해도 필터 유지 확인
```bash
git commit -m "feat: 전체/진행중/완료 상태별 필터링 기능 구현"
```

### ✅ Step 4. 월간 달력 뷰 (과제 4번)
- 현재 연/월 표시 + 이전/다음 **달** 이동 (`currentYear`, `currentMonth` 상태)
- 달력 그리드 렌더링 (1일 요일 계산 + 빈 칸 + 날짜 칸)
- 날짜 클릭 시 `selectedDateStr` 선택 → 해당 날짜 Todo만 표시
- Todo 생성 시 `selectedDateStr` 자동 저장
- 날짜별 **카테고리 점(dot)** 표시
```bash
git commit -m "feat: 월간 달력 뷰 · 날짜 선택 · 카테고리 점 표시 구현"
```

### ✅ Step 5. 로컬 스토리지 연동 (과제 5번)
- 초기 로드 시 `JSON.parse`로 복원 (`useState` lazy initializer 또는 `useLocalStorage` 훅)
- `useEffect([todos])`로 변경 시 `JSON.stringify` 자동 저장
- 스토리지 키: `yellow_todo_calendar_data`
- 새로고침 후 데이터 유지 확인
```bash
git commit -m "feat: useEffect 기반 localStorage 자동 저장/복원 연동"
```

### ✅ Step 6. 마무리 (선택)
- 스타일 다듬기 / 반응형 / 빈 상태(Empty State) 처리
- README 작성 (실행 방법, 구현 기능)
```bash
git commit -m "docs: README 작성 및 스타일 마무리"
```

---

## 🔍 단계별 확인 포인트 (Self-Check)

| Step | 확인 질문 |
|------|-----------|
| 1 | 커스텀 훅(`useTodos`, `useLocalStorage`)이 왜 필요한가? 어떤 로직을 캡슐화하나? |
| 2 | `isEditing` 상태가 바뀌면 화면이 어떻게 달라지나? 카테고리는 어떻게 props로 전달되나? |
| 3 | 필터 상태가 바뀌면 `TodoList`가 어떻게 다시 그려지나? 날짜 필터와 어떻게 조합되나? |
| 4 | 달력의 날짜 클릭 → `selectedDateStr` 변경이 어떻게 목록/점 표시를 갱신하나? |
| 5 | `useEffect` 의존성 배열에 무엇이 들어가나? 왜 그 값이어야 하나? (F12 → Application → Local Storage 확인) |

---

## 🐛 디버깅 전략

- 에러 발생 시 **에러 메시지 전문**을 복사 → AI에게 원인/해결 질문
- 자주 만나는 이슈 예상:
  - `key` prop 누락 경고 → `map`에 고유 `key` 추가 (todo.id 활용)
  - state 직접 변경(mutation) → 항상 새 배열/객체로 교체 (`setTodos([...todos, new])`)
  - `useEffect` 무한 루프 → 의존성 배열 점검
  - localStorage `JSON.parse` 실패 → 초기값/예외 처리
  - 달력 날짜 계산 오류 → `getDay()`(요일), `new Date(y, m+1, 0).getDate()`(말일) 점검

---

## 📌 진행 순서 요약

```text
Step 0 셋업 → Step 1 구조 분리+훅 → Step 2 CRUD+카테고리 → Step 3 필터 → Step 4 월간달력 → Step 5 스토리지 → Step 6 마무리
   (각 단계 끝 = 1 commit)
```

---

## 🔄 1차(Vanilla) ↔ 2차(React) 매핑 요약

| Vanilla JS | React |
|------------|-------|
| `let todos = []` 전역 변수 | `useState` / `useTodos` 훅 |
| `renderCalendar()`, `renderTodos()` 수동 호출 | 상태 변경 시 자동 리렌더 |
| `createElement` + `appendChild` | JSX 선언형 렌더링 |
| `saveTodosToStorage()` 매번 호출 | `useEffect([todos])` 자동 저장 |
| `addEventListener` 직접 바인딩 | `onClick`, `onChange` 등 props |
| `isEditing`으로 input DOM 교체 | `isEditing` 상태로 조건부 렌더 |
