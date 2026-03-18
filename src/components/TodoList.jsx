import TodoItem from "./TodoItem";

export default function TodoList({ toDos }) {
  return (
    <ul>
      {toDos.map((item, idx) => {
        console.log(item, idx);
        return <TodoItem key={item.id} item={item} />;
      })}
    </ul>
  );
}
