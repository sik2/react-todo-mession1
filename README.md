# 📝 React Todo List

React를 활용하여 구현한 Todo List 애플리케이션입니다.  
할 일 추가, 삭제, 완료 상태 관리와 함께 localStorage를 이용해 데이터를 유지하도록 구현했습니다.

---

## 🚀 주요 기능

- 할 일 추가
- 할 일 삭제
- 완료 상태 토글 (checkbox)
- localStorage를 활용한 데이터 유지

---

## 🛠️ 기술 스택

- **Frontend**: React (Vite)
- **State Management**: Custom Hook (`useTodo`)
- **Styling**: CSS
- **Data Persistence**: localStorage

---

## 📁 프로젝트 구조

```bash
.
├── App.jsx
├── assets
├── components
│   ├── TodoForm.jsx
│   ├── TodoItem.jsx
│   └── TodoList.jsx
├── dto
├── hooks
│   └── useTodo.js
├── index.css
└── main.jsx
```

## ⚙️ 실행 방법

```bash
npm install
npm run dev
```

## 📷 화면

![Todo App Screenshot](./src/assets/images/screenshot.png)
