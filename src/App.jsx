import { useState } from "react";
import { useTodos } from "./hooks/useTodos";
import TodoList from "./components/TodoList";

// 앱 전체를 구성하는 컴포넌트
export default function App() {
  const [input, setInput] = useState(""); // 입력창 내용
  // 할 일 목록과 관련 함수들(추가, 삭제, 토글)
  const { todos, addTodo, removeTodo, toggleTodo } = useTodos();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      addTodo(input);
      setInput("");
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col items-center pt-12">
      <div className="w-full max-w-md bg-white rounded-xl shadow p-7">
        <h1 className="text-2xl font-bold text-center text-neutral-800 mb-8">
          Todo List
        </h1>
        <form onSubmit={handleSubmit} className="flex mb-7">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 rounded-l-md border border-neutral-300 px-4 py-2 text-base outline-none focus:ring-2 focus:ring-neutral-300"
            placeholder="Enter your todo"
          />
          <button
            type="submit"
            className="bg-neutral-800 hover:bg-neutral-900 text-white px-6 rounded-r-md"
          >
            Add
          </button>
        </form>
        <TodoList todos={todos} onRemove={removeTodo} onToggle={toggleTodo} />
      </div>
    </div>
  );
}
