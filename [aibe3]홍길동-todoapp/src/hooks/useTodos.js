import { useEffect, useRef, useState } from "react";
import { getStorage, setStorage } from "../util/storage";

export function useTodos() {
  const [todoList, setTodoList] = useState([]);

  useEffect(() => {
    const saveTodoList = getStorage("todoList");
    if (saveTodoList.length > 0) {
      setTodoList(saveTodoList);
    }
  }, []);

  useEffect(() => {
    setStorage("todoList", todoList);
  }, [todoList]);

  const id = crypto.randomUUID();

  const addTodo = (text) => {
    const todo = { id: id, text, checked: false };
    setTodoList([todo, ...todoList]);
  };

  const removeTodo = (id) => {
    const filterTodoList = todoList.filter((todo) => todo.id != id);
    setTodoList(filterTodoList);
  };

  const togggleTodo = (id) => {
    const toggleTodoList = todoList.map((todo) =>
      todo.id == id ? { ...todo, checked: !todo.checked } : todo
    );
    setTodoList(toggleTodoList);
  };

  return { todoList, addTodo, removeTodo, togggleTodo };
}
