function TodoWriteForm({ addTodo }) {
  const handleOnSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    addTodo(form.todo.value);
    form.todo.value = "";
    form.todo.focus();
  };

  return (
    <form onSubmit={handleOnSubmit} className="flex gap-2">
      <input
        type="text"
        name="todo"
        className="border p-2 rounded w-full"
        placeholder="할 일을 입력하세요"
      />
      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        등록
      </button>
    </form>
  );
}

export default TodoWriteForm;
