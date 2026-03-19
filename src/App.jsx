import { useRef, useState } from "react";
import "./App.css";
import Editor from "./components/Editor";
import Header from "./components/Header";
import List from "./components/List";

function App() {
  const mockData = [
    {
      id: 0,
      isDone: false,
      content: "공부",
    },
  ];

  const [todos, setTodos] = useState(mockData);
  const idRef = useRef(1);

  const onCreate = (content) => {
    const newTodo = {
      id: idRef.current,
      isDone: false,
      content,
    };

    setTodos([newTodo, ...todos]);
    idRef.current += 1;
  };

  const onUpdate = (targetId) => {
    setTodos(
      todos.map((todo) =>
        todo.id === targetId ? { ...todo, isDone: !todo.isDone } : todo,
      ),
    );
  };

  const onDelete = (targetId) => {
    setTodos(todos.filter((todo) => todo.id !== targetId));
  };

  return (
    <div className="App">
      <section>
        <Header />
      </section>
      <section>
        <Editor onCreate={onCreate} />
      </section>
      <section>
        <List todos={todos} onUpdate={onUpdate} onDelete={onDelete} />
      </section>
    </div>
  );
}

export default App;
