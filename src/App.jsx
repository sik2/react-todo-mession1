import { useEffect, useState } from 'react'
import './App.css'
import TodoForm from './components/TodoForm.jsx'
import TodoList from './components/TodoList.jsx'

function App() {
    const [todos, setTodos] = useState([])

    useEffect(() => {
        fetch('https://dummyjson.com/todos')
            .then((res) => res.json())
            .then((res) => setTodos(res.todos))
    }, [])

    let randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min
    const handleOnSubmit = async (e) => {
        const text = e.target.todo.value.trim()
        const response = await fetch('https://dummyjson.com/todos/add', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                todo: text,
                completed: false,
                userId: randomInt(1, 255),
            }),
        })
        const newTodo = await response.json()
        setTodos((prevTodos) => [...prevTodos, newTodo])
    }

    const deleteTodo = async (selectedId) => {
        await fetch(`https://dummyjson.com/todos/${selectedId}`, {
            method: 'DELETE',
        }).then((res) => res.json())
        setTodos((prevTodos) => prevTodos.filter((item) => item.id !== selectedId))
    }

    const onToggleCompleted = async (selectedId) => {
        const target = todos.find((item) => item.id === selectedId)
        if (!target) return

        const response = await fetch(`https://dummyjson.com/todos/${selectedId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                completed: !target.completed,
            }),
        })
        const updated = await response.json()
        setTodos((prevTodos) => prevTodos.map((item) => (item.id === selectedId ? updated : item)))
    }

    return (
        <div className="app">
            <div className="app-container">
                <header className="app-header">
                    <h1 style={{ textAlign: 'center' }}>React Todo API</h1>
                </header>
                <TodoForm onSubmit={handleOnSubmit} />
                <TodoList todos={todos} onToggleCompleted={onToggleCompleted} deleteTodo={deleteTodo} />
            </div>
        </div>
    )
}

export default App
