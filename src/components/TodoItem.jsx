function TodoItem({ todo, removeTodo, toggleTodo }) {
  return (
    <li className="flex items-center justify-between p-2 border-b">
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={todo.checked}
          onChange={() => toggleTodo(todo.id)}
        />
        <span className={todo.checked ? "text-gray-400 line-through" : ""}>
          {todo.text}
        </span>
      </label>
      <button
        onClick={() => removeTodo(todo.id)}
        className="font-bold text-red-500 px-2 rounded"
      >
        X
      </button>
    </li>
  );
}

export default TodoItem;
