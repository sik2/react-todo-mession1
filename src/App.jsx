import TodoFrom from "./components/TodoForm";
import TodoList from "./components/TodoList";
import useTodo from "./hooks/useTodo";

function App() {
  const { inputValue, toDos, onChange, onSubmit } = useTodo();
  return (
    <>
      <h1>Todo List</h1>
      <TodoFrom
        inputValue={inputValue}
        onChange={onChange}
        onSubmit={onSubmit}
      />
      <hr />
      <TodoList toDos={toDos} />
    </>
  );
}

export default App;
