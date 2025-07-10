function TodoItem({ todo, onToggle, onRemove }) {
  return (
    <li style={{ textDecoration: todo.completed ? "line-through" : "none" }}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      {todo.value}
      <button onClick={() => onRemove(todo.id)}>X</button>
    </li>
  );
}

export default TodoItem;
