# gantt-chart

React + Vite 기반의 간트차트 실험/구현 프로젝트.

## 1) 프로젝트 개요

- 현재 상태: 기본 라우팅 골격 구성 완료
- 핵심 목표: 간트 관련 라이브러리를 비교/적용하면서 화면을 확장
- 라우팅 방식: `url + component + key` 등록 배열 기반

## 2) 실행 방법

```bash
npm install
npm run dev
```

추가 명령어:

```bash
npm run build
npm run preview
npm run lint
```

## 3) 현재 폴더 구조

```text
gantt-chart/
├─ public/
│  └─ vite.svg
├─ src/
│  ├─ assets/
│  │  └─ react.svg
│  ├─ pages/
│  │  ├─ HomePage.jsx
│  │  ├─ DashboardPage.jsx
│  │  └─ GanttPage.jsx
│  ├─ App.jsx
│  ├─ App.css
│  ├─ main.jsx
│  └─ index.css
├─ index.html
├─ package.json
├─ package-lock.json
├─ vite.config.js
├─ eslint.config.js
└─ README.md
```

## 4) 패키지/의존성 정리

### 런타임 의존성 (`dependencies`)

- `react`, `react-dom`: React 앱 실행
- `react-router-dom`: 클라이언트 라우팅
- `antd`: UI 컴포넌트 라이브러리
- `ag-grid-community`, `ag-grid-react`: 그리드 컴포넌트
- `frappe-gantt`: 간트차트 라이브러리
- `@amcharts/amcharts4`: 차트 라이브러리

### 개발 의존성 (`devDependencies`)

- `vite`, `@vitejs/plugin-react`: 번들링/개발 서버
- `eslint`, `@eslint/js`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `globals`: 린트
- `@types/react`, `@types/react-dom`: React 타입 정의(에디터 지원용)

## 5) 현재 아키텍처

### 엔트리

- `src/main.jsx`
  - `StrictMode`에서 `App` 렌더링

### 라우팅

- `src/App.jsx`
  - `BrowserRouter` + `Routes`
  - `routeRegistry` 배열을 순회해 라우트 생성
  - 현재 등록 라우트:
    - `home` -> `/` -> `HomePage`
    - `dashboard` -> `/dashboard` -> `DashboardPage`
    - `gantt` -> `/gantt` -> `GanttPage`

### 페이지

- `HomePage`: 기본 진입 페이지
- `DashboardPage`: 대시보드 자리 페이지(placeholder)
- `GanttPage`: 간트 화면 자리 페이지(placeholder)

## 6) 최근 진행 내용

- 기본 템플릿(App counter UI) 제거
- React Router 기반 등록형 라우팅 구조 도입
- `/` 기본 URL에 Home 페이지 연결
- 페이지 컴포넌트 3개(`Home`, `Dashboard`, `Gantt`) 분리

## 7) 작업 규칙 (사용자-에이전트 협업)

아래 규칙은 이 저장소에서 작업할 때 우선 적용한다.

1. 작업 시작 전, 에이전트는 항상 `진행계획`을 먼저 제시한다.
2. 에이전트는 사용자 `승인` 이후에만 실제 수정/실행을 진행한다.
3. 모든 커뮤니케이션은 한국어 기준으로 작성한다.
4. 변경 후에는 무엇이 바뀌었는지 파일 단위로 명확히 보고한다.
5. 커밋 메시지는 규칙을 지키고 한국어로 작성한다.

## 8) 다음 작업 후보

1. 공통 레이아웃/네비게이션 구성
2. 404(Not Found) 페이지 추가
3. 간트 라이브러리 1개를 먼저 선택해 실제 데이터 연결
