import { useEffect, useRef, useState } from "react";
import { getStorage, setStorage } from "../utils/storage";

function useTodos() {
  const [todos, setTodos] = useState(() => getStorage("todos") || []); //useState 대신 Ref방식이 좋다
  const lastId = useRef(getStorage("todos")?.[0]?.id + 1 || 0);

  useEffect(() => {
    setStorage("todos", todos);
  }, [todos]);

  const createTodo = (value) => {
    const todo = {
      id: lastId.current,
      value,
      completed: false,
    };
    lastId.current++;
    return todo;
  };

  const addTodo = (value) => {
    const newTodo = createTodo(value);
    setTodos([newTodo, ...todos]);
    console.log(newTodo);
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id == id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const removeTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return { todos, addTodo, toggleTodo, removeTodo };
}

export default useTodos;
