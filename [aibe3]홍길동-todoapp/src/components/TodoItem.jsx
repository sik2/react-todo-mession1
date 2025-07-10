function TodoItem({ todo, removeTodo, togggleTodo }) {
  return (
    <li>
      <input
        type="checkbox"
        onChange={() => togggleTodo(todo.id)}
        checked={todo.checked}
      />
      /{todo.text} /<button onClick={() => removeTodo(todo.id)}>X</button>
    </li>
  );
}

export default TodoItem;
