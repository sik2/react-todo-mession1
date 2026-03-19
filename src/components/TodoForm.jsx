function TodoForm({ onSubmit }) {
    const handleOnSubmit = (e) => {
        e.preventDefault()
        const form = e.target

        if (form.todo.value.trim() === '') {
            alert('할 일을 입력하세요')
            return
        }
        onSubmit(e)
        form.todo.value = ''
    }

    return (
        <form className="todo-form" onSubmit={handleOnSubmit}>
            <input type="text" name="todo" placeholder="할 일을 등록하세요." />
            <button type="submit">등록</button>
        </form>
    )
}

export default TodoForm
