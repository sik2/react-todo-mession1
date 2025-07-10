import useTodoItem from '../../hooks/useTodoItem';

function TodoItem({ id, value, completed }: { id: string; value: string; completed: boolean }) {
  const { editText, isEidtMode, handleEditEnd, handleEditText, handleSetEditMode, checkedHandler, removeTodo } =
    useTodoItem(value, id);
  return (
    <li className="flex h-[60px] items-center gap-[10px] border-[#E5E8EA] p-[10px] not-last:border-b">
      <input type="checkbox" className="h-[25px] w-[25px] basis-[20px]" checked={completed} onChange={checkedHandler} />
      {isEidtMode ? (
        <input
          className="basis-full p-[5px] focus:outline-gray-300"
          type="text"
          value={editText}
          placeholder="할일을 입력해주세요."
          onChange={handleEditText}
          onBlur={handleEditEnd}
          autoFocus
        />
      ) : (
        <span className="basis-full p-[5px]" onClick={handleSetEditMode}>
          {value}
        </span>
      )}

      <button
        className="basis-[90px] cursor-pointer rounded-[5px] border-[1.5px] border-[#9F9B91] bg-[#F3F0EA] p-[5px] font-bold"
        onClick={removeTodo}
      >
        Delete
      </button>
    </li>
  );
}

export default TodoItem;
