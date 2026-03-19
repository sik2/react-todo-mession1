import TodoListItem from './TodoItem'
function TodoList({ todos, onToggleCompleted, deleteTodo }) {
    return (
        <>
            <ul className="todo-list">
                {todos.map((item) => (
                    <TodoListItem
                        key={item.id}
                        item={item}
                        onToggleCompleted={onToggleCompleted}
                        deleteTodo={deleteTodo}
                    />
                    // <li key={item.id} style={{ textDecoration: item.completed ? 'line-through' : 'none' }}>
                    //     <input type="checkbox" checked={item.completed} onChange={() => onToggleCompleted(item.id)} />
                    //     {JSON.stringify(item.completed)} - {item.todo}
                    //     <button onClick={() => deleteTodo(item.id)}>삭제</button>
                    // </li>
                ))}
            </ul>
        </>
    )
}

export default TodoList
