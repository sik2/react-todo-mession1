function TodoItem({ item, onDelete }) {
  return (
    <>
      <li key={item.id}>
        {item.content} <button onClick={() => onDelete(item.id)}>X</button>
      </li>
    </>
  );
}

export default TodoItem;
