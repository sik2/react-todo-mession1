function TodoItem({ item, onToggleCompleted, deleteTodo }) {
    return (
        <li className={`todo-item ${item.completed ? 'completed' : ''}`}>
            <input type="checkbox" checked={item.completed} onChange={() => onToggleCompleted(item.id)} />
            <span className="todo-text">
                {item.id} - {item.todo}
            </span>
            <button onClick={() => deleteTodo(item.id)}>삭제</button>
        </li>
    )
}

export default TodoItem
