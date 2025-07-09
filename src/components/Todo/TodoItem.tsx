import useTodoItem from '../../hooks/useTodoItem';

function TodoItem({ id, value, completed }: { id: string; value: string; completed: boolean }) {
  const { editText, isEidtMode, handleEditEnd, handleEditText, handleSetEditMode, checkedHandler, removeTodo } =
    useTodoItem(value, id);
  return (
    <li>
      <input type="checkbox" checked={completed} onChange={checkedHandler} />
      {isEidtMode ? (
        <input
          type="text"
          value={editText}
          placeholder="할일을 입력해주세요."
          onChange={handleEditText}
          onBlur={handleEditEnd}
          autoFocus
        />
      ) : (
        <span onClick={handleSetEditMode}>{value}</span>
      )}

      <button onClick={removeTodo}>Delete</button>
    </li>
  );
}

export default TodoItem;
