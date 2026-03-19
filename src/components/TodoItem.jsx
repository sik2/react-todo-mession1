import "./TodoItem.css";

const TodoItem = ({ id, isDone, content, onUpdate, onDelete }) => {
  return (
    <div className="TodoItem">
      <input type="checkbox" checked={isDone} onChange={() => onUpdate(id)} />
      <div className="content">{content}</div>
      <button onClick={() => onDelete(id)}>삭제</button>
    </div>
  );
};

export default TodoItem;
