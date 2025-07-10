import TodoItem from "./TodoItem";

export default function TodoList({ todos, onRemove, onToggle }) {
  // 할 일이 없을 때
  if (!todos.length) {
    return <p className="text-neutral-400 text-center py-8">Empty!</p>;
  }
  // 할 일이 있을 때 리스트로 보여줌
  return (
    <ul className="list-none p-0 m-0">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onRemove={onRemove}
          onToggle={onToggle}
        />
      ))}
    </ul>
  );
}
