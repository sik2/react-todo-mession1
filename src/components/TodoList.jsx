function TodoList({ todos, removeTodo, toggleTodo }) {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-800">
      <ul className="w-full max-w-md space-y-3">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="flex items-center justify-between bg-gray-700 text-white p-4 rounded-lg shadow"
          >
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                onChange={() => {
                  toggleTodo(todo.id);
                }}
                checked={todo.checked}
                className="w-5 h-5 accent-blue-500"
              />
              <span
                className={todo.checked ? "line-through text-gray-400" : ""}
              >
                {JSON.stringify(todo.checked)} / {todo.id} / {todo.text}
              </span>
            </div>
            <button
              onClick={() => removeTodo(todo.id)}
              className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
            >
              X
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
