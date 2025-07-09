import React, { useState, useRef } from "react";
import TodoList from "./components/TodoList.jsx";
import TodoWriteForm from "./components/TodoWriteForm.jsx";
import useTodos from "./hooks/useTodos.js";

function App() {
  const { todos, addTodo, removeTodo, toggleTodo } = useTodos();
  return (
    <>
      <TodoWriteForm addTodo={addTodo} />
      <TodoList todos={todos} removeTodo={removeTodo} toggleTodo={toggleTodo} />
    </>
  );
}

export default App;
