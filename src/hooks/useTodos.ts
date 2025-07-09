import { useContext } from 'react';
import { TodoContext } from '../store/todoStore';

const useTodos = () => {
  const value = useContext(TodoContext);

  if (!value) {
    throw new Error('해당 store는 TodoContextProvider 하위에서만 쓸 수 있습니다.');
  }

  return value;
};

export default useTodos;
