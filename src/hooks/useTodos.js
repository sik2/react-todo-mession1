// hooks/useTodos.js

import { useState, useRef, useEffect } from "react";
import { getStorage, setStorage } from "../utils/storage";

const TODOS_STORAGE_KEY = "todos";

export function useTodos() {
  const [todos, setTodos] = useState(() => {
    const storedTodos = getStorage(TODOS_STORAGE_KEY);
    return (
      storedTodos || [
        { id: 1, text: "공부하기", checked: false },
        { id: 2, text: "코딩하기", checked: false },
        { id: 3, text: "운동하기", checked: false },
      ]
    );
  });

  const lastId = useRef(
    todos.length > 0 ? Math.max(...todos.map((t) => t.id)) + 1 : 1
  );

  useEffect(() => {
    setStorage(TODOS_STORAGE_KEY, todos);
  }, [todos]);

  const addTodo = (text) => {
    const todo = { id: lastId.current, text, checked: false };
    setTodos([...todos, todo]);
    lastId.current += 1;
  };

  const removeTodo = (id) => {
    const filterTodos = todos.filter((todo) => todo.id !== id);
    setTodos(filterTodos);
  };

  const toggleTodo = (id) => {
    const updatedTodos = todos.map((todo) => {
      if (todo.id === id) {
        return { ...todo, checked: !todo.checked };
      } else {
        return todo;
      }
    });
    setTodos(updatedTodos);
  };

  return { todos, addTodo, removeTodo, toggleTodo };
}
