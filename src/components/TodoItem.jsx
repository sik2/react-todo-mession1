function TodoItem({ todo, toggleTodo, openDeleteDialog }) {
  // props 수정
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
      {/* 이제 이 버튼은 App에 있는 다이얼로그 열기 함수를 호출 */}
      <button
        onClick={() => openDeleteDialog(todo.id)}
        className="font-bold text-red-500 px-2 rounded"
      >
        X
      </button>
    </li>
  );
}

export default TodoItem;
