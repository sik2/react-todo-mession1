function TodoItem({ todo, removeTodo, toggleTodo }) {
  return (
    <>
      <li key={todo.id}>
        <label>
          <input
            type="checkbox"
            checked={todo.checked}
            onChange={() => {
              toggleTodo(todo.id);
            }}
          />
          / {todo.id} / {todo.checked ? "완료" : "진행중"} / {todo.text}
        </label>
        <button onClick={() => removeTodo(todo.id)}> X </button>
      </li>
    </>
  );
}

export default TodoItem;
