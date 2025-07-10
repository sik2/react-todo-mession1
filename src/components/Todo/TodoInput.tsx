import useTodos from '../../hooks/useTodos';

function TodoInput() {
  const { addTodo, text, handleTextChange } = useTodos();

  return (
    <>
      <form onSubmit={addTodo} className="flex justify-between gap-[10px] pb-[20px]">
        <input
          className="w-[100%] rounded-[5px] border-[1.5px] border-[#E5E8EA] bg-[#FFFFFF] p-[15px]"
          type="text"
          placeholder="할일을 입력해주세요."
          value={text}
          onChange={handleTextChange}
        />
        <button
          type="submit"
          className="basis-[100px] cursor-pointer rounded-[5px] border-[1.5px] border-[#9F9B91] bg-[#F3F0EA] font-bold"
        >
          Add
        </button>
      </form>
    </>
  );
}

export default TodoInput;
