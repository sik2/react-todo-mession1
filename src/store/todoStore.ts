import { createContext } from 'react';
import { create } from 'zustand';
import type { StoreType, TodoContextYType, TodoType } from '../type';
import { getStorage } from '../storage';

export const TodoContext = createContext<TodoContextYType | null>(null);

export const useTodoStore = create<StoreType>((set) => ({
  todos: getStorage(),
  text: '',
  setTodos: (setter: (prev: TodoType[]) => TodoType[]) => set((state: StoreType) => ({ todos: setter(state.todos) })),
  setText: (newText: string) => set(() => ({ text: newText })),
}));
