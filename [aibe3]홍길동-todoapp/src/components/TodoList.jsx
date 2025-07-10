import TodoItem from "./TodoItem";

function TodoList({ todoList, removeTodo, togggleTodo }) {
  return (
    <ul>
      {todoList.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          removeTodo={removeTodo}
          togggleTodo={togggleTodo}
        />
      ))}
    </ul>
  );
}

export default TodoList;
