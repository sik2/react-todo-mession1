import TodoList from "./components/TodoList.jsx";
import TodoWriteForm from "./components/TodoWriteForm.jsx";
import { useTodos } from "./hooks/useTodos.js";

function App() {
  const { todos, addTodo, removeTodo, toggleTodo } = useTodos();
  return (
    <div className="bg-gray-100 min-h-screen pt-10">
      <div className="w-full max-w-md mx-auto bg-white shadow-md rounded p-4">
        <h1 className="text-2xl font-bold text-center mb-4">Todo List 작성</h1>
        <TodoWriteForm addTodo={addTodo} />
        <TodoList
          todos={todos}
          removeTodo={removeTodo}
          toggleTodo={toggleTodo}
        />
      </div>
    </div>
  );
}

export default App;
