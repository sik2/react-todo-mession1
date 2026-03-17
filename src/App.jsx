import { useState } from "react";

function App() {
  const [toDo, setToDo] = useState("");
  const [toDos, setToDos] = useState([]);

  const onSubmit = (e) => {
    e.preventDefault(); // 새로고침 방지
    if (toDo == "") return; // 빈칸 입력 방지
    setToDos((currentAray) => [toDo, ...currentAray]);
    setToDo(""); // 입력 후 빈칸으로 초기화
  };

  const onChange = (e) => setToDo(e.target.value);
  return (
    <>
      <h1>Todo List</h1>
      <form onSubmit={onSubmit}>
        <input
          onChange={onChange}
          value={toDo}
          type="text"
          placeholder="입력"
        />
        <button>Add</button>
      </form>

      <hr />
      <ul>
        {toDos.map((item, idx) => (
          <li key={idx}>{item}</li>
        ))}
      </ul>
    </>
  );
}

export default App;
