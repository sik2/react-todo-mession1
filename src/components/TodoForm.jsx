function TodoFrom({ inputValue, onChange, onSubmit }) {
  return (
    <form onSubmit={onSubmit}>
      <input
        onChange={onChange}
        value={inputValue}
        type="text"
        placeholder="입력"
      />
      <button>Add</button>
    </form>
  );
}

export default TodoFrom;
