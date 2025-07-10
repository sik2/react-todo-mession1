function TodoForm({ addTodo }) {
  const handleOnsubmit = (e) => {
    e.preventDefault();
    addTodo(e.target.content.value);
  };

  return (
    <form onSubmit={handleOnsubmit}>
      <input type="text" name="content" />
      <button type="submit">등록</button>
    </form>
  );
}

export default TodoForm;
