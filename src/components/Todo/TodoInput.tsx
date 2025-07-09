import useTodos from '../../hooks/useTodos';

function TodoInput() {
  const { addTodo, text, handleTextChange } = useTodos();

  return (
    <>
      <h1 className="text-3xl font-bold underline">TODO</h1>
      <form onSubmit={addTodo}>
        <input type="text" placeholder="할일을 입력해주세요." value={text} onChange={handleTextChange} />
        <button type="submit">Add</button>
      </form>
    </>
  );
}

export default TodoInput;
