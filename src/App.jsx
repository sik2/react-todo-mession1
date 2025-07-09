import { useState } from "react";
import TodoItem from "./components/TodoItem";
import TodoList from "./components/TodoList";
import TodoForm from "./components/TodoForm";
import { useTodos } from "./hooks/useTodos";

function App() {
  const { todos, addTodo, removeTodo, toggleTodo } = useTodos();

  return (
    <>
      <TodoForm addTodo={addTodo} />
      <TodoItem />
      <TodoList todos={todos} removeTodo={removeTodo} toggleTodo={toggleTodo} />
    </>
  );
}

export default App;
