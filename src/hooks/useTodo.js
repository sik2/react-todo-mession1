import { useEffect, useState } from "react";

export default function useTodo() {
  const [inputValue, setInputValue] = useState("");
  const [toDos, setToDos] = useState(() => {
    const savedTodos = localStorage.getItem("todos");
    if (!savedTodos) return [];

    try {
      return JSON.parse(savedTodos);
    } catch (error) {
      console.error("localStorage 파싱 실패:", error);
      return [];
    }
  });

  const onChange = (e) => {
    setInputValue(e.target.value);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const newTodo = {
      id: Date.now(),
      content: inputValue,
      done: false,
    };

    setToDos((currentTodos) => [newTodo, ...currentTodos]);
    setInputValue("");
  };

  const onDelete = (id) => {
    setToDos((currentTodos) => currentTodos.filter((todo) => todo.id !== id));
  };

  const onToggle = (id) => {
    setToDos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo,
      ),
    );
  };

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(toDos));
  }, [toDos]);
  return {
    inputValue,
    toDos,
    onChange,
    onSubmit,
    onDelete,
    onToggle,
  };
}
