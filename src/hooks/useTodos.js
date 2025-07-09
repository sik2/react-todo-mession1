import { useState, useRef } from "react";

export function useTodos() {
  const currentId = useRef(4);

  const [todos, setTodos] = useState([
    { id: 3, text: "할일3", checked: false },
    { id: 2, text: "할일2", checked: false },
    { id: 1, text: "할일1", checked: false },
  ]);

  const addTodo = (text) => {
    const todo = { id: currentId.current++, text, checked: false };
    setTodos([todo, ...todos]);
  };

  return {
    todos,
    setTodos,
    addTodo, //반환해야 다른 컴포넌트에서 사용 가능
  };
}
