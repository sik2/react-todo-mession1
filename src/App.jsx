import { useState } from "react";
import TodoList from "./components/TodoList.jsx";
import TodoWriteForm from "./components/TodoWriteForm.jsx";
import { useTodos } from "./hooks/useTodos.js";
import Dialog from "./components/Dialog.jsx";

function App() {
  const { todos, addTodo, removeTodo, toggleTodo } = useTodos();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [todoToDelete, setTodoToDelete] = useState(null);

  const openDeleteDialog = (id) => {
    setTodoToDelete(id); // 삭제할 todo의 id를 저장
    setIsDialogOpen(true);
  };

  const closeDeleteDialog = () => {
    setTodoToDelete(null);
    setIsDialogOpen(false);
  };
  const confirmDelete = () => {
    if (todoToDelete) {
      removeTodo(todoToDelete);
    }
    closeDeleteDialog();
  };

  const todoForDialog = todos.find((todo) => todo.id === todoToDelete);

  return (
    <div className="bg-gray-100 min-h-screen pt-10">
      <div className="w-full max-w-md mx-auto bg-white shadow-md rounded p-4">
        <h1 className="text-2xl font-bold text-center mb-4">Todo List 작성</h1>
        <TodoWriteForm addTodo={addTodo} />
        <TodoList
          todos={todos}
          removeTodo={removeTodo}
          toggleTodo={toggleTodo}
          openDeleteDialog={openDeleteDialog}
        />
      </div>

      <Dialog
        isOpen={isDialogOpen}
        onClose={closeDeleteDialog}
        onConfirm={confirmDelete}
        title="항목 삭제"
      >
        <p>정말로 이 항목({todoForDialog?.text})을 삭제하시겠습니까?</p>
      </Dialog>
    </div>
  );
}

export default App;
