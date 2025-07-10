import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import { useTodos } from "./hooks/useTodos";

function App() {
  const { todoList, addTodo, removeTodo, togggleTodo } = useTodos();
  return (
    <>
      <TodoForm addTodo={addTodo} />
      <TodoList
        todoList={todoList}
        removeTodo={removeTodo}
        togggleTodo={togggleTodo}
      />
    </>
  );
}

export default App;
