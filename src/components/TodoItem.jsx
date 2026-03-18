function TodoItem({ item, onDelete, onToggle }) {
  return (
    <>
      <li key={item.id} className="todo-item">
        <div className="todo-left">
          <input
            type="checkbox"
            checked={item.done}
            onChange={() => onToggle(item.id)}
          />
          <span
            style={{
              color: item.done ? "#b7b7b7" : "black",
              // textDecoration: item.done ? "line-through" : "none",
            }}
          >
            {item.content}
          </span>
        </div>
        <button className="delete-btn" onClick={() => onDelete(item.id)}>
          X
        </button>
      </li>
    </>
  );
}

export default TodoItem;
