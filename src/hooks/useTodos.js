import { useState, useRef, useEffect } from "react";
import { getStorage, setStorage } from "../utils/storage";

export function useTodos() {
  const currentId = useRef(4);

  // const [todos, setTodos] = useState([
  //   { id: 3, text: "할일3", checked: false },
  //   { id: 2, text: "할일2", checked: false },
  //   { id: 1, text: "할일1", checked: false },
  // ]);

  const [todos, setTodos] = useState(() => {
    const saved = getStorage("todos", []);
    if (saved.length > 0) {
      currentId.current = Math.max(...saved.map((t) => t.id)) + 1;
    }
    return saved.length > 0
      ? saved
      : [
          { id: 3, text: "할일3", checked: false },
          { id: 2, text: "할일2", checked: false },
          { id: 1, text: "할일1", checked: false },
        ];
  });

  useEffect(() => {
    setStorage("todos", todos);
  }, [todos]);

  const addTodo = (text) => {
    const todo = { id: currentId.current++, text, checked: false };
    setTodos([todo, ...todos]);
  };

  const removeTodo = (selectedId) => {
    const filterTodos = todos.filter((todo) => todo.id != selectedId);
    setTodos(filterTodos);
  };

  const toggleTodo = (selectedId) => {
    const updateTodos = todos.map((todo) =>
      todo.id == selectedId ? { ...todo, checked: !todo.checked } : todo
    );
    setTodos(updateTodos);
  };

  // const updateTodo = (selectedId, newText) => {
  //   const modifyTodos = todos.map((todo) =>
  //     todo.id == selectedId ? { ...todo, text: newText } : todo
  //   );
  //   setTodos(updatedTodos);
  // };

  return {
    todos,
    setTodos,
    addTodo,
    removeTodo,
    toggleTodo,
    //updateTodo,
    //반환해야 다른 컴포넌트에서 사용 가능
  };
}
