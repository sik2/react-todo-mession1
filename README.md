# React Todo API

<p align="center">
  <strong>DummyJSON 기반</strong> 리액트 CRUD Todo 앱
</p>

## 소개

React + Vite 기반의 간단한 Todo 앱으로, 다음 기능을 연습할 수 있습니다.

- 할 일 목록 읽기 (GET)
- 할 일 등록 (POST)
- 할 일 삭제 (DELETE)
- 완료 상태 토글 (PUT)

## 적용 기술

- React (Functional component, Hooks: useState, useEffect)
- Vite
- Fetch API
- 기본 CSS 스타일링 (src/App.css)

## 실행 환경

### 1) 사전 준비

- Node.js (v16 이상 권장)
- npm 또는 yarn

### 2) 설치

```bash
git clone https://github.com/Sinou3936/React_TODO_API.git
cd React_Study_api
npm install
```

### 3) 실행

```bash
npm run dev
```

- 브라우저에서 `http://localhost:5173` 접속

## 프로젝트 구조

```
src/
  App.jsx
  App.css
  components/
    TodoForm.jsx
    TodoList.jsx
    TodoItem.jsx
```

## 사용 방법

1. 입력창에 할 일을 입력하고 `등록` 버튼 클릭
2. 등록된 항목은 리스트로 표시
3. 체크박스를 클릭하면 완료/미완료 상태 변경
4. 삭제 버튼으로 항목 제거

## 스크린샷

아래 이미지를 저장한 뒤 리포지토리 루트 또는 이미지 디렉토리에 둡니다.


<img width="534" height="736" alt="todo-screenshot" src="https://github.com/user-attachments/assets/d523e736-cf0e-4c47-868c-b4c5dc14b04f" />

> 또는 GitHub에 이미지를 업로드한 뒤 URL로 사용합니다.
>
> `![React Todo API](https://user-images.githubusercontent.com/your-id/todo-screenshot.png)`

## 개선 아이디어

- API 응답 실패 시 사용자 토스트 메시지 표시
- 로컬 스토리지 또는 서버 동기화 기능 추가
- 상세 편집 모드, 우선순위/카테고리 추가
- React Router 기반 다중 페이지 변환

## 라이선스

MIT
