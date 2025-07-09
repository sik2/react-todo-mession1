import useTodos from '../../hooks/useTodos';
import type { TodoType } from '../../type';
import TodoItem from './TodoItem';

function TodoList() {
  const { todos } = useTodos();

  return (
    <ul>
      {todos.map((todo: TodoType) => {
        return <TodoItem key={todo.id} {...todo} />;
      })}
    </ul>
  );
}

export default TodoList;
