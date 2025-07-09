import React from "react";
import TodoWriteForm from "./components/TodoWriteForm";
import TodoList from "./components/TodoList";

export default function App() {
  return (
    <div className="max-w-md mx-auto mt-12 p-6 bg-white shadow-lg rounded-lg">
      <h1 className="text-2xl font-bold text-center mb-4">🐾 내 투두리스트</h1>
      <TodoWriteForm />
      <TodoList />
    </div>
  );
}
