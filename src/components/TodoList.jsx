function TodoList({ todos, removeTodo, toggleTodo }) {
  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>
          <input
            type="checkbox"
            onChange={() => {
              toggleTodo(todo.id);
            }}
          />
          / {todo.id} / {todo.checked ? "완료" : "진행중"} / {todo.text}
          <button onClick={() => removeTodo(todo.id)}> X </button>
        </li>
      ))}
    </ul>
  );
}

export default TodoList;
