# 리액트 투두 앱 만들기 미션 레포

- CRDT 기능을 갖춘 Todo App 웹을 개발합니다.

## 백로그

### 기본 기능 구현

- [x] 할 일 추가 : 텍스트 입력 후 버튼 클릭 시 리스트에 항목 추가
- [x] 할 일 삭제 : 항목의 삭제 버튼 클릭 시 해당 항목 제거
- [x] 완료 체크 : 체크 박스를 클릭하면 완료 여부 표시
- [x] 이전 상태 저장 : Todo List 저장하여 앱 재실행 시 내용 유지
  - [x] 추가/삭제/체크 시 변경된 todo 상태를 localStorage에 저장
  - [x] 앱 실행 시 localStorage에서 데이터를 불러와 렌더링
- [x] zustand로 todo 상태 관리
- [x] Context API로 Provider 구역 나누기

### 추가 기능 구현

- [x] 할 일 수정 : 할일 라벨 클릭 시 수정 기능 활성화
  - [x] 다른 곳 클릭하면 수정 완료

### CSS 적용

- [ ] 완료 체크 시 스타일 변화 적용
- [ ] 그 외 CSS UI 이미지 참고하여 반영

### 함수 및 Hook

- [x] useTodos()
  - todo 상태 관리 및 추가/삭제 로직 포함 커스텀 훅
- [x] createTodo(value)
  - 새로운 todo 객체 생성 ({ id, value })
- [x] addTodo(value)
  - 리스트에 todo 추가
- [x] removeTodo(id)
  - 특정 id를 가진 todo 삭제
- [x] getStorage(key)
  - localStorage에서 데이터 불러오기
- [x] setStorage(key, data)
  - localStorage에 데이터 저장

### 데이터 구조

```JSON
{
	id: '고유 ID',
	value: '할 일 내용',
	completed: false  // 체크 여부
}
```

### UI

- made by ChatGPT
  ![UI 이미지](./UI.png.png)

## 기술 스택

### FrontEnd

- TypeScript
- Vite, React
- TailwindCss
- Zustand
- Prettier, ESLint

### Other

- Chat GPT

## 컨밴션

### 브랜치 규칙

- 개발 브랜치 : dbjoung (단일 브랜치)
- PR 전송 : dbjoung -> 원본 main

### 커밋 규칙

- commit title : commit message
- feat : 할일 삭제 기능 구현
  | 타입 | 설명 |
  | ---------- | ---------------------------- |
  | `feat` | 새로운 기능 추가 |
  | `fix` | 버그 수정 |
  | `docs` | 문서 수정 (README 등) |
  | `style` | 코드 포맷팅, 세미콜론 누락 등 (기능 변화 없음) |
  | `refactor` | 코드 리팩토링 (기능 변화 없음) |
  | `test` | 테스트 코드 추가 또는 수정 |
  | `chore` | 빌드/도구 설정 수정, 패키지 추가/제거 등 |
  | `perf` | 성능 개선 |
  | `ci` | CI 관련 설정 수정 |
