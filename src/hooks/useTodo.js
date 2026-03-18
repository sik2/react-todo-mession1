import { useState } from "react";

export default function useTodo() {
  const [inputValue, setInputValue] = useState("");
  const [toDos, setToDos] = useState([]);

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

  return {
    inputValue,
    toDos,
    onChange,
    onSubmit,
  };
}
