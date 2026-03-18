import TodoItem from "./TodoItem";

export default function TodoList({ toDos, onDelete, onToggle }) {
  return (
    <ul className="todo-list">
      {toDos.map((item) => {
        // console.log(item);
        return (
          <TodoItem
            key={item.id}
            item={item}
            onDelete={onDelete}
            onToggle={onToggle}
          />
        );
      })}
    </ul>
  );
}
