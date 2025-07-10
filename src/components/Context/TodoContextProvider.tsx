import { useRef, type ChangeEvent, type FormEvent } from 'react';
import { TodoContext, useTodoStore } from '../../store/todoStore';
import type { ContextProviderProps } from '../../type';
import { getLocalLastId, setStorage } from '../../storage';

function TodoContextProvider({ children }: ContextProviderProps) {
  const { todos, setTodos, text, setText } = useTodoStore();
  const currentTodoId = useRef<number>(getLocalLastId());

  const createTodo = (value: string) => {
    return {
      id: (currentTodoId.current++).toString(),
      value,
      completed: false,
      editing: false,
    };
  };

  const getCurrentTodoId = () => currentTodoId.current;

  const handleTextChange = (e: ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
  };

  const addTodo = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!text) {
      alert('할일을 입력해주세요.');
      return;
    }

    setTodos((prev) => {
      const newTodos = [...prev, createTodo(text)];
      setStorage(newTodos, getCurrentTodoId());
      return newTodos;
    });
    setText('');
  };

  const value = { todos, setTodos, text, setText, handleTextChange, addTodo, getCurrentTodoId };

  return (
    <>
      <TodoContext value={value}>{children}</TodoContext>
    </>
  );
}

export default TodoContextProvider;
