function TodoItem({ item }) {
  return <li key={item.id}>{item.content}</li>;
}

export default TodoItem;
