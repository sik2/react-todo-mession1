import useTodos from '../../hooks/useTodos';
import type { TodoType } from '../../type';
import TodoItem from './TodoItem';

function TodoList() {
  const { todos } = useTodos();

  return (
    <ul className="flex flex-col rounded-[10px] border border-solid border-[#E5E8EA] bg-[#FFFFFF]">
      {todos.length > 0 ? (
        todos.map((todo: TodoType) => {
          return <TodoItem key={todo.id} {...todo} />;
        })
      ) : (
        <div className="flex h-[200px] items-center justify-center border-[#E5E8EA] p-[10px] text-[1.2rem] font-bold text-[#E5E8EA] not-last:border-b">
          할일을 추가해주세요.
        </div>
      )}
    </ul>
  );
}

export default TodoList;
