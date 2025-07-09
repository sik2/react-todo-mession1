import { useState, type ChangeEvent } from 'react';
import type { TodoType } from '../type';
import useTodos from './useTodos';
import { setStorage } from '../storage';

const useTodoItem = (value: string, id: string) => {
  const { setTodos, getCurrentTodoId } = useTodos();
  const [editText, setEditText] = useState(value);
  const [isEidtMode, setIsEditMode] = useState(false);

  const handleEditText = (e: ChangeEvent<HTMLInputElement>) => {
    setEditText(e.target.value);
  };

  const handleSetEditMode = () => {
    setIsEditMode(true);
  };

  const handleEditEnd = () => {
    setTodos((prev: TodoType[]) => {
      const newTodos = prev.map((todo) => {
        if (todo.id == id) return { ...todo, value: editText };
        else return todo;
      });
      setStorage(newTodos, getCurrentTodoId());
      return newTodos;
    });
    setIsEditMode(false);
  };

  const checkedHandler = (e: ChangeEvent<HTMLInputElement>) => {
    setTodos((prev: TodoType[]) => {
      const newTodos = prev.map((todo) => {
        if (todo.id == id) return { ...todo, completed: e.target.checked };
        else return todo;
      });
      setStorage(newTodos, getCurrentTodoId());
      return newTodos;
    });
  };

  const removeTodo = () => {
    setTodos((prev: TodoType[]) => {
      const newTodos = prev.filter((todo) => todo.id !== id);
      setStorage(newTodos, getCurrentTodoId());
      return newTodos;
    });
  };

  return {
    editText,
    isEidtMode,
    handleEditEnd,
    handleEditText,
    handleSetEditMode,
    checkedHandler,
    removeTodo,
  };
};

export default useTodoItem;
