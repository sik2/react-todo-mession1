import TodoItem from "./TodoItem";

export default function TodoList({ toDos, onDelete }) {
  return (
    <ul>
      {toDos.map((item) => {
        // console.log(item);
        return <TodoItem key={item.id} item={item} onDelete={onDelete} />;
      })}
    </ul>
  );
}
