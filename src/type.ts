import type { ChangeEvent, FormEvent, PropsWithChildren } from 'react';

export interface TodoType {
  id: string;
  value: string;
  completed: boolean;
}

export interface StoreType {
  todos: TodoType[];
  setTodos: (setter: (prev: TodoType[]) => TodoType[]) => void;
  text: string;
  setText: (newText: string) => void;
}

export type TodoContextYType = StoreType & {
  handleTextChange: (e: ChangeEvent<HTMLInputElement>) => void;
  addTodo: (e: FormEvent<HTMLFormElement>) => void;
  getCurrentTodoId: () => number;
};

export type ContextProviderProps = PropsWithChildren;
