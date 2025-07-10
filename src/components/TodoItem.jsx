// 개별 Todo를 표시하는 컴포넌트
export default function TodoItem({ todo, onRemove, onToggle }) {
  return (
    <li className="flex items-center justify-between p-3 mb-2 bg-neutral-100 rounded hover:bg-neutral-200 transition">
      <div className="flex items-center">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className="w-4 h-4 mr-3 accent-neutral-700"
        />
        <span
          className={`text-base ${
            todo.completed
              ? "line-through text-neutral-400"
              : "text-neutral-900"
          }`}
        >
          {todo.value}
        </span>
      </div>
      <button
        onClick={() => onRemove(todo.id)} // 클릭 시 해당 항목 삭제
        className="ml-3 px-3 py-1 text-xs rounded bg-neutral-300 hover:bg-neutral-400 text-neutral-800"
      >
        Delete
      </button>
    </li>
  );
}
