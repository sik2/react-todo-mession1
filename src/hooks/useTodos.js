import { useState, useEffect } from "react";
import { getStorage, setStorage } from "../utils/storage";

// 새 할 일 객체 만들기
function createTodo(value) {
  return {
    id: Date.now() + Math.random(), // 유니크한 아이디
    value,
    completed: false,
  };
}

// 할 일 리스트를 관리하는 커스텀 훅
export function useTodos() {
  // 처음 렌더링 때 localStorage에서 읽어옴
  const [todos, setTodos] = useState(() => getStorage("todos") || []);

  // todos가 바뀌면 localStorage에도 저장
  useEffect(() => {
    setStorage("todos", todos);
  }, [todos]);

  // 할 일 추가
  const addTodo = (value) => {
    setTodos((prev) => [createTodo(value), ...prev]);
  };

  // 할 일 삭제
  const removeTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  // 체크박스 클릭 시 완료 상태 토글
  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  return { todos, addTodo, removeTodo, toggleTodo };
}
