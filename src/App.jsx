import React, { useState, useRef } from "react";

function App() {
  const [todos, setTodos] = useState([
    { id: 3, text: "공부하기", checked: false },
    { id: 2, text: "코딩하기", checked: false },
    { id: 1, text: "운동하기", checked: false },
  ]);

  const lastId = useRef(4);

  const handleOnSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    setTodos([
      { id: lastId.current, text: form.todo.value, checked: false },
      ...todos,
    ]);
    lastId.current += 1;
  };

  const removeTodo = (id) => {
    const filterTodos = todos.filter((todo) => todo.id !== id);
    setTodos(filterTodos);
  };

  const toggleTodo = (id) => {
    const updatedTodos = todos.map((todo) => {
      if (todo.id === id) {
        return { ...todo, checked: !todo.checked };
      } else {
        return todo;
      }
    });
    setTodos(updatedTodos);
  };

  return (
    <>
      <form onSubmit={handleOnSubmit}>
        <input type="text" name="todo" />
        <button type="submit">등록</button>
      </form>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <input
              type="checkbox"
              onChange={() => {
                toggleTodo(todo.id);
              }}
            />
            /{JSON.stringify(todo.checked)} / {todo.id} / {todo.text}
            <button onClick={() => removeTodo(todo.id)}> X </button>
          </li>
        ))}
      </ul>
    </>
  );
}

export default App;
