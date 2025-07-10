import TodoContextProvider from './components/Context/TodoContextProvider';
import TodoInput from './components/Todo/TodoInput';
import TodoList from './components/Todo/TodoList';

function App() {
  return (
    <>
      <TodoContextProvider>
        <section className="flex flex-col items-center pt-[100px] pb-[100px]">
          <h1 className="mb-[30px] text-[2.5rem] font-bold">TODO</h1>
          <section className="flex w-[600px] flex-col rounded-[10px] border-2 border-[#E5E8EA] bg-[#FCFAF7] p-[30px]">
            <TodoInput />
            <TodoList />
          </section>
        </section>
      </TodoContextProvider>
    </>
  );
}

export default App;
