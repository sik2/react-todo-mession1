import TodoContextProvider from './components/Context/TodoContextProvider';
import TodoInput from './components/Todo/TodoInput';
import TodoList from './components/Todo/TodoList';

function App() {
  return (
    <>
      <TodoContextProvider>
        <TodoInput />
        <TodoList />
      </TodoContextProvider>
    </>
  );
}

export default App;
