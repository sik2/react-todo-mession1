import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import useTodo from "./hooks/useTodo";

function App() {
  const { inputValue, toDos, onChange, onSubmit, onDelete, onToggle } =
    useTodo();
  return (
    <>
      <h1>Todo List</h1>
      <TodoForm
        inputValue={inputValue}
        onChange={onChange}
        onSubmit={onSubmit}
      />
      <hr />
      <TodoList toDos={toDos} onDelete={onDelete} onToggle={onToggle} />
    </>
  );
}

export default App;
