import type { TodoType } from './type';

export const setStorage = (todos: TodoType[], currentId: number) => {
  window.localStorage.setItem('todos', JSON.stringify(todos));
  window.localStorage.setItem('lastId', JSON.stringify(currentId));
};

export const getStorage = (): TodoType[] => {
  const todoString = window.localStorage.getItem('todos');
  return todoString ? JSON.parse(todoString) : [];
};

export const getLocalLastId = (): number => {
  const lastId = window.localStorage.getItem('lastId');
  if (lastId) return Number(JSON.parse(lastId));
  else return 0;
};
