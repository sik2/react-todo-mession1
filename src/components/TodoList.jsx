import TodoItem from "./TodoItem.jsx";

function TodoList({ todos, removeTodo, toggleTodo }) {
  return (
    // 목록 상단에 여백 추가
    <ul className="mt-4">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          removeTodo={removeTodo}
          toggleTodo={toggleTodo}
        />
      ))}
    </ul>
  );
}

export default TodoList;
