import TodoItem from "./TodoItem";

const List = ({ todos, onUpdate, onDelete }) => {
  return (
    <div className="List">
      <h4>Todo List</h4>
      <div>
        {todos.length === 0 ? (
          <div>등록된 todo가 없습니다.</div>
        ) : (
          todos.map((todo) => (
            <TodoItem
              key={todo.id}
              {...todo}
              onUpdate={onUpdate}
              onDelete={onDelete}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default List;
