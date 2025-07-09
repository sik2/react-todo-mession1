import TodoItem from "./TodoItem.jsx";

function TodoList({ todos, removeTodo, toggleTodo, openDeleteDialog }) {
  return (
    <ul className="mt-4">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          removeTodo={removeTodo}
          toggleTodo={toggleTodo}
          openDeleteDialog={openDeleteDialog}
        />
      ))}
    </ul>
  );
}

export default TodoList;
