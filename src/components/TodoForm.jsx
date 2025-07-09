function TodoItem({ addTodo }) {
  const UploadTodo = (e) => {
    e.preventDefault();
    const value = e.target.currentTodo.value;
    if (value.trim() === "") {
      alert("할 일을 입력해주세요.");
      return;
    }
    e.target.currentTodo.value = "";
    console.log("할 일 등록 : ", value);
    addTodo(value);
  };

  return (
    <>
      <form onSubmit={UploadTodo}>
        <input
          type="text"
          placeholder="할 일을 입력해주세요."
          name="currentTodo"
        />
        <button type="submit">등록</button>
      </form>
    </>
  );
}

export default TodoItem;
