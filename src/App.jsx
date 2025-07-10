import TodoList from "./components/TodoList";
import useTodos from "./hooks/useTodos";

function App() {
  const { todos, addTodo, toggleTodo, removeTodo } = useTodos();

  const handleSubmit = (e) => {
    e.preventDefault();
    const value = e.target.elements.todo.value;
    addTodo(value);
  };

  return (
    <>
      <h1>✔Todo List</h1>
      <form onSubmit={handleSubmit}>
        <input name="todo" placeholder="메모" />
        <button type="submit">등록</button>
      </form>
      <TodoList todos={todos} onToggle={toggleTodo} onRemove={removeTodo} />
    </>
  );
}

export default App;
